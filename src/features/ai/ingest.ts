/**
 * AI knowledge index rebuild (scheduled, 03:00 UTC).
 *
 * Re-embeds the whole corpus (both locales) with bge-m3 and upserts it into
 * the Vectorize index. Chunk ids are stable hashes of (locale, url, part), so
 * re-runs overwrite in place — no delete pass needed. The corpus builder is
 * imported lazily: it pulls in the 1.6 MB content loader, which must not be
 * part of the worker startup graph.
 */

import { locales, type Locale } from '@/features/i18n/locale'
import type { AiChunk } from './rag'
import { estimateNeurons, estimateTokens, getDailyNeuronUsage, recordNeuronUsage } from './quota'

/**
 * Mid-day manual/CI reindexes must not eat the query budget: proceed only
 * when the daily neuron ledger (UTC) still has this much headroom. The
 * scheduled 03:00 UTC cron runs on a fresh ledger, so it is unaffected.
 */
const REINDEX_NEURON_CEILING = 3_000
/** Rough embed cost of one full two-locale corpus rebuild (bge-m3). */
const REINDEX_NEURON_ESTIMATE = 1_000

export interface IngestEnv {
  AI: Ai
  VECTORIZE: VectorizeIndex
  CACHE?: KVNamespace
}

const EMBED_MODEL = '@cf/baai/bge-m3'
/** Vectorize accepts at most 100 vectors per upsert call. */
const UPSERT_BATCH = 64
const EMBED_BATCH = 64
/** Workers AI gateway can transiently fail (HTTPError: 429/529/503/overload) —
 * retry with capped backoff. Six attempts (~25s of backoff plus call latency)
 * ride out short gateway brownouts like the 2026-12-12 CI reindex failure
 * (non-quota ~30s failure after only ~5s of retry budget) while still
 * returning well inside the workflow's 300s HTTP window. */
const EMBED_ATTEMPTS = 6
const UPSERT_ATTEMPTS = 6
const RETRY_BACKOFF_CAP_MS = 10_000

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))

/**
 * Distinct failure class for quota/rate-limit conditions: they are not true
 * service errors — the daily Workers-AI allowance may be exhausted when the
 * corpus grows or after the 03:00 cron rebuild. Such runs should skip
 * gracefully (next day's cron or a later deploy retries) instead of turning
 * the CI reindex step red.
 */
export class AiQuotaError extends Error {}

const QUOTA_RE =
  /(429|529|4006|quota|insufficient|no (more )?credits|out of (?:credits|limit)|daily (?:free )?allocation|daily limit|usage limit|used up your daily|free tier|paid plan|too many|overload|throttl|exceed)/i

export function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err)
  return QUOTA_RE.test(msg)
}

/**
 * Hard quota/credit errors (daily allowance spent, plan limits): retrying
 * cannot help within the day, so stop immediately and let the caller skip
 * gracefully instead of burning the retry budget on a guaranteed failure.
 * Soft rate limits (429/529/overload/throttle) stay retryable.
 */
const HARD_QUOTA_RE =
  /(4006|insufficient|no (more )?credits|out of (?:credits|limit)|daily (?:free )?allocation|daily limit|usage limit|used up your daily|free tier|paid plan)/i

