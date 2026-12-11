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
 * Slovak markers: Slovak uses the Latin script like English, so detect
 * high-frequency Slovak domain vocabulary that never appears in English
 * copy, plus the diacritics á ä č ď é í ľ ň ó ô š ť ú ý ž as strong
 * signals (same approach as the Croatian suite).
 */
const SLOVAK_RE =
  /\b(výrobn\w*|výrob\w*|vyráb\w*|továr\w*|tovar\w*|kvalit\w*|záru\w*|vzor\w*|objednáv\w*|ponuk\w*|garanci\w*|dodáv\w*|dodac\w*|dodan\w*|dodatočn\w*|materiál\w*|platb\w*|platobn\w*|balen\w*|obal\w*|rozmer\w*|klient\w*|akont\w*|dosk\w*|dosie\w*|kus\w*|séri\w*|sprievodc\w*|príručk\w*|novink\w*|správ\w*|certifik\w*|špecifik\w*|grafik\w*|znač\w*|sponzor\w*|prechod\w*|jazer\w*|záchrann\w*|nafukovac\w*|námorn\w*|použit\w*|použív\w*|partnerstv\w*|výber\w*|vyber\w*|uvádz\w*|spusten\w*|spúšť\w*|systém\w*|konštrukc\w*|tkanin\w*|rodin\w*|vodn\w*|voda|vody|vode|vodu|vodou|rekreac\w*|kto|kde|ako|môž\w*|mož\w*|vlastn\w*|výkres\w*|nákres\w*|odoln\w*|nepriepust\w*|neprievzduš\w*|podmienk\w*|nákup\w*|obstaráv\w*|komerčn\w*|kompletn\w*|náhradn\w*|diel\w*|flotil\w*|poradenstv\w*|odporúča\w*|bezpečn\w*|reláci\w*|dostupn\w*|prispôsob\w*|palub\w*|podložk\w*|podklad\w*|rezan\w*|priľnav\w*|dizajn\w*|zabezpeč\w*|zaisť\w*|automatick\w*|meran\w*|merac\w*|kontrol\w*|tlak\w*|skúšk\w*|zákazník\w*|overen\w*|overi\w*|termín\w*|pádlov\w*|hodin\w*|minút\w*|dni|dní|spoločn\w*|trh\w*|dopyt\w*|závod\w*|veľkos\w*|farb\w*|montáž\w*|príslušenstv\w*|forma|formy|forme|formu|foriem|zábav\w*)\b|[áäčďéíľňóôšťúýž]/i

/** Wrong-script contamination: Greek, Cyrillic, Hebrew, Arabic, Thai, Hangul, kana, CJK. */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0400-\u04FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isSlovak(text: string): boolean {
  return SLOVAK_RE.test(text)
}

function pageSlugToSkFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.sk.yaml`)
}

test('sk pages load Slovak content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToSkFile(slug))) continue
    const en = getContentPage(path)
    const sk = getContentPage(path, 'sk')
    if (!sk) { failures.push(`${path}: no sk page`); continue }
    if (JSON.stringify(sk.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: sk content identical to en (fallback)`)
      continue
    }
    if (!isSlovak(JSON.stringify({ ...sk.meta, ...sk.content }))) {
      failures.push(`${path}: sk content has no Slovak text`)
    }
  }
  expect(failures).toEqual([])
})

test('sk news posts load Slovak titles', () => {
  const en = getNewsPosts('en')
  const sk = getNewsPosts('sk')
  const failures: string[] = []
  for (const post of sk) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: sk title fell back to en`)
      continue
    }
    if (!isSlovak(post.title)) failures.push(`${post.slug}: title not Slovak`)
  }
  expect(failures).toEqual([])
})

test('sk products load Slovak copy', () => {
  const en = getContentProducts('en')
  const sk = getContentProducts('sk')
  const failures: string[] = []
  for (const p of sk) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isSlovak(sample)) failures.push(`${p.slug}: product copy not Slovak`)
  }
  expect(failures).toEqual([])
})

test('sk technology articles load Slovak copy', () => {
  const en = getTechArticles('en')
  const sk = getTechArticles('sk')
  const failures: string[] = []
  for (const a of sk) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: sk title fell back to en`); continue }
    if (!isSlovak(a.title)) failures.push(`${a.slug}: title not Slovak`)
  }
  expect(failures).toEqual([])
})

