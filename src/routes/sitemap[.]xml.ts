import { createFileRoute } from '@tanstack/react-router'

const handler = async () => {
  const [{ env }, { buildSitemapIndex }] = await Promise.all([
    import('@/lib/env'),
    import('@/features/seo/seo'),
  ])
  return new Response(
    buildSitemapIndex(new URL(env.BETTER_AUTH_URL).origin, [
      'sitemap-pages.xml',
      'sitemap-es.xml',
      'sitemap-fr.xml',
      'sitemap-de.xml',
      'sitemap-it.xml',
      'sitemap-pt.xml',
      'sitemap-nl.xml',
      'sitemap-sv.xml',
      'sitemap-no.xml',
      'sitemap-pl.xml',
      'sitemap-da.xml',
      'sitemap-fi.xml',
      'sitemap-ru.xml',
      'sitemap-cs.xml',
      'sitemap-ar.xml',
      'sitemap-tr.xml',
      'sitemap-ro.xml',
      'sitemap-hu.xml',
      'sitemap-el.xml',
      'sitemap-th.xml',
      'sitemap-hr.xml',
      'sitemap-tl.xml',
      'sitemap-sk.xml',
      'sitemap-bg.xml',
      'sitemap-sl.xml',
      'sitemap-sr.xml',
      'sitemap-ja.xml',
      'sitemap-ko.xml',
      'sitemap-id.xml',
      'sitemap-he.xml',
      'sitemap-ms.xml',
      'sitemap-lt.xml',
      'sitemap-lv.xml',
      'sitemap-et.xml',
      'sitemap-products.xml',
      'sitemap-news.xml',
    ]),
    { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } },
  )
}

export const Route = createFileRoute('/sitemap.xml')({
  server: { handlers: { GET: handler } },
})