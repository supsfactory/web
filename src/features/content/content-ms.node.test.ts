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
 * Malay markers: Malay uses the Latin script like English, so detect
 * high-frequency Malay function words plus domain vocabulary drawn from
 * the ms dictionaries (ms-ui.ts / ms-product.ts) that never appears in
 * English copy (same approach as the Indonesian and German suites, with
 * \b word boundaries so Latin stems cannot match inside English words).
 */
const MALAY_RE =
  /\b(yang|dan|untuk|dengan|adalah|ialah|daripada|dalam|tidak|boleh|akan|atau|serta|oleh|setiap|tahun|hari|minit|kami|anda|itu|ini|apakah|bagaimana|juga|hanya|sudah|belum|kerana|semasa|sejak|hingga|antara|tanpa|mereka|saya|lebih|apabila|selepas|sebelum|kepada|papan|pengeluar|jenama|kualiti|pesanan|penghantaran|harga|pelanggan|pembeli|pembinaan|tekanan|sampel|pensampelan|kilang|pengeluaran|pembungkusan|acuan|perkakasan|armada|sewaan|kelab|sekolah|pengedar|pengimport|peruncit|pembekal|panduan|pensijilan|jaminan|kuantiti|tersuai|penerapan|bukti|projek|syarikat|pasaran|pelancaran|gulungan|fabrik|binaan|kelajuan|kestabilan|kunci|dayung|kayuh|tiup|injap|perniagaan|perkhidmatan|penyelesaian|keperluan|konfigurasi|diluluskan|disahkan|dihantar|dibina|dikuarkan|pusat|pengetahuan|kajian|berita|teknologi|pembangunan|kejuruteraan|prototaip|helaian|borang|peralatan|perancangan|perkapalan|pemeriksaan|pihak|sumber|pematuhan|kimpalan|percetakan|pemasangan|pengujian|susutan|nombor|siri|spesifikasi|tarikh|sebut|siapakah|manakah|produk|dikeluarkan|pembuatan|premis|pengurusan|menaja|pelintasan|sistem|lantai|kain|gred|marin|latihan|pemula|penerokaan|pesisir|rekreasi|keluarga)\b/i

/** Wrong-script contamination: Cyrillic, Greek, Hebrew, Arabic, Thai, Hangul, kana, CJK —
 *  scripts Malay never uses. Latin stays allowed for the kept-English
 *  B2B terms, brands and standards (mirrors the id suite's guard). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isMalay(text: string): boolean {
  return MALAY_RE.test(text)
}

function assertMalay(failures: string[], label: string, sample: string) {
  if (!isMalay(sample)) failures.push(`${label}: not Malay (${sample.slice(0, 60)})`)
}

function pageSlugToMsFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.ms.yaml`)
}

/**
 * The ms locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .ms sources are absent, so each test
 * guards on ms data actually existing and activates automatically once
 * the ms content/TS batches land.
 */
function hasMsFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.ms.${ext}`))
}

test('ms pages load Malay content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToMsFile(slug))) continue
    const en = getContentPage(path)
    const ms = getContentPage(path, 'ms')
    if (!ms) { failures.push(`${path}: no ms page`); continue }
    if (JSON.stringify(ms.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: ms content identical to en (fallback)`)
      continue
    }
    if (!isMalay(JSON.stringify({ ...ms.meta, ...ms.content }))) {
      failures.push(`${path}: ms content has no Malay text`)
    }
  }
  expect(failures).toEqual([])
})

test('ms news posts load Malay titles', () => {
  if (!hasMsFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const ms = getNewsPosts('ms')
  const failures: string[] = []
  for (const post of ms) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: ms title fell back to en`)
      continue
    }
    if (!isMalay(post.title)) failures.push(`${post.slug}: title not Malay`)
  }
  expect(failures).toEqual([])
})

test('ms products load Malay copy', () => {
  if (!hasMsFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const ms = getContentProducts('ms')
  const failures: string[] = []
  for (const p of ms) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isMalay(sample)) failures.push(`${p.slug}: product copy not Malay`)
  }
  expect(failures).toEqual([])
})

test('ms technology articles load Malay copy', () => {
  if (!hasMsFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const ms = getTechArticles('ms')
  const failures: string[] = []
  for (const a of ms) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: ms title fell back to en`); continue }
    if (!isMalay(a.title)) failures.push(`${a.slug}: title not Malay`)
  }
  expect(failures).toEqual([])
})

