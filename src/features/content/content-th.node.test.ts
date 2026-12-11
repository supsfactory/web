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
 * Thai markers: Thai uses its own script, so detecting Thai code points is
 * sufficient (same approach as the ja/ko test suites).
 */
const THAI_RE = /[\u0E00-\u0E7F]/

/** Wrong-script contamination: Greek, Hebrew, Cyrillic, Arabic, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isThai(text: string): boolean {
  return THAI_RE.test(text)
}

function pageSlugToThFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.th.yaml`)
}

test('th pages load Thai content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToThFile(slug))) continue
    const en = getContentPage(path)
    const th = getContentPage(path, 'th')
    if (!th) { failures.push(`${path}: no th page`); continue }
    if (JSON.stringify(th.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: th content identical to en (fallback)`)
      continue
    }
    if (!isThai(JSON.stringify({ ...th.meta, ...th.content }))) {
      failures.push(`${path}: th content has no Thai text`)
    }
  }
  expect(failures).toEqual([])
})

test('th news posts load Thai titles', () => {
  const en = getNewsPosts('en')
  const th = getNewsPosts('th')
  const failures: string[] = []
  for (const post of th) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: th title fell back to en`)
      continue
    }
    if (!isThai(post.title)) failures.push(`${post.slug}: title not Thai`)
  }
  expect(failures).toEqual([])
})

test('th products load Thai copy', () => {
  const en = getContentProducts('en')
  const th = getContentProducts('th')
  const failures: string[] = []
  for (const p of th) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isThai(sample)) failures.push(`${p.slug}: product copy not Thai`)
  }
  expect(failures).toEqual([])
})

test('th technology articles load Thai copy', () => {
  const en = getTechArticles('en')
  const th = getTechArticles('th')
  const failures: string[] = []
  for (const a of th) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: th title fell back to en`); continue }
    if (!isThai(a.title)) failures.push(`${a.slug}: title not Thai`)
  }
  expect(failures).toEqual([])
})

test('th case-use articles load Thai copy', () => {
  const en = getCaseUses('en')
  const th = getCaseUses('th')
  const failures: string[] = []
  for (const c of th) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: th title fell back to en`); continue }
    if (!isThai(c.title)) failures.push(`${c.slug}: title not Thai`)
  }
  expect(failures).toEqual([])
})

test('th research topics load Thai copy', () => {
  const en = getResearchTopics('en')
  const th = getResearchTopics('th')
  const failures: string[] = []
  for (const r of th) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: th overlay fell back to en`)
      continue
    }
    if (!isThai(r.readTime)) failures.push(`${r.slug}: readTime not Thai (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('th faqs load Thai questions', () => {
  const en = getSiteFaqs('en')
  const th = getSiteFaqs('th')
  if (en.length === 0 || th.length === 0) {
    expect(th.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, th.length); i++) {
    const enQ = en[i].q
    const thQ = th[i].q
    if (enQ === thQ) { failures.push(`faq #${i}: th question fell back to en`); continue }
    if (!isThai(thQ)) failures.push(`faq #${i}: question not Thai`)
  }
  expect(failures).toEqual([])
})

test('every en content file has a .th counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const thName = name.replace(/(\.(yaml|mdx|md))$/, '.th$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${thName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertThai(failures: string[], label: string, sample: string) {
  if (!isThai(sample)) failures.push(`${label}: not Thai (${sample.slice(0, 60)})`)
}

test('th knowledge articles are Thai with en slug parity', () => {
  const en = knowledge.en
  const th = pick(knowledge, 'th')
  const failures: string[] = []
  expect(knowledge.th).toBeDefined()
  for (const a of en) {
    const f = th.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in th`); continue }
    assertThai(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.th.metaTitle).toBeDefined()
  assertThai(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.th.metaTitle)
  expect(failures).toEqual([])
})

test('th projects are Thai with en slug parity and invariant assets', () => {
  const en = projects.en
  const th = pick(projects, 'th')
  const failures: string[] = []
  expect(th.length).toBe(en.length)
  for (const p of en) {
    const f = th.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in th`); continue }
    assertThai(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.th.metaTitle).toBeDefined()
  assertThai(failures, 'projectsMeta.metaTitle', projectsMeta.th.metaTitle)
  expect(failures).toEqual([])
})

test('th series landing pages are Thai with en slug parity', () => {
  const en = seriesPages.en
  const th = pick(seriesPages, 'th')
  const failures: string[] = []
  expect(th.length).toBe(en.length)
  for (const s of en) {
    const f = th.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in th`); continue }
    assertThai(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('th solution pages are Thai with en slug parity', () => {
  const en = solutionPages.en
  const th = pick(solutionPages, 'th')
  const failures: string[] = []
  expect(th.length).toBe(en.length)
  for (const s of en) {
    const f = th.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in th`); continue }
    assertThai(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('th guides are Thai with en slug parity', () => {
  const en = localizedGuides('en')
  const th = localizedGuides('th')
  const failures: string[] = []
  expect(th.length).toBe(en.length)
  for (const g of en) {
    const f = th.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in th`); continue }
    assertThai(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.th
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('th home & catalog content is Thai', () => {
  const failures: string[] = []
  assertThai(failures, 'hero.title', `${pick(hero, 'th').titlePre} ${pick(hero, 'th').titleAccent} ${pick(hero, 'th').sub}`)
  assertThai(failures, 'products.tagline', pick(products, 'th').title)
  const thItems = pick(products, 'th').items
  const enItems = products.en.items
  expect(thItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = thItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in th products`); continue }
    assertThai(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertThai(failures, 'series.title', `${pick(series, 'th').title} ${pick(series, 'th').items[0].title}`)
  assertThai(failures, 'about.story', pick(about, 'th').story.join(' '))
  assertThai(failures, 'solve.title', `${pick(solve, 'th').title} ${pick(solve, 'th').items[0].title}`)
  assertThai(failures, 'faq', `${pick(faq, 'th').title} ${pick(faq, 'th').items[0].q}`)
  expect(failures).toEqual([])
})

test('th procurement profiles are Thai with en key parity', () => {
  const en = procurementProfiles.en
  const th = procurementProfiles.th
  const failures: string[] = []
  expect(Object.keys(th).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = th[slug]
    if (!f) { failures.push(`${slug}: missing in th`); continue }
    assertThai(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('th procurement MOQ/lead-time rows embed Thai facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.th)) {
    assertThai(failures, `${slug}.moq`, f.moq)
    assertThai(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Thai shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const thAll = Object.values(FACTS_LOCALE.th).flat().join(' ') + Object.values(FACTS_LOCALE.th.moq).join(' ')
  expect(thAll).toMatch(/วัน|ชั่วโมง|ลำ/)
  expect(thAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bunits\b/)
  expect(thAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('th product-page customization & OEM application sections are Thai', () => {
  expect(CUSTOMIZATION_OPTIONS.th).toBeDefined()
  expect(OEM_APPLICATIONS.th).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.th.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.th.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertThai(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.th[i].title + ' ' + CUSTOMIZATION_OPTIONS.th[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertThai(failures, `oem-application #${i}`, OEM_APPLICATIONS.th[i].title + ' ' + OEM_APPLICATIONS.th[i].body)
  }
  expect(failures).toEqual([])
})

test('th product FAQ pool is Thai (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.th.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.th[i].q} ${PRODUCT_FAQ_POOL.th[i].a}`
    assertThai(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.th[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
