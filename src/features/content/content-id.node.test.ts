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
 * Indonesian markers: Indonesian uses the Latin script like English, so detect
 * high-frequency Indonesian function words plus domain vocabulary that never
 * appears in English copy (same approach as the German test suite).
 */
const INDONESIAN_RE =
  /\b(yang|dan|untuk|dengan|adalah|dari|dalam|tidak|dapat|akan|agar|atau|serta|pada|oleh|setiap|tahun|hari|jam|menit|kami|Anda|nya|itu|ini|apa|apakah|bagaimana|juga|hanya|bisa|sudah|belum|karena|selama|sejak|hingga|antara|tanpa|di|ke|proses|manufaktur|kustom|tiup|papan|resor|sewa|panduan|pengembangan|produk|proyek|studi|kasus|pusat|pengetahuan|edisi|seri|sistem|lantai|konstruksi|kain|pelatihan|pemula|eksplorasi|pesisir|rekreasi|keluarga|armada|komersial|bisnis|biaya|harga|laba|fasilitas|garansi|katalog|sampel|kustomisasi|rekayasa|meluncurkan|mensponsori|berpartisipasi|menghasilkan|dibuat|diproduksi|pendapatan|penyeberangan|bisakah|berapa|saya|pesanan|waktu|sebelum|produksi|pembeli|pabrik)\b/i

