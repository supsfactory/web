import { test, expect } from 'vitest'
import {
  CONTENT_COLLECTIONS,
  getCollection,
  parseContentPath,
  isValidNewFilename,
  newFilePath,
} from '@/features/content-admin/collections'

/* ── registry shape ── */

test('collections: registry covers every editable collection', () => {
  expect(CONTENT_COLLECTIONS.map((c) => c.id)).toEqual([
    'site', 'pages', 'products', 'news', 'technology', 'case-use',
  ])
  for (const c of CONTENT_COLLECTIONS) {
    expect(c.dir.startsWith('src/content/site/'), `${c.id} dir must live under the content root`).toBe(true)
  }
})

test('collections: getCollection resolves ids and rejects unknowns', () => {
  expect(getCollection('pages')?.ext).toBe('.yaml')
  expect(getCollection('nope')).toBeUndefined()
})

/* ── path whitelist ── */

test('collections: valid paths parse for every collection', () => {
  const cases: Array<[string, string | undefined, string]> = [
    ['src/content/site/site/hero.yaml', undefined, 'yaml'],
    ['src/content/site/site/faqs.es.yaml', 'es', 'yaml'],
    ['src/content/site/pages/solutions-distributors.yaml', undefined, 'yaml'],
    ['src/content/site/pages/about-identity.de.yaml', 'de', 'yaml'],
    ['src/content/site/products/conveyor-ovens.mdx', undefined, 'frontmatter'],
    ['src/content/site/products/x.fr.mdx', 'fr', 'frontmatter'],
    ['src/content/site/news/post-2026.mdx', undefined, 'frontmatter'],
    ['src/content/site/news/post-2026.ar.mdx', 'ar', 'frontmatter'],
    ['src/content/site/technology/air-deck-floor.md', undefined, 'frontmatter'],
    ['src/content/site/technology/air-deck-floor.tr.md', 'tr', 'frontmatter'],
    ['src/content/site/case-use/resort-fleet.md', undefined, 'frontmatter'],
    ['src/content/site/case-use/resort-fleet.hu.md', 'hu', 'frontmatter'],
  ]
  for (const [path, locale, format] of cases) {
    const parsed = parseContentPath(path)
    expect(parsed, `expected "${path}" to be editable`).toBeTruthy()
    expect(parsed?.locale, `${path} locale`).toBe(locale)
    expect(parsed?.collection.format, `${path} format`).toBe(format)
  }
})

test('collections: reject paths outside the whitelist', () => {
  const bad = [
    '', 'src/content/site/pages/hero.yaml/extra',
    'src/content/site/pages/../pages/hero.yaml',
    'src/content/site/pages\\hero.yaml',
    '/src/content/site/pages/hero.yaml',
    './src/content/site/pages/hero.yaml',
    'src/app/main.tsx',
    'src/content/site/pages/hero.json',
    'src/content/site/pages/hero.mdx',
    'src/content/site/products/hero.yaml',
    'src/content/site/unknown/hero.yaml',
    'src/content/site/pages/sub/hero.yaml',
    'src/content/site/pages/HERO.yaml',
    'src/content/site/pages/hero..yaml',
    'src/content/site/pages/.hidden.yaml',
    'src/content/site/pages/hero.xx.yaml',
    'src/content/site/pages/hero.yaml.bak',
  ]
  for (const path of bad) {
    expect(parseContentPath(path), `"${path}" must not be editable`).toBeUndefined()
  }
})

/* ── new file creation ── */

test('collections: new filename validation matches the path whitelist', () => {
  const pages = getCollection('pages')!
  expect(isValidNewFilename(pages, 'fresh-page.yaml')).toBe(true)
  expect(isValidNewFilename(pages, 'fresh-page.es.yaml')).toBe(true)
  expect(isValidNewFilename(pages, 'fresh-page.mdx')).toBe(false)
  expect(isValidNewFilename(pages, '../escape.yaml')).toBe(false)
  expect(isValidNewFilename(pages, 'UPPER.yaml')).toBe(false)
  expect(isValidNewFilename(pages, '.env.yaml')).toBe(false)
  expect(isValidNewFilename(pages, '')).toBe(false)
  expect(newFilePath(pages, 'a.yaml')).toBe('src/content/site/pages/a.yaml')
})
