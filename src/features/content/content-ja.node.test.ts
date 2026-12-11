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

/** Japanese markers: hiragana, katakana, or CJK ideographs. */
const JAPANESE_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/

/** Wrong-script contamination: Hangul, Cyrillic, Arabic, Thai. */
const FOREIGN_SCRIPT_RE = /[\uAC00-\uD7AF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F]/

function isJapanese(text: string): boolean {
  return JAPANESE_RE.test(text)
}

function pageSlugToJaFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.ja.yaml`)
}

test('ja pages load Japanese content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToJaFile(slug))) continue
    const en = getContentPage(path)
    const ja = getContentPage(path, 'ja')
    if (!ja) { failures.push(`${path}: no ja page`); continue }
    if (JSON.stringify(ja.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: ja content identical to en (fallback)`)
      continue
    }
    if (!isJapanese(JSON.stringify({ ...ja.meta, ...ja.content }))) {
      failures.push(`${path}: ja content has no Japanese text`)
    }
  }
  expect(failures).toEqual([])
})

test('ja news posts load Japanese titles', () => {
  const en = getNewsPosts('en')
  const ja = getNewsPosts('ja')
  const failures: string[] = []
  for (const post of ja) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: ja title fell back to en`)
      continue
    }
    if (!isJapanese(post.title)) failures.push(`${post.slug}: title not Japanese`)
  }
  expect(failures).toEqual([])
})

test('ja products load Japanese copy', () => {
  const en = getContentProducts('en')
  const ja = getContentProducts('ja')
  const failures: string[] = []
  for (const p of ja) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isJapanese(sample)) failures.push(`${p.slug}: product copy not Japanese`)
  }
  expect(failures).toEqual([])
})

test('ja technology articles load Japanese copy', () => {
  const en = getTechArticles('en')
  const ja = getTechArticles('ja')
  const failures: string[] = []
  for (const a of ja) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: ja title fell back to en`); continue }
    if (!isJapanese(a.title)) failures.push(`${a.slug}: title not Japanese`)
  }
  expect(failures).toEqual([])
})

test('ja case-use articles load Japanese copy', () => {
  const en = getCaseUses('en')
  const ja = getCaseUses('ja')
  const failures: string[] = []
  for (const c of ja) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: ja title fell back to en`); continue }
    if (!isJapanese(c.title)) failures.push(`${c.slug}: title not Japanese`)
  }
  expect(failures).toEqual([])
})

test('ja research topics load Japanese copy', () => {
  const en = getResearchTopics('en')
  const ja = getResearchTopics('ja')
  const failures: string[] = []
  for (const r of ja) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: ja overlay fell back to en`)
      continue
    }
    if (!isJapanese(r.readTime)) failures.push(`${r.slug}: readTime not Japanese (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('ja faqs load Japanese questions', () => {
  const en = getSiteFaqs('en')
  const ja = getSiteFaqs('ja')
  if (en.length === 0 || ja.length === 0) {
    expect(ja.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, ja.length); i++) {
    const enQ = en[i].q
    const jaQ = ja[i].q
    if (enQ === jaQ) { failures.push(`faq #${i}: ja question fell back to en`); continue }
    if (!isJapanese(jaQ)) failures.push(`faq #${i}: question not Japanese`)
  }
  expect(failures).toEqual([])
})

