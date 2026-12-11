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
 * Lithuanian markers: Lithuanian uses the Latin script like English, so
 * detect high-frequency Lithuanian function words plus domain vocabulary
 * drawn from the lt dictionaries (lt-ui.ts / lt-product.ts) that never
 * appears in English copy (same approach as the Slovak and Malay suites,
 * with \b word boundaries so Latin stems cannot match inside English
 * words), and the Lithuanian diacritics ą č ę ė į š ų ū ž as strong
 * signals — English copy never carries them (Lithuanian inflects heavily,
 * so stems use \w* to cover case endings).
 */
const LITHUANIAN_RE =
  /\b(gamykl\w*|gamintoj\w*|gamyb\w*|gamin\w*|pavyzd\w*|kokyb\w*|garantij\w*|termin\w*|pasiūlym\w*|lentos|lentą|lentai|lentų|lentomis|irkl\w*|audini\w*|pelek\w*|deni\w*|flotil\w*|klient\w*|užsakym\w*|sertifikat\w*|medžiag\w*|konstrukcij\w*|pristatym\w*|slėgi\w*|spaudim\w*|patikr\w*|param\w*|komand\w*|prek\w*|nuom\w*|kurort\w*|platintoj\w*|vadov\w*|pirkėj\w*|avans\w*|inspekcij\w*|kieki\w*|kain\w*|katalog\w*|prototip\w*|pakavim\w*|technologij\w*|naujien\w*|projekt\w*|eksport\w*|bandym\w*|kontrol\w*|serij\w*|valand\w*|dien\w*|minu\w*|skaitym\w*|mokym\w*|pradedan\w*|bendradarbiauj\w*|platform\w*|pareng\w*|pritaik\w*|yra|gali|galiu|galite|kaip|koks|kokia|kodėl|taip|kur|kada|kiek|ir|mes)\b|[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/i

/** Wrong-script contamination: Cyrillic, Greek, Hebrew, Arabic, Thai, Hangul, kana, CJK —
 *  scripts Lithuanian never uses. Latin stays allowed for the kept-English
 *  B2B terms, brands and standards (mirrors the ms suite's guard). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isLithuanian(text: string): boolean {
  return LITHUANIAN_RE.test(text)
}

function assertLithuanian(failures: string[], label: string, sample: string) {
  if (!isLithuanian(sample)) failures.push(`${label}: not Lithuanian (${sample.slice(0, 60)})`)
}

function pageSlugToLtFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.lt.yaml`)
}

/**
 * The lt locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .lt sources are absent, so each test
 * guards on lt data actually existing and activates automatically once
 * the lt content/TS batches land.
 */
function hasLtFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.lt.${ext}`))
}

test('lt pages load Lithuanian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToLtFile(slug))) continue
    const en = getContentPage(path)
    const lt = getContentPage(path, 'lt')
    if (!lt) { failures.push(`${path}: no lt page`); continue }
    if (JSON.stringify(lt.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: lt content identical to en (fallback)`)
      continue
    }
    if (!isLithuanian(JSON.stringify({ ...lt.meta, ...lt.content }))) {
      failures.push(`${path}: lt content has no Lithuanian text`)
    }
  }
  expect(failures).toEqual([])
})

test('lt news posts load Lithuanian titles', () => {
  if (!hasLtFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const lt = getNewsPosts('lt')
  const failures: string[] = []
  for (const post of lt) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: lt title fell back to en`)
      continue
    }
    if (!isLithuanian(post.title)) failures.push(`${post.slug}: title not Lithuanian`)
  }
  expect(failures).toEqual([])
})

test('lt products load Lithuanian copy', () => {
  if (!hasLtFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const lt = getContentProducts('lt')
  const failures: string[] = []
  for (const p of lt) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isLithuanian(sample)) failures.push(`${p.slug}: product copy not Lithuanian`)
  }
  expect(failures).toEqual([])
})

test('lt technology articles load Lithuanian copy', () => {
  if (!hasLtFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const lt = getTechArticles('lt')
  const failures: string[] = []
  for (const a of lt) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: lt title fell back to en`); continue }
    if (!isLithuanian(a.title)) failures.push(`${a.slug}: title not Lithuanian`)
  }
  expect(failures).toEqual([])
})

test('lt case-use articles load Lithuanian copy', () => {
  if (!hasLtFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const lt = getCaseUses('lt')
  const failures: string[] = []
  for (const c of lt) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: lt title fell back to en`); continue }
    if (!isLithuanian(c.title)) failures.push(`${c.slug}: title not Lithuanian`)
  }
  expect(failures).toEqual([])
})

test('lt research topics load Lithuanian copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.lt.yaml'))) return
  const en = getResearchTopics('en')
  const lt = getResearchTopics('lt')
  const failures: string[] = []
  for (const r of lt) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: lt overlay fell back to en`)
      continue
    }
    if (!isLithuanian(r.readTime)) failures.push(`${r.slug}: readTime not Lithuanian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('lt faqs load Lithuanian questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.lt.yaml'))) return
  const en = getSiteFaqs('en')
  const lt = getSiteFaqs('lt')
  if (en.length === 0 || lt.length === 0) {
    expect(lt.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, lt.length); i++) {
    const enQ = en[i].q
    const ltQ = lt[i].q
    if (enQ === ltQ) { failures.push(`faq #${i}: lt question fell back to en`); continue }
    if (!isLithuanian(ltQ)) failures.push(`faq #${i}: question not Lithuanian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .lt counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anyLt = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.lt\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anyLt) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const ltName = name.replace(/(\.(yaml|mdx|md))$/, '.lt$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${ltName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('lt knowledge articles are Lithuanian with en slug parity', () => {
  if (!knowledge.lt || !knowledgeMeta.lt) return
  const en = knowledge.en
  const lt = pick(knowledge, 'lt')
  const failures: string[] = []
  expect(knowledge.lt).toBeDefined()
  for (const a of en) {
    const f = lt.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in lt`); continue }
    assertLithuanian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.lt.metaTitle).toBeDefined()
  assertLithuanian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.lt.metaTitle)
  expect(failures).toEqual([])
})

