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

/** Korean markers: Hangul syllables or Jamo. */
const KOREAN_RE = /[\uAC00-\uD7AF\u1100-\u11FF]/

/** Wrong-script contamination: kana, CJK ideographs, Cyrillic, Arabic, Thai. */
const FOREIGN_SCRIPT_RE = /[\u3040-\u30FF\u4E00-\u9FFF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F]/

function isKorean(text: string): boolean {
  return KOREAN_RE.test(text)
}

function pageSlugToKoFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.ko.yaml`)
}

test('ko pages load Korean content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToKoFile(slug))) continue
    const en = getContentPage(path)
    const ko = getContentPage(path, 'ko')
    if (!ko) { failures.push(`${path}: no ko page`); continue }
    if (JSON.stringify(ko.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: ko content identical to en (fallback)`)
      continue
    }
    if (!isKorean(JSON.stringify({ ...ko.meta, ...ko.content }))) {
      failures.push(`${path}: ko content has no Korean text`)
    }
  }
  expect(failures).toEqual([])
})

test('ko news posts load Korean titles', () => {
  const en = getNewsPosts('en')
  const ko = getNewsPosts('ko')
  const failures: string[] = []
  for (const post of ko) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: ko title fell back to en`)
      continue
    }
    if (!isKorean(post.title)) failures.push(`${post.slug}: title not Korean`)
  }
  expect(failures).toEqual([])
})

test('ko products load Korean copy', () => {
  const en = getContentProducts('en')
  const ko = getContentProducts('ko')
  const failures: string[] = []
  for (const p of ko) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isKorean(sample)) failures.push(`${p.slug}: product copy not Korean`)
  }
  expect(failures).toEqual([])
})

test('ko technology articles load Korean copy', () => {
  const en = getTechArticles('en')
  const ko = getTechArticles('ko')
  const failures: string[] = []
  for (const a of ko) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: ko title fell back to en`); continue }
    if (!isKorean(a.title)) failures.push(`${a.slug}: title not Korean`)
  }
  expect(failures).toEqual([])
})

test('ko case-use articles load Korean copy', () => {
  const en = getCaseUses('en')
  const ko = getCaseUses('ko')
  const failures: string[] = []
  for (const c of ko) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: ko title fell back to en`); continue }
    if (!isKorean(c.title)) failures.push(`${c.slug}: title not Korean`)
  }
  expect(failures).toEqual([])
})

test('ko research topics load Korean copy', () => {
  const en = getResearchTopics('en')
  const ko = getResearchTopics('ko')
  const failures: string[] = []
  for (const r of ko) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: ko overlay fell back to en`)
      continue
    }
    if (!isKorean(r.readTime)) failures.push(`${r.slug}: readTime not Korean (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('ko faqs load Korean questions', () => {
  const en = getSiteFaqs('en')
  const ko = getSiteFaqs('ko')
  if (en.length === 0 || ko.length === 0) {
    expect(ko.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, ko.length); i++) {
    const enQ = en[i].q
    const koQ = ko[i].q
    if (enQ === koQ) { failures.push(`faq #${i}: ko question fell back to en`); continue }
    if (!isKorean(koQ)) failures.push(`faq #${i}: question not Korean`)
  }
  expect(failures).toEqual([])
})

