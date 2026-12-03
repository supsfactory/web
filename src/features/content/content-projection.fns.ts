import { createServerFn } from '@tanstack/react-start'
import { isLocale, defaultLocale, type Locale } from '@/features/i18n/locale'
import { buildContentProjection, type ContentProjection } from './content-projection'

// 服务端按 locale 缓存投影：单语言只构建一次，isolate 生命周期内复用。
const serverProjections = new Map<Locale, ContentProjection>()

/** 返回指定语言的 marketing content 投影（36 个内容块的当前语言形态）。
 *  SSR 本地执行 / 客户端导航 RPC 共用。 */
export const fetchContentProjection = createServerFn({ method: 'GET' })
  .validator((input: string): Locale => (isLocale(input) ? input : defaultLocale))
  .handler(async ({ data }): Promise<ContentProjection> => {
    const cached = serverProjections.get(data)
    if (cached) return cached
    // 惰性 import：与本模块被 node 测试图直接引用时的依赖面解耦（仓库惯例）。
    const mod = await import('@/product/content')
    const built = buildContentProjection(mod, data)
    serverProjections.set(data, built)
    return built
  })
