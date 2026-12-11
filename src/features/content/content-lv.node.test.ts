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
 * Latvian markers: Latvian uses the Latin script like English, so
 * detect high-frequency Latvian function words plus domain vocabulary
 * drawn from the lv dictionaries (lv-ui.ts / lv-product.ts) that never
 * appears in English copy (same approach as the Lithuanian and Malay
 * suites, with \b word boundaries so Latin stems cannot match inside
 * English words), and the Latvian diacritics ā č ē ģ ī ķ ļ ņ š ū ž as
 * strong signals — English copy never carries them (Latvian inflects,
 * so stems use \w* to cover case endings).
 */
const LATVIAN_RE =
  /\b(rūpnīc\w*|ražotāj\w*|ražo\w*|ražojum\w*|paraug\w*|kvalitāt\w*|garantij\w*|termiņ\w*|piedāvājum\w*|dēlis|dēļi|dēļu|dēļiem|dēļos|airs|airu|airiem|audum\w*|spur\w*|klājum\w*|flot\w*|klient\w*|pasūtījum\w*|sertifikāt\w*|materiāl\w*|konstrukcij\w*|piegād\w*|spiedien\w*|pārbaud\w*|parametr\w*|komand\w*|zīmol\w*|īr\w*|kūort\w*|izplatītāj\w*|ceļved\w*|pircēj\w*|avans\w*|inspekcij\w*|daudzum\w*|cena|cenas|cenu|cenai|katalog\w*|prototip\w*|iepakojum\w*|tehnoloģij\w*|ziņ\w*|projekt\w*|eksport\w*|testē\w*|testu\b|kontrol\w*|sērij\w*|stund\w*|dien\w*|minū\w*|lasīšan\w*|apmācīb\w*|iesācēj\w*|sadarboj\w*|platform\w*|sagatav\w*|pielāgo\w*|ir|var|varat|vari|varēt|kā|kāds|kāda|kāpēc|jā|kur|kad|cik|un|mēs)\b|[āčēģīķļņšūžĀČĒĢĪĶĻŅŠŪŽ]/i

/** Wrong-script contamination: Cyrillic, Greek, Hebrew, Arabic, Thai, Hangul, kana, CJK —
 *  scripts Latvian never uses. Latin stays allowed for the kept-English
 *  B2B terms, brands and standards (mirrors the lt suite's guard). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isLatvian(text: string): boolean {
  return LATVIAN_RE.test(text)
}

function assertLatvian(failures: string[], label: string, sample: string) {
  if (!isLatvian(sample)) failures.push(`${label}: not Latvian (${sample.slice(0, 60)})`)
}

function pageSlugToLvFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.lv.yaml`)
}

/**
 * The lv locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .lv sources are absent, so each test
 * guards on lv data actually existing and activates automatically once
 * the lv content/TS batches land.
 */
function hasLvFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.lv.${ext}`))
}

test('lv pages load Latvian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToLvFile(slug))) continue
    const en = getContentPage(path)
    const lv = getContentPage(path, 'lv')
    if (!lv) { failures.push(`${path}: no lv page`); continue }
    if (JSON.stringify(lv.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: lv content identical to en (fallback)`)
      continue
    }
    if (!isLatvian(JSON.stringify({ ...lv.meta, ...lv.content }))) {
      failures.push(`${path}: lv content has no Latvian text`)
    }
  }
  expect(failures).toEqual([])
})

test('lv news posts load Latvian titles', () => {
  if (!hasLvFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const lv = getNewsPosts('lv')
  const failures: string[] = []
  for (const post of lv) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: lv title fell back to en`)
      continue
    }
    if (!isLatvian(post.title)) failures.push(`${post.slug}: title not Latvian`)
  }
  expect(failures).toEqual([])
})

test('lv products load Latvian copy', () => {
  if (!hasLvFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const lv = getContentProducts('lv')
  const failures: string[] = []
  for (const p of lv) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isLatvian(sample)) failures.push(`${p.slug}: product copy not Latvian`)
  }
  expect(failures).toEqual([])
})

test('lv technology articles load Latvian copy', () => {
  if (!hasLvFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const lv = getTechArticles('lv')
  const failures: string[] = []
  for (const a of lv) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: lv title fell back to en`); continue }
    if (!isLatvian(a.title)) failures.push(`${a.slug}: title not Latvian`)
  }
  expect(failures).toEqual([])
})

