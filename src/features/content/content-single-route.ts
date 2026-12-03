import { ErrorComponent } from '@tanstack/react-router'
import { OG_IMAGE } from '@/features/seo/seo'
import { SITE_NAME } from '@/config/site'
import { OG_LOCALE, HREFLANG, localizePath } from '@/config/locales'
import { ensureContentProjection } from './content-projection'
import type { CatchAllData } from './catchall'

export function contentSingleRoute(path: string) {
  return {
    errorComponent: ErrorComponent,
    loader: async (): Promise<CatchAllData> => {
      const { contentServerLoader } = await import('./catchall')
      // 客户端导航进入本路由时保证 EN content 投影可用（SSR 已由 root loader
      // 加载，命中 cache 零开销）。
      const [data] = await Promise.all([
        contentServerLoader({ data: { path, locale: 'en' } }),
        ensureContentProjection('en').catch(() => null),
      ])
      return data
    },
    head: ({ loaderData }: { loaderData?: CatchAllData }) => {
      if (!loaderData) return {}
      const { origin, title, description } = loaderData
      const canonical = `${origin}${path}`
      const image = loaderData.kind === 'page' ? OG_IMAGE : ((loaderData as { image?: string }).image ?? OG_IMAGE)
      const absImage = (image.startsWith('http') ? image : `${origin}${image}`).replace(/\.avif$/, '.jpg')
      // `hrefLang` (not `hreflang`): TanStack spreads these objects onto a React
      // `<link>`, and hreflang is a known DOM attribute, so React only accepts
      // the camelCase prop and warns on the lowercase spelling.
      const links: { rel: string; href: string; hrefLang?: string }[] = [{ rel: 'canonical', href: canonical }]
      links.push({ rel: 'alternate', hrefLang: 'en-US', href: canonical })
      links.push({ rel: 'alternate', hrefLang: 'x-default', href: canonical })
      for (const l of loaderData.translatedLocales) {
        links.push({ rel: 'alternate', hrefLang: HREFLANG[l], href: `${origin}${localizePath(l, path)}` })
      }
      return {
        meta: [
          { title },
          { name: 'description', content: description },
          { property: 'og:site_name', content: SITE_NAME },
          { property: 'og:title', content: title },
          { property: 'og:description', content: description },
          { property: 'og:url', content: canonical },
          { property: 'og:locale', content: OG_LOCALE.en },
          ...loaderData.translatedLocales.map((l) => ({ property: 'og:locale:alternate', content: OG_LOCALE[l] })),
          { property: 'og:type', content: loaderData.kind === 'post' || loaderData.kind === 'article' ? 'article' : 'website' },
          { property: 'og:image', content: absImage },
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { property: 'og:image:type', content: absImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg' },
          { property: 'og:image:alt', content: `${SITE_NAME} — ${title.replace(/\s+\|.*$/, '')}` },
          { name: 'twitter:card', content: 'summary_large_image' },
          { name: 'twitter:site', content: '@iSupfactory' },
          { name: 'twitter:title', content: title },
          { name: 'twitter:description', content: description },
          { name: 'twitter:image', content: absImage },
          { name: 'twitter:image:alt', content: `${SITE_NAME} — ${title.replace(/\s+\|.*$/, '')}` },
        ],
        links,
      }
    },
  }
}
