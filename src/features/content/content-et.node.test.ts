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
 * Estonian markers: Estonian uses the Latin script like English, so
 * detect high-frequency Estonian function words plus domain vocabulary
 * drawn from the et dictionaries (et-ui.ts / et-product.ts) that never
 * appears in English copy (same approach as the Latvian and Lithuanian
 * suites, with \b word boundaries so Latin stems cannot match inside
 * English words), and the Estonian diacritics š ž õ ä ö ü as
 * strong signals — English copy never carries them (Estonian inflects,
 * so stems use \w* to cover case endings).
 */
const ESTONIAN_RE =
  /\b(tehas\w*|tootj\w*|toot\w*|tood\w*|proov\w*|kvaliteet\w*|garantii\w*|tähta\w*|pakkum\w*|laud\w*|laua\w*|sõudelau\w*|materjal\w*|konstruktsioon\w*|tellimus\w*|klient\w*|ostj\w*|ettevõt\w*|turu\w*|turg\b|bränd\w*|levitaj\w*|jaemüüj\w*|kuuror\w*|klubi\w*|kool\w*|sertifika\w*|sertifitseer\w*|rõhu\w*|rõhk\b|kontroll\w*|parameet\w*|meeskond\w*|rendi\w*|laevastik\w*|juhend\w*|ettemaks\w*|inspektsioon\w*|kogus\w*|hind\b|hinn\w*|kataloog\w*|prototüü\w*|pakend\w*|tehnoloogi\w*|uudis\w*|projekt\w*|eksport\w*|testit\w*|testim\w*|seeria\w*|tund\w*|päev\w*|minutit\w*|lugemis\w*|koolitus\w*|algaja\w*|koostöö\w*|platform\w*|ettevalmist\w*|kohand\w*|tuum\w*|kang\w*|pere\w*|kommerts\w*|varuos\w*|kui|kuidas|kas|kes|mis|millist\w*|millise\w*|meie|sinu|ning|või|ja|ei)\b|[šžõäöüŠŽÕÄÖÜ]/i

/** Wrong-script contamination: Cyrillic, Greek, Hebrew, Arabic, Thai, Hangul, kana, CJK —
 *  scripts Estonian never uses. Latin stays allowed for the kept-English
 *  B2B terms, brands and standards (mirrors the lt suite's guard). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isEstonian(text: string): boolean {
  return ESTONIAN_RE.test(text)
}

function assertEstonian(failures: string[], label: string, sample: string) {
  if (!isEstonian(sample)) failures.push(`${label}: not Estonian (${sample.slice(0, 60)})`)
}

function pageSlugToEtFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.et.yaml`)
}

/**
 * The et locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .et sources are absent, so each test
 * guards on et data actually existing and activates automatically once
 * the et content/TS batches land.
 */
function hasEtFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.et.${ext}`))
}

test('et pages load Estonian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToEtFile(slug))) continue
    const en = getContentPage(path)
    const et = getContentPage(path, 'et')
    if (!et) { failures.push(`${path}: no et page`); continue }
    if (JSON.stringify(et.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: et content identical to en (fallback)`)
      continue
    }
    if (!isEstonian(JSON.stringify({ ...et.meta, ...et.content }))) {
      failures.push(`${path}: et content has no Estonian text`)
    }
  }
  expect(failures).toEqual([])
})

test('et news posts load Estonian titles', () => {
  if (!hasEtFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const et = getNewsPosts('et')
  const failures: string[] = []
  for (const post of et) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: et title fell back to en`)
      continue
    }
    if (!isEstonian(post.title)) failures.push(`${post.slug}: title not Estonian`)
  }
  expect(failures).toEqual([])
})

test('et products load Estonian copy', () => {
  if (!hasEtFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const et = getContentProducts('et')
  const failures: string[] = []
  for (const p of et) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isEstonian(sample)) failures.push(`${p.slug}: product copy not Estonian`)
  }
  expect(failures).toEqual([])
})

test('et technology articles load Estonian copy', () => {
  if (!hasEtFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const et = getTechArticles('et')
  const failures: string[] = []
  for (const a of et) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: et title fell back to en`); continue }
    if (!isEstonian(a.title)) failures.push(`${a.slug}: title not Estonian`)
  }
  expect(failures).toEqual([])
})

