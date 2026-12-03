import { createRootRoute, ErrorComponent, HeadContent, Outlet, Scripts, useRouterState } from '@tanstack/react-router'
import { Suspense, useEffect } from 'react'
import { isLocale, defaultLocale, getLocaleFromPath, getDictionary } from '@/features/i18n/locale'
import { loadDictionary, dictionaryDehydrateScript } from '@/features/i18n/dictionary-loader'
import { ensureContentProjection, getContentProjection, contentDehydrateScript } from '@/features/content/content-projection'
import type { ContentProjection } from '@/features/content/content-projection'
import { getPreferences } from '@/server/preferences'
import { getOptionalUser } from '@/features/auth/middleware'
import { getAnalyticsToken, getGa4MeasurementId } from '@/features/analytics/analytics'
import { trackPageView } from '@/features/analytics/events'
import { getNonce } from '@/lib/csp'
import { JsonLd, siteLd } from '@/features/seo/jsonld'
import { SITE_NAME, SITE_DESCRIPTION, SITE_TAGLINE, BRAND_ASSETS_CDN } from '@/config'
import { getLocaleDirection } from '@/config/locales'
import appCss from '@/styles/app.css?url'

// 私有路由树（不渲染任何 marketing content 块）：跳过 content 投影的
// 构建与注水，省掉每次请求 ~21KB gz 的内联脚本。
const PRIVATE_PATH = /^\/(?:admin|api|docs|docs-md)(?:\/|$)/

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: `${SITE_NAME} \u2014 ${SITE_TAGLINE}` },
      {
        name: 'description',
        content: SITE_DESCRIPTION,
      },
      { name: 'theme-color', content: '#0077B6' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss, fetchPriority: 'high' },
      { rel: 'preconnect', href: BRAND_ASSETS_CDN },
      { rel: 'dns-prefetch', href: BRAND_ASSETS_CDN },
      { rel: 'preconnect', href: 'https://www.googletagmanager.com' },
      { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
      { rel: 'preconnect', href: 'https://static.cloudflareinsights.com' },
      { rel: 'dns-prefetch', href: 'https://static.cloudflareinsights.com' },
      { rel: 'preload', href: '/fonts/manrope-latin-700-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: '/fonts/manrope-latin-800-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: '/fonts/inter-latin-400-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: '/fonts/inter-latin-600-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'icon', type: 'image/png', href: '/favicon-16x16.png', sizes: '16x16' },
      { rel: 'icon', type: 'image/png', href: '/favicon-32x32.png', sizes: '32x32' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/png', href: '/logo192.png', sizes: '192x192' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.json' },
    ],
  }),
  loader: async ({ location }) => {
    // 字典预载：SSR 阶段填充 module cache，让 head()/404/错误页能同步取到
    // 当前语言字典（见 features/i18n/dictionary-loader.ts）。与偏好/用户/
    // 埋点并行加载，不增加首字节延迟。
    const dictReady = loadDictionary(getLocaleFromPath(location.pathname)).catch(() => undefined)
    // marketing content 按语言投影（见 features/content/content-projection.ts）：
    // SSR 填充服务端 cache，RootComponent 再把投影内联进 <head> 供 hydration。
    // 私有路由树跳过（无 marketing 组件，白省 21KB gz 注水）。
    const contentReady = PRIVATE_PATH.test(location.pathname)
      ? null
      : ensureContentProjection(getLocaleFromPath(location.pathname)).catch(() => null)
    try {
      const [{ theme, themeFromCookie }, user, analyticsToken, ga4Id] = await Promise.all([
        getPreferences(),
        getOptionalUser(),
        getAnalyticsToken(),
        getGa4MeasurementId(),
        dictReady,
        contentReady,
      ])
      return { theme, themeFromCookie, user, analyticsToken, ga4Id }
    } catch (e) {
      console.error('[root-loader]', e)
      await Promise.all([dictReady, contentReady])
      return { theme: 'light' as const, themeFromCookie: false, user: null, analyticsToken: null, ga4Id: null }
    }
  },
  errorComponent: ErrorComponent,
  component: RootComponent,
})

const THEME_BOOT_SCRIPT = `(function(){try{if(!/(?:^|;\\s*)theme=/.test(document.cookie)&&matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.replace('light','dark')}}catch(e){}})()`

function RootComponent() {
  const { theme, analyticsToken, ga4Id } = Route.useLoaderData()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const firstSegment = pathname.split('/').filter(Boolean)[0]
  const lang = isLocale(firstSegment) ? firstSegment : defaultLocale
  const nonce = getNonce()
  // 注水脚本：SSR 与客户端首次渲染输出同一份字典（服务端读 module cache，
  // 客户端 hydration 时 <head> 里的本脚本已执行、window.__I18N__ 就位），
  // 保证 404/错误页等布局外组件与 SSR 文案一致，无 hydration mismatch。
  const hydratedDict = getDictionary(lang)
  // content 投影同机制：服务端读 module cache，hydration 时 <head> 内联脚本
  // 已执行、window.__CONTENT__ 就位。私有路由树未加载 → 脚本省略。
  let hydratedContent: ContentProjection | null = null
  try {
    hydratedContent = getContentProjection(lang)
  } catch {
    hydratedContent = null
  }
  return (
    <html lang={lang} dir={getLocaleDirection(lang)} className={theme} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: dictionaryDehydrateScript(lang, hydratedDict) }} />
        {hydratedContent && (
          <script nonce={nonce} dangerouslySetInnerHTML={{ __html: contentDehydrateScript(lang, hydratedContent) }} />
        )}
        <HeadContent />
      </head>
      <body>
        {siteLd(lang).map((d) => (
          <JsonLd key={d['@id'] as string} data={d} />
        ))}
        <Suspense fallback={<div className="min-h-[60svh]" />}>
          <Outlet />
        </Suspense>
        <Scripts />
        {analyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        )}
        {ga4Id && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} nonce={nonce} />
            <script
              nonce={nonce}
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}',{send_page_view:false});`,
              }}
            />
            <Ga4PageView />
          </>
        )}
      </body>
    </html>
  )
}

function Ga4PageView() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  useEffect(() => {
    trackPageView(pathname)
  }, [pathname])
  return null
}
