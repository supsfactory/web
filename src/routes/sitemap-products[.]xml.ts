import { createFileRoute } from '@tanstack/react-router'

// Product / technology / case-study detail pages. Sidecar content ships all
// 17 content locales (no ar), so every entry carries the full real
// translation set as hreflang alternates.
const handler = async () => {
  const [{ env }, { buildSitemap, CONTENT_SITEMAP_LOCALES }, loader] = await Promise.all([
    import('@/lib/env'),
    import('@/features/seo/seo'),
    import('@/features/content/loader'),
  ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const paths = [
    ...loader.getContentProducts().map((p: { slug: string }) => ({ loc: `/products/${p.slug}`, lastmod: '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES })),
    ...loader.getTechArticles().map((p: { slug: string }) => ({ loc: `/technology/${p.slug}`, lastmod: '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES })),
    ...loader.getCaseUses().map((p: { slug: string }) => ({ loc: `/evidence/case-studies/${p.slug}`, lastmod: '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES })),
  ]
  return new Response(buildSitemap(origin, paths, { locale: 'none' }), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}

export const Route = createFileRoute('/sitemap-products.xml')({
  server: { handlers: { GET: handler } },
})
