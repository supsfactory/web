import { createFileRoute } from '@tanstack/react-router'

// News posts with real lastmod (post date). Sidecar content ships all 17
// content locales (no ar), so every entry carries the full real translation
// set as hreflang alternates.
const handler = async () => {
  const [{ env }, { buildSitemap, CONTENT_SITEMAP_LOCALES }, loader] = await Promise.all([
    import('@/lib/env'),
    import('@/features/seo/seo'),
    import('@/features/content/loader'),
  ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const paths = loader.getNewsPosts().map((p: { slug: string; date: string }) => ({
    loc: `/news/${p.slug}`,
    lastmod: p.date.slice(0, 10),
    alternateLocales: CONTENT_SITEMAP_LOCALES,
  }))
  return new Response(buildSitemap(origin, paths, { locale: 'none' }), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}

export const Route = createFileRoute('/sitemap-news.xml')({
  server: { handlers: { GET: handler } },
})