test('every en content file has a .ja counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const jaName = name.replace(/(\.(yaml|mdx|md))$/, '.ja$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${jaName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertJapanese(failures: string[], label: string, sample: string) {
  if (!isJapanese(sample)) failures.push(`${label}: not Japanese (${sample.slice(0, 60)})`)
}

test('ja knowledge articles are Japanese with en slug parity', () => {
  const en = knowledge.en
  const ja = pick(knowledge, 'ja')
  const failures: string[] = []
  expect(knowledge.ja).toBeDefined()
  for (const a of en) {
    const f = ja.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in ja`); continue }
    assertJapanese(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.ja.metaTitle).toBeDefined()
  assertJapanese(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.ja.metaTitle)
  expect(failures).toEqual([])
})

test('ja projects are Japanese with en slug parity and invariant assets', () => {
  const en = projects.en
  const ja = pick(projects, 'ja')
  const failures: string[] = []
  expect(ja.length).toBe(en.length)
  for (const p of en) {
    const f = ja.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in ja`); continue }
    assertJapanese(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.ja.metaTitle).toBeDefined()
  assertJapanese(failures, 'projectsMeta.metaTitle', projectsMeta.ja.metaTitle)
  expect(failures).toEqual([])
})

test('ja series landing pages are Japanese with en slug parity', () => {
  const en = seriesPages.en
  const ja = pick(seriesPages, 'ja')
  const failures: string[] = []
  expect(ja.length).toBe(en.length)
  for (const s of en) {
    const f = ja.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ja`); continue }
    assertJapanese(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ja solution pages are Japanese with en slug parity', () => {
  const en = solutionPages.en
  const ja = pick(solutionPages, 'ja')
  const failures: string[] = []
  expect(ja.length).toBe(en.length)
  for (const s of en) {
    const f = ja.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ja`); continue }
    assertJapanese(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ja guides are Japanese with en slug parity', () => {
  const en = localizedGuides('en')
  const ja = localizedGuides('ja')
  const failures: string[] = []
  expect(ja.length).toBe(en.length)
  for (const g of en) {
    const f = ja.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in ja`); continue }
    assertJapanese(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.ja
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('ja home & catalog content is Japanese', () => {
  const failures: string[] = []
  assertJapanese(failures, 'hero.title', `${pick(hero, 'ja').titlePre} ${pick(hero, 'ja').titleAccent} ${pick(hero, 'ja').sub}`)
  assertJapanese(failures, 'products.tagline', pick(products, 'ja').title)
  const jaItems = pick(products, 'ja').items
  const enItems = products.en.items
  expect(jaItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = jaItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in ja products`); continue }
    assertJapanese(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertJapanese(failures, 'series.title', `${pick(series, 'ja').title} ${pick(series, 'ja').items[0].title}`)
  assertJapanese(failures, 'about.story', pick(about, 'ja').story.join(' '))
  assertJapanese(failures, 'solve.title', `${pick(solve, 'ja').title} ${pick(solve, 'ja').items[0].title}`)
  assertJapanese(failures, 'faq', `${pick(faq, 'ja').title} ${pick(faq, 'ja').items[0].q}`)
  expect(failures).toEqual([])
})

test('ja procurement profiles are Japanese with en key parity', () => {
  const en = procurementProfiles.en
  const ja = procurementProfiles.ja
  const failures: string[] = []
  expect(Object.keys(ja).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = ja[slug]
    if (!f) { failures.push(`${slug}: missing in ja`); continue }
    assertJapanese(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('ja procurement MOQ/lead-time rows embed Japanese facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.ja)) {
    assertJapanese(failures, `${slug}.moq`, f.moq)
    assertJapanese(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Japanese shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const jaAll = Object.values(FACTS_LOCALE.ja).flat().join(' ') + Object.values(FACTS_LOCALE.ja.moq).join(' ')
  expect(jaAll).toMatch(/台|日/)
  expect(jaAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bper\b|\border\b/)
  expect(jaAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('ja product-page customization & OEM application sections are Japanese', () => {
  expect(CUSTOMIZATION_OPTIONS.ja).toBeDefined()
  expect(OEM_APPLICATIONS.ja).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.ja.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.ja.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertJapanese(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.ja[i].title + ' ' + CUSTOMIZATION_OPTIONS.ja[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertJapanese(failures, `oem-application #${i}`, OEM_APPLICATIONS.ja[i].title + ' ' + OEM_APPLICATIONS.ja[i].body)
  }
  expect(failures).toEqual([])
})

test('ja product FAQ pool is Japanese (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.ja.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.ja[i].q} ${PRODUCT_FAQ_POOL.ja[i].a}`
    assertJapanese(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.ja[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
