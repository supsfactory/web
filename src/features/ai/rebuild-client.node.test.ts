/**
 * Rebuild orchestrator tests (node pool — pure planning/classification logic
 * plus a fake-client run of the retry state machine; the corpus chunking is
 * exercised against the real loader like ai.node.test.ts does).
 */
import { describe, expect, test } from 'vitest'
import {
  MAX_STORED_VECTORS,
  REBUILD_BATCH,
  classifyEmbedResponse,
  planRebuild,
  runRebuild,
  trimToBudget,
  type EmbedClient,
  type LocaleChunks,
  type RebuildBatch,
} from './rebuild-client'
import { makeChunk, type AiChunk } from './rag'

const chunk = (id: string): AiChunk => makeChunk('/faq', 'T', `body ${id}`, id)!

const localeChunks = (locale: string, n: number): LocaleChunks =>
  ({ locale: locale as LocaleChunks['locale'], chunks: Array.from({ length: n }, (_, i) => chunk(`${locale}-${i}`)) })

describe('trimToBudget', () => {
  test('keeps everything under the ceiling', () => {
    const { kept, skipped } = trimToBudget([localeChunks('en', 10), localeChunks('es', 10)], 100)
    expect(kept.map((l) => l.locale)).toEqual(['en', 'es'])
    expect(skipped).toEqual([])
  })
  test('drops lowest-priority (trailing) locales until it fits', () => {
    const { kept, skipped } = trimToBudget(
      [localeChunks('en', 60), localeChunks('fr', 60), localeChunks('de', 60)],
      130,
    )
    expect(kept.map((l) => l.locale)).toEqual(['en', 'fr'])
    expect(skipped).toEqual(['de'])
  })
  test('keeps the head locale even when a trailing locale alone fits', () => {
    const { kept, skipped } = trimToBudget([localeChunks('en', 5), localeChunks('de', 100)], 100)
    expect(kept.map((l) => l.locale)).toEqual(['en'])
    expect(skipped).toEqual(['de'])
  })
})

describe('classifyEmbedResponse', () => {
  test('200 ok', () => {
    expect(classifyEmbedResponse(200, JSON.stringify({ ok: true, upserted: 16, cached: false, neurons: 12 }))).toEqual({
      kind: 'ok',
      upserted: 16,
      cached: false,
      neurons: 12,
    })
  })
  test('429 quota body from the micro-worker', () => {
    expect(classifyEmbedResponse(429, JSON.stringify({ ok: false, error: 'quota', remaining: 3 }))).toEqual({
      kind: 'quota',
      remaining: 3,
    })
  })
  test('503 with error 1102 is the free-plan CPU kill', () => {
    expect(classifyEmbedResponse(503, '<html>error code: 1102</html>')).toEqual({ kind: 'cpu-limit' })
  })
  test('plain 503 without 1102 is retryable', () => {
    expect(classifyEmbedResponse(503, 'Service Unavailable')).toEqual({ kind: 'retryable' })
  })
  test('gateway brownouts are retryable', () => {
    expect(classifyEmbedResponse(500, 'oops')).toEqual({ kind: 'retryable' })
    expect(classifyEmbedResponse(529, 'overload')).toEqual({ kind: 'retryable' })
  })
  test('auth/config errors are fatal', () => {
    expect(classifyEmbedResponse(401, 'Unauthorized').kind).toBe('fatal')
    expect(classifyEmbedResponse(404, 'Not Found').kind).toBe('fatal')
    expect(classifyEmbedResponse(400, 'bad body').kind).toBe('fatal')
  })
  test('malformed 200 body is retryable, not ok', () => {
    expect(classifyEmbedResponse(200, 'not json').kind).toBe('retryable')
    expect(classifyEmbedResponse(200, JSON.stringify({ ok: false })).kind).toBe('retryable')
  })
})

