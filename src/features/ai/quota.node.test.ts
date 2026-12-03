/**
 * Neuron quota ledger unit tests (node pool) — pure math plus an in-memory
 * KV shim; no Workers AI bindings required.
 */
import { describe, expect, test } from 'vitest'
import {
  DAILY_NEURON_LIMIT,
  consumeNeurons,
  estimateNeurons,
  estimateTokens,
  getDailyNeuronUsage,
  recordNeuronUsage,
} from './quota'

const EMBED_MODEL = '@cf/baai/bge-m3'
const LLM_MODEL = '@cf/meta/llama-3.2-3b-instruct'

function makeKv(): { store: Map<string, string>; kv: KVNamespace } {
  const store = new Map<string, string>()
  const kv = {
    get: async <T>(key: string): Promise<T | null> => {
      const raw = store.get(key)
      return raw ? (JSON.parse(raw) as T) : null
    },
    put: async (key: string, value: string): Promise<void> => {
      store.set(key, value)
    },
  } as unknown as KVNamespace
  return { store, kv }
}

describe('estimateTokens / estimateNeurons', () => {
  test('token estimate is chars/4 rounded up', () => {
    expect(estimateTokens('')).toBe(0)
    expect(estimateTokens('abcd')).toBe(1)
    expect(estimateTokens('abcde')).toBe(2)
  })

  test('official per-million-token costs', () => {
    expect(estimateNeurons(EMBED_MODEL, 1_000_000)).toBe(1075)
    expect(estimateNeurons(LLM_MODEL, 1_000_000)).toBe(4625)
    expect(estimateNeurons(LLM_MODEL, 0, 1_000_000)).toBe(30475)
  })

  test('small calls still cost at least one neuron', () => {
    expect(estimateNeurons(EMBED_MODEL, 10)).toBe(1)
    expect(estimateNeurons(LLM_MODEL, 100, 400)).toBe(13)
  })

  test('unknown models fall back to a conservative cost', () => {
    expect(estimateNeurons('@cf/unknown/model', 1_000_000)).toBe(10_000)
  })
})

describe('consumeNeurons ledger', () => {
  const day1 = Date.UTC(2026, 0, 15, 10, 30)
  const day2 = day1 + 86_400_000

  test('accumulates usage and reports remaining budget', async () => {
    const { kv } = makeKv()
    const r1 = await consumeNeurons(kv, 100, day1)
    expect(r1.allowed).toBe(true)
    expect(r1.used).toBe(100)
    expect(r1.remaining).toBe(DAILY_NEURON_LIMIT - 100)
    const r2 = await consumeNeurons(kv, 200, day1)
    expect(r2.allowed).toBe(true)
    expect(r2.used).toBe(300)
    expect(await getDailyNeuronUsage(kv, day1)).toBe(300)
  })

  test('denies when the daily limit is exceeded and leaves the ledger untouched', async () => {
    const { kv } = makeKv()
    await recordNeuronUsage(kv, DAILY_NEURON_LIMIT - 50, day1)
    const denied = await consumeNeurons(kv, 100, day1)
    expect(denied.allowed).toBe(false)
    expect(denied.remaining).toBe(50)
    expect(await getDailyNeuronUsage(kv, day1)).toBe(DAILY_NEURON_LIMIT - 50)
    const edge = await consumeNeurons(kv, 50, day1)
    expect(edge.allowed).toBe(true)
    expect(edge.used).toBe(DAILY_NEURON_LIMIT)
  })

  test('ledger resets on the next UTC day', async () => {
    const { kv } = makeKv()
    await consumeNeurons(kv, 500, day1)
    expect(await getDailyNeuronUsage(kv, day2)).toBe(0)
    const fresh = await consumeNeurons(kv, 500, day2)
    expect(fresh.allowed).toBe(true)
    expect(fresh.used).toBe(500)
  })

  test('KV errors fail open (quota check never breaks the widget)', async () => {
    const broken = {
      get: async (): Promise<null> => {
        throw new Error('kv down')
      },
      put: async (): Promise<void> => {
        throw new Error('kv down')
      },
    } as unknown as KVNamespace
    expect(await getDailyNeuronUsage(broken, day1)).toBe(0)
    const r = await consumeNeurons(broken, 100, day1)
    expect(r.allowed).toBe(true)
  })
})
