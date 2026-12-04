import { createFileRoute } from '@tanstack/react-router'

// German marketing pages (hreflang-linked to the English pages file) plus the
// brand pages and detail content (news/products/technology/case-use/guides)
// that ship a real German variant — mirror of sitemap-fr.xml.
//
// Content loader, product pages and sitemap builders are server-only — loaded
// dynamically so they stay out of the client bundle.
const handler = async () => {
  const [{ env }, { buildLocaleSitemap, CONTENT_SITEMAP_LOCALES }, { EDGE_REDIRECTS }, { LEGACY_REDIRECTS }, loader, { GUIDES_DE }, { projects }, { knowledge }, { seriesPages }] =
    await Promise.all([
      import('@/lib/env'),
      import('@/features/seo/seo'),
      import('@/features/seo/edge-gate'),
      import('@/features/seo/legacy-redirects'),
      import('@/features/content/loader'),
      import('@/features/content/guide-content'),
      import('@/product/projects'),
      import('@/product/knowledge'),
      import('@/product/series-pages'),
    ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const brandPaths = loader
    .getLocalePaths('de')
    .filter((p: string) => !(p in EDGE_REDIRECTS) && !(p in LEGACY_REDIRECTS))
    .map((path: string) => ({ path, alternateLocales: CONTENT_SITEMAP_LOCALES }))
  const detailDe = [
    { path: '/evidence/case-studies' },
    { path: '/terms' },
    { path: '/privacy' },
    ...loader.getLocaleContentPaths('de').map((p: string) => ({ path: p, alternateLocales: CONTENT_SITEMAP_LOCALES })),
    ...GUIDES_DE.map((g: { slug: string }) => ({ path: `/guides/${g.slug}`, alternateLocales: CONTENT_SITEMAP_LOCALES })),
    ...projects.de.map((p: { slug: string }) => ({ path: `/projects/${p.slug}` })),
    ...knowledge.de.map((a: { slug: string }) => ({ path: `/knowledge/${a.slug}` })),
    ...seriesPages.de.map((s: { slug: string }) => ({ path: `/products/${s.slug}`, alternateLocales: CONTENT_SITEMAP_LOCALES })),
  ]
  return new Response(buildLocaleSitemap(origin, 'de', [...loader.TEMPLATE_SITEMAP_PATHS, ...detailDe, ...brandPaths]), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}

export const Route = createFileRoute('/sitemap-de.xml')({
  server: { handlers: { GET: handler } },
})