/** Wrong-script contamination: Greek, Hebrew, Cyrillic, Arabic, Thai, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0400-\u04FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isIndonesian(text: string): boolean {
  return INDONESIAN_RE.test(text)
}

function pageSlugToIdFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.id.yaml`)
}

test('id pages load Indonesian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToIdFile(slug))) continue
    const en = getContentPage(path)
    const id = getContentPage(path, 'id')
    if (!id) { failures.push(`${path}: no id page`); continue }
    if (JSON.stringify(id.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: id content identical to en (fallback)`)
      continue
    }
    if (!isIndonesian(JSON.stringify({ ...id.meta, ...id.content }))) {
      failures.push(`${path}: id content has no Indonesian text`)
    }
  }
  expect(failures).toEqual([])
})

test('id news posts load Indonesian titles', () => {
  const en = getNewsPosts('en')
  const id = getNewsPosts('id')
  const failures: string[] = []
  for (const post of id) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: id title fell back to en`)
      continue
    }
    if (!isIndonesian(post.title)) failures.push(`${post.slug}: title not Indonesian`)
  }
  expect(failures).toEqual([])
})

test('id products load Indonesian copy', () => {
  const en = getContentProducts('en')
  const id = getContentProducts('id')
  const failures: string[] = []
  for (const p of id) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isIndonesian(sample)) failures.push(`${p.slug}: product copy not Indonesian`)
  }
  expect(failures).toEqual([])
})

test('id technology articles load Indonesian copy', () => {
  const en = getTechArticles('en')
  const id = getTechArticles('id')
  const failures: string[] = []
  for (const a of id) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: id title fell back to en`); continue }
    if (!isIndonesian(a.title)) failures.push(`${a.slug}: title not Indonesian`)
  }
  expect(failures).toEqual([])
})

test('id case-use articles load Indonesian copy', () => {
  const en = getCaseUses('en')
  const id = getCaseUses('id')
  const failures: string[] = []
  for (const c of id) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: id title fell back to en`); continue }
    if (!isIndonesian(c.title)) failures.push(`${c.slug}: title not Indonesian`)
  }
  expect(failures).toEqual([])
})

test('id research topics load Indonesian copy', () => {
  const en = getResearchTopics('en')
  const id = getResearchTopics('id')
  const failures: string[] = []
  for (const r of id) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: id overlay fell back to en`)
      continue
    }
    if (!isIndonesian(r.readTime)) failures.push(`${r.slug}: readTime not Indonesian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('id faqs load Indonesian questions', () => {
  const en = getSiteFaqs('en')
  const id = getSiteFaqs('id')
  if (en.length === 0 || id.length === 0) {
    expect(id.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, id.length); i++) {
    const enQ = en[i].q
    const idQ = id[i].q
    if (enQ === idQ) { failures.push(`faq #${i}: id question fell back to en`); continue }
    if (!isIndonesian(idQ)) failures.push(`faq #${i}: question not Indonesian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has a .id counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const idName = name.replace(/(\.(yaml|mdx|md))$/, '.id$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${idName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertIndonesian(failures: string[], label: string, sample: string) {
  if (!isIndonesian(sample)) failures.push(`${label}: not Indonesian (${sample.slice(0, 60)})`)
}

test('id knowledge articles are Indonesian with en slug parity', () => {
  const en = knowledge.en
  const id = pick(knowledge, 'id')
  const failures: string[] = []
  expect(knowledge.id).toBeDefined()
  for (const a of en) {
    const f = id.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in id`); continue }
    assertIndonesian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.id.metaTitle).toBeDefined()
  assertIndonesian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.id.metaTitle)
  expect(failures).toEqual([])
})

test('id projects are Indonesian with en slug parity and invariant assets', () => {
  const en = projects.en
  const id = pick(projects, 'id')
  const failures: string[] = []
  expect(id.length).toBe(en.length)
  for (const p of en) {
    const f = id.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in id`); continue }
    assertIndonesian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.id.metaTitle).toBeDefined()
  assertIndonesian(failures, 'projectsMeta.metaTitle', projectsMeta.id.metaTitle)
  expect(failures).toEqual([])
})

test('id series landing pages are Indonesian with en slug parity', () => {
  const en = seriesPages.en
  const id = pick(seriesPages, 'id')
  const failures: string[] = []
  expect(id.length).toBe(en.length)
  for (const s of en) {
    const f = id.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in id`); continue }
    assertIndonesian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('id solution pages are Indonesian with en slug parity', () => {
  const en = solutionPages.en
  const id = pick(solutionPages, 'id')
  const failures: string[] = []
  expect(id.length).toBe(en.length)
  for (const s of en) {
    const f = id.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in id`); continue }
    assertIndonesian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('id guides are Indonesian with en slug parity', () => {
  const en = localizedGuides('en')
  const id = localizedGuides('id')
  const failures: string[] = []
  expect(id.length).toBe(en.length)
  for (const g of en) {
    const f = id.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in id`); continue }
    assertIndonesian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.id
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('id home & catalog content is Indonesian', () => {
  const failures: string[] = []
  assertIndonesian(failures, 'hero.title', `${pick(hero, 'id').titlePre} ${pick(hero, 'id').titleAccent} ${pick(hero, 'id').sub}`)
  assertIndonesian(failures, 'products.tagline', pick(products, 'id').title)
  const idItems = pick(products, 'id').items
  const enItems = products.en.items
  expect(idItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = idItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in id products`); continue }
    assertIndonesian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertIndonesian(failures, 'series.title', `${pick(series, 'id').title} ${pick(series, 'id').items[0].title}`)
  assertIndonesian(failures, 'about.story', pick(about, 'id').story.join(' '))
  assertIndonesian(failures, 'solve.title', `${pick(solve, 'id').title} ${pick(solve, 'id').items[0].title}`)
  assertIndonesian(failures, 'faq', `${pick(faq, 'id').title} ${pick(faq, 'id').items[0].q}`)
  expect(failures).toEqual([])
})

test('id procurement profiles are Indonesian with en key parity', () => {
  const en = procurementProfiles.en
  const id = procurementProfiles.id
  const failures: string[] = []
  expect(Object.keys(id).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = id[slug]
    if (!f) { failures.push(`${slug}: missing in id`); continue }
    assertIndonesian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('id procurement MOQ/lead-time rows embed Indonesian facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.id)) {
    assertIndonesian(failures, `${slug}.moq`, f.moq)
    assertIndonesian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Indonesian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const idAll = Object.values(FACTS_LOCALE.id).flat().join(' ') + Object.values(FACTS_LOCALE.id.moq).join(' ')
  expect(idAll).toMatch(/hari|jam|unit/)
  expect(idAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bunits\b/)
  expect(idAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('id product-page customization & OEM application sections are Indonesian', () => {
  expect(CUSTOMIZATION_OPTIONS.id).toBeDefined()
  expect(OEM_APPLICATIONS.id).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.id.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.id.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertIndonesian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.id[i].title + ' ' + CUSTOMIZATION_OPTIONS.id[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertIndonesian(failures, `oem-application #${i}`, OEM_APPLICATIONS.id[i].title + ' ' + OEM_APPLICATIONS.id[i].body)
  }
  expect(failures).toEqual([])
})

test('id product FAQ pool is Indonesian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.id.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.id[i].q} ${PRODUCT_FAQ_POOL.id[i].a}`
    assertIndonesian(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.id[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
