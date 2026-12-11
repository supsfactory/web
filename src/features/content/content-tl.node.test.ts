import { test, expect } from 'vitest'
import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  getContentPage,
  getNewsPosts,
  getContentProducts,
  getTechArticles,
  getCaseUses,
  getResearchTopics,
  getSiteFaqs,
  getPublicPaths,
} from '@/features/content/loader'
import { pick, hero, products, series, faq, about, solve } from '@/product/content'
import { CUSTOMIZATION_OPTIONS, OEM_APPLICATIONS } from '@/product/ai-content'
import { knowledge, knowledgeMeta } from '@/product/knowledge'
import { projects, projectsMeta } from '@/product/projects'
import { seriesPages } from '@/product/series-pages'
import { solutionPages } from '@/product/solution-pages'
import { localizedGuides, GUIDE_CARDS } from '@/product/guide-content'
import { procurementProfiles } from '@/product/procurement'
import { FACTS_LOCALE } from '@/product/facts'
import { PRODUCT_FAQ_POOL } from './product-faq-pool'

const contentRoot = resolve(process.cwd(), 'src/content/site')

/**
 * Filipino markers: Filipino uses the Latin script like English, so detect
 * high-frequency Filipino function words plus domain vocabulary that never
 * appears in English copy (same approach as the German/Indonesian suites).
 */
const FILIPINO_RE =
  /\b(ang|ng|sa|mga|na|ay|para|nang|dahil|kaya|kapag|habang|tungkol|kung|niya|namin|amin|inyo|kami|ikaw|mo|ako|hindi|pwede|maaari|dapat|ginawa|gagawin|bawat|lahat|ilang|marami|ngayon|araw|taon|oras|minuto|minutong|buwan|linggo|pabrika|tagagawa|kalidad|presyo|halaga|katalogo|produksyon|paggawa|pagsusuri|sertipikasyon|garantiya|gabay|balita|teknolohiya|kaalaman|pagsasanay|negosyo|kita|kliyente|padala|ipadala|ginamit|gagamitin|kailangan|kinakailangan|nagbibigay|ginagawa|nakatuon|paraan|sistema|kopya|sagot|tanong|proyekto|pagtuklas|paglalarawan|nakasulat|sumusunod|katulad|tulad|kahit|lamang|malaki|maliit|bagong|lumang|tahanan|kagamitan|kasangkapan|sisidlan|lagay|takbo|bigat|haba|lapad)\b/i

