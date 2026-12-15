/**
 * ai-embed micro-worker — the free-plan-safe half of the Vectorize rebuild.
 *
 * The site worker cannot rebuild the AI index on the Workers free plan: the
 * 34-locale chunk+embed loop needs far more than 10ms of CPU per invocation
 * and dies with error 1102. This dedicated micro-worker (deployed from
 * wrangler.ai-embed.jsonc, same account, same bindings) exists solely to
 * embed ONE small batch of chunks per request and upsert it — bounded work
 * that fits the free CPU cap. The heavy part (corpus chunking, batching,
 * retries, budget guard) runs in GitHub Actions via
 * scripts/rebuild-vectorize.ts + src/features/ai/rebuild-client.ts.
 *
 * Endpoints (Bearer REINDEX_TOKEN, same secret as the site worker):
 *   POST /embed  { locale, chunks: [{ id, text, url, title }] }
 *     → 200 { ok: true, upserted, cached, neurons }
 *     → 429 { ok: false, error: "quota", remaining }   daily neuron ledger spent
 *     → 401 / 404 / 400 / 503
 *
 * Embeddings are cached in the shared CACHE KV namespace keyed by
 * (model + chunk ids + text hashes): unchanged batches re-run for free (0
 * neurons), which keeps the steady-state daily rebuild inside the free
 * 10,000-neuron allowance together with ask() traffic.
 */

import { embedBatch, extractEmbeddingVectors } from '@/features/ai/ingest'
import { consumeNeurons, estimateNeurons, estimateTokens } from '@/features/ai/quota'
import { stableHash, type AiChunk } from '@/features/ai/rag'

const EMBED_MODEL = '@cf/baai/bge-m3'
/** Vectorize accepts at most 100 vectors per upsert call. */
const UPSERT_BATCH = 64
/** Defensive request cap — the orchestrator sends ≤ REBUILD_BATCH (16). */
const MAX_REQUEST_CHUNKS = 64
const UPSERT_ATTEMPTS = 6
const RETRY_BACKOFF_CAP_MS = 10_000
const VECTOR_CACHE_PREFIX = 'ai:vec:v1:'
const VECTOR_CACHE_TTL = 30 * 24 * 60 * 60

export interface EmbedEnv {
  AI: Ai
  VECTORIZE: VectorizeIndex
  CACHE: KVNamespace
  REINDEX_TOKEN?: string
}

interface EmbedRequestBody {
  locale?: unknown
  chunks?: unknown
}

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** Parse + validate the request body into chunks; null on malformed input. */
function parseChunks(body: EmbedRequestBody): { locale: string; chunks: AiChunk[] } | null {
  if (typeof body.locale !== 'string' || !body.locale || !Array.isArray(body.chunks) || body.chunks.length === 0) {
    return null
  }
  if (body.chunks.length > MAX_REQUEST_CHUNKS) return null
  const chunks: AiChunk[] = []
  for (const raw of body.chunks) {
    const c = raw as Partial<AiChunk> | null
    if (
      !c || typeof c.id !== 'string' || !c.id || typeof c.text !== 'string' || !c.text ||
      typeof c.url !== 'string' || typeof c.title !== 'string'
    ) {
      return null
    }
    chunks.push({ id: c.id, text: c.text.slice(0, 3000), url: c.url, title: c.title })
  }
  return { locale: body.locale, chunks }
}

/** Cache key covering model + every chunk id + text hash — text edits miss,
 * everything else hits, so only changed batches re-embed. */
function vectorCacheKey(locale: string, chunks: AiChunk[]): string {
  const fingerprint = `${EMBED_MODEL}\n${locale}\n${chunks.map((c) => `${c.id}:${stableHash(c.text)}`).join('\n')}`
  return `${VECTOR_CACHE_PREFIX}${stableHash(fingerprint)}`
}

async function upsertVectors(env: EmbedEnv, locale: string, chunks: AiChunk[], vectors: number[][]): Promise<void> {
  const payload = chunks.map((c, j) => ({
    id: c.id,
    values: vectors[j]!,
    metadata: { text: c.text, url: c.url, title: c.title, locale },
  }))
  for (let i = 0; i < payload.length; i += UPSERT_BATCH) {
    const slice = payload.slice(i, i + UPSERT_BATCH)
    for (let attempt = 1; ; attempt++) {
      try {
        await env.VECTORIZE.upsert(slice)
        break
      } catch (err) {
        if (attempt >= UPSERT_ATTEMPTS) {
          throw new Error(`vectorize upsert failed: ${err instanceof Error ? err.message : String(err)}`)
        }
        console.error(`[ai-embed] upsert failed (attempt ${attempt}), retrying`, err instanceof Error ? err.message : err)
        await sleep(Math.min(500 * 2 ** attempt, RETRY_BACKOFF_CAP_MS))
      }
    }
  }
}

/**
 * Handle POST /embed. Exported for node tests with a mocked EmbedEnv.
 */
