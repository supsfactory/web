import { createFileRoute } from '@tanstack/react-router'

// English marketing pages (hreflang-linked to the locale mirrors in
// sitemap-<locale>) plus static pages. The bilingual grid emits ONLY
// template pages (TEMPLATE_SITEMAP_PATHS); content-source entries (registry
// pages, guides, series, faq) come from the lists below with the real
// 17-locale translation set — content ships no ar, so its /ar URLs are
// noindexed EN duplicates the hreflang grid must not claim. Template pages,
// projects and knowledge DO ship ar and keep the full 18-locale grid.
//
// The content loader (YAML corpus), product pages and sitemap builders are
// server-only — loaded dynamically so they stay out of the client bundle.
const handler = async () => {
  const [{ env }, { buildSitemap, CONTENT_SITEMAP_LOCALES }, { EDGE_REDIRECTS }, loader, { GUIDES }, { projects }, { knowledge }, { seriesPages }, { locales }] =
    await Promise.all([
      import('@/lib/env'),
      import('@/features/seo/seo'),
      import('@/features/seo/edge-gate'),
      import('@/features/content/loader'),
      import('@/features/content/guide-content'),
      import('@/product/projects'),
      import('@/product/knowledge'),
      import('@/product/series-pages'),
      import('@/features/i18n/locale'),
    ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const livePages = loader
    .getContentPages()
    .filter((p: { path: string }) => !(p.path in EDGE_REDIRECTS))
    .map((p: { path: string; content: { seo?: { dateModified?: string } }; meta?: { dateModified?: string } }) => {
      const seo = p.content.seo as { dateModified?: string } | undefined
      return { loc: p.path, lastmod: p.meta?.dateModified ?? seo?.dateModified ?? '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES }
    })
  const staticPages = [
    ...GUIDES.map((g: { slug: string }) => ({ loc: `/guides/${g.slug}`, lastmod: '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES })),
    ...projects.en.map((p: { slug: string }) => ({ loc: `/projects/${p.slug}`, lastmod: '2026-08-15', alternateLocales: locales })),
    ...knowledge.en.map((a: { slug: string }) => ({ loc: `/knowledge/${a.slug}`, lastmod: '2026-08-07', alternateLocales: locales })),
    ...seriesPages.en.map((s: { slug: string }) => ({ loc: `/products/${s.slug}`, lastmod: '2026-08-15', alternateLocales: CONTENT_SITEMAP_LOCALES })),
    { loc: '/evidence/case-studies', lastmod: '2026-06-01', alternateLocales: locales },
    { loc: '/faq', lastmod: '2026-06-01', alternateLocales: CONTENT_SITEMAP_LOCALES },
    { loc: '/terms', lastmod: '2026-08-15', alternateLocales: locales },
    { loc: '/privacy', lastmod: '2026-08-15', alternateLocales: locales },
  ]
  return new Response(buildSitemap(origin, [...livePages, ...staticPages], { locale: 'en', bilingualPaths: loader.TEMPLATE_SITEMAP_PATHS }), {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}

export const Route = createFileRoute('/sitemap-pages.xml')({
  server: { handlers: { GET: handler } },
})
