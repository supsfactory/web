/**
 * Actions-side entry for the AI index rebuild (run via
 * `node scripts/run-ai-rebuild.mjs`, which loads this file through Vite's SSR
 * pipeline so TS + `@/` aliases + import.meta.glob resolve exactly like in
 * the node test pool).
 *
 * Reads from the environment:
 *   AI_EMBED_DOMAIN   hostname of the ai-embed micro-worker
 *                     (e.g. isupfactory-ai-embed.<subdomain>.workers.dev)
 *   REINDEX_TOKEN     shared bearer secret
 *   REBUILD_MODE      chunk scope: faq (default, free-tier-sized) | core | full
 *   REBUILD_CONCURRENCY  parallel micro-worker calls (default 3)
 *
 * Exit codes: 0 = completed (possibly with non-fatal warnings), 1 = config
 * error or every batch failed.
 */

import { planRebuild, runRebuild, type EmbedClient, type RebuildBatch } from '@/features/ai/rebuild-client'
import type { ChunkMode } from '@/features/ai/corpus'

const MODES: readonly ChunkMode[] = ['full', 'core', 'faq']
const REQUEST_TIMEOUT_MS = 120_000

function envString(name: string): string | undefined {
  const value = process.env[name]
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

function makeClient(domain: string, token: string): EmbedClient {
  return {
    async embed(batch: RebuildBatch): Promise<{ status: number; body: string }> {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      try {
        const res = await fetch(`https://${domain}/embed`, {
          method: 'POST',
          headers: { 'authorization': `Bearer ${token}`, 'content-type': 'application/json' },
          body: JSON.stringify({ locale: batch.locale, chunks: batch.chunks }),
          signal: controller.signal,
        })
        return { status: res.status, body: await res.text() }
      } finally {
        clearTimeout(timer)
      }
    },
  }
}

export async function main(): Promise<number> {
  const domain = envString('AI_EMBED_DOMAIN')
  const token = envString('REINDEX_TOKEN')
  if (!domain || !token) {
    console.error('::error::AI_EMBED_DOMAIN and REINDEX_TOKEN must be set (micro-worker hostname + shared bearer secret)')
    return 1
  }
  const rawMode = envString('REBUILD_MODE') ?? 'faq'
  const mode = MODES.find((m) => m === rawMode)
  if (!mode) {
    console.error(`::error::REBUILD_MODE must be one of ${MODES.join('|')}, got "${rawMode}"`)
    return 1
  }
  const concurrency = Math.max(1, Math.min(8, Number(envString('REBUILD_CONCURRENCY') ?? 3) || 3))

  console.log(`planning ${mode}-mode rebuild against https://${domain}/embed …`)
  const plan = planRebuild(mode)
  for (const locale of plan.skippedLocales) {
    console.warn(`::warning::locale "${locale}" skipped — ${mode}-mode corpus exceeds the free-tier vector ceiling (it degrades to keyword FAQ matching)`)
  }
  const totalChars = plan.perLocale.reduce((sum, l) => sum + l.chunks.reduce((s, c) => s + c.text.length, 0), 0)
  console.log(
    `plan: ${plan.perLocale.length} locales, ${plan.totalChunks} chunks, ${plan.batches.length} batches (≤${plan.batches[0]?.chunks.length ?? 0}/batch), ~${Math.ceil(totalChars / 4)} tokens`,
  )

  const stats = await runRebuild(plan, makeClient(domain, token), {
    concurrency,
    log: (msg: string): void => console.log(msg),
  })

  const summary = {
    mode,
    locales: plan.perLocale.length,
    skippedLocales: plan.skippedLocales,
    totalChunks: stats.totalChunks,
    upserted: stats.upserted,
    cacheHits: stats.cacheHits,
    embeddedBatches: stats.embedded,
    neuronsSpent: stats.neurons,
    failedBatches: stats.failedBatches,
    quotaStopped: stats.quotaStopped,
    perLocale: [...stats.perLocale.entries()].map(([locale, s]) => ({ locale, ...s })),
  }
  console.log(`rebuild summary: ${JSON.stringify(summary)}`)

  const summaryFile = process.env.GITHUB_STEP_SUMMARY
  if (summaryFile && typeof summaryFile === 'string') {
    const { appendFileSync } = await import('node:fs')
    const lines = [
      '## AI index rebuild',
      `- mode: ${mode}, locales: ${summary.locales}${summary.skippedLocales.length ? `, skipped: ${summary.skippedLocales.join(', ')}` : ''}`,
      `- upserted ${summary.upserted}/${summary.totalChunks} chunks (${summary.cacheHits} cached batches, ${summary.embeddedBatches} freshly embedded, ${summary.neuronsSpent} neurons)`,
    ]
    if (summary.failedBatches > 0) lines.push(`- WARNING: ${summary.failedBatches} failed batches (retry next run — the vector cache makes retries free)`)
    if (summary.quotaStopped) lines.push('- WARNING: stopped early — daily neuron ledger exhausted; the next scheduled rebuild resumes from the vector cache')
    appendFileSync(summaryFile, `${lines.join('\n')}\n`)
  }

  if (stats.upserted === 0) {
    console.error('::error::rebuild made no progress (0 chunks upserted) — check the micro-worker deploy, REINDEX_TOKEN and bindings')
    return 1
  }
  if (stats.failedBatches > 0) {
    // Non-fatal: ids are stable, the next run re-upserts only what failed —
    // but surface it loudly.
    console.warn(`::warning::${stats.failedBatches} batch(es) failed — the index is partially updated until the next run`)
  }
  return 0
}
