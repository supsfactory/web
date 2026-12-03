import type { Localized } from '@/product/content'
import type { Locale } from '@/features/i18n/locale'

/**
 * Marketing content 的“当前语言投影”。
 *
 * `@/product/content` 模块把 36 个内容块 × 13 种语言全部打在一个 834KB 的
 * chunk 里，而每个页面只渲染其中几个块的一种语言。这里在 loader 阶段把
 * 模块投影成 {块名 → 当前语言数据} 的扁平对象：
 *
 * - SSR：root loader 调 ensureContentProjection() 填充服务端 module cache，
 *   RootComponent 把投影用内联脚本注到 <head>（同 dictionary 机制）。
 * - 客户端 hydration：window.__CONTENT__ 已就位，getContentProjection 同步可读。
 * - 客户端导航：目标路由 loader 调 ensureContentProjection() —— cache 命中
 *   零开销，未命中走 server fn（RPC ≈ 21KB gz，远小于 272KB 的整模块 chunk）。
 *
 * 组件从 `pick(block, locale)` 改为 `getContentProjection(locale).block` 后，
 * content 模块不再进入客户端静态依赖图。
 */

/** content 模块的“值导出”形态（namespace import 不能当类型索引，须用 typeof import）。 */
type Content = typeof import('@/product/content')

type LocalizedValue<T> = T extends Localized<infer U> ? U : never

/** 36 个 Localized 内容块投影后的形态（函数/类型导出自动被过滤）。 */
export type ContentProjection = {
  [K in keyof Content as Content[K] extends Localized<unknown> ? K : never]: LocalizedValue<Content[K]>
}

const projections = new Map<Locale, ContentProjection>()

declare global {
  interface Window {
    __CONTENT__?: { locale: string; data: ContentProjection }
  }
}

/**
 * 渲染期同步读取。loader 已保证渲染前 ensure；找不到说明有路由漏挂
 * （新页面记得在 loader 里加 ensureContentProjection）。
 */
export function getContentProjection(locale: Locale): ContentProjection {
  const cached = projections.get(locale)
  if (cached) return cached
  if (typeof window !== 'undefined' && window.__CONTENT__ && window.__CONTENT__.locale === locale) {
    const p = window.__CONTENT__.data
    projections.set(locale, p)
    return p
  }
  throw new Error(`[content-projection] locale "${locale}" not loaded — missing ensureContentProjection in a loader?`)
}

/** loader 期调用：确保当前语言的投影可用（cache / 注水 / server fn 三级）。 */
export async function ensureContentProjection(locale: Locale): Promise<ContentProjection> {
  const cached = projections.get(locale)
  if (cached) return cached
  if (typeof window !== 'undefined' && window.__CONTENT__ && window.__CONTENT__.locale === locale) {
    const p = window.__CONTENT__.data
    projections.set(locale, p)
    return p
  }
  const { fetchContentProjection } = await import('./content-projection.fns')
  const p = await fetchContentProjection({ data: locale })
  projections.set(locale, p)
  return p
}

/** SSR <head> 内联注水脚本（与 dictionaryDehydrateScript 同机制）。 */
export function contentDehydrateScript(locale: Locale, data: ContentProjection): string {
  return `window.__CONTENT__=${JSON.stringify({ locale, data }).replace(/</g, '\\u003c')}`
}

/** 把 content 模块的 36 个 Localized 块投影成单一语言的扁平对象。
 *  与 content.ts 的 pick 同语义：块无该语言键时回落 en。 */
export function buildContentProjection(mod: typeof import('@/product/content'), locale: Locale): ContentProjection {
  const rec = mod as unknown as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const key of Object.keys(rec)) {
    const v = rec[key]
    if (v !== null && typeof v === 'object' && 'en' in v) {
      const localized = v as Record<string, unknown>
      out[key] = locale in localized ? localized[locale] : localized.en
    }
  }
  return out as ContentProjection
}