test('ms case-use articles load Malay copy', () => {
  if (!hasMsFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const ms = getCaseUses('ms')
  const failures: string[] = []
  for (const c of ms) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: ms title fell back to en`); continue }
    if (!isMalay(c.title)) failures.push(`${c.slug}: title not Malay`)
  }
  expect(failures).toEqual([])
})

test('ms research topics load Malay copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.ms.yaml'))) return
  const en = getResearchTopics('en')
  const ms = getResearchTopics('ms')
  const failures: string[] = []
  for (const r of ms) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: ms overlay fell back to en`)
      continue
    }
    if (!isMalay(r.readTime)) failures.push(`${r.slug}: readTime not Malay (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('ms faqs load Malay questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.ms.yaml'))) return
  const en = getSiteFaqs('en')
  const ms = getSiteFaqs('ms')
  if (en.length === 0 || ms.length === 0) {
    expect(ms.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, ms.length); i++) {
    const enQ = en[i].q
    const msQ = ms[i].q
    if (enQ === msQ) { failures.push(`faq #${i}: ms question fell back to en`); continue }
    if (!isMalay(msQ)) failures.push(`faq #${i}: question not Malay`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .ms counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anyMs = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.ms\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anyMs) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const msName = name.replace(/(\.(yaml|mdx|md))$/, '.ms$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${msName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('ms knowledge articles are Malay with en slug parity', () => {
  if (!knowledge.ms || !knowledgeMeta.ms) return
  const en = knowledge.en
  const ms = pick(knowledge, 'ms')
  const failures: string[] = []
  expect(knowledge.ms).toBeDefined()
  for (const a of en) {
    const f = ms.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in ms`); continue }
    assertMalay(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.ms.metaTitle).toBeDefined()
  assertMalay(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.ms.metaTitle)
  expect(failures).toEqual([])
})

test('ms projects are Malay with en slug parity and invariant assets', () => {
  if (!projects.ms || !projectsMeta.ms) return
  const en = projects.en
  const ms = pick(projects, 'ms')
  const failures: string[] = []
  expect(ms.length).toBe(en.length)
  for (const p of en) {
    const f = ms.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in ms`); continue }
    assertMalay(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.ms.metaTitle).toBeDefined()
  assertMalay(failures, 'projectsMeta.metaTitle', projectsMeta.ms.metaTitle)
  expect(failures).toEqual([])
})

test('ms series landing pages are Malay with en slug parity', () => {
  if (!seriesPages.ms) return
  const en = seriesPages.en
  const ms = pick(seriesPages, 'ms')
  const failures: string[] = []
  expect(ms.length).toBe(en.length)
  for (const s of en) {
    const f = ms.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ms`); continue }
    assertMalay(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ms solution pages are Malay with en slug parity', () => {
  if (!solutionPages.ms) return
  const en = solutionPages.en
  const ms = pick(solutionPages, 'ms')
  const failures: string[] = []
  expect(ms.length).toBe(en.length)
  for (const s of en) {
    const f = ms.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in ms`); continue }
    assertMalay(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('ms guides are Malay with en slug parity', () => {
  if (localizedGuides('ms') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const ms = localizedGuides('ms')
  const failures: string[] = []
  expect(ms.length).toBe(en.length)
  for (const g of en) {
    const f = ms.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in ms`); continue }
    assertMalay(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.ms) {
    expect(GUIDE_CARDS.ms.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('ms home & catalog content is Malay', () => {
  if (pick(hero, 'ms') === hero.en) return
  const failures: string[] = []
  assertMalay(failures, 'hero.title', `${pick(hero, 'ms').titlePre} ${pick(hero, 'ms').titleAccent} ${pick(hero, 'ms').sub}`)
  assertMalay(failures, 'products.tagline', pick(products, 'ms').title)
  const msItems = pick(products, 'ms').items
  const enItems = products.en.items
  expect(msItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = msItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in ms products`); continue }
    assertMalay(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertMalay(failures, 'series.title', `${pick(series, 'ms').title} ${pick(series, 'ms').items[0].title}`)
  assertMalay(failures, 'about.story', pick(about, 'ms').story.join(' '))
  assertMalay(failures, 'solve.title', `${pick(solve, 'ms').title} ${pick(solve, 'ms').items[0].title}`)
  assertMalay(failures, 'faq', `${pick(faq, 'ms').title} ${pick(faq, 'ms').items[0].q}`)
  expect(failures).toEqual([])
})

test('ms procurement profiles are Malay with en key parity', () => {
  if (!procurementProfiles.ms) return
  const en = procurementProfiles.en
  const ms = procurementProfiles.ms
  const failures: string[] = []
  expect(Object.keys(ms).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = ms[slug]
    if (!f) { failures.push(`${slug}: missing in ms`); continue }
    assertMalay(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('ms procurement MOQ/lead-time rows embed Malay facts (no English fragments)', () => {
  if (!procurementProfiles.ms) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.ms)) {
    assertMalay(failures, `${slug}.moq`, f.moq)
    assertMalay(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Malay shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const msAll = Object.values(FACTS_LOCALE.ms).flat().join(' ') + Object.values(FACTS_LOCALE.ms.moq).join(' ')
  expect(msAll).toMatch(/hari|unit/)
  expect(msAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(msAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('ms product-page customization & OEM application sections are Malay', () => {
  if (!CUSTOMIZATION_OPTIONS.ms || !OEM_APPLICATIONS.ms) return
  expect(CUSTOMIZATION_OPTIONS.ms.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.ms.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertMalay(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.ms[i].title + ' ' + CUSTOMIZATION_OPTIONS.ms[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertMalay(failures, `oem-application #${i}`, OEM_APPLICATIONS.ms[i].title + ' ' + OEM_APPLICATIONS.ms[i].body)
  }
  expect(failures).toEqual([])
})

test('ms product FAQ pool is Malay (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.ms.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.ms[i].q} ${PRODUCT_FAQ_POOL.ms[i].a}`
    assertMalay(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.ms[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
