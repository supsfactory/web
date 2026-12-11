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
 * Greek is written in the Greek script, so detection is script-based (same
 * approach as the Thai suite): any Greek and Coptic block character marks
 * translated content.
 */
const GREEK_RE = /[\u0370-\u03FF\u1F00-\u1FFF]/

/** Wrong-script contamination: Cyrillic, Hebrew, Arabic, Thai, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isGreek(text: string): boolean {
  return GREEK_RE.test(text)
}

function pageSlugToElFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.el.yaml`)
}

test('el pages load Greek content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToElFile(slug))) continue
    const en = getContentPage(path)
    const el = getContentPage(path, 'el')
    if (!el) { failures.push(`${path}: no el page`); continue }
    if (JSON.stringify(el.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: el content identical to en (fallback)`)
      continue
    }
    if (!isGreek(JSON.stringify({ ...el.meta, ...el.content }))) {
      failures.push(`${path}: el content has no Greek text`)
    }
  }
  expect(failures).toEqual([])
})

test('el news posts load Greek titles', () => {
  const en = getNewsPosts('en')
  const el = getNewsPosts('el')
  const failures: string[] = []
  for (const post of el) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: el title fell back to en`)
      continue
    }
    if (!isGreek(post.title)) failures.push(`${post.slug}: title not Greek`)
  }
  expect(failures).toEqual([])
})

test('el products load Greek copy', () => {
  const en = getContentProducts('en')
  const el = getContentProducts('el')
  const failures: string[] = []
  for (const p of el) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isGreek(sample)) failures.push(`${p.slug}: product copy not Greek`)
  }
  expect(failures).toEqual([])
})

test('el technology articles load Greek copy', () => {
  const en = getTechArticles('en')
  const el = getTechArticles('el')
  const failures: string[] = []
  for (const a of el) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: el title fell back to en`); continue }
    if (!isGreek(a.title)) failures.push(`${a.slug}: title not Greek`)
  }
  expect(failures).toEqual([])
})

test('el case-use articles load Greek copy', () => {
  const en = getCaseUses('en')
  const el = getCaseUses('el')
  const failures: string[] = []
  for (const c of el) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: el title fell back to en`); continue }
    if (!isGreek(c.title)) failures.push(`${c.slug}: title not Greek`)
  }
  expect(failures).toEqual([])
})

test('el research topics load Greek copy', () => {
  const en = getResearchTopics('en')
  const el = getResearchTopics('el')
  const failures: string[] = []
  for (const r of el) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: el overlay fell back to en`)
      continue
    }
    if (!isGreek(r.readTime)) failures.push(`${r.slug}: readTime not Greek (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('el faqs load Greek questions', () => {
  const en = getSiteFaqs('en')
  const el = getSiteFaqs('el')
  if (en.length === 0 || el.length === 0) {
    expect(el.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, el.length); i++) {
    const enQ = en[i].q
    const elQ = el[i].q
    if (enQ === elQ) { failures.push(`faq #${i}: el question fell back to en`); continue }
    if (!isGreek(elQ)) failures.push(`faq #${i}: question not Greek`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .el counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const elName = name.replace(/(\.(yaml|mdx|md))$/, '.el$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${elName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertGreek(failures: string[], label: string, sample: string) {
  if (!isGreek(sample)) failures.push(`${label}: not Greek (${sample.slice(0, 60)})`)
}

test('el knowledge articles are Greek with en slug parity', () => {
  const en = knowledge.en
  const el = pick(knowledge, 'el')
  const failures: string[] = []
  expect(knowledge.el).toBeDefined()
  for (const a of en) {
    const f = el.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in el`); continue }
    assertGreek(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.el.metaTitle).toBeDefined()
  assertGreek(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.el.metaTitle)
  expect(failures).toEqual([])
})

test('el projects are Greek with en slug parity and invariant assets', () => {
  const en = projects.en
  const el = pick(projects, 'el')
  const failures: string[] = []
  expect(el.length).toBe(en.length)
  for (const p of en) {
    const f = el.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in el`); continue }
    assertGreek(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.el.metaTitle).toBeDefined()
  assertGreek(failures, 'projectsMeta.metaTitle', projectsMeta.el.metaTitle)
  expect(failures).toEqual([])
})

test('el series landing pages are Greek with en slug parity', () => {
  const en = seriesPages.en
  const el = pick(seriesPages, 'el')
  const failures: string[] = []
  expect(el.length).toBe(en.length)
  for (const s of en) {
    const f = el.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in el`); continue }
    assertGreek(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('el solution pages are Greek with en slug parity', () => {
  const en = solutionPages.en
  const el = pick(solutionPages, 'el')
  const failures: string[] = []
  expect(el.length).toBe(en.length)
  for (const s of en) {
    const f = el.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in el`); continue }
    assertGreek(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('el guides are Greek with en slug parity', () => {
  const en = localizedGuides('en')
  const el = localizedGuides('el')
  const failures: string[] = []
  expect(el.length).toBe(en.length)
  for (const g of en) {
    const f = el.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in el`); continue }
    assertGreek(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.el
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('el home & catalog content is Greek', () => {
  const failures: string[] = []
  assertGreek(failures, 'hero.title', `${pick(hero, 'el').titlePre} ${pick(hero, 'el').titleAccent} ${pick(hero, 'el').sub}`)
  assertGreek(failures, 'products.tagline', pick(products, 'el').title)
  const elItems = pick(products, 'el').items
  const enItems = products.en.items
  expect(elItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = elItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in el products`); continue }
    assertGreek(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertGreek(failures, 'series.title', `${pick(series, 'el').title} ${pick(series, 'el').items[0].title}`)
  assertGreek(failures, 'about.story', pick(about, 'el').story.join(' '))
  assertGreek(failures, 'solve.title', `${pick(solve, 'el').title} ${pick(solve, 'el').items[0].title}`)
  assertGreek(failures, 'faq', `${pick(faq, 'el').title} ${pick(faq, 'el').items[0].q}`)
  expect(failures).toEqual([])
})

test('el procurement profiles are Greek with en key parity', () => {
  const en = procurementProfiles.en
  const el = procurementProfiles.el
  const failures: string[] = []
  expect(Object.keys(el).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = el[slug]
    if (!f) { failures.push(`${slug}: missing in el`); continue }
    assertGreek(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('el procurement MOQ/lead-time rows embed Greek facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.el)) {
    assertGreek(failures, `${slug}.moq`, f.moq)
    assertGreek(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Greek shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const elAll = Object.values(FACTS_LOCALE.el).flat().join(' ') + Object.values(FACTS_LOCALE.el.moq).join(' ')
  expect(elAll).toMatch(/ημέρ|ώρ|μονάδ/)
  expect(elAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(elAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('el product-page customization & OEM application sections are Greek', () => {
  expect(CUSTOMIZATION_OPTIONS.el).toBeDefined()
  expect(OEM_APPLICATIONS.el).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.el.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.el.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertGreek(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.el[i].title + ' ' + CUSTOMIZATION_OPTIONS.el[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertGreek(failures, `oem-application #${i}`, OEM_APPLICATIONS.el[i].title + ' ' + OEM_APPLICATIONS.el[i].body)
  }
  expect(failures).toEqual([])
})

test('el product FAQ pool is Greek (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.el.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.el[i].q} ${PRODUCT_FAQ_POOL.el[i].a}`
    assertGreek(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.el[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
