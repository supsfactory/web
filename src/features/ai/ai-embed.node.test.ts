/**
 * ai-embed micro-worker tests (node pool 鈥?the request handler against a
 * mocked EmbedEnv; binding-level behaviour of AI/Vectorize is covered by
 * the embedBatch tests in ai.node.test.ts).
 */
import { describe, expect, test } from 'vitest'
import { handleEmbed, handleQuery, type EmbedEnv } from '@/ai-embed-worker'
import { makeChunk } from './rag'

const TOKEN = 'secret-token'

interface Ctor {
  env?: Partial<EmbedEnv>
}

function makeEnv(ctor: Ctor = {}): EmbedEnv {
  return {
    AI: {
      run: async (): Promise<unknown> => ({
        data: [{ embedding: [0.1, 0.2] }, { embedding: [0.3, 0.4] }],
      }),
    } as unknown as EmbedEnv['AI'],
    VECTORIZE: { upsert: async (): Promise<void> => undefined } as unknown as EmbedEnv['VECTORIZE'],
    CACHE: {
      get: async (): Promise<null> => null,
      put: async (): Promise<void> => undefined,
    } as unknown as EmbedEnv['CACHE'],
    REINDEX_TOKEN: TOKEN,
    ...ctor.env,
  }
}

function embedRequest(body: unknown, token = TOKEN): Request {
  return new Request('https://worker.test/embed', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
}

const validBody = {
  locale: 'en',
  chunks: [
    makeChunk('/faq', 'T', 'first body', 'id1')!,
    makeChunk('/faq', 'T', 'second body', 'id2')!,
  ],
}

describe('auth and validation', () => {
  test('404 when REINDEX_TOKEN is unset', async () => {
    const res = await handleEmbed(embedRequest(validBody), makeEnv({ env: { REINDEX_TOKEN: undefined } }))
    expect(res.status).toBe(404)
  })
  test('401 on token mismatch', async () => {
    const res = await handleEmbed(embedRequest(validBody, 'wrong'), makeEnv())
    expect(res.status).toBe(401)
  })
  test('400 on malformed body', async () => {
    for (const bad of [null, {}, { locale: 'en' }, { locale: 'en', chunks: [] }, { locale: 1, chunks: validBody.chunks }]) {
      const res = await handleEmbed(embedRequest(bad), makeEnv())
      expect(res.status).toBe(400)
    }
  })
  test('503 when bindings are missing', async () => {
    const res = await handleEmbed(embedRequest(validBody), makeEnv({ env: { AI: undefined as unknown as EmbedEnv['AI'] } }))
    expect(res.status).toBe(503)
  })
})

describe('embed + upsert + ledger', () => {
  test('happy path: embeds, records ledger spend, upserts, caches vectors', async () => {
    let kvPutKey = ''
    let kvPutValue = ''
    let upserted: unknown
    const env = makeEnv({
      env: {
        CACHE: {
          get: async (): Promise<null> => null,
          put: async (key: string, value: string): Promise<void> => {
            kvPutKey = key
            kvPutValue = value
          },
        } as unknown as EmbedEnv['CACHE'],
        VECTORIZE: {
          upsert: async (vectors: unknown): Promise<void> => {
            upserted = vectors
          },
        } as unknown as EmbedEnv['VECTORIZE'],
      },
    })
    const res = await handleEmbed(embedRequest(validBody), env)
    expect(res.status).toBe(200)
    const body = (await res.json()) as { ok: boolean; upserted: number; cached: boolean; neurons: number }
    expect(body).toEqual({ ok: true, upserted: 2, cached: false, neurons: body.neurons })
    expect(body.neurons).toBeGreaterThan(0)
    expect(kvPutKey.startsWith('ai:vec:v1:')).toBe(true)
    expect(kvPutValue).toContain('0.1')
    const vectors = upserted as { id: string; metadata: { text: string; locale: string } }[]
    expect(vectors.map((v) => v.id)).toEqual(['id1', 'id2'])
    expect(vectors[0]!.metadata.locale).toBe('en')
  })

  test('cache hit skips the AI call entirely', async () => {
    let aiCalls = 0
    let upsertCalls = 0
    const env = makeEnv({
      env: {
        AI: {
          run: async (): Promise<never> => {
            aiCalls++
            throw new Error('must not be called on a cache hit')
          },
        } as unknown as EmbedEnv['AI'],
        VECTORIZE: {
          upsert: async (): Promise<void> => {
            upsertCalls++
          },
        } as unknown as EmbedEnv['VECTORIZE'],
        CACHE: {
          get: async (): Promise<unknown> => [[0.5, 0.6], [0.7, 0.8]],
          put: async (): Promise<void> => undefined,
        } as unknown as EmbedEnv['CACHE'],
      },
    })
    const res = await handleEmbed(embedRequest(validBody), env)
    expect(res.status).toBe(200)
    const body = (await res.json()) as { ok: boolean; cached: boolean; neurons: number }
    expect(body.cached).toBe(true)
    expect(body.neurons).toBe(0)
    expect(aiCalls).toBe(0)
    expect(upsertCalls).toBe(1)
  })
})

describe('query diagnostic endpoint', () => {
  const queryRequest = (body: unknown, token = TOKEN): Request =>
    new Request('https://worker.test/query', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
  test('401 on token mismatch', async () => {
    const res = await handleQuery(queryRequest({ text: 'q' }, 'wrong'), makeEnv())
    expect(res.status).toBe(401)
  })
  test('400 on missing text', async () => {
    const res = await handleQuery(queryRequest({}), makeEnv())
    expect(res.status).toBe(400)
  })
  test('embeds the text and returns compact matches', async () => {
    const queried: unknown[] = []
    const env = makeEnv({
      env: {
        AI: {
          run: async (): Promise<unknown> => ({ data: [{ embedding: [0.1, 0.2] }] }),
        } as unknown as EmbedEnv['AI'],
        VECTORIZE: {
          query: async (...args: unknown[]): Promise<{ matches: unknown[] }> => {
            queried.push(args)
            return {
              matches: [
                { id: 'a', score: 0.4567, metadata: { locale: 'en', url: '/faq#moq', text: 't' } },
                { id: 'b', score: 0.21, metadata: { locale: 'es', url: '/es/faq#x', text: 't' } },
              ],
            }
          },
          describe: async (): Promise<{ vectorsCount: number; config: { dimensions: number; metric: string } }> => ({
            vectorsCount: 4590,
            config: { dimensions: 1024, metric: 'cosine' },
          }),
        } as unknown as EmbedEnv['VECTORIZE'],
      },
    })
    const res = await handleQuery(queryRequest({ text: 'What is your MOQ?', topK: 6 }), env)
    expect(res.status).toBe(200)
    const body = (await res.json()) as {
      ok: boolean
      index: { vectorCount: number; dimensions: number; metric: string }
      matches: { id: string; score: number; locale: string; url: string }[]
    }
    expect(body.ok).toBe(true)
    expect(body.index).toEqual({ vectorCount: 4590, dimensions: 1024, metric: 'cosine' })
    expect(body.matches).toEqual([
      { id: 'a', score: 0.457, locale: 'en', url: '/faq#moq' },
      { id: 'b', score: 0.21, locale: 'es', url: '/es/faq#x' },
    ])
    expect(queried.length).toBe(1)
  })
  test('accepts the production bare-array bge-m3 shape (regression: data[0].embedding parse)', async () => {
    const env = makeEnv({
      env: {
        // Production bge-m3 returns a bare array of vectors, not
        // { data: [{ embedding }] } — the shape that broke /query and ask().
        AI: {
          run: async (): Promise<unknown> => [[0.11, 0.22]],
        } as unknown as EmbedEnv['AI'],
        VECTORIZE: {
          query: async (): Promise<{ matches: unknown[] }> => ({
            matches: [{ id: 'a', score: 0.9, metadata: { locale: 'en', url: '/faq#moq', text: 't' } }],
          }),
          describe: async (): Promise<{ vectorsCount: number; config: { dimensions: number; metric: string } }> => ({
            vectorsCount: 4590,
            config: { dimensions: 1024, metric: 'cosine' },
          }),
        } as unknown as EmbedEnv['VECTORIZE'],
      },
    })
    const res = await handleQuery(queryRequest({ text: 'q' }), env)
    expect(res.status).toBe(200)
    const body = (await res.json()) as { ok: boolean; matches: unknown[] }
    expect(body.ok).toBe(true)
    expect(body.matches.length).toBe(1)
  })
  test('502 carries index details even when the AI call fails', async () => {
    const env = makeEnv({
      env: {
        AI: {
          run: async (): Promise<unknown> => { throw new Error('ai down') },
        } as unknown as EmbedEnv['AI'],
        VECTORIZE: {
          query: async (): Promise<{ matches: unknown[] }> => ({ matches: [] }),
          describe: async (): Promise<{ vectorsCount: number; config: { dimensions: number; metric: string } }> => ({
            vectorsCount: 4590,
            config: { dimensions: 1024, metric: 'cosine' },
          }),
        } as unknown as EmbedEnv['VECTORIZE'],
      },
    })
    const res = await handleQuery(queryRequest({ text: 'q' }), env)
    expect(res.status).toBe(502)
    const body = (await res.json()) as { ok: boolean; index: { vectorCount: number } | null; error: string }
    expect(body.ok).toBe(false)
    expect(body.index?.vectorCount).toBe(4590)
    expect(body.error).toContain('ai down')
  })
})