test('lt projects are Lithuanian with en slug parity and invariant assets', () => {
  if (!projects.lt || !projectsMeta.lt) return
  const en = projects.en
  const lt = pick(projects, 'lt')
  const failures: string[] = []
  expect(lt.length).toBe(en.length)
  for (const p of en) {
    const f = lt.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in lt`); continue }
    assertLithuanian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.lt.metaTitle).toBeDefined()
  assertLithuanian(failures, 'projectsMeta.metaTitle', projectsMeta.lt.metaTitle)
  expect(failures).toEqual([])
})

test('lt series landing pages are Lithuanian with en slug parity', () => {
  if (!seriesPages.lt) return
  const en = seriesPages.en
  const lt = pick(seriesPages, 'lt')
  const failures: string[] = []
  expect(lt.length).toBe(en.length)
  for (const s of en) {
    const f = lt.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in lt`); continue }
    assertLithuanian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('lt solution pages are Lithuanian with en slug parity', () => {
  if (!solutionPages.lt) return
  const en = solutionPages.en
  const lt = pick(solutionPages, 'lt')
  const failures: string[] = []
  expect(lt.length).toBe(en.length)
  for (const s of en) {
    const f = lt.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in lt`); continue }
    assertLithuanian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('lt guides are Lithuanian with en slug parity', () => {
  if (localizedGuides('lt') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const lt = localizedGuides('lt')
  const failures: string[] = []
  expect(lt.length).toBe(en.length)
  for (const g of en) {
    const f = lt.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in lt`); continue }
    assertLithuanian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.lt) {
    expect(GUIDE_CARDS.lt.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('lt home & catalog content is Lithuanian', () => {
  if (pick(hero, 'lt') === hero.en) return
  const failures: string[] = []
  assertLithuanian(failures, 'hero.title', `${pick(hero, 'lt').titlePre} ${pick(hero, 'lt').titleAccent} ${pick(hero, 'lt').sub}`)
  assertLithuanian(failures, 'products.tagline', pick(products, 'lt').title)
  const ltItems = pick(products, 'lt').items
  const enItems = products.en.items
  expect(ltItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = ltItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in lt products`); continue }
    assertLithuanian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertLithuanian(failures, 'series.title', `${pick(series, 'lt').title} ${pick(series, 'lt').items[0].title}`)
  assertLithuanian(failures, 'about.story', pick(about, 'lt').story.join(' '))
  assertLithuanian(failures, 'solve.title', `${pick(solve, 'lt').title} ${pick(solve, 'lt').items[0].title}`)
  assertLithuanian(failures, 'faq', `${pick(faq, 'lt').title} ${pick(faq, 'lt').items[0].q}`)
  expect(failures).toEqual([])
})

test('lt procurement profiles are Lithuanian with en key parity', () => {
  if (!procurementProfiles.lt) return
  const en = procurementProfiles.en
  const lt = procurementProfiles.lt
  const failures: string[] = []
  expect(Object.keys(lt).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = lt[slug]
    if (!f) { failures.push(`${slug}: missing in lt`); continue }
    assertLithuanian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('lt procurement MOQ/lead-time rows embed Lithuanian facts (no English fragments)', () => {
  if (!procurementProfiles.lt) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.lt)) {
    assertLithuanian(failures, `${slug}.moq`, f.moq)
    assertLithuanian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Lithuanian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const ltAll = Object.values(FACTS_LOCALE.lt).flat().join(' ') + Object.values(FACTS_LOCALE.lt.moq).join(' ')
  expect(ltAll).toMatch(/dien|vnt|valand/)
  expect(ltAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(ltAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('lt product-page customization & OEM application sections are Lithuanian', () => {
  if (!CUSTOMIZATION_OPTIONS.lt || !OEM_APPLICATIONS.lt) return
  expect(CUSTOMIZATION_OPTIONS.lt.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.lt.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertLithuanian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.lt[i].title + ' ' + CUSTOMIZATION_OPTIONS.lt[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertLithuanian(failures, `oem-application #${i}`, OEM_APPLICATIONS.lt[i].title + ' ' + OEM_APPLICATIONS.lt[i].body)
  }
  expect(failures).toEqual([])
})

test('lt product FAQ pool is Lithuanian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.lt.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.lt[i].q} ${PRODUCT_FAQ_POOL.lt[i].a}`
    assertLithuanian(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.lt[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
