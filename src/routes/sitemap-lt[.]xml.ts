import { createFileRoute } from '@tanstack/react-router'

// Lithuanian marketing pages (hreflang-linked to the English pages file) plus the
// template pages that ship a real Lithuanian variant — mirror of sitemap-ar.xml,
// without projects/knowledge entries (no localized data yet).
//
// Content loader and sitemap builders are server-only — loaded dynamically so
// they stay out of the client bundle.
const handler = async () => {
  const [{ env }, { buildLocaleSitemap, CONTENT_SITEMAP_LOCALES }, { EDGE_REDIRECTS }, { LEGACY_REDIRECTS }, loader] =
    await Promise.all([
      import('@/lib/env'),
      import('@/features/seo/seo'),
      import('@/features/seo/edge-gate'),
      import('@/features/seo/legacy-redirects'),
      import('@/features/content/loader'),
    ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const brandPaths = loader
    .getLocalePaths('lt')
    .filter((p: string) => !(p in EDGE_REDIRECTS) && !(p in LEGACY_REDIRECTS))
    .map((path: string) => ({ path, alternateLocales: CONTENT_SITEMAP_LOCALES }))
  const detailLT = [
    { path: '/evidence/case-studies' },
    { path: '/terms' },
    { path: '/privacy' },
    ...loader.getLocaleContentPaths('lt').map((p: string) => ({ path: p, alternateLocales: CONTENT_SITEMAP_LOCALES })),
  ]
  return new Response(buildLocaleSitemap(origin, 'lt', [...loader.TEMPLATE_SITEMAP_PATHS, ...detailLT, ...brandPaths]), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}

export const Route = createFileRoute('/sitemap-lt.xml')({
  server: { handlers: { GET: handler } },
})
