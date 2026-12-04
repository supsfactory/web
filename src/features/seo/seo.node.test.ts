import { test, expect } from 'vitest'
import { buildRobots, buildSitemap, buildLocaleSitemap, buildSitemapIndex, localeHead, CONTENT_SITEMAP_LOCALES } from '@/features/seo/seo'
import { localizePath, type Locale } from '@/features/i18n/locale'

const origin = 'https://app.example.com'

test('localizePath: en no prefix, es prefixed', () => {
  expect(localizePath('en', '/')).toBe('/')
  expect(localizePath('es', '/')).toBe('/es')
  expect(localizePath('en', '/products')).toBe('/products')
  expect(localizePath('es', '/products')).toBe('/es/products')
})

test('robots disallows app/admin/api/docs + allows AI crawlers explicitly', () => {
  const r = buildRobots(origin)
  expect(r).toContain('Disallow: /*/app')
  expect(r).toContain('Disallow: /app')
  expect(r).toContain('Disallow: /*/admin')
  expect(r).toContain('Disallow: /api')
  expect(r).toContain('Disallow: /docs')
  expect(r).toContain('Disallow: /waitlist')
  expect(r).toContain('Disallow: /changelog')
  expect(r).toContain(`Sitemap: ${origin}/sitemap.xml`)
  // GEO: explicit allow groups for AI crawlers (checklist P0-1)
  expect(r).toContain('Content-Signal: search=yes, ai-input=yes, ai-train=no, use=reference')
  for (const agent of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'CCBot']) {
    expect(r).toContain(`User-agent: ${agent}\nAllow: /`)
  }
  // exactly one wildcard group
  expect(r.match(/^User-agent: \*/gm)).toHaveLength(1)
})

test('locale sitemap: single locale + lastmod + hreflang', () => {
  const xml = buildLocaleSitemap(origin, 'en', [{ path: '/factory', lastmod: '2026-06-01' }])
  expect(xml).toContain(`<loc>${origin}/factory</loc>`)
  expect(xml).toContain('<lastmod>2026-06-01</lastmod>')
  expect(xml).toContain('hreflang="es-ES"')
  expect(xml).toContain(`href="${origin}/es/factory"`)
  expect(xml).toContain('hreflang="fr-FR"')
  expect(xml).toContain(`href="${origin}/fr/factory"`)
  expect(xml).not.toContain(`<loc>${origin}/es/factory</loc>`)
})

test('fr locale sitemap: /fr URLs + cross-links to en/es', () => {
  const xml = buildLocaleSitemap(origin, 'fr', [{ path: '/oem-sup-moq', lastmod: '2026-08-20' }])
  expect(xml).toContain(`<loc>${origin}/fr/oem-sup-moq</loc>`)
  expect(xml).toContain('hreflang="en-US"')
  expect(xml).toContain('hreflang="es-ES"')
  expect(xml).toContain('hreflang="fr-FR"')
})

test('sitemap single entries emit fr alternate when the fr flag is set', () => {
  const xml = buildSitemap(origin, [{ loc: '/oem-sup-moq', es: true, fr: true }], { locale: 'none' })
  expect(xml).toContain(`<loc>${origin}/oem-sup-moq</loc>`)
  expect(xml).toContain(`href="${origin}/es/oem-sup-moq"`)
  expect(xml).toContain(`href="${origin}/fr/oem-sup-moq"`)
  expect(xml).toContain('hreflang="x-default"')
})

test('ar locale sitemap: /ar URLs + cross-links to en', () => {
  const xml = buildLocaleSitemap(origin, 'ar', [{ path: '/factory' }])
  expect(xml).toContain(`<loc>${origin}/ar/factory</loc>`)
  expect(xml).toContain('hreflang="en-US"')
  expect(xml).toContain('hreflang="ar-SA"')
  expect(xml).toContain(`href="${origin}/ar/factory"`)
})

