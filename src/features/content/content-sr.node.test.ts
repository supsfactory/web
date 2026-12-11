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
 * Serbian markers: Serbian uses the Cyrillic script, so detect
 * high-frequency Serbian domain vocabulary that never appears in English
 * copy (same approach as the Bulgarian suite, minus the \b word
 * boundaries — Cyrillic letters are non-word characters for \b, so the
 * lexicon is matched as bare stems). Russian contamination is guarded
 * separately by RUSSIAN_LEXICON_RE and FOREIGN_LETTER_RE below.
 */
const SERBIAN_RE =
  /(даск|произвођ|фабрик|квалитет|узорц|упит|гаранци|рок|испорук|залих|производ|материјал|робн|исплат|достав|пакет|спорт|вод|језер|мор|туриз|образов|стручн|безбедн|сертифик|стандард|преглед|надзор|процес|технолог|развој|истражив|знањ|трг|купц|странк|партнер|марк|модел|величин|бој|тежин|дуг|ширин|дебљин|висок|под|чврстоћ|ваздух|притисак|ветар|талас|весл|педал|минут|читањ|приватн|предузећ|комерцијалн|индустријск|лет|годин|мес|дан|сат|ком|плов|пловил|рекреатив|тренинг|такмичар|клуб|школ|уч|радион|сервис|поправ|резерв|ученик|студент|родитељ|дет|породиц|пријатељ|колег|напух|систем|конструкциј|тканин|обрат|околин|понуд|цен|наруч|припрем|запос|прилагод|прилагођ|платформ|доступн|програм|флот|обук|почет|излаг|излаж|бира|је|вољ|шта|кој|какв|колик|мож|треб|им|јест)/i

/** Russian contamination: Russian-only lexicon that never appears in
 *  Serbian prose (mirrors the Bulgarian suite). */
const RUSSIAN_LEXICON_RE = /это|этот|чтобы|очень|также|будет|года/

/** Cyrillic letters that Serbian never uses: ё ы э й щ ъ ь. */
const FOREIGN_LETTER_RE = /[ыэёйщъь]/

/** Wrong-script contamination: Greek, Hebrew, Arabic, Thai, Hangul, kana,
 *  CJK. Cyrillic is Serbian's own script; Latin stays allowed for the
 *  kept-English B2B terms, brands and standards (mirrors the bg suite). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isSerbian(text: string): boolean {
  return SERBIAN_RE.test(text)
}

function assertSerbian(failures: string[], label: string, sample: string) {
  if (!isSerbian(sample)) failures.push(`${label}: not Serbian (${sample.slice(0, 60)})`)
}

function pageSlugToSrFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.sr.yaml`)
}

/**
 * The sr locale is scaffolded ahead of its content batch: the loader and
 * `pick` fall back to en while the .sr sources are absent, so each test
 * guards on sr data actually existing and activates automatically once
 * the sr content/TS batches land.
 */
function hasSrFiles(dir: string, ext: 'yaml' | 'md' | 'mdx'): boolean {
  return readdirSync(resolve(contentRoot, dir)).some((name) => name.endsWith(`.sr.${ext}`))
}

test('sr pages load Serbian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToSrFile(slug))) continue
    const en = getContentPage(path)
    const sr = getContentPage(path, 'sr')
    if (!sr) { failures.push(`${path}: no sr page`); continue }
    if (JSON.stringify(sr.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: sr content identical to en (fallback)`)
      continue
    }
    if (!isSerbian(JSON.stringify({ ...sr.meta, ...sr.content }))) {
      failures.push(`${path}: sr content has no Serbian text`)
    }
  }
  expect(failures).toEqual([])
})

test('sr news posts load Serbian titles', () => {
  if (!hasSrFiles('news', 'mdx')) return
  const en = getNewsPosts('en')
  const sr = getNewsPosts('sr')
  const failures: string[] = []
  for (const post of sr) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: sr title fell back to en`)
      continue
    }
    if (!isSerbian(post.title)) failures.push(`${post.slug}: title not Serbian`)
  }
  expect(failures).toEqual([])
})

test('sr products load Serbian copy', () => {
  if (!hasSrFiles('products', 'mdx')) return
  const en = getContentProducts('en')
  const sr = getContentProducts('sr')
  const failures: string[] = []
  for (const p of sr) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isSerbian(sample)) failures.push(`${p.slug}: product copy not Serbian`)
  }
  expect(failures).toEqual([])
})

