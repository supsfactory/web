import { test, expect } from 'vitest'
import * as content from '@/product/content'
import { buildContentProjection } from './content-projection'

// content.ts 的 36 个数据导出（其余是接口/pick，运行时不应进入投影）。
const DATA_KEYS = Object.keys(content).filter((k) => {
  const v = (content as unknown as Record<string, unknown>)[k]
  return v !== null && typeof v === 'object' && 'en' in v
})

test('projection covers every Localized block and nothing else', () => {
  expect(DATA_KEYS.length).toBe(36)
  const p = buildContentProjection(content, 'en')
  expect(Object.keys(p).sort()).toEqual([...DATA_KEYS].sort())
})

test('projection equals pick() for every block and covered locale', () => {
  for (const locale of ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'sv', 'no', 'pl', 'da', 'fi', 'ru'] as const) {
    const p = buildContentProjection(content, locale)
    for (const key of DATA_KEYS) {
      const block = (content as unknown as Record<string, content.Localized<unknown>>)[key]
      expect(p[key as keyof typeof p], `${key} (${locale})`).toEqual(content.pick(block, locale))
    }
  }
})

test('locales without a content translation fall back to en (same as pick)', () => {
  for (const locale of ['ar', 'hu', 'ro', 'cs', 'tr'] as const) {
    const p = buildContentProjection(content, locale)
    for (const key of DATA_KEYS) {
      const block = (content as unknown as Record<string, content.Localized<unknown>>)[key]
      expect(p[key as keyof typeof p], `${key} (${locale})`).toEqual(content.pick(block, locale))
    }
  }
})