test('sitemap index aggregates per-section files', () => {
  const xml = buildSitemapIndex(origin, ['sitemap-pages.xml', 'sitemap-es.xml', 'sitemap-ar.xml'])
  expect(xml).toContain('<sitemapindex')
  expect(xml).toContain(`<loc>${origin}/sitemap-pages.xml</loc>`)
  expect(xml).toContain(`<loc>${origin}/sitemap-es.xml</loc>`)
  expect(xml).toContain(`<loc>${origin}/sitemap-ar.xml</loc>`)
})

test('sitemap lists both locales of public pages with hreflang', () => {
  const xml = buildSitemap(origin)
  expect(xml).toContain('<urlset')
  expect(xml).toContain(`<loc>${origin}/</loc>`)
  expect(xml).toContain(`<loc>${origin}/es</loc>`)
  expect(xml).toContain(`<loc>${origin}/solutions</loc>`)
  expect(xml).toContain(`<loc>${origin}/es/solutions</loc>`)
  expect(xml).toContain(`<loc>${origin}/contact</loc>`)
  expect(xml).toContain(`<loc>${origin}/es/contact</loc>`)
  expect(xml).toContain(`<loc>${origin}/product-development</loc>`)
  expect(xml).toContain(`<loc>${origin}/es/product-development</loc>`)
  expect(xml).toContain('hreflang="en-US"')
  expect(xml).toContain('hreflang="es-ES"')
  expect(xml).toContain('hreflang="x-default"')
  expect(xml).toContain(`<loc>${origin}/products</loc>`)
  expect(xml).toContain(`<loc>${origin}/es/products</loc>`)
  expect(xml).toContain(`<loc>${origin}/solutions/school-sup</loc>`)
  expect(xml).toContain(`<loc>${origin}/es/solutions/school-sup</loc>`)
  expect(xml).not.toContain(`<loc>${origin}/custom-sup-manufacturing</loc>`)
  expect(xml).not.toContain(`<loc>${origin}/sup-for-resorts</loc>`)
  expect(xml).not.toContain(`<loc>${origin}/solutions/custom-sup</loc>`)
})

test('sitemap includes single-locale docs paths without hreflang alternates', () => {
  const xml = buildSitemap(origin, ['/docs', '/docs/install'])
  // exact <url> block match — alternates would sit between </loc> and </url>
  expect(xml).toContain(`<url><loc>${origin}/docs</loc></url>`)
  expect(xml).toContain(`<url><loc>${origin}/docs/install</loc></url>`)
  // no es-prefixed docs URL, and no alternate hreflang for docs
  expect(xml).not.toContain(`${origin}/es/docs`)
})

test('localeHead: canonical + hreflang alternates + og', () => {
  const head = localeHead({ origin, locale: 'es', path: '/products', title: 'T', description: 'D' })
  expect(head.links.find((l) => l.rel === 'canonical')?.href).toBe(`${origin}/es/products`)
  // `hrefLang` is the React prop spelling; the rendered attribute is `hreflang`.
  expect(head.links.some((l) => l.rel === 'alternate' && l.hrefLang === 'en-US' && l.href === `${origin}/products`)).toBe(true)
  expect(head.links.some((l) => l.rel === 'alternate' && l.hrefLang === 'es-ES' && l.href === `${origin}/es/products`)).toBe(true)
  expect(head.links.some((l) => l.hrefLang === 'x-default')).toBe(true)
  expect(head.meta.some((m) => m.title === 'T')).toBe(true)
  expect(head.meta.some((m) => m.property === 'og:url' && m.content === `${origin}/es/products`)).toBe(true)
})

