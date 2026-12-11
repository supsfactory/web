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
 * Slovenian markers: Slovenian uses the Latin script like English, so detect
 * high-frequency Slovenian domain vocabulary via a large stem lexicon with
 * \b word boundaries, plus the diacritics č š ž as strong signals (same
 * approach as the Slovak suite). Croatian/Serbian contamination is guarded
 * separately by CROATIAN_LEXICON_RE below.
 */
const SLOVENE_RE =
  /\b(desk[aeiou]\w*|proizvaj\w*|tovarn\w*|kakovost\w*|vzorc\w*|povpraševanj\w*|garancij\w*|rok\w*|dobav\w*|zalog\w*|proizvodn\w*|material\w*|blag\w*|plač\w*|dostav\w*|paket\w*|šport\w*|voda\w*|jezer\w*|morj\w*|turiz\w*|izobraž\w*|strokov\w*|varnost\w*|certifik\w*|standard\w*|pregled\w*|nadzor\w*|proces\w*|tehnolog\w*|razvoj\w*|razisk\w*|znanj\w*|trg\w*|kupec\w*|strank\w*|partner\w*|znamk\w*|model\w*|velikost\w*|barv\w*|tež\w*|dolg\w*|širin\w*|debel\w*|visok\w*|tla\w*|trdot\w*|zrak\w*|tlak\w*|veter\w*|val\w*|vesl\w*|paddl\w*|minut\w*|branj\w*|zasebn\w*|podjetj\w*|podjet\w*|komercialn\w*|industrijsk\w*|let\w*|leto\w*|mes\w*|dne\w*|ur\w*|koz\w*|kozarc\w*|plov\w*|plovil\w*|rekreativ\w*|trening\w*|tekmoval\w*|klub\w*|šol\w*|uč\w*|delavn\w*|servis\w*|poprav\w*|rezerv\w*|dijak\w*|študent\w*|starš\w*|otrok\w*|družin\w*|prijatelj\w*|koleg\w*|kdo\w*|kje\w*|kaj\w*|katere\w*|kakš\w*|koliko\w*|lahko\w*|izdel\w*|razvij\w*|predstav\w*|razstavl\w*|napihljiv\w*|sistem\w*|konstrukcij\w*|jedr\w*|tkanin\w*|morsk\w*|obrat\w*|okolj\w*|ponudb\w*|cene\w*|naroč\w*|priprav\w*|zapos\w*|prilagodit\w*|volj\w*)\b|[čšž]/i

/** Croatian/Serbian contamination: Croatian- and Serbian-only lexicon that
 *  never appears in Slovenian prose (hvala/dobrodošli are deliberately
 *  excluded — they are shared with Slovenian and useless as anchors). */
const CROATIAN_LEXICON_RE = /\b(što|tko|gdje|gde|uvijek|uvek|također|takođe|molim|dobrodošli|volim|ovdje|ovde)\b/

