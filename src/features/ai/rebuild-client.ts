/**
 * Orchestrator core for the Actions-run Vectorize rebuild (node-side, no
 * Cloudflare bindings).
 *
 * The Workers free plan kills any invocation above 10ms CPU — the in-worker
 * 34-locale rebuild died with error 1102 a hundred times a day. Instead,
 * GitHub Actions drives the rebuild: this module plans the batches (the
 * corpus chunking runs on the runner, which has no CPU cap) and the runner
 * POSTs them one batch at a time to the dedicated ai-embed micro-worker
 * (src/ai-embed-worker.ts), whose per-invocation work is bounded to a single
 * small embed+upsert that fits the free CPU budget.
 *
 * Pure/planning parts are kept free of side effects so they are node-testable;
 * the HTTP client is injected.
 */

import { locales, type Locale } from '@/features/i18n/locale'
import { buildChunks, type ChunkMode } from './corpus'
import type { AiChunk } from './rag'

/** Chunks per micro-worker request. 16×1024-dim vectors keep the micro
 * invocation's embed+parse+upsert CPU comfortably inside the free 10ms cap
 * (with the orchestrator halving on a 1102 as a safety valve). */
export const REBUILD_BATCH = 16

/** Free-tier Vectorize ceiling is 5M stored dims = 4,882 vectors at 1024
 * dims. Guard below that so corpus growth skips the lowest-priority locales
 * instead of failing mid-rebuild with an over-quota upsert error. */
export const MAX_STORED_VECTORS = 4_700

export interface LocaleChunks {
  locale: Locale
  chunks: AiChunk[]
}

export interface RebuildBatch {
  locale: Locale
  chunks: AiChunk[]
}

export interface RebuildPlan {
  batches: RebuildBatch[]
  perLocale: LocaleChunks[]
  totalChunks: number
  /** Locales dropped by the stored-vectors guard, lowest priority first. */
  skippedLocales: Locale[]
  truncated: boolean
}

/** Build the per-locale chunk lists for the whole corpus. */
export function collectLocaleChunks(mode: ChunkMode): LocaleChunks[] {
  return locales.map((locale) => ({ locale, chunks: buildChunks(locale, mode) }))
}

/**
 * Drop locales from the END of the list (lowest priority — the locale order
 * mirrors market importance) until the corpus fits the free-tier vector
 * ceiling. The guard is a safety valve for corpus growth, not the primary
 * sizing mechanism: the faq-mode blend of all 34 locales is ~4,590 vectors.
 */
export function trimToBudget(list: LocaleChunks[], maxVectors: number): { kept: LocaleChunks[]; skipped: Locale[] } {
  let total = list.reduce((sum, l) => sum + l.chunks.length, 0)
  const kept = [...list]
  const skipped: Locale[] = []
  while (kept.length > 0 && total > maxVectors) {
    const dropped = kept.pop()!
    skipped.unshift(dropped.locale)
    total -= dropped.chunks.length
  }
  return { kept, skipped }
}

export function planRebuild(mode: ChunkMode, maxVectors: number = MAX_STORED_VECTORS, batchSize: number = REBUILD_BATCH): RebuildPlan {
  const { kept, skipped } = trimToBudget(collectLocaleChunks(mode), maxVectors)
  const batches: RebuildBatch[] = []
  for (const entry of kept) {
    for (let i = 0; i < entry.chunks.length; i += batchSize) {
      batches.push({ locale: entry.locale, chunks: entry.chunks.slice(i, i + batchSize) })
    }
  }
  return {
    batches,
    perLocale: kept,
    totalChunks: kept.reduce((sum, l) => sum + l.chunks.length, 0),
    skippedLocales: skipped,
    truncated: skipped.length > 0,
  }
}

export type EmbedOutcome =
  | { kind: 'ok'; upserted: number; cached: boolean; neurons: number }
  | { kind: 'quota'; remaining: number }
  /** Micro-worker killed by the free-plan CPU cap (503 + error 1102) — the
   * orchestrator must halve the batch and retry the halves separately. */
  | { kind: 'cpu-limit' }
  | { kind: 'retryable' }
  | { kind: 'fatal'; status: number; body: string }

/** Classify a micro-worker /embed response for the retry state machine. */
export function classifyEmbedResponse(status: number, body: string): EmbedOutcome {
  if (status === 200 || status === 429) {
    try {
      const parsed = JSON.parse(body) as { ok?: boolean; error?: string; upserted?: number; cached?: boolean; neurons?: number; remaining?: number }
      if (status === 200 && parsed.ok === true) {
        return { kind: 'ok', upserted: parsed.upserted ?? 0, cached: parsed.cached === true, neurons: parsed.neurons ?? 0 }
      }
      if (parsed.error === 'quota') {
        return { kind: 'quota', remaining: parsed.remaining ?? 0 }
      }
    } catch {
      /* fall through to retryable */
    }
    return { kind: 'retryable' }
  }
  if (status === 401 || status === 404 || status === 400) {
    return { kind: 'fatal', status, body }
  }
  if (status === 503 && body.includes('1102')) {
    return { kind: 'cpu-limit' }
  }
  if (status === 500 || status === 502 || status === 503 || status === 529) {
    return { kind: 'retryable' }
  }
  return { kind: 'fatal', status, body }
}