test('lv case-use articles load Latvian copy', () => {
  if (!hasLvFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const lv = getCaseUses('lv')
  const failures: string[] = []
  for (const c of lv) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: lv title fell back to en`); continue }
    if (!isLatvian(c.title)) failures.push(`${c.slug}: title not Latvian`)
  }
  expect(failures).toEqual([])
})

test('lv research topics load Latvian copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.lv.yaml'))) return
  const en = getResearchTopics('en')
  const lv = getResearchTopics('lv')
  const failures: string[] = []
  for (const r of lv) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: lv overlay fell back to en`)
      continue
    }
    if (!isLatvian(r.readTime)) failures.push(`${r.slug}: readTime not Latvian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('lv faqs load Latvian questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.lv.yaml'))) return
  const en = getSiteFaqs('en')
  const lv = getSiteFaqs('lv')
  if (en.length === 0 || lv.length === 0) {
    expect(lv.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, lv.length); i++) {
    const enQ = en[i].q
    const lvQ = lv[i].q
    if (enQ === lvQ) { failures.push(`faq #${i}: lv question fell back to en`); continue }
    if (!isLatvian(lvQ)) failures.push(`faq #${i}: question not Latvian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .lv counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anyLv = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.lv\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anyLv) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const lvName = name.replace(/(\.(yaml|mdx|md))$/, '.lv$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${lvName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('lv knowledge articles are Latvian with en slug parity', () => {
  if (!knowledge.lv || !knowledgeMeta.lv) return
  const en = knowledge.en
  const lv = pick(knowledge, 'lv')
  const failures: string[] = []
  expect(knowledge.lv).toBeDefined()
  for (const a of en) {
    const f = lv.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in lv`); continue }
    assertLatvian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.lv.metaTitle).toBeDefined()
  assertLatvian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.lv.metaTitle)
  expect(failures).toEqual([])
})

test('lv projects are Latvian with en slug parity and invariant assets', () => {
  if (!projects.lv || !projectsMeta.lv) return
  const en = projects.en
  const lv = pick(projects, 'lv')
  const failures: string[] = []
  expect(lv.length).toBe(en.length)
  for (const p of en) {
    const f = lv.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in lv`); continue }
    assertLatvian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.lv.metaTitle).toBeDefined()
  assertLatvian(failures, 'projectsMeta.metaTitle', projectsMeta.lv.metaTitle)
  expect(failures).toEqual([])
})

test('lv series landing pages are Latvian with en slug parity', () => {
  if (!seriesPages.lv) return
  const en = seriesPages.en
  const lv = pick(seriesPages, 'lv')
  const failures: string[] = []
  expect(lv.length).toBe(en.length)
  for (const s of en) {
    const f = lv.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in lv`); continue }
    assertLatvian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('lv solution pages are Latvian with en slug parity', () => {
  if (!solutionPages.lv) return
  const en = solutionPages.en
  const lv = pick(solutionPages, 'lv')
  const failures: string[] = []
  expect(lv.length).toBe(en.length)
  for (const s of en) {
    const f = lv.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in lv`); continue }
    assertLatvian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('lv guides are Latvian with en slug parity', () => {
  if (localizedGuides('lv') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const lv = localizedGuides('lv')
  const failures: string[] = []
  expect(lv.length).toBe(en.length)
  for (const g of en) {
    const f = lv.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in lv`); continue }
    assertLatvian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.lv) {
    expect(GUIDE_CARDS.lv.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('lv home & catalog content is Latvian', () => {
  if (pick(hero, 'lv') === hero.en) return
  const failures: string[] = []
  assertLatvian(failures, 'hero.title', `${pick(hero, 'lv').titlePre} ${pick(hero, 'lv').titleAccent} ${pick(hero, 'lv').sub}`)
  assertLatvian(failures, 'products.tagline', pick(products, 'lv').title)
  const lvItems = pick(products, 'lv').items
  const enItems = products.en.items
  expect(lvItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = lvItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in lv products`); continue }
    assertLatvian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertLatvian(failures, 'series.title', `${pick(series, 'lv').title} ${pick(series, 'lv').items[0].title}`)
  assertLatvian(failures, 'about.story', pick(about, 'lv').story.join(' '))
  assertLatvian(failures, 'solve.title', `${pick(solve, 'lv').title} ${pick(solve, 'lv').items[0].title}`)
  assertLatvian(failures, 'faq', `${pick(faq, 'lv').title} ${pick(faq, 'lv').items[0].q}`)
  expect(failures).toEqual([])
})

test('lv procurement profiles are Latvian with en key parity', () => {
  if (!procurementProfiles.lv) return
  const en = procurementProfiles.en
  const lv = procurementProfiles.lv
  const failures: string[] = []
  expect(Object.keys(lv).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = lv[slug]
    if (!f) { failures.push(`${slug}: missing in lv`); continue }
    assertLatvian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('lv procurement MOQ/lead-time rows embed Latvian facts (no English fragments)', () => {
  if (!procurementProfiles.lv) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.lv)) {
    assertLatvian(failures, `${slug}.moq`, f.moq)
    assertLatvian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Latvian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const lvAll = Object.values(FACTS_LOCALE.lv).flat().join(' ') + Object.values(FACTS_LOCALE.lv.moq).join(' ')
  expect(lvAll).toMatch(/dien|gab|stund/)
  expect(lvAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(lvAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('lv product-page customization & OEM application sections are Latvian', () => {
  if (!CUSTOMIZATION_OPTIONS.lv || !OEM_APPLICATIONS.lv) return
  expect(CUSTOMIZATION_OPTIONS.lv.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.lv.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertLatvian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.lv[i].title + ' ' + CUSTOMIZATION_OPTIONS.lv[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertLatvian(failures, `oem-application #${i}`, OEM_APPLICATIONS.lv[i].title + ' ' + OEM_APPLICATIONS.lv[i].body)
  }
  expect(failures).toEqual([])
})

test('lv product FAQ pool is Latvian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.lv.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.lv[i].q} ${PRODUCT_FAQ_POOL.lv[i].a}`
    assertLatvian(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.lv[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
