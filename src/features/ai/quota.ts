/**
 * Workers AI neuron budget ledger (afarer ai-quota parity, adapted).
 *
 * Cloudflare bills Workers AI in "neurons"; the free tier grants 10,000
 * neurons per day, resetting at 00:00 UTC. Official per-million-token costs
 * of the models we run:
 *   - @cf/baai/bge-m3                 1075 input / 0 output
 *   - @cf/meta/llama-3.2-3b-instruct  4625 input / 30475 output
 *
 * Every AI call first estimates its neuron cost, checks it against the daily
 * ledger (KV-backed, UTC day key) and is denied when the budget is spent —
 * callers then degrade (ask → FAQ fallback) instead of failing. KV errors
 * fail open: this is damping against run-away spend, not a security
 * boundary. Concurrent requests race on the read-modify-write and may
 * slightly undercount — acceptable at this scale.
 */

export const DAILY_NEURON_LIMIT = 9_000

const LEDGER_PREFIX = 'ai:neurons:'
const LEDGER_TTL = 2 * 24 * 60 * 60

interface ModelCost {
  input: number
  output: number
}

const NEURON_COST: Record<string, ModelCost> = {
  '@cf/baai/bge-m3': { input: 1075, output: 0 },
  '@cf/meta/llama-3.2-3b-instruct': { input: 4625, output: 30475 },
}

export function getModelCost(model: string): ModelCost {
  return NEURON_COST[model] ?? { input: 10_000, output: 50_000 }
}

/** Rough token estimate: ~4 characters per token for mixed EN/ES content. */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4)
}

/** Neuron cost of a model call, rounded up — every real call costs ≥ 1. */
export function estimateNeurons(model: string, inputTokens: number, outputTokens = 0): number {
  const cost = getModelCost(model)
  return Math.max(1, Math.ceil((cost.input * inputTokens + cost.output * outputTokens) / 1_000_000))
}

function dayKey(now: number): string {
  return new Date(now).toISOString().slice(0, 10)
}

export async function getDailyNeuronUsage(kv: KVNamespace, now = Date.now()): Promise<number> {
  try {
    const used = await kv.get<number>(`${LEDGER_PREFIX}${dayKey(now)}`, 'json')
    return typeof used === 'number' && Number.isFinite(used) && used > 0 ? used : 0
  } catch {
    return 0
  }
}

/** Add to the ledger unconditionally (post-run accounting, e.g. reindex). */
export async function recordNeuronUsage(kv: KVNamespace, cost: number, now = Date.now()): Promise<void> {
  if (cost <= 0) return
  try {
    const used = await getDailyNeuronUsage(kv, now)
    await kv.put(`${LEDGER_PREFIX}${dayKey(now)}`, JSON.stringify(Math.round(used + cost)), {
      expirationTtl: LEDGER_TTL,
    })
  } catch {
    /* KV unavailable — the daily ledger simply misses this spend */
  }
}

export interface ConsumeResult {
  allowed: boolean
  used: number
  remaining: number
}

/**
 * Check the ledger and reserve `cost` neurons in one step. Denied calls do
 * NOT touch the ledger (the budget is already spent in that case).
 */
export async function consumeNeurons(
  kv: KVNamespace,
  cost: number,
  now = Date.now(),
): Promise<ConsumeResult> {
  const used = await getDailyNeuronUsage(kv, now)
  if (used + cost > DAILY_NEURON_LIMIT) {
    return { allowed: false, used, remaining: Math.max(0, DAILY_NEURON_LIMIT - used) }
  }
  await recordNeuronUsage(kv, cost, now)
  return { allowed: true, used: used + cost, remaining: Math.max(0, DAILY_NEURON_LIMIT - used - cost) }
}