export async function rebuildAiIndex(env: IngestEnv): Promise<{ locale: Locale; chunks: number }[]> {
  if (env.CACHE) {
    const used = await getDailyNeuronUsage(env.CACHE)
    if (used + REINDEX_NEURON_ESTIMATE > REINDEX_NEURON_CEILING) {
      console.log(`[ingest] skipping reindex — daily neuron ledger at ${used}, ceiling ${REINDEX_NEURON_CEILING} (reserving budget for queries)`)
      return []
    }
  }
  const { buildChunks } = await import('./corpus')
  try {
  const stats: { locale: Locale; chunks: number }[] = []
  for (const locale of locales) {
    const chunks = buildChunks(locale)
    for (let i = 0; i < chunks.length; i += EMBED_BATCH) {
      const batch = chunks.slice(i, i + EMBED_BATCH)
      const vectors = await embedBatch(env, batch)
      // Record each batch's embed spend in the shared daily ledger as it
      // happens: when the run is aborted mid-flight (e.g. the CI reindex
      // HTTP request times out and cancels the worker), the neurons already
      // burned still count, so a retry's budget guard skips instead of
      // re-spending the same budget.
      if (env.CACHE) {
        await recordNeuronUsage(
          env.CACHE,
          estimateNeurons(EMBED_MODEL, batch.reduce((sum, c) => sum + estimateTokens(c.text), 0)),
        )
      }
      const payload = batch.map((c, j) => ({
        id: c.id,
        values: vectors[j],
        metadata: { text: c.text, url: c.url, title: c.title, locale },
      }))
      for (let k = 0; k < payload.length; k += UPSERT_BATCH) {
        for (let attempt = 1; ; attempt++) {
          try {
            await env.VECTORIZE.upsert(payload.slice(k, k + UPSERT_BATCH))
            break
          } catch (err) {
            if (attempt >= UPSERT_ATTEMPTS) {
              const msg = err instanceof Error ? err.message : String(err)
              throw new Error(`vectorize upsert failed: ${msg}`)
            }
            console.error(`[ingest] upsert failed (attempt ${attempt}), retrying`, err instanceof Error ? err.message : err)
            await sleep(Math.min(500 * 2 ** attempt, RETRY_BACKOFF_CAP_MS))
          }
        }
      }
    }
    stats.push({ locale, chunks: chunks.length })
  }
  return stats
  } catch (err) {
    if (err instanceof AiQuotaError) {
      console.log(`[ingest] skipping reindex — AI gateway quota/limit during embedding (${err.message})`)
      return []
    }
    throw err
  }
}

/**
 * Parse a bge-m3 response into `expected` embedding vectors. The generated
 * output type is a union across input variants — accept both
 * `{ data: { embedding: number[] }[] }` and a bare array of vectors (or
 * `data: number[][]`), so a shape drift fails loudly instead of leaking
 * undefined values. Production bge-m3 currently returns the bare-array shape,
 * which is why single-text callers must NOT parse `data[0].embedding` only.
 */
export function extractEmbeddingVectors(embedded: unknown, expected: number): number[][] {
  const rows = Array.isArray(embedded) ? embedded : (embedded as { data?: unknown } | undefined)?.data
  const vectors = (Array.isArray(rows) ? rows : []).map((d) =>
    Array.isArray(d) ? d : (d as { embedding?: number[] } | undefined)?.embedding,
  )
  if (vectors.length !== expected) {
    throw new Error(`embedding count mismatch (expected ${expected}, got ${vectors.length})`)
  }
  for (let j = 0; j < vectors.length; j++) {
    if (!Array.isArray(vectors[j]) || vectors[j]!.length === 0 || !vectors[j]!.every((n) => Number.isFinite(n))) {
      throw new Error(`embedding vector ${j} malformed or non-finite`)
    }
  }
  return vectors as number[][]
}

export async function embedBatch(env: IngestEnv, batch: AiChunk[]): Promise<number[][]> {
  const texts = batch.map((c) => c.text)
  let lastErr: unknown
  for (let attempt = 1; attempt <= EMBED_ATTEMPTS; attempt++) {
    try {
      return extractEmbeddingVectors(await env.AI.run(EMBED_MODEL, { text: texts }), batch.length)
    } catch (err) {
      lastErr = err
      const msg = err instanceof Error ? err.message : String(err)
      // Daily-allowance-exhausted errors cannot recover by retrying — stop now
      // so rebuildAiIndex skips gracefully instead of sleeping on a sure thing.
      if (HARD_QUOTA_RE.test(msg)) break
      if (attempt === EMBED_ATTEMPTS) break
      console.error(`[ingest] embed failed (attempt ${attempt}): ${msg}, retrying`)
      await sleep(Math.min(800 * 2 ** (attempt - 1), RETRY_BACKOFF_CAP_MS))
    }
  }
  const msg = lastErr instanceof Error ? lastErr.message : String(lastErr)
  if (isQuotaError(lastErr)) throw new AiQuotaError(msg)
  throw new Error(`embedding batch failed after ${EMBED_ATTEMPTS} attempts: ${msg}`)
}