describe('runRebuild', () => {
  const plan = (batches: RebuildBatch[]) => ({
    batches,
    perLocale: [],
    totalChunks: batches.reduce((s, b) => s + b.chunks.length, 0),
    skippedLocales: [],
    truncated: false,
  })

  test('accumulates stats across batches', async () => {
    const client: EmbedClient = {
      embed: async () => ({ status: 200, body: JSON.stringify({ ok: true, upserted: 2, cached: false, neurons: 5 }) }),
    }
    const stats = await runRebuild(plan([
      { locale: 'en', chunks: [chunk('a'), chunk('b')] },
      { locale: 'es', chunks: [chunk('c'), chunk('d')] },
    ]), client)
    expect(stats.upserted).toBe(4)
    expect(stats.embedded).toBe(2)
    expect(stats.neurons).toBe(10)
    expect(stats.failedBatches).toBe(0)
    expect(stats.quotaStopped).toBe(false)
  })

  test('quota stops the run and reports it', async () => {
    const client: EmbedClient = {
      embed: async () => ({ status: 429, body: JSON.stringify({ ok: false, error: 'quota', remaining: 0 }) }),
    }
    const stats = await runRebuild(plan([{ locale: 'en', chunks: [chunk('a')] }]), client)
    expect(stats.quotaStopped).toBe(true)
    expect(stats.upserted).toBe(0)
    expect(stats.failedBatches).toBe(0)
  })

  test('cpu-limit splits the batch in half and retries the halves', async () => {
    const seenSizes: number[] = []
    let calls = 0
    const client: EmbedClient = {
      embed: async (batch) => {
        calls++
        seenSizes.push(batch.chunks.length)
        // First (big) batch hits the free-plan CPU cap; halves succeed.
        if (batch.chunks.length > 2) return { status: 503, body: 'error code: 1102' }
        return { status: 200, body: JSON.stringify({ ok: true, upserted: batch.chunks.length, cached: false, neurons: 1 }) }
      },
    }
    const stats = await runRebuild(plan([{ locale: 'en', chunks: [chunk('a'), chunk('b'), chunk('c'), chunk('d')] }]), client)
    expect(calls).toBe(3) // 1 failed big batch + 2 halves
    expect(seenSizes).toEqual([4, 2, 2])
    expect(stats.upserted).toBe(4)
    expect(stats.failedBatches).toBe(0)
  })

  test('retryable gateway errors are retried until success', async () => {
    let calls = 0
    const client: EmbedClient = {
      embed: async () => {
        calls++
        if (calls < 3) return { status: 503, body: 'Service Unavailable' }
        return { status: 200, body: JSON.stringify({ ok: true, upserted: 1, cached: true, neurons: 0 }) }
      },
    }
    const stats = await runRebuild(plan([{ locale: 'en', chunks: [chunk('a')] }]), client)
    expect(calls).toBe(3)
    expect(stats.upserted).toBe(1)
    expect(stats.cacheHits).toBe(1)
  })

  test('fatal errors count as failed batches and the run continues', async () => {
    const client: EmbedClient = {
      embed: async (batch) =>
        batch.locale === 'en'
          ? { status: 401, body: 'Unauthorized' }
          : { status: 200, body: JSON.stringify({ ok: true, upserted: 1, cached: false, neurons: 1 }) },
    }
    const stats = await runRebuild(plan([
      { locale: 'en', chunks: [chunk('a')] },
      { locale: 'es', chunks: [chunk('b')] },
    ]), client)
    expect(stats.failedBatches).toBe(1)
    expect(stats.upserted).toBe(1)
  })
})

describe('planRebuild (real corpus, faq scope)', () => {
  test(
    'faq-mode plan fits the free-tier vector ceiling and batches are bounded',
    { timeout: 240_000 },
    async () => {
      const plan = planRebuild('faq')
      expect(plan.totalChunks).toBeGreaterThan(3000)
      expect(plan.totalChunks).toBeLessThanOrEqual(MAX_STORED_VECTORS)
      expect(plan.skippedLocales).toEqual([])
      for (const batch of plan.batches) {
        expect(batch.chunks.length).toBeLessThanOrEqual(REBUILD_BATCH)
        expect(batch.chunks.length).toBeGreaterThan(0)
      }
      // Batches must partition every locale's chunks exactly.
      const planned = plan.batches.reduce((s, b) => s + b.chunks.length, 0)
      expect(planned).toBe(plan.totalChunks)
    },
  )
})