test('sr technology articles load Serbian copy', () => {
  if (!hasSrFiles('technology', 'md')) return
  const en = getTechArticles('en')
  const sr = getTechArticles('sr')
  const failures: string[] = []
  for (const a of sr) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: sr title fell back to en`); continue }
    if (!isSerbian(a.title)) failures.push(`${a.slug}: title not Serbian`)
  }
  expect(failures).toEqual([])
})

test('sr case-use articles load Serbian copy', () => {
  if (!hasSrFiles('case-use', 'md')) return
  const en = getCaseUses('en')
  const sr = getCaseUses('sr')
  const failures: string[] = []
  for (const c of sr) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: sr title fell back to en`); continue }
    if (!isSerbian(c.title)) failures.push(`${c.slug}: title not Serbian`)
  }
  expect(failures).toEqual([])
})

test('sr research topics load Serbian copy', () => {
  if (!existsSync(resolve(contentRoot, 'site/research.sr.yaml'))) return
  const en = getResearchTopics('en')
  const sr = getResearchTopics('sr')
  const failures: string[] = []
  for (const r of sr) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: sr overlay fell back to en`)
      continue
    }
    if (!isSerbian(r.readTime)) failures.push(`${r.slug}: readTime not Serbian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('sr faqs load Serbian questions', () => {
  if (!existsSync(resolve(contentRoot, 'site/faqs.sr.yaml'))) return
  const en = getSiteFaqs('en')
  const sr = getSiteFaqs('sr')
  if (en.length === 0 || sr.length === 0) {
    expect(sr.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, sr.length); i++) {
    const enQ = en[i].q
    const srQ = sr[i].q
    if (enQ === srQ) { failures.push(`faq #${i}: sr question fell back to en`); continue }
    if (!isSerbian(srQ)) failures.push(`faq #${i}: question not Serbian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .sr counterpart (except locale-agnostic site/pages.yaml)', () => {
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  const anySr = dirs.some((dir) =>
    readdirSync(resolve(contentRoot, dir)).some((name) => /\.sr\.(yaml|mdx|md)$/.test(name)),
  )
  if (!anySr) return
  const missing: string[] = []
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const srName = name.replace(/(\.(yaml|mdx|md))$/, '.sr$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${srName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

test('sr knowledge articles are Serbian with en slug parity', () => {
  if (!knowledge.sr || !knowledgeMeta.sr) return
  const en = knowledge.en
  const sr = pick(knowledge, 'sr')
  const failures: string[] = []
  expect(knowledge.sr).toBeDefined()
  for (const a of en) {
    const f = sr.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in sr`); continue }
    assertSerbian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.sr.metaTitle).toBeDefined()
  assertSerbian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.sr.metaTitle)
  expect(failures).toEqual([])
})

test('sr projects are Serbian with en slug parity and invariant assets', () => {
  if (!projects.sr || !projectsMeta.sr) return
  const en = projects.en
  const sr = pick(projects, 'sr')
  const failures: string[] = []
  expect(sr.length).toBe(en.length)
  for (const p of en) {
    const f = sr.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in sr`); continue }
    assertSerbian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.sr.metaTitle).toBeDefined()
  assertSerbian(failures, 'projectsMeta.metaTitle', projectsMeta.sr.metaTitle)
  expect(failures).toEqual([])
})

test('sr series landing pages are Serbian with en slug parity', () => {
  if (!seriesPages.sr) return
  const en = seriesPages.en
  const sr = pick(seriesPages, 'sr')
  const failures: string[] = []
  expect(sr.length).toBe(en.length)
  for (const s of en) {
    const f = sr.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sr`); continue }
    assertSerbian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sr solution pages are Serbian with en slug parity', () => {
  if (!solutionPages.sr) return
  const en = solutionPages.en
  const sr = pick(solutionPages, 'sr')
  const failures: string[] = []
  expect(sr.length).toBe(en.length)
  for (const s of en) {
    const f = sr.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in sr`); continue }
    assertSerbian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('sr guides are Serbian with en slug parity', () => {
  if (localizedGuides('sr') === localizedGuides('en')) return
  const en = localizedGuides('en')
  const sr = localizedGuides('sr')
  const failures: string[] = []
  expect(sr.length).toBe(en.length)
  for (const g of en) {
    const f = sr.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in sr`); continue }
    assertSerbian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  if (GUIDE_CARDS.sr) {
    expect(GUIDE_CARDS.sr.length).toBe(GUIDE_CARDS.en.length)
  }
})