test('sk case-use articles load Slovak copy', () => {
  const en = getCaseUses('en')
  const sk = getCaseUses('sk')
  const failures: string[] = []
  for (const c of sk) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: sk title fell back to en`); continue }
    if (!isSlovak(c.title)) failures.push(`${c.slug}: title not Slovak`)
  }
  expect(failures).toEqual([])
})

test('sk research topics load Slovak copy', () => {
  const en = getResearchTopics('en')
  const sk = getResearchTopics('sk')
  const failures: string[] = []
  for (const r of sk) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: sk overlay fell back to en`)
      continue
    }
    if (!isSlovak(r.readTime)) failures.push(`${r.slug}: readTime not Slovak (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('sk faqs load Slovak questions', () => {
  const en = getSiteFaqs('en')
  const sk = getSiteFaqs('sk')
  if (en.length === 0 || sk.length === 0) {
    expect(sk.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, sk.length); i++) {
    const enQ = en[i].q
    const skQ = sk[i].q
    if (enQ === skQ) { failures.push(`faq #${i}: sk question fell back to en`); continue }
    if (!isSlovak(skQ)) failures.push(`faq #${i}: question not Slovak`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .sk counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const skName = name.replace(/(\.(yaml|mdx|md))$/, '.sk$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${skName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertSlovak(failures: string[], label: string, sample: string) {
  if (!isSlovak(sample)) failures.push(`${label}: not Slovak (${sample.slice(0, 60)})`)
}

test('sk knowledge articles are Slovak with en slug parity', () => {
  const en = knowledge.en
  const sk = pick(knowledge, 'sk')
  const failures: string[] = []
  expect(knowledge.sk).toBeDefined()
  for (const a of en) {
    const f = sk.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in sk`); continue }
    assertSlovak(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.sk.metaTitle).toBeDefined()
  assertSlovak(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.sk.metaTitle)
  expect(failures).toEqual([])
})

test('sk projects are Slovak with en slug parity and invariant assets', () => {
  const en = projects.en
  const sk = pick(projects, 'sk')
  const failures: string[] = []
  expect(sk.length).toBe(en.length)
  for (const p of en) {
    const f = sk.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in sk`); continue }
    assertSlovak(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.sk.metaTitle).toBeDefined()
  assertSlovak(failures, 'projectsMeta.metaTitle', projectsMeta.sk.metaTitle)
  expect(failures).toEqual([])
})

test('sk series landing pages are Slovak with en slug parity', () => {
  const en = seriesPages.en
  const sk = pick(seriesPages, 'sk')
  const failures: string[] = []
  expect(sk.length).toBe(en.length)
  for (const s of en) {
    const f = sk.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sk`); continue }
    assertSlovak(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sk solution pages are Slovak with en slug parity', () => {
  const en = solutionPages.en
  const sk = pick(solutionPages, 'sk')
  const failures: string[] = []
  expect(sk.length).toBe(en.length)
  for (const s of en) {
    const f = sk.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sk`); continue }
    assertSlovak(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sk guides are Slovak with en slug parity', () => {
  const en = localizedGuides('en')
  const sk = localizedGuides('sk')
  const failures: string[] = []
  expect(sk.length).toBe(en.length)
  for (const g of en) {
    const f = sk.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in sk`); continue }
    assertSlovak(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.sk
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('sk home & catalog content is Slovak', () => {
  const failures: string[] = []
  assertSlovak(failures, 'hero.title', `${pick(hero, 'sk').titlePre} ${pick(hero, 'sk').titleAccent} ${pick(hero, 'sk').sub}`)
  assertSlovak(failures, 'products.tagline', pick(products, 'sk').title)
  const skItems = pick(products, 'sk').items
  const enItems = products.en.items
  expect(skItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = skItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in sk products`); continue }
    assertSlovak(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertSlovak(failures, 'series.title', `${pick(series, 'sk').title} ${pick(series, 'sk').items[0].title}`)
  assertSlovak(failures, 'about.story', pick(about, 'sk').story.join(' '))
  assertSlovak(failures, 'solve.title', `${pick(solve, 'sk').title} ${pick(solve, 'sk').items[0].title}`)
  assertSlovak(failures, 'faq', `${pick(faq, 'sk').title} ${pick(faq, 'sk').items[0].q}`)
  expect(failures).toEqual([])
})

test('sk procurement profiles are Slovak with en key parity', () => {
  const en = procurementProfiles.en
  const sk = procurementProfiles.sk
  const failures: string[] = []
  expect(Object.keys(sk).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = sk[slug]
    if (!f) { failures.push(`${slug}: missing in sk`); continue }
    assertSlovak(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('sk procurement MOQ/lead-time rows embed Slovak facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.sk)) {
    assertSlovak(failures, `${slug}.moq`, f.moq)
    assertSlovak(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Slovak shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const skAll = Object.values(FACTS_LOCALE.sk).flat().join(' ') + Object.values(FACTS_LOCALE.sk.moq).join(' ')
  expect(skAll).toMatch(/dní|ks|kusov/)
  expect(skAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(skAll).not.toMatch(FOREIGN_SCRIPT_RE)
})

test('sk product-page customization & OEM application sections are Slovak', () => {
  expect(CUSTOMIZATION_OPTIONS.sk).toBeDefined()
  expect(OEM_APPLICATIONS.sk).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.sk.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.sk.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertSlovak(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.sk[i].title + ' ' + CUSTOMIZATION_OPTIONS.sk[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertSlovak(failures, `oem-application #${i}`, OEM_APPLICATIONS.sk[i].title + ' ' + OEM_APPLICATIONS.sk[i].body)
  }
  expect(failures).toEqual([])
})

test('sk product FAQ pool is Slovak (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.sk.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.sk[i].q} ${PRODUCT_FAQ_POOL.sk[i].a}`
    assertSlovak(failures, `faq #${i}`, qa)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(PRODUCT_FAQ_POOL.sk[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
})
