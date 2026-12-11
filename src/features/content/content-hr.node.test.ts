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
 * Croatian markers: Croatian uses the Latin script like English, so detect
 * high-frequency Croatian domain vocabulary that never appears in English
 * copy, plus the diacritics č ć đ š ž as strong signals (same approach as
 * the Filipino suite).
 */
const CROATIAN_RE =
  /\b(proizvod\w*|proizvođa\w*|tvornic\w*|kvalitet\w*|jamstv\w*|uzork\w*|narudžb\w*|ponud\w*|garancij\w*|isporuk\w*|materijal\w*|plaćanj\w*|pakiranj\w*|dimenzij\w*|klijent\w*|akontacij\w*|kalup\w*|dask\w*|komada|serijsk\w*|vodič\w*|vijest\w*|certifikat\w*|specifikacij\w*|grafik\w*|brend\w*|sponzorir\w*|prijelaz\w*|jezer\w*|prsluk\w*|napuhiv\w*|pomorsk\w*|uporab\w*|partnerstv\w*|odabir\w*|lansir\w*|podn\w*|sustav\w*|konstrukcij\w*|morsk\w*|tkanin\w*|obitelj\w*|voden\w*|rekreacij\w*|tko|gdje|kako|mogu|vlastit\w*|nacrt\w*|otporn\w*|nepropusn\w*|uvjet\w*|nabavlj\w*|dodat\w*|komercijaln\w*|komplet\w*|rezervn\w*|dijelov\w*|flote|flota|floti|flotu|flotama|savjet\w*|sigurn\w*|sesij\w*|zabavn\w*|dostupn\w*|prilagodb\w*|palub\w*|krojen\w*|podlog\w*|prianjanj\w*|dizajn\w*|osigurav\w*|automatsk\w*|mjer\w*)\b|[čćđšž]/i