export async function handleEmbed(request: Request, env: EmbedEnv): Promise<Response> {
  if (!env.REINDEX_TOKEN) return new Response('Not Found', { status: 404 })
  const auth = request.headers.get('authorization') ?? ''
  if (!auth.startsWith('Bearer ') || !safeEqual(auth.slice(7), env.REINDEX_TOKEN)) {
    return new Response('Unauthorized', { status: 401 })
  }
  if (!env.AI || !env.VECTORIZE || !env.CACHE) {
    return Response.json({ ok: false, error: 'AI/Vectorize/CACHE bindings unavailable' }, { status: 503 })
  }
  let body: EmbedRequestBody
  try {
    body = (await request.json()) as EmbedRequestBody
  } catch {
    return Response.json({ ok: false, error: 'invalid JSON body' }, { status: 400 })
  }
  if (!body || typeof body !== 'object') {
    return Response.json({ ok: false, error: 'expected { locale, chunks: [...] }' }, { status: 400 })
  }
  const parsed = parseChunks(body)
  if (!parsed) {
    return Response.json({ ok: false, error: 'expected { locale, chunks: [{ id, text, url, title }] } (≤64 chunks)' }, { status: 400 })
  }
  const { locale, chunks } = parsed
  const cacheKey = vectorCacheKey(locale, chunks)

  // Cached vectors: same texts as a previous run — reuse them (0 neurons).
  let cached = true
  let vectors: number[][] | null = null
  try {
    const hit = await env.CACHE.get<number[][]>(cacheKey, 'json')
    if (Array.isArray(hit) && hit.length === chunks.length && hit.every((v) => Array.isArray(v) && v.length > 0)) {
      vectors = hit
    }
  } catch {
    /* cache read failure — treat as a miss */
  }

  let neurons = 0
  if (!vectors) {
    cached = false
    // Reserve the embed cost in the shared daily ledger (the same one ask()
    // reads) BEFORE spending it — a denial returns 429 so the orchestrator
    // stops instead of burning the query budget.
    const cost = estimateNeurons(EMBED_MODEL, chunks.reduce((sum, c) => sum + estimateTokens(c.text), 0))
    const reservation = await consumeNeurons(env.CACHE, cost)
    if (!reservation.allowed) {
      return Response.json({ ok: false, error: 'quota', used: reservation.used, remaining: reservation.remaining }, { status: 429 })
    }
    neurons = cost
    vectors = await embedBatch(env, chunks)
    try {
      await env.CACHE.put(cacheKey, JSON.stringify(vectors), { expirationTtl: VECTOR_CACHE_TTL })
    } catch {
      /* cache write failure — vectors still get upserted, just re-embedded next time */
    }
  }

  await upsertVectors(env, locale, chunks, vectors)
  return Response.json({ ok: true, upserted: chunks.length, cached, neurons })
}

/**
 * Handle POST /query — token-gated index diagnostic used by the AI Index
 * workflow to inspect what Vectorize actually returns for a question (ids,
 * scores, locales). Keeps the smoke test honest: when /api/ask degrades to
 * FAQ mode the workflow surfaces the raw scores in a public annotation
 * instead of failing blind.
 */
export async function handleQuery(request: Request, env: EmbedEnv): Promise<Response> {
  if (!env.REINDEX_TOKEN) return new Response('Not Found', { status: 404 })
  const auth = request.headers.get('authorization') ?? ''
  if (!auth.startsWith('Bearer ') || !safeEqual(auth.slice(7), env.REINDEX_TOKEN)) {
    return new Response('Unauthorized', { status: 401 })
  }
  if (!env.AI || !env.VECTORIZE) {
    return Response.json({ ok: false, error: 'AI/Vectorize bindings unavailable' }, { status: 503 })
  }
  let body: { text?: unknown; topK?: unknown }
  try {
    body = (await request.json()) as { text?: unknown; topK?: unknown }
  } catch {
    return Response.json({ ok: false, error: 'invalid JSON body' }, { status: 400 })
  }
  const text = typeof body.text === 'string' ? body.text.trim().slice(0, 500) : ''
  const topK = typeof body.topK === 'number' && body.topK > 0 ? Math.min(Math.floor(body.topK), 10) : 6
  if (!text) {
    return Response.json({ ok: false, error: 'expected { text }' }, { status: 400 })
  }
  const cost = estimateNeurons(EMBED_MODEL, estimateTokens(text))
  const reservation = await consumeNeurons(env.CACHE, cost)
  if (!reservation.allowed) {
    return Response.json({ ok: false, error: 'quota', remaining: reservation.remaining }, { status: 429 })
  }
  // Index-level truth first: vectorCount settles "is the index empty?" — and
  // hoisting it here means every response (success OR failure) carries it,
  // so failure annotations still tell us whether the index has vectors.
  let index: { vectorCount: number; dimensions: number | string; metric: string } | null = null
  try {
    const d = await env.VECTORIZE.describe()
    const cfg = d.config as { dimensions?: number; metric?: string; preset?: string }
    index = {
      vectorCount: d.vectorsCount,
      dimensions: cfg.dimensions ?? cfg.preset ?? 'unknown',
      metric: String(cfg.metric ?? 'preset'),
    }
  } catch {
    /* describe is diagnostic only */
  }
  try {
    // bge-m3 returns a bare array of vectors in production — use the shared
    // union-shape parser (same as embedBatch), not `data[0].embedding`.
    const vector = extractEmbeddingVectors(await env.AI.run(EMBED_MODEL, { text: [text] }), 1)[0]
    const { matches } = await env.VECTORIZE.query(vector, {
      topK,
      returnValues: false,
      returnMetadata: 'all',
    })
    return Response.json({
      ok: true,
      index,
      matches: matches.map((m) => ({
        id: String(m.id),
        score: typeof m.score === 'number' ? Math.round(m.score * 1000) / 1000 : null,
        locale: typeof m.metadata?.locale === 'string' ? m.metadata.locale : null,
        url: typeof m.metadata?.url === 'string' ? m.metadata.url : null,
      })),
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    return Response.json({ ok: false, index, error: msg }, { status: 502 })
  }
}

export default {
  async fetch(request: Request, env: EmbedEnv): Promise<Response> {
    const url = new URL(request.url)
    if (request.method === 'POST' && (url.pathname === '/embed' || url.pathname === '/')) {
      return handleEmbed(request, env)
    }
    if (request.method === 'POST' && url.pathname === '/query') {
      return handleQuery(request, env)
    }
    return new Response('Not Found', { status: 404 })
  },
}