test('localeHead: alternateLocales restricts the hreflang set (content pages never over-claim)', () => {
  // Content pages ship 17 locales (no ar); translated twins must mirror the
  // real translation set instead of the full 18-locale template grid.
  const alternateLocales: Locale[] = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'sv', 'no', 'pl', 'da', 'fi', 'ru', 'cs', 'tr', 'ro', 'hu']
  const head = localeHead({ origin, locale: 'es', path: '/fishing', title: 'T', description: 'D', alternateLocales })
  const alternates = head.links.filter((l) => l.rel === 'alternate' && l.hrefLang !== 'x-default')
  expect(alternates).toHaveLength(alternateLocales.length)
  expect(head.links.some((l) => l.hrefLang === 'ar-SA')).toBe(false)
  expect(head.links.some((l) => l.hrefLang === 'hu-HU' && l.href === `${origin}/hu/fishing`)).toBe(true)
  expect(head.links.some((l) => l.hrefLang === 'x-default' && l.href === `${origin}/fishing`)).toBe(true)
})

test('buildSitemap: entry.alternateLocales replaces the per-locale flags', () => {
  const xml = buildSitemap(origin, [
    { loc: '/fishing', lastmod: '2026-06-01', es: true, alternateLocales: CONTENT_SITEMAP_LOCALES },
  ], { locale: 'none' })
  // exactly the content set + x-default; no ar alternate, legacy es flag ignored
  const altCount = (xml.match(/<xhtml:link /g) ?? []).length
  expect(altCount).toBe(CONTENT_SITEMAP_LOCALES.length + 1)
  expect(xml).not.toContain('ar-SA')
  expect(xml).toContain(`hreflang="hu-HU" href="${origin}/hu/fishing"`)
  expect(xml).toContain(`hreflang="x-default" href="${origin}/fishing"`)
})

test('buildLocaleSitemap: entry.alternateLocales restricts the grid', () => {
  const xml = buildLocaleSitemap(origin, 'es', [
    { path: '/fishing', alternateLocales: CONTENT_SITEMAP_LOCALES },
  ])
  expect(xml).toContain(`<loc>${origin}/es/fishing</loc>`)
  expect(xml).not.toContain('ar-SA')
  expect(xml).toContain(`hreflang="en-US" href="${origin}/fishing"`)
  expect(xml).toContain(`hreflang="x-default" href="${origin}/fishing"`)
  const altCount = (xml.match(/<xhtml:link /g) ?? []).length
  expect(altCount).toBe(CONTENT_SITEMAP_LOCALES.length + 1)
})

test('buildSitemap: bilingualPaths replaces the default bilingual grid', () => {
  const xml = buildSitemap(origin, [{ loc: '/fishing', alternateLocales: CONTENT_SITEMAP_LOCALES }], {
    locale: 'en',
    bilingualPaths: [{ path: '/solutions', lastmod: '2026-06-20' }],
  })
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  expect(locs).toEqual([`${origin}/solutions`, `${origin}/fishing`])
  // default PUBLIC_PATHS entries must not leak in
  expect(xml).not.toContain(`<loc>${origin}/gallery</loc>`)
})

test('buildSitemap: single entries colliding with the bilingual grid are dropped', () => {
  const xml = buildSitemap(origin, [{ loc: '/solutions' }, { loc: '/docs' }], {
    locale: 'en',
    bilingualPaths: [{ path: '/solutions', lastmod: '2026-06-20' }],
  })
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  expect(locs).toEqual([`${origin}/solutions`, `${origin}/docs`])
})

test('buildSitemap: duplicate single-locale locs are emitted once', () => {
  const xml = buildSitemap(origin, [{ loc: '/fishing' }, { loc: '/fishing' }], { locale: 'none' })
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  expect(locs).toEqual([`${origin}/fishing`])
})

test('buildLocaleSitemap: duplicate entry paths are emitted once (first wins)', () => {
  const xml = buildLocaleSitemap(origin, 'es', [
    { path: '/fishing', alternateLocales: CONTENT_SITEMAP_LOCALES },
    { path: '/fishing' },
  ])
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  expect(locs).toEqual([`${origin}/es/fishing`])
  // the restricted-grid copy won — no full-grid ar claim
  expect(xml).not.toContain('ar-SA')
})