test('every en content file has a .ko counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const koName = name.replace(/(\.(yaml|mdx|md))$/, '.ko$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${koName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertKorean(failures: string[], label: string, sample: string) {
  if (!isKorean(sample)) failures.push(`${label}: not Korean (${sample.slice(0, 60)})`)
}

test('ko knowledge articles are Korean with en slug parity', () => {
  const en = knowledge.en
  const ko = pick(knowledge, 'ko')
  const failures: string[] = []
  expect(knowledge.ko).toBeDefined()
  for (const a of en) {
    const f = ko.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in ko`); continue }
    assertKorean(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.ko.metaTitle).toBeDefined()
  assertKorean(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.ko.metaTitle)
  expect(failures).toEqual([])
})

test('ko projects are Korean with en slug parity and invariant assets', () => {
  const en = projects.en
  const ko = pick(projects, 'ko')
  const failures: string[] = []
  expect(ko.length).toBe(en.length)
  for (const p of en) {
    const f = ko.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in ko`); continue }
    assertKorean(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.ko.metaTitle).toBeDefined()
  assertKorean(failures, 'projectsMeta.metaTitle', projectsMeta.ko.metaTitle)
  expect(failures).toEqual([])
})

test('ko series landing pages are Korean with en slug parity', () => {
  const en = seriesPages.en
  const ko = pick(seriesPages, 'ko')
  const failures: string[] = []
  expect(ko.length).toBe(en.length)
  for (const s of en) {
    const f = ko.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ko`); continue }
    assertKorean(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ko solution pages are Korean with en slug parity', () => {
  const en = solutionPages.en
  const ko = pick(solutionPages, 'ko')
  const failures: string[] = []
  expect(ko.length).toBe(en.length)
  for (const s of en) {
    const f = ko.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ko`); continue }
    assertKorean(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ko guides are Korean with en slug parity', () => {
  const en = localizedGuides('en')
  const ko = localizedGuides('ko')
  const failures: string[] = []
  expect(ko.length).toBe(en.length)
  for (const g of en) {
    const f = ko.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in ko`); continue }
    assertKorean(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.ko
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('ko home & catalog content is Korean', () => {
  const failures: string[] = []
  assertKorean(failures, 'hero.title', `${pick(hero, 'ko').titlePre} ${pick(hero, 'ko').titleAccent} ${pick(hero, 'ko').sub}`)
  assertKorean(failures, 'products.tagline', pick(products, 'ko').title)
  const koItems = pick(products, 'ko').items
  const enItems = products.en.items
  expect(koItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = koItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in ko products`); continue }
    assertKorean(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertKorean(failures, 'series.title', `${pick(series, 'ko').title} ${pick(series, 'ko').items[0].title}`)
  assertKorean(failures, 'about.story', pick(about, 'ko').story.join(' '))
  assertKorean(failures, 'solve.title', `${pick(solve, 'ko').title} ${pick(solve, 'ko').items[0].title}`)
  assertKorean(failures, 'faq', `${pick(faq, 'ko').title} ${pick(faq, 'ko').items[0].q}`)
  expect(failures).toEqual([])
})

test('ko procurement profiles are Korean with en key parity', () => {
  const en = procurementProfiles.en
  const ko = procurementProfiles.ko
  const failures: string[] = []
  expect(Object.keys(ko).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = ko[slug]
    if (!f) { failures.push(`${slug}: missing in ko`); continue }
    assertKorean(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('ko procurement MOQ/lead-time rows embed Korean facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.ko)) {
    assertKorean(failures, `${slug}.moq`, f.moq)
    assertKorean(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Korean shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const koAll = Object.values(FACTS_LOCALE.ko).flat().join(' ') + Object.values(FACTS_LOCALE.ko.moq).join(' ')
  expect(koAll).toMatch(/대|일/)
  expect(koAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bper\b|\border\b/)
  expect(koAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('ko product-page customization & OEM application sections are Korean', () => {
  expect(CUSTOMIZATION_OPTIONS.ko).toBeDefined()
  expect(OEM_APPLICATIONS.ko).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.ko.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.ko.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertKorean(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.ko[i].title + ' ' + CUSTOMIZATION_OPTIONS.ko[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertKorean(failures, `oem-application #${i}`, OEM_APPLICATIONS.ko[i].title + ' ' + OEM_APPLICATIONS.ko[i].body)
  }
  expect(failures).toEqual([])
})

test('ko product FAQ pool is Korean (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.ko.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.ko[i].q} ${PRODUCT_FAQ_POOL.ko[i].a}`
    assertKorean(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.ko[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
