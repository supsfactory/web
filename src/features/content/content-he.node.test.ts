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
 * Hebrew markers: detect high-frequency Hebrew domain vocabulary that
 * never appears in English copy (same approach as the Serbian suite,
 * minus the \b word boundaries — Hebrew letters are non-word characters
 * for \b, so the lexicon is matched as bare stems). Wrong-script
 * contamination is guarded separately by FOREIGN_SCRIPT_RE below.
 */
const HEBREW_RE =
  /(לוח|ייצור|איכות|מפעל|דגם|אספק|מלאי|מוצר|חומר|מחיר|לקוח|שותף|מותג|אימון|מועדון|בית ספר|חנות|יבואן|הפצ|תיירות|בטיחות|תקן|בדיק|תהליך|פיתוח|מים|ים|אגם|חתירה|משוט|עמידות|ניפוח|אוויר|משקל|רוחב|אורך|ים|ימ|כיצד|לבחור|יצרן|אמין|מדריך|השכר|רווח|עלות|תמחור|צי|תערוכ|סיר|יציג|בינלאומ|אפוד|התנפח|שימוש|מסחר|חובר|בוחר|תוכנית|טיול|חוף|חקר|מערכ|רצפ|מבנה|ליב|דק|קריא|היא|הוא|האם|ניתן|הזמ|טיפוס|כמות|מה|כולל|ערכ|כמה|דגימ|אפשר)/i

/** Wrong-script contamination: Cyrillic, Greek, Thai, Hangul, kana, CJK —
 *  scripts Hebrew never uses. Latin stays allowed for the kept-English
 *  B2B terms, brands and standards (mirrors the sr suite's guard, with
 *  Cyrillic added and Hebrew itself removed as the target script). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0400-\u04FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isHebrew(text: string): boolean {
  return HEBREW_RE.test(text)
}

function assertHebrew(failures: string[], label: string, sample: string) {
  if (!isHebrew(sample)) failures.push(`${label}: not Hebrew (${sample.slice(0, 60)})`)
}

function pageSlugToHeFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.he.yaml`)
}

/**
 * The he locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .he sources are absent, so each test
 * guards on he data actually existing and activates automatically once
 * the he content/TS batches land.
 */
function hasHeFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.he.${ext}`))
}

test('he pages load Hebrew content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToHeFile(slug))) continue
    const en = getContentPage(path)
    const he = getContentPage(path, 'he')
    if (!he) { failures.push(`${path}: no he page`); continue }
    if (JSON.stringify(he.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: he content identical to en (fallback)`)
      continue
    }
    if (!isHebrew(JSON.stringify({ ...he.meta, ...he.content }))) {
      failures.push(`${path}: he content has no Hebrew text`)
    }
  }
  expect(failures).toEqual([])
})

test('he news posts load Hebrew titles', () => {
  if (!hasHeFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const he = getNewsPosts('he')
  const failures: string[] = []
  for (const post of he) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: he title fell back to en`)
      continue
    }
    if (!isHebrew(post.title)) failures.push(`${post.slug}: title not Hebrew`)
  }
  expect(failures).toEqual([])
})

test('he products load Hebrew copy', () => {
  if (!hasHeFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const he = getContentProducts('he')
  const failures: string[] = []
  for (const p of he) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isHebrew(sample)) failures.push(`${p.slug}: product copy not Hebrew`)
  }
  expect(failures).toEqual([])
})

test('he technology articles load Hebrew copy', () => {
  if (!hasHeFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const he = getTechArticles('he')
  const failures: string[] = []
  for (const a of he) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: he title fell back to en`); continue }
    if (!isHebrew(a.title)) failures.push(`${a.slug}: title not Hebrew`)
  }
  expect(failures).toEqual([])
})

test('he case-use articles load Hebrew copy', () => {
  if (!hasHeFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const he = getCaseUses('he')
  const failures: string[] = []
  for (const c of he) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: he title fell back to en`); continue }
    if (!isHebrew(c.title)) failures.push(`${c.slug}: title not Hebrew`)
  }
  expect(failures).toEqual([])
})

test('he research topics load Hebrew copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.he.yaml'))) return
  const en = getResearchTopics('en')
  const he = getResearchTopics('he')
  const failures: string[] = []
  for (const r of he) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: he overlay fell back to en`)
      continue
    }
    if (!isHebrew(r.readTime)) failures.push(`${r.slug}: readTime not Hebrew (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('he faqs load Hebrew questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.he.yaml'))) return
  const en = getSiteFaqs('en')
  const he = getSiteFaqs('he')
  if (en.length === 0 || he.length === 0) {
    expect(he.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, he.length); i++) {
    const enQ = en[i].q
    const heQ = he[i].q
    if (enQ === heQ) { failures.push(`faq #${i}: he question fell back to en`); continue }
    if (!isHebrew(heQ)) failures.push(`faq #${i}: question not Hebrew`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .he counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anyHe = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.he\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anyHe) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const heName = name.replace(/(\.(yaml|mdx|md))$/, '.he$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${heName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('he knowledge articles are Hebrew with en slug parity', () => {
  if (!knowledge.he || !knowledgeMeta.he) return
  const en = knowledge.en
  const he = pick(knowledge, 'he')
  const failures: string[] = []
  expect(knowledge.he).toBeDefined()
  for (const a of en) {
    const f = he.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in he`); continue }
    assertHebrew(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.he.metaTitle).toBeDefined()
  assertHebrew(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.he.metaTitle)
  expect(failures).toEqual([])
})

test('he projects are Hebrew with en slug parity and invariant assets', () => {
  if (!projects.he || !projectsMeta.he) return
  const en = projects.en
  const he = pick(projects, 'he')
  const failures: string[] = []
  expect(he.length).toBe(en.length)
  for (const p of en) {
    const f = he.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in he`); continue }
    assertHebrew(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.he.metaTitle).toBeDefined()
  assertHebrew(failures, 'projectsMeta.metaTitle', projectsMeta.he.metaTitle)
  expect(failures).toEqual([])
})

