import { Suspense, lazy } from 'react'
import { createFileRoute, Outlet, redirect, notFound } from '@tanstack/react-router'
import { I18nProvider } from '@/features/i18n/provider'
import { isLocale, defaultLocale, stripDefaultLocalePrefix, type Locale } from '@/features/i18n/locale'
import { loadDictionary } from '@/features/i18n/dictionary-loader'
import { ensureContentProjection } from '@/features/content/content-projection'
// ImpersonationBanner 拉到懒加载：它依赖 better-auth client（~30KB），但只有管理员
// 模拟登录时才渲染——静态引入会把 auth client 拖进每个页面的首屏 preload。
const ImpersonationBanner = lazy(() => import('@/features/admin/components/impersonation-banner'))

export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params, location }) => {
    const loc = (params as { locale?: string }).locale
    if (loc === undefined) return                  // en (no prefix) — ok
    if (loc === defaultLocale) {                    // '/en/...' → strip to canonical no-prefix
      // href (not pathname) so query/hash survive — /en/contact?ref=x 带参回跳
      throw redirect({ href: stripDefaultLocalePrefix(location.href), statusCode: 301 })
    }
    if (!isLocale(loc)) throw notFound()            // unknown segment
  },
  loader: async ({ params }) => {
    // 客户端语言切换导航：按需拉取目标语言的字典 chunk 并填充 module cache，
    // 使新语言的 head()/组件同步可读（SSR 时 root loader 已预载，此处命中
    // cache 零开销）。marketing content 投影同机制：未命中走 server fn。
    const raw = (params as { locale?: string }).locale
    const resolved: Locale = isLocale(raw) ? raw : defaultLocale
    await Promise.all([
      loadDictionary(resolved).catch(() => undefined),
      ensureContentProjection(resolved).catch(() => null),
    ])
    return { locale: resolved }
  },
  component: LocaleLayout,
})

function LocaleLayout() {
  const { locale } = Route.useParams() as { locale?: string }
  const resolved: Locale = isLocale(locale) ? locale : defaultLocale
  return (
    <I18nProvider locale={resolved}>
      <Suspense fallback={null}>
        <ImpersonationBanner />
      </Suspense>
      <Outlet />
    </I18nProvider>
  )
}