test('sr home & catalog content is Serbian', () => {
  if (pick(hero, 'sr') === hero.en) return
  const failures: string[] = []
  assertSerbian(failures, 'hero.title', `${pick(hero, 'sr').titlePre} ${pick(hero, 'sr').titleAccent} ${pick(hero, 'sr').sub}`)
  assertSerbian(failures, 'products.tagline', pick(products, 'sr').title)
  const srItems = pick(products, 'sr').items
  const enItems = products.en.items
  expect(srItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = srItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in sr products`); continue }
    assertSerbian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertSerbian(failures, 'series.title', `${pick(series, 'sr').title} ${pick(series, 'sr').items[0].title}`)
  assertSerbian(failures, 'about.story', pick(about, 'sr').story.join(' '))
  assertSerbian(failures, 'solve.title', `${pick(solve, 'sr').title} ${pick(solve, 'sr').items[0].title}`)
  assertSerbian(failures, 'faq', `${pick(faq, 'sr').title} ${pick(faq, 'sr').items[0].q}`)
  expect(failures).toEqual([])
})

test('sr procurement profiles are Serbian with en key parity', () => {
  if (!procurementProfiles.sr) return
  const en = procurementProfiles.en
  const sr = procurementProfiles.sr
  const failures: string[] = []
  expect(Object.keys(sr).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = sr[slug]
    if (!f) { failures.push(`${slug}: missing in sr`); continue }
    assertSerbian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('sr procurement MOQ/lead-time rows embed Serbian facts (no English fragments)', () => {
  if (!procurementProfiles.sr) return
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.sr)) {
    assertSerbian(failures, `${slug}.moq`, f.moq)
    assertSerbian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).toMatch(/[\u0400-\u04FF]/)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(f.moq + f.leadTime).not.toMatch(RUSSIAN_LEXICON_RE)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_LETTER_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Serbian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const srAll = Object.values(FACTS_LOCALE.sr).flat().join(' ') + Object.values(FACTS_LOCALE.sr.moq).join(' ')
  expect(srAll).toMatch(/[\u0400-\u04FF]/)
  expect(srAll).toMatch(/дана|комада/)
  expect(srAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(srAll).not.toMatch(FOREIGN_SCRIPT_RE)
  expect(srAll).not.toMatch(RUSSIAN_LEXICON_RE)
  expect(srAll).not.toMatch(FOREIGN_LETTER_RE)
})

test('sr product-page customization & OEM application sections are Serbian', () => {
  if (!CUSTOMIZATION_OPTIONS.sr || !OEM_APPLICATIONS.sr) return
  expect(CUSTOMIZATION_OPTIONS.sr.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.sr.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertSerbian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.sr[i].title + ' ' + CUSTOMIZATION_OPTIONS.sr[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertSerbian(failures, `oem-application #${i}`, OEM_APPLICATIONS.sr[i].title + ' ' + OEM_APPLICATIONS.sr[i].body)
  }
  expect(failures).toEqual([])
})

test('sr product FAQ pool is Serbian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.sr.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.sr[i].q} ${PRODUCT_FAQ_POOL.sr[i].a}`
    assertSerbian(failures, `faq #${i}`, qa)
    expect(qa).toMatch(/[\u0400-\u04FF]/)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(qa).not.toMatch(RUSSIAN_LEXICON_RE)
    expect(qa).not.toMatch(FOREIGN_LETTER_RE)
    expect(PRODUCT_FAQ_POOL.sr[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
  const allSr = PRODUCT_FAQ_POOL.sr.map((f) => `${f.q} ${f.a}`).join(' ')
  expect(allSr).toMatch(/ђ/)
  expect(allSr).toMatch(/ћ/)
  expect(allSr).toMatch(/ј/)
  expect(allSr).toMatch(/љ/)
  expect(allSr).toMatch(/њ/)
  expect(allSr).toMatch(/џ/)
})