/** Wrong-script contamination: Greek, Cyrillic, Hebrew, Arabic, Thai, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isCroatian(text: string): boolean {
  return CROATIAN_RE.test(text)
}

function pageSlugToHrFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.hr.yaml`)
}

test('hr pages load Croatian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToHrFile(slug))) continue
    const en = getContentPage(path)
    const hr = getContentPage(path, 'hr')
    if (!hr) { failures.push(`${path}: no hr page`); continue }
    if (JSON.stringify(hr.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: hr content identical to en (fallback)`)
      continue
    }
    if (!isCroatian(JSON.stringify({ ...hr.meta, ...hr.content }))) {
      failures.push(`${path}: hr content has no Croatian text`)
    }
  }
  expect(failures).toEqual([])
})

test('hr news posts load Croatian titles', () => {
  const en = getNewsPosts('en')
  const hr = getNewsPosts('hr')
  const failures: string[] = []
  for (const post of hr) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: hr title fell back to en`)
      continue
    }
    if (!isCroatian(post.title)) failures.push(`${post.slug}: title not Croatian`)
  }
  expect(failures).toEqual([])
})

test('hr products load Croatian copy', () => {
  const en = getContentProducts('en')
  const hr = getContentProducts('hr')
  const failures: string[] = []
  for (const p of hr) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isCroatian(sample)) failures.push(`${p.slug}: product copy not Croatian`)
  }
  expect(failures).toEqual([])
})

test('hr technology articles load Croatian copy', () => {
  const en = getTechArticles('en')
  const hr = getTechArticles('hr')
  const failures: string[] = []
  for (const a of hr) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: hr title fell back to en`); continue }
    if (!isCroatian(a.title)) failures.push(`${a.slug}: title not Croatian`)
  }
  expect(failures).toEqual([])
})

test('hr case-use articles load Croatian copy', () => {
  const en = getCaseUses('en')
  const hr = getCaseUses('hr')
  const failures: string[] = []
  for (const c of hr) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: hr title fell back to en`); continue }
    if (!isCroatian(c.title)) failures.push(`${c.slug}: title not Croatian`)
  }
  expect(failures).toEqual([])
})

test('hr research topics load Croatian copy', () => {
  const en = getResearchTopics('en')
  const hr = getResearchTopics('hr')
  const failures: string[] = []
  for (const r of hr) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: hr overlay fell back to en`)
      continue
    }
    if (!isCroatian(r.readTime)) failures.push(`${r.slug}: readTime not Croatian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('hr faqs load Croatian questions', () => {
  const en = getSiteFaqs('en')
  const hr = getSiteFaqs('hr')
  if (en.length === 0 || hr.length === 0) {
    expect(hr.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, hr.length); i++) {
    const enQ = en[i].q
    const hrQ = hr[i].q
    if (enQ === hrQ) { failures.push(`faq #${i}: hr question fell back to en`); continue }
    if (!isCroatian(hrQ)) failures.push(`faq #${i}: question not Croatian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .hr counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const hrName = name.replace(/(\.(yaml|mdx|md))$/, '.hr$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${hrName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertCroatian(failures: string[], label: string, sample: string) {
  if (!isCroatian(sample)) failures.push(`${label}: not Croatian (${sample.slice(0, 60)})`)
}

test('hr knowledge articles are Croatian with en slug parity', () => {
  const en = knowledge.en
  const hr = pick(knowledge, 'hr')
  const failures: string[] = []
  expect(knowledge.hr).toBeDefined()
  for (const a of en) {
    const f = hr.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in hr`); continue }
    assertCroatian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.hr.metaTitle).toBeDefined()
  assertCroatian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.hr.metaTitle)
  expect(failures).toEqual([])
})

test('hr projects are Croatian with en slug parity and invariant assets', () => {
  const en = projects.en
  const hr = pick(projects, 'hr')
  const failures: string[] = []
  expect(hr.length).toBe(en.length)
  for (const p of en) {
    const f = hr.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in hr`); continue }
    assertCroatian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.hr.metaTitle).toBeDefined()
  assertCroatian(failures, 'projectsMeta.metaTitle', projectsMeta.hr.metaTitle)
  expect(failures).toEqual([])
})

test('hr series landing pages are Croatian with en slug parity', () => {
  const en = seriesPages.en
  const hr = pick(seriesPages, 'hr')
  const failures: string[] = []
  expect(hr.length).toBe(en.length)
  for (const s of en) {
    const f = hr.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in hr`); continue }
    assertCroatian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('hr solution pages are Croatian with en slug parity', () => {
  const en = solutionPages.en
  const hr = pick(solutionPages, 'hr')
  const failures: string[] = []
  expect(hr.length).toBe(en.length)
  for (const s of en) {
    const f = hr.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in hr`); continue }
    assertCroatian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('hr guides are Croatian with en slug parity', () => {
  const en = localizedGuides('en')
  const hr = localizedGuides('hr')
  const failures: string[] = []
  expect(hr.length).toBe(en.length)
  for (const g of en) {
    const f = hr.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in hr`); continue }
    assertCroatian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.hr
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('hr home & catalog content is Croatian', () => {
  const failures: string[] = []
  assertCroatian(failures, 'hero.title', `${pick(hero, 'hr').titlePre} ${pick(hero, 'hr').titleAccent} ${pick(hero, 'hr').sub}`)
  assertCroatian(failures, 'products.tagline', pick(products, 'hr').title)
  const hrItems = pick(products, 'hr').items
  const enItems = products.en.items
  expect(hrItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = hrItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in hr products`); continue }
    assertCroatian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertCroatian(failures, 'series.title', `${pick(series, 'hr').title} ${pick(series, 'hr').items[0].title}`)
  assertCroatian(failures, 'about.story', pick(about, 'hr').story.join(' '))
  assertCroatian(failures, 'solve.title', `${pick(solve, 'hr').title} ${pick(solve, 'hr').items[0].title}`)
  assertCroatian(failures, 'faq', `${pick(faq, 'hr').title} ${pick(faq, 'hr').items[0].q}`)
  expect(failures).toEqual([])
})

test('hr procurement profiles are Croatian with en key parity', () => {
  const en = procurementProfiles.en
  const hr = procurementProfiles.hr
  const failures: string[] = []
  expect(Object.keys(hr).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = hr[slug]
    if (!f) { failures.push(`${slug}: missing in hr`); continue }
    assertCroatian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('hr procurement MOQ/lead-time rows embed Croatian facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.hr)) {
    assertCroatian(failures, `${slug}.moq`, f.moq)
    assertCroatian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Croatian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const hrAll = Object.values(FACTS_LOCALE.hr).flat().join(' ') + Object.values(FACTS_LOCALE.hr.moq).join(' ')
  expect(hrAll).toMatch(/dan|komada|sati/)
  expect(hrAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(hrAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('hr product-page customization & OEM application sections are Croatian', () => {
  expect(CUSTOMIZATION_OPTIONS.hr).toBeDefined()
  expect(OEM_APPLICATIONS.hr).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.hr.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.hr.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertCroatian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.hr[i].title + ' ' + CUSTOMIZATION_OPTIONS.hr[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertCroatian(failures, `oem-application #${i}`, OEM_APPLICATIONS.hr[i].title + ' ' + OEM_APPLICATIONS.hr[i].body)
  }
  expect(failures).toEqual([])
})

test('hr product FAQ pool is Croatian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.hr.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.hr[i].q} ${PRODUCT_FAQ_POOL.hr[i].a}`
    assertCroatian(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.hr[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