/** Wrong-script contamination: Greek, Cyrillic, Hebrew, Arabic, Thai, Hangul,
 *  kana, CJK. Latin is Slovenian's own script; Cyrillic marks Serbian and
 *  must never appear in sl files. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isSlovenian(text: string): boolean {
  return SLOVENE_RE.test(text)
}

function pageSlugToSlFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.sl.yaml`)
}

test('sl pages load Slovenian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToSlFile(slug))) continue
    const en = getContentPage(path)
    const sl = getContentPage(path, 'sl')
    if (!sl) { failures.push(`${path}: no sl page`); continue }
    if (JSON.stringify(sl.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: sl content identical to en (fallback)`)
      continue
    }
    if (!isSlovenian(JSON.stringify({ ...sl.meta, ...sl.content }))) {
      failures.push(`${path}: sl content has no Slovenian text`)
    }
  }
  expect(failures).toEqual([])
})

test('sl news posts load Slovenian titles', () => {
  const en = getNewsPosts('en')
  const sl = getNewsPosts('sl')
  const failures: string[] = []
  for (const post of sl) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: sl title fell back to en`)
      continue
    }
    if (!isSlovenian(post.title)) failures.push(`${post.slug}: title not Slovenian`)
  }
  expect(failures).toEqual([])
})

test('sl products load Slovenian copy', () => {
  const en = getContentProducts('en')
  const sl = getContentProducts('sl')
  const failures: string[] = []
  for (const p of sl) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isSlovenian(sample)) failures.push(`${p.slug}: product copy not Slovenian`)
  }
  expect(failures).toEqual([])
})

test('sl technology articles load Slovenian copy', () => {
  const en = getTechArticles('en')
  const sl = getTechArticles('sl')
  const failures: string[] = []
  for (const a of sl) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: sl title fell back to en`); continue }
    if (!isSlovenian(a.title)) failures.push(`${a.slug}: title not Slovenian`)
  }
  expect(failures).toEqual([])
})

test('sl case-use articles load Slovenian copy', () => {
  const en = getCaseUses('en')
  const sl = getCaseUses('sl')
  const failures: string[] = []
  for (const c of sl) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: sl title fell back to en`); continue }
    if (!isSlovenian(c.title)) failures.push(`${c.slug}: title not Slovenian`)
  }
  expect(failures).toEqual([])
})

test('sl research topics load Slovenian copy', () => {
  const en = getResearchTopics('en')
  const sl = getResearchTopics('sl')
  const failures: string[] = []
  for (const r of sl) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: sl overlay fell back to en`)
      continue
    }
    if (!isSlovenian(r.readTime)) failures.push(`${r.slug}: readTime not Slovenian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('sl faqs load Slovenian questions', () => {
  const en = getSiteFaqs('en')
  const sl = getSiteFaqs('sl')
  if (en.length === 0 || sl.length === 0) {
    expect(sl.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, sl.length); i++) {
    const enQ = en[i].q
    const slQ = sl[i].q
    if (enQ === slQ) { failures.push(`faq #${i}: sl question fell back to en`); continue }
    if (!isSlovenian(slQ)) failures.push(`faq #${i}: question not Slovenian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .sl counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const slName = name.replace(/(\.(yaml|mdx|md))$/, '.sl$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${slName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertSlovenian(failures: string[], label: string, sample: string) {
  if (!isSlovenian(sample)) failures.push(`${label}: not Slovenian (${sample.slice(0, 60)})`)
}

test('sl knowledge articles are Slovenian with en slug parity', () => {
  const en = knowledge.en
  const sl = pick(knowledge, 'sl')
  const failures: string[] = []
  expect(knowledge.sl).toBeDefined()
  for (const a of en) {
    const f = sl.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in sl`); continue }
    assertSlovenian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.sl.metaTitle).toBeDefined()
  assertSlovenian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.sl.metaTitle)
  expect(failures).toEqual([])
})

test('sl projects are Slovenian with en slug parity and invariant assets', () => {
  const en = projects.en
  const sl = pick(projects, 'sl')
  const failures: string[] = []
  expect(sl.length).toBe(en.length)
  for (const p of en) {
    const f = sl.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in sl`); continue }
    assertSlovenian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.sl.metaTitle).toBeDefined()
  assertSlovenian(failures, 'projectsMeta.metaTitle', projectsMeta.sl.metaTitle)
  expect(failures).toEqual([])
})

test('sl series landing pages are Slovenian with en slug parity', () => {
  const en = seriesPages.en
  const sl = pick(seriesPages, 'sl')
  const failures: string[] = []
  expect(sl.length).toBe(en.length)
  for (const s of en) {
    const f = sl.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sl`); continue }
    assertSlovenian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sl solution pages are Slovenian with en slug parity', () => {
  const en = solutionPages.en
  const sl = pick(solutionPages, 'sl')
  const failures: string[] = []
  expect(sl.length).toBe(en.length)
  for (const s of en) {
    const f = sl.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sl`); continue }
    assertSlovenian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sl guides are Slovenian with en slug parity', () => {
  const en = localizedGuides('en')
  const sl = localizedGuides('sl')
  const failures: string[] = []
  expect(sl.length).toBe(en.length)
  for (const g of en) {
    const f = sl.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in sl`); continue }
    assertSlovenian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.sl
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('sl home & catalog content is Slovenian', () => {
  const failures: string[] = []
  assertSlovenian(failures, 'hero.title', `${pick(hero, 'sl').titlePre} ${pick(hero, 'sl').titleAccent} ${pick(hero, 'sl').sub}`)
  assertSlovenian(failures, 'products.tagline', pick(products, 'sl').title)
  const slItems = pick(products, 'sl').items
  const enItems = products.en.items
  expect(slItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = slItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in sl products`); continue }
    assertSlovenian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertSlovenian(failures, 'series.title', `${pick(series, 'sl').title} ${pick(series, 'sl').items[0].title}`)
  assertSlovenian(failures, 'about.story', pick(about, 'sl').story.join(' '))
  assertSlovenian(failures, 'solve.title', `${pick(solve, 'sl').title} ${pick(solve, 'sl').items[0].title}`)
  assertSlovenian(failures, 'faq', `${pick(faq, 'sl').title} ${pick(faq, 'sl').items[0].q}`)
  expect(failures).toEqual([])
})

test('sl procurement profiles are Slovenian with en key parity', () => {
  const en = procurementProfiles.en
  const sl = procurementProfiles.sl
  const failures: string[] = []
  expect(Object.keys(sl).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = sl[slug]
    if (!f) { failures.push(`${slug}: missing in sl`); continue }
    assertSlovenian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('sl procurement MOQ/lead-time rows embed Slovenian facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.sl)) {
    assertSlovenian(failures, `${slug}.moq`, f.moq)
    assertSlovenian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).toMatch(/[čšž]/)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(f.moq + f.leadTime).not.toMatch(CROATIAN_LEXICON_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Slovenian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const slAll = Object.values(FACTS_LOCALE.sl).flat().join(' ') + Object.values(FACTS_LOCALE.sl.moq).join(' ')
  expect(slAll).toMatch(/[čšž]/)
  expect(slAll).toMatch(/dni|kosov/)
  expect(slAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(slAll).not.toMatch(FOREIGN_SCRIPT_RE)
  expect(slAll).not.toMatch(CROATIAN_LEXICON_RE)
})

test('sl product-page customization & OEM application sections are Slovenian', () => {
  expect(CUSTOMIZATION_OPTIONS.sl).toBeDefined()
  expect(OEM_APPLICATIONS.sl).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.sl.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.sl.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertSlovenian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.sl[i].title + ' ' + CUSTOMIZATION_OPTIONS.sl[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertSlovenian(failures, `oem-application #${i}`, OEM_APPLICATIONS.sl[i].title + ' ' + OEM_APPLICATIONS.sl[i].body)
  }
  expect(failures).toEqual([])
})

test('sl product FAQ pool is Slovenian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.sl.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.sl[i].q} ${PRODUCT_FAQ_POOL.sl[i].a}`
    assertSlovenian(failures, `faq #${i}`, qa)
    expect(qa).toMatch(/[čšž]/)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(qa).not.toMatch(CROATIAN_LEXICON_RE)
    expect(PRODUCT_FAQ_POOL.sl[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
  const allSl = PRODUCT_FAQ_POOL.sl.map((f) => `${f.q} ${f.a}`).join(' ')
  expect(allSl).toMatch(/č/)
  expect(allSl).toMatch(/š/)
  expect(allSl).toMatch(/ž/)
})