export interface EmbedClient {
  /** POST one batch to the micro-worker. `size` is the intended batch size
   * (diagnostics only — the batch is already sliced). */
  embed(batch: RebuildBatch, size: number): Promise<{ status: number; body: string }>
}

export interface RebuildStats {
  totalChunks: number
  upserted: number
  cacheHits: number
  embedded: number
  neurons: number
  failedBatches: number
  /** True when the daily neuron ledger ran dry — the run stopped early. */
  quotaStopped: boolean
  perLocale: Map<Locale, { chunks: number; done: number }>
}

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))

/**
 * Execute the plan against the micro-worker with a small worker pool.
 * Retry policy per batch:
 *   - retryable: up to 6 attempts with exponential backoff (gateway brownouts)
 *   - cpu-limit: split the batch in half and re-queue both halves (free-plan
 *     10ms safety valve); single-chunk batches count as failed after retries
 *   - quota: stop the whole run (next scheduled rebuild resumes — the
 *     micro-worker's KV vector cache makes already-embedded batches free)
 *   - fatal: count as failed and continue with the next batch
 */
export async function runRebuild(
  plan: RebuildPlan,
  client: EmbedClient,
  options: { concurrency?: number; maxAttempts?: number; log?: (msg: string) => void } = {},
): Promise<RebuildStats> {
  const concurrency = options.concurrency ?? 1
  const maxAttempts = options.maxAttempts ?? 6
  const log = options.log ?? ((): void => {})

  const queue: RebuildBatch[] = [...plan.batches]
  const stats: RebuildStats = {
    totalChunks: plan.totalChunks,
    upserted: 0,
    cacheHits: 0,
    embedded: 0,
    neurons: 0,
    failedBatches: 0,
    quotaStopped: false,
    perLocale: new Map(plan.perLocale.map((l) => [l.locale, { chunks: l.chunks.length, done: 0 }])),
  }
  let quotaStop = false

  const worker = async (): Promise<void> => {
    for (;;) {
      if (quotaStop) return
      const batch = queue.shift()
      if (!batch) return
      let outcome: EmbedOutcome = { kind: 'retryable' }
      let handedOff = false
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const res = await client.embed(batch, batch.chunks.length)
          outcome = classifyEmbedResponse(res.status, res.body)
        } catch (err) {
          log(`batch ${batch.locale}×${batch.chunks.length} transport error: ${err instanceof Error ? err.message : String(err)}`)
          outcome = { kind: 'retryable' }
        }
        if (outcome.kind === 'ok') {
          stats.upserted += outcome.upserted
          stats.neurons += outcome.neurons
          if (outcome.cached) stats.cacheHits += 1
          else stats.embedded += 1
          const entry = stats.perLocale.get(batch.locale)
          if (entry) entry.done += batch.chunks.length
          log(`batch ${batch.locale}×${batch.chunks.length} ok (upserted ${outcome.upserted}, ${outcome.cached ? 'cache hit' : `embedded, ${outcome.neurons} neurons`})`)
          break
        }
        if (outcome.kind === 'cpu-limit') {
          if (batch.chunks.length > 1) {
            const mid = Math.ceil(batch.chunks.length / 2)
            queue.unshift({ locale: batch.locale, chunks: batch.chunks.slice(0, mid) }, { locale: batch.locale, chunks: batch.chunks.slice(mid) })
            log(`batch ${batch.locale}×${batch.chunks.length} hit the free-plan CPU limit — split into ${mid}+${batch.chunks.length - mid} and re-queued`)
            handedOff = true
            break // outer loop picks up the halves
          }
          log(`single-chunk batch ${batch.locale} hit the CPU limit — retry ${attempt}/${maxAttempts}`)
          await sleep(Math.min(500 * 2 ** attempt, 10_000))
          continue
        }
        if (outcome.kind === 'quota') {
          log(`daily neuron ledger exhausted (remaining ${outcome.remaining}) — stopping; already-upserted batches stay cached`)
          quotaStop = true
          break
        }
        if (outcome.kind === 'fatal') {
          log(`batch ${batch.locale}×${batch.chunks.length} fatal (HTTP ${outcome.status}): ${outcome.body.slice(0, 200)}`)
          break
        }
        // retryable
        if (attempt === maxAttempts) {
          log(`batch ${batch.locale}×${batch.chunks.length} failed after ${maxAttempts} attempts`)
          break
        }
        await sleep(Math.min(800 * 2 ** (attempt - 1), 10_000))
      }
      if (quotaStop) return
      if (outcome.kind !== 'ok' && !handedOff) {
        stats.failedBatches += 1
      }
    }
  }

  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, () => worker()))
  stats.quotaStopped = quotaStop
  return stats
}