test('et case-use articles load Estonian copy', () => {
  if (!hasEtFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const et = getCaseUses('et')
  const failures: string[] = []
  for (const c of et) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: et title fell back to en`); continue }
    if (!isEstonian(c.title)) failures.push(`${c.slug}: title not Estonian`)
  }
  expect(failures).toEqual([])
})

test('et research topics load Estonian copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.et.yaml'))) return
  const en = getResearchTopics('en')
  const et = getResearchTopics('et')
  const failures: string[] = []
  for (const r of et) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: et overlay fell back to en`)
      continue
    }
    if (!isEstonian(r.readTime)) failures.push(`${r.slug}: readTime not Estonian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('et faqs load Estonian questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.et.yaml'))) return
  const en = getSiteFaqs('en')
  const et = getSiteFaqs('et')
  if (en.length === 0 || et.length === 0) {
    expect(et.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, et.length); i++) {
    const enQ = en[i].q
    const etQ = et[i].q
    if (enQ === etQ) { failures.push(`faq #${i}: et question fell back to en`); continue }
    if (!isEstonian(etQ)) failures.push(`faq #${i}: question not Estonian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .et counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anyEt = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.et\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anyEt) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const etName = name.replace(/(\.(yaml|mdx|md))$/, '.et$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${etName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('et knowledge articles are Estonian with en slug parity', () => {
  if (!knowledge.et || !knowledgeMeta.et) return
  const en = knowledge.en
  const et = pick(knowledge, 'et')
  const failures: string[] = []
  expect(knowledge.et).toBeDefined()
  for (const a of en) {
    const f = et.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in et`); continue }
    assertEstonian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.et.metaTitle).toBeDefined()
  assertEstonian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.et.metaTitle)
  expect(failures).toEqual([])
})

test('et projects are Estonian with en slug parity and invariant assets', () => {
  if (!projects.et || !projectsMeta.et) return
  const en = projects.en
  const et = pick(projects, 'et')
  const failures: string[] = []
  expect(et.length).toBe(en.length)
  for (const p of en) {
    const f = et.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in et`); continue }
    assertEstonian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.et.metaTitle).toBeDefined()
  assertEstonian(failures, 'projectsMeta.metaTitle', projectsMeta.et.metaTitle)
  expect(failures).toEqual([])
})

test('et series landing pages are Estonian with en slug parity', () => {
  if (!seriesPages.et) return
  const en = seriesPages.en
  const et = pick(seriesPages, 'et')
  const failures: string[] = []
  expect(et.length).toBe(en.length)
  for (const s of en) {
    const f = et.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in et`); continue }
    assertEstonian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('et solution pages are Estonian with en slug parity', () => {
  if (!solutionPages.et) return
  const en = solutionPages.en
  const et = pick(solutionPages, 'et')
  const failures: string[] = []
  expect(et.length).toBe(en.length)
  for (const s of en) {
    const f = et.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in et`); continue }
    assertEstonian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('et guides are Estonian with en slug parity', () => {
  if (localizedGuides('et') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const et = localizedGuides('et')
  const failures: string[] = []
  expect(et.length).toBe(en.length)
  for (const g of en) {
    const f = et.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in et`); continue }
    assertEstonian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.et) {
    expect(GUIDE_CARDS.et.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('et home & catalog content is Estonian', () => {
  if (pick(hero, 'et') === hero.en) return
  const failures: string[] = []
  assertEstonian(failures, 'hero.title', `${pick(hero, 'et').titlePre} ${pick(hero, 'et').titleAccent} ${pick(hero, 'et').sub}`)
  assertEstonian(failures, 'products.tagline', pick(products, 'et').title)
  const etItems = pick(products, 'et').items
  const enItems = products.en.items
  expect(etItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = etItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in et products`); continue }
    assertEstonian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertEstonian(failures, 'series.title', `${pick(series, 'et').title} ${pick(series, 'et').items[0].title}`)
  assertEstonian(failures, 'about.story', pick(about, 'et').story.join(' '))
  assertEstonian(failures, 'solve.title', `${pick(solve, 'et').title} ${pick(solve, 'et').items[0].title}`)
  assertEstonian(failures, 'faq', `${pick(faq, 'et').title} ${pick(faq, 'et').items[0].q}`)
  expect(failures).toEqual([])
})

test('et procurement profiles are Estonian with en key parity', () => {
  if (!procurementProfiles.et) return
  const en = procurementProfiles.en
  const et = procurementProfiles.et
  const failures: string[] = []
  expect(Object.keys(et).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = et[slug]
    if (!f) { failures.push(`${slug}: missing in et`); continue }
    assertEstonian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('et procurement MOQ/lead-time rows embed Estonian facts (no English fragments)', () => {
  if (!procurementProfiles.et) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.et)) {
    assertEstonian(failures, `${slug}.moq`, f.moq)
    assertEstonian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Estonian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const etAll = Object.values(FACTS_LOCALE.et).flat().join(' ') + Object.values(FACTS_LOCALE.et.moq).join(' ')
  expect(etAll).toMatch(/päev|tk|tund/)
  expect(etAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(etAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('et product-page customization & OEM application sections are Estonian', () => {
  if (!CUSTOMIZATION_OPTIONS.et || !OEM_APPLICATIONS.et) return
  expect(CUSTOMIZATION_OPTIONS.et.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.et.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertEstonian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.et[i].title + ' ' + CUSTOMIZATION_OPTIONS.et[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertEstonian(failures, `oem-application #${i}`, OEM_APPLICATIONS.et[i].title + ' ' + OEM_APPLICATIONS.et[i].body)
  }
  expect(failures).toEqual([])
})

test('et product FAQ pool is Estonian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.et.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.et[i].q} ${PRODUCT_FAQ_POOL.et[i].a}`
    assertEstonian(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.et[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