/** Wrong-script contamination: Greek, Hebrew, Cyrillic, Arabic, Thai, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isFilipino(text: string): boolean {
  return FILIPINO_RE.test(text)
}

function pageSlugToTlFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.tl.yaml`)
}

test('tl pages load Filipino content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToTlFile(slug))) continue
    const en = getContentPage(path)
    const tl = getContentPage(path, 'tl')
    if (!tl) { failures.push(`${path}: no tl page`); continue }
    if (JSON.stringify(tl.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: tl content identical to en (fallback)`)
      continue
    }
    if (!isFilipino(JSON.stringify({ ...tl.meta, ...tl.content }))) {
      failures.push(`${path}: tl content has no Filipino text`)
    }
  }
  expect(failures).toEqual([])
})

test('tl news posts load Filipino titles', () => {
  const en = getNewsPosts('en')
  const tl = getNewsPosts('tl')
  const failures: string[] = []
  for (const post of tl) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: tl title fell back to en`)
      continue
    }
    if (!isFilipino(post.title)) failures.push(`${post.slug}: title not Filipino`)
  }
  expect(failures).toEqual([])
})

test('tl products load Filipino copy', () => {
  const en = getContentProducts('en')
  const tl = getContentProducts('tl')
  const failures: string[] = []
  for (const p of tl) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isFilipino(sample)) failures.push(`${p.slug}: product copy not Filipino`)
  }
  expect(failures).toEqual([])
})

test('tl technology articles load Filipino copy', () => {
  const en = getTechArticles('en')
  const tl = getTechArticles('tl')
  const failures: string[] = []
  for (const a of tl) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: tl title fell back to en`); continue }
    if (!isFilipino(a.title)) failures.push(`${a.slug}: title not Filipino`)
  }
  expect(failures).toEqual([])
})

test('tl case-use articles load Filipino copy', () => {
  const en = getCaseUses('en')
  const tl = getCaseUses('tl')
  const failures: string[] = []
  for (const c of tl) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: tl title fell back to en`); continue }
    if (!isFilipino(c.title)) failures.push(`${c.slug}: title not Filipino`)
  }
  expect(failures).toEqual([])
})

test('tl research topics load Filipino copy', () => {
  const en = getResearchTopics('en')
  const tl = getResearchTopics('tl')
  const failures: string[] = []
  for (const r of tl) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: tl overlay fell back to en`)
      continue
    }
    if (!isFilipino(r.readTime)) failures.push(`${r.slug}: readTime not Filipino (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('tl faqs load Filipino questions', () => {
  const en = getSiteFaqs('en')
  const tl = getSiteFaqs('tl')
  if (en.length === 0 || tl.length === 0) {
    expect(tl.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, tl.length); i++) {
    const enQ = en[i].q
    const tlQ = tl[i].q
    if (enQ === tlQ) { failures.push(`faq #${i}: tl question fell back to en`); continue }
    if (!isFilipino(tlQ)) failures.push(`faq #${i}: question not Filipino`)
  }
  expect(failures).toEqual([])
})

test('every en content file has a .tl counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const tlName = name.replace(/(\.(yaml|mdx|md))$/, '.tl$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${tlName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertFilipino(failures: string[], label: string, sample: string) {
  if (!isFilipino(sample)) failures.push(`${label}: not Filipino (${sample.slice(0, 60)})`)
}

test('tl knowledge articles are Filipino with en slug parity', () => {
  const en = knowledge.en
  const tl = pick(knowledge, 'tl')
  const failures: string[] = []
  expect(knowledge.tl).toBeDefined()
  for (const a of en) {
    const f = tl.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in tl`); continue }
    assertFilipino(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.tl.metaTitle).toBeDefined()
  assertFilipino(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.tl.metaTitle)
  expect(failures).toEqual([])
})

test('tl projects are Filipino with en slug parity and invariant assets', () => {
  const en = projects.en
  const tl = pick(projects, 'tl')
  const failures: string[] = []
  expect(tl.length).toBe(en.length)
  for (const p of en) {
    const f = tl.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in tl`); continue }
    assertFilipino(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.tl.metaTitle).toBeDefined()
  assertFilipino(failures, 'projectsMeta.metaTitle', projectsMeta.tl.metaTitle)
  expect(failures).toEqual([])
})

test('tl series landing pages are Filipino with en slug parity', () => {
  const en = seriesPages.en
  const tl = pick(seriesPages, 'tl')
  const failures: string[] = []
  expect(tl.length).toBe(en.length)
  for (const s of en) {
    const f = tl.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in tl`); continue }
    assertFilipino(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('tl solution pages are Filipino with en slug parity', () => {
  const en = solutionPages.en
  const tl = pick(solutionPages, 'tl')
  const failures: string[] = []
  expect(tl.length).toBe(en.length)
  for (const s of en) {
    const f = tl.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in tl`); continue }
    assertFilipino(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('tl guides are Filipino with en slug parity', () => {
  const en = localizedGuides('en')
  const tl = localizedGuides('tl')
  const failures: string[] = []
  expect(tl.length).toBe(en.length)
  for (const g of en) {
    const f = tl.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in tl`); continue }
    assertFilipino(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.tl
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('tl home & catalog content is Filipino', () => {
  const failures: string[] = []
  assertFilipino(failures, 'hero.title', `${pick(hero, 'tl').titlePre} ${pick(hero, 'tl').titleAccent} ${pick(hero, 'tl').sub}`)
  assertFilipino(failures, 'products.tagline', pick(products, 'tl').title)
  const tlItems = pick(products, 'tl').items
  const enItems = products.en.items
  expect(tlItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = tlItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in tl products`); continue }
    assertFilipino(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertFilipino(failures, 'series.title', `${pick(series, 'tl').title} ${pick(series, 'tl').items[0].title}`)
  assertFilipino(failures, 'about.story', pick(about, 'tl').story.join(' '))
  assertFilipino(failures, 'solve.title', `${pick(solve, 'tl').title} ${pick(solve, 'tl').items[0].title}`)
  assertFilipino(failures, 'faq', `${pick(faq, 'tl').title} ${pick(faq, 'tl').items[0].q}`)
  expect(failures).toEqual([])
})

test('tl procurement profiles are Filipino with en key parity', () => {
  const en = procurementProfiles.en
  const tl = procurementProfiles.tl
  const failures: string[] = []
  expect(Object.keys(tl).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = tl[slug]
    if (!f) { failures.push(`${slug}: missing in tl`); continue }
    assertFilipino(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('tl procurement MOQ/lead-time rows embed Filipino facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.tl)) {
    assertFilipino(failures, `${slug}.moq`, f.moq)
    assertFilipino(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Filipino shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const tlAll = Object.values(FACTS_LOCALE.tl).flat().join(' ') + Object.values(FACTS_LOCALE.tl.moq).join(' ')
  expect(tlAll).toMatch(/araw|oras|unit/)
  expect(tlAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(tlAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('tl product-page customization & OEM application sections are Filipino', () => {
  expect(CUSTOMIZATION_OPTIONS.tl).toBeDefined()
  expect(OEM_APPLICATIONS.tl).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.tl.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.tl.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertFilipino(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.tl[i].title + ' ' + CUSTOMIZATION_OPTIONS.tl[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertFilipino(failures, `oem-application #${i}`, OEM_APPLICATIONS.tl[i].title + ' ' + OEM_APPLICATIONS.tl[i].body)
  }
  expect(failures).toEqual([])
})

test('tl product FAQ pool is Filipino (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.tl.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.tl[i].q} ${PRODUCT_FAQ_POOL.tl[i].a}`
    assertFilipino(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.tl[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