test('he series landing pages are Hebrew with en slug parity', () => {
  if (!seriesPages.he) return
  const en = seriesPages.en
  const he = pick(seriesPages, 'he')
  const failures: string[] = []
  expect(he.length).toBe(en.length)
  for (const s of en) {
    const f = he.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in he`); continue }
    assertHebrew(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('he solution pages are Hebrew with en slug parity', () => {
  if (!solutionPages.he) return
  const en = solutionPages.en
  const he = pick(solutionPages, 'he')
  const failures: string[] = []
  expect(he.length).toBe(en.length)
  for (const s of en) {
    const f = he.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in he`); continue }
    assertHebrew(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('he guides are Hebrew with en slug parity', () => {
  if (localizedGuides('he') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const he = localizedGuides('he')
  const failures: string[] = []
  expect(he.length).toBe(en.length)
  for (const g of en) {
    const f = he.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in he`); continue }
    assertHebrew(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.he) {
    expect(GUIDE_CARDS.he.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('he home & catalog content is Hebrew', () => {
  if (pick(hero, 'he') === hero.en) return
  const failures: string[] = []
  assertHebrew(failures, 'hero.title', `${pick(hero, 'he').titlePre} ${pick(hero, 'he').titleAccent} ${pick(hero, 'he').sub}`)
  assertHebrew(failures, 'products.tagline', pick(products, 'he').title)
  const heItems = pick(products, 'he').items
  const enItems = products.en.items
  expect(heItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = heItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in he products`); continue }
    assertHebrew(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertHebrew(failures, 'series.title', `${pick(series, 'he').title} ${pick(series, 'he').items[0].title}`)
  assertHebrew(failures, 'about.story', pick(about, 'he').story.join(' '))
  assertHebrew(failures, 'solve.title', `${pick(solve, 'he').title} ${pick(solve, 'he').items[0].title}`)
  assertHebrew(failures, 'faq', `${pick(faq, 'he').title} ${pick(faq, 'he').items[0].q}`)
  expect(failures).toEqual([])
})

test('he procurement profiles are Hebrew with en key parity', () => {
  if (!procurementProfiles.he) return
  const en = procurementProfiles.en
  const he = procurementProfiles.he
  const failures: string[] = []
  expect(Object.keys(he).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = he[slug]
    if (!f) { failures.push(`${slug}: missing in he`); continue }
    assertHebrew(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('he procurement MOQ/lead-time rows embed Hebrew facts (no English fragments)', () => {
  if (!procurementProfiles.he) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.he)) {
    assertHebrew(failures, `${slug}.moq`, f.moq)
    assertHebrew(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).toMatch(/[\u0590-\u05FF]/)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Hebrew shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const heAll = Object.values(FACTS_LOCALE.he).flat().join(' ') + Object.values(FACTS_LOCALE.he.moq).join(' ')
  expect(heAll).toMatch(/[\u0590-\u05FF]/)
  expect(heAll).toMatch(/ימים|יחידות/)
  expect(heAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(heAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('he product-page customization & OEM application sections are Hebrew', () => {
  if (!CUSTOMIZATION_OPTIONS.he || !OEM_APPLICATIONS.he) return
  expect(CUSTOMIZATION_OPTIONS.he.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.he.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertHebrew(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.he[i].title + ' ' + CUSTOMIZATION_OPTIONS.he[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertHebrew(failures, `oem-application #${i}`, OEM_APPLICATIONS.he[i].title + ' ' + OEM_APPLICATIONS.he[i].body)
  }
  expect(failures).toEqual([])
})

test('he product FAQ pool is Hebrew (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.he.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.he[i].q} ${PRODUCT_FAQ_POOL.he[i].a}`
    assertHebrew(failures, `faq #${i}`, qa)
    expect(qa).toMatch(/[\u0590-\u05FF]/)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.he[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
