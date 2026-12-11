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
 * Bulgarian markers: Bulgarian uses the Cyrillic script, so detect
 * high-frequency Bulgarian domain vocabulary that never appears in English
 * copy (same approach as the Slovak suite, minus the \b word boundaries —
 * Cyrillic letters are non-word characters for \b, so the lexicon is
 * matched as bare stems). Russian contamination is guarded separately by
 * RUSSIAN_LEXICON_RE below.
 */
const BULGARIAN_RE =
  /(дъск|завод|фабрик|производител|производств|производство|качеств|образец|образци|мостр|запитван|гаранци|срок|сертификат|доставчик|партньор|клиент|търговск|търговия|модел|дизайн|цвет|размер|тегло|наляган|материал|платформа|плат|технологи|процес|контрол|проверк|изпитван|лаборатор|екип|екипировк|услуг|решени|пазар|марк|насоки|туризъм|наем|курорт|клуб|тренировк|спасяван|риболов|гребан|опаковк|поръчк|депозит|износ|експорт|весл|съоръжен|безопасност|издръжливост|конструкци|шев|завар|калъп|сглобяван|партид|инспекци|одит|спецификаци|график|аксесоар|подложк|ролк|водн|спорт|надуваем|персонализиран|съществуващ|одобрен|потвърден|работн|площ|ключови|готови|броя|бройки|дни|часов|минут|това|който|когато|какво|какво е|как|можете|можем|правим|произвеждаме|предлагаме|осигуряваме|доставяме|отговаряме|изпратете|кажете|моля|благодар|съм|също|вече|още|само|ще|гъвкав|брандиран|сери|ръководств|рентал|бизнес|разход|флот|ценообразуван|печалб|подгответ|вашия|лятото|съвет|поддръжк|пикови|сезон|титулярен|спонсор|преминаван|езер|избра|своят|програм|систем|обучение|начинаещ|крайбрежн|изследван|мин|четене|кой|къде|произвеждат|продукт|осигурява|разработк|мога|произведа|чертеж|поръча|прототип|център|знани)/i

/** Russian contamination: Russian-only lexicon that never appears in
 *  Bulgarian prose (она/они are deliberately excluded — they collide as
 *  substrings with Bulgarian words like персонализация). */
const RUSSIAN_LEXICON_RE = /это|этот|чтобы|очень|также|будет|года/

/** Wrong-script contamination: Greek, Hebrew, Arabic, Thai, Hangul, kana,
 *  CJK. Cyrillic is Bulgarian's own script; Latin stays allowed for the
 *  kept-English B2B terms, brands and standards (mirrors the sk suite). */
const FOREIGN_SCRIPT_RE =
  /[\u0370-\u03FF\u0590-\u05FF\u0600-\u06FF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/

function isBulgarian(text: string): boolean {
  return BULGARIAN_RE.test(text)
}

function pageSlugToBgFile(slug: string): string {
  return resolve(contentRoot, `pages/${slug}.bg.yaml`)
}

test('bg pages load Bulgarian content (not en fallback)', () => {
  const failures: string[] = []
  for (const path of getPublicPaths()) {
    const slug = path.split('/').filter(Boolean).pop() ?? ''
    if (!existsSync(pageSlugToBgFile(slug))) continue
    const en = getContentPage(path)
    const bg = getContentPage(path, 'bg')
    if (!bg) { failures.push(`${path}: no bg page`); continue }
    if (JSON.stringify(bg.content) === JSON.stringify(en?.content ?? {})) {
      failures.push(`${path}: bg content identical to en (fallback)`)
      continue
    }
    if (!isBulgarian(JSON.stringify({ ...bg.meta, ...bg.content }))) {
      failures.push(`${path}: bg content has no Bulgarian text`)
    }
  }
  expect(failures).toEqual([])
})

test('bg news posts load Bulgarian titles', () => {
  const en = getNewsPosts('en')
  const bg = getNewsPosts('bg')
  const failures: string[] = []
  for (const post of bg) {
    const base = en.find((p) => p.slug === post.slug)
    if (!base || base.title === post.title) {
      failures.push(`${post.slug}: bg title fell back to en`)
      continue
    }
    if (!isBulgarian(post.title)) failures.push(`${post.slug}: title not Bulgarian`)
  }
  expect(failures).toEqual([])
})

test('bg products load Bulgarian copy', () => {
  const en = getContentProducts('en')
  const bg = getContentProducts('bg')
  const failures: string[] = []
  for (const p of bg) {
    const base = en.find((x) => x.slug === p.slug)
    if (!base) { failures.push(`${p.slug}: missing in en`); continue }
    // Product titles are locale-invariant brand names; translate the body/summary.
    const sample = `${p.summary ?? ''} ${p.description ?? ''} ${p.body ?? ''}`
    if (sample.length === 0) { failures.push(`${p.slug}: no copy to check`); continue }
    if (!isBulgarian(sample)) failures.push(`${p.slug}: product copy not Bulgarian`)
  }
  expect(failures).toEqual([])
})

test('bg technology articles load Bulgarian copy', () => {
  const en = getTechArticles('en')
  const bg = getTechArticles('bg')
  const failures: string[] = []
  for (const a of bg) {
    const base = en.find((x) => x.slug === a.slug)
    if (!base || base.title === a.title) { failures.push(`${a.slug}: bg title fell back to en`); continue }
    if (!isBulgarian(a.title)) failures.push(`${a.slug}: title not Bulgarian`)
  }
  expect(failures).toEqual([])
})

test('bg case-use articles load Bulgarian copy', () => {
  const en = getCaseUses('en')
  const bg = getCaseUses('bg')
  const failures: string[] = []
  for (const c of bg) {
    const base = en.find((x) => x.slug === c.slug)
    if (!base || base.title === c.title) { failures.push(`${c.slug}: bg title fell back to en`); continue }
    if (!isBulgarian(c.title)) failures.push(`${c.slug}: title not Bulgarian`)
  }
  expect(failures).toEqual([])
})

test('bg research topics load Bulgarian copy', () => {
  const en = getResearchTopics('en')
  const bg = getResearchTopics('bg')
  const failures: string[] = []
  for (const r of bg) {
    const base = en.find((x) => x.slug === r.slug)
    if (!base || (base.category === r.category && base.readTime === r.readTime)) {
      failures.push(`${r.slug}: bg overlay fell back to en`)
      continue
    }
    if (!isBulgarian(r.readTime)) failures.push(`${r.slug}: readTime not Bulgarian (${r.readTime})`)
  }
  expect(failures).toEqual([])
})

test('bg faqs load Bulgarian questions', () => {
  const en = getSiteFaqs('en')
  const bg = getSiteFaqs('bg')
  if (en.length === 0 || bg.length === 0) {
    expect(bg.length).toBeGreaterThan(0)
    return
  }
  const failures: string[] = []
  for (let i = 0; i < Math.min(en.length, bg.length); i++) {
    const enQ = en[i].q
    const bgQ = bg[i].q
    if (enQ === bgQ) { failures.push(`faq #${i}: bg question fell back to en`); continue }
    if (!isBulgarian(bgQ)) failures.push(`faq #${i}: question not Bulgarian`)
  }
  expect(failures).toEqual([])
})

test('every en content file has an .bg counterpart (except locale-agnostic site/pages.yaml)', () => {
  const missing: string[] = []
  const dirs = ['pages', 'news', 'products', 'technology', 'case-use', 'site']
  for (const dir of dirs) {
    for (const name of readdirSync(resolve(contentRoot, dir))) {
      if (/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|ru|cs|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)\.(yaml|mdx|md)$/.test(name)) continue

      if (dir === 'site' && name === 'pages.yaml') continue
      const bgName = name.replace(/(\.(yaml|mdx|md))$/, '.bg$1')
      if (!existsSync(resolve(contentRoot, `${dir}/${bgName}`))) {
        missing.push(`${dir}/${name}`)
      }
    }
  }
  expect(missing).toEqual([])
})

/* ─────────────────────── TS data layer (Part B) ─────────────────────── */

function assertBulgarian(failures: string[], label: string, sample: string) {
  if (!isBulgarian(sample)) failures.push(`${label}: not Bulgarian (${sample.slice(0, 60)})`)
}

test('bg knowledge articles are Bulgarian with en slug parity', () => {
  const en = knowledge.en
  const bg = pick(knowledge, 'bg')
  const failures: string[] = []
  expect(knowledge.bg).toBeDefined()
  for (const a of en) {
    const f = bg.find((x) => x.slug === a.slug)
    if (!f) { failures.push(`${a.slug}: missing in bg`); continue }
    assertBulgarian(
      failures,
      `${a.slug}.h1`,
      `${f.h1} ${f.intro} ${f.sections.map((x) => `${x.title} ${x.body.join(' ')}`).join(' ')}`,
    )
  }
  expect(failures).toEqual([])
  expect(knowledgeMeta.bg.metaTitle).toBeDefined()
  assertBulgarian(failures, 'knowledgeMeta.metaTitle', knowledgeMeta.bg.metaTitle)
  expect(failures).toEqual([])
})

test('bg projects are Bulgarian with en slug parity and invariant assets', () => {
  const en = projects.en
  const bg = pick(projects, 'bg')
  const failures: string[] = []
  expect(bg.length).toBe(en.length)
  for (const p of en) {
    const f = bg.find((x) => x.slug === p.slug)
    if (!f) { failures.push(`${p.slug}: missing in bg`); continue }
    assertBulgarian(
      failures,
      `${p.slug}.content`,
      `${f.h1} ${f.intro.join(' ')} ${f.process.map((x) => x.title).join(' ')} ${f.customizations.join(' ')} ${f.inspectionFocus.join(' ')} ${f.outcome}`,
    )
  }
  expect(failures).toEqual([])
  expect(projectsMeta.bg.metaTitle).toBeDefined()
  assertBulgarian(failures, 'projectsMeta.metaTitle', projectsMeta.bg.metaTitle)
  expect(failures).toEqual([])
})

test('bg series landing pages are Bulgarian with en slug parity', () => {
  const en = seriesPages.en
  const bg = pick(seriesPages, 'bg')
  const failures: string[] = []
  expect(bg.length).toBe(en.length)
  for (const s of en) {
    const f = bg.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in bg`); continue }
    assertBulgarian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('bg solution pages are Bulgarian with en slug parity', () => {
  const en = solutionPages.en
  const bg = pick(solutionPages, 'bg')
  const failures: string[] = []
  expect(bg.length).toBe(en.length)
  for (const s of en) {
    const f = bg.find((x) => x.slug === s.slug)
    if (!f) { failures.push(`${s.slug}: missing in bg`); continue }
    assertBulgarian(failures, `${s.slug}.h1`, `${f.h1} ${f.intro}`)
  }
  expect(failures).toEqual([])
})

test('bg guides are Bulgarian with en slug parity', () => {
  const en = localizedGuides('en')
  const bg = localizedGuides('bg')
  const failures: string[] = []
  expect(bg.length).toBe(en.length)
  for (const g of en) {
    const f = bg.find((x) => x.slug === g.slug)
    if (!f) { failures.push(`${g.slug}: missing in bg`); continue }
    assertBulgarian(failures, `${g.slug}.intro`, `${f.title} ${f.intro}`)
  }
  expect(failures).toEqual([])
  const cards = GUIDE_CARDS.bg
  expect(cards.length).toBe(GUIDE_CARDS.en.length)
})

test('bg home & catalog content is Bulgarian', () => {
  const failures: string[] = []
  assertBulgarian(failures, 'hero.title', `${pick(hero, 'bg').titlePre} ${pick(hero, 'bg').titleAccent} ${pick(hero, 'bg').sub}`)
  assertBulgarian(failures, 'products.tagline', pick(products, 'bg').title)
  const bgItems = pick(products, 'bg').items
  const enItems = products.en.items
  expect(bgItems.length).toBe(enItems.length)
  for (const item of enItems) {
    const f = bgItems.find((x) => x.slug === item.slug)
    if (!f) { failures.push(`${item.slug}: missing in bg products`); continue }
    assertBulgarian(failures, `${item.slug}.desc`, `${f.tagline} ${f.desc} ${f.uses.join(' ')} ${f.for.join(' ')}`)
  }
  assertBulgarian(failures, 'series.title', `${pick(series, 'bg').title} ${pick(series, 'bg').items[0].title}`)
  assertBulgarian(failures, 'about.story', pick(about, 'bg').story.join(' '))
  assertBulgarian(failures, 'solve.title', `${pick(solve, 'bg').title} ${pick(solve, 'bg').items[0].title}`)
  assertBulgarian(failures, 'faq', `${pick(faq, 'bg').title} ${pick(faq, 'bg').items[0].q}`)
  expect(failures).toEqual([])
})

test('bg procurement profiles are Bulgarian with en key parity', () => {
  const en = procurementProfiles.en
  const bg = procurementProfiles.bg
  const failures: string[] = []
  expect(Object.keys(bg).sort()).toEqual(Object.keys(en).sort())
  for (const slug of Object.keys(en)) {
    const f = bg[slug]
    if (!f) { failures.push(`${slug}: missing in bg`); continue }
    assertBulgarian(failures, `${slug}.bestFor`, `${f.bestFor} ${f.customization ?? ''}`)
  }
  expect(failures).toEqual([])
})

test('bg procurement MOQ/lead-time rows embed Bulgarian facts (no English fragments)', () => {
  const failures: string[] = []
  for (const [slug, f] of Object.entries(procurementProfiles.bg)) {
    assertBulgarian(failures, `${slug}.moq`, f.moq)
    assertBulgarian(failures, `${slug}.leadTime`, f.leadTime)
    expect(f.moq + f.leadTime).toMatch(/[\u0400-\u04FF]/)
    expect(f.moq + f.leadTime).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(f.moq + f.leadTime).not.toMatch(RUSSIAN_LEXICON_RE)
  }
  expect(failures).toEqual([])
})

test('localized facts (FACTS_LOCALE) provide Bulgarian shorthands for all locales', () => {
  const locales = Object.keys(FACTS_LOCALE).sort() as (keyof typeof FACTS_LOCALE)[]
  expect(locales).toEqual(['ar', 'bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'he', 'hr', 'hu', 'id', 'it', 'ja', 'ko', 'lt', 'lv', 'ms', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tl', 'tr'])
  const enKeys = Object.keys(FACTS_LOCALE.en)
  for (const l of locales) {
    expect(Object.keys(FACTS_LOCALE[l]).sort()).toEqual([...enKeys].sort())
    expect(Object.keys(FACTS_LOCALE[l].moq).sort()).toEqual(Object.keys(FACTS_LOCALE.en.moq).sort())
  }
  const bgAll = Object.values(FACTS_LOCALE.bg).flat().join(' ') + Object.values(FACTS_LOCALE.bg.moq).join(' ')
  expect(bgAll).toMatch(/[\u0400-\u04FF]/)
  expect(bgAll).toMatch(/дни|бр\.|бройки/)
  expect(bgAll.toLowerCase()).not.toMatch(/\bpcs\b|\bdays\b|\bhours\b/)
  expect(bgAll).not.toMatch(FOREIGN_SCRIPT_RE)
  expect(bgAll).not.toMatch(RUSSIAN_LEXICON_RE)
})

test('bg product-page customization & OEM application sections are Bulgarian', () => {
  expect(CUSTOMIZATION_OPTIONS.bg).toBeDefined()
  expect(OEM_APPLICATIONS.bg).toBeDefined()
  expect(CUSTOMIZATION_OPTIONS.bg.length).toBe(CUSTOMIZATION_OPTIONS.en.length)
  expect(OEM_APPLICATIONS.bg.length).toBe(OEM_APPLICATIONS.en.length)
  const failures: string[] = []
  for (let i = 0; i < CUSTOMIZATION_OPTIONS.en.length; i++) {
    assertBulgarian(failures, `customization #${i}`, CUSTOMIZATION_OPTIONS.bg[i].title + ' ' + CUSTOMIZATION_OPTIONS.bg[i].body)
  }
  for (let i = 0; i < OEM_APPLICATIONS.en.length; i++) {
    assertBulgarian(failures, `oem-application #${i}`, OEM_APPLICATIONS.bg[i].title + ' ' + OEM_APPLICATIONS.bg[i].body)
  }
  expect(failures).toEqual([])
})

test('bg product FAQ pool is Bulgarian (not en fallback)', () => {
  expect(PRODUCT_FAQ_POOL.bg.length).toBe(PRODUCT_FAQ_POOL.en.length)
  const failures: string[] = []
  for (let i = 0; i < PRODUCT_FAQ_POOL.en.length; i++) {
    const qa = `${PRODUCT_FAQ_POOL.bg[i].q} ${PRODUCT_FAQ_POOL.bg[i].a}`
    assertBulgarian(failures, `faq #${i}`, qa)
    expect(qa).toMatch(/[\u0400-\u04FF]/)
    expect(qa).not.toMatch(FOREIGN_SCRIPT_RE)
    expect(qa).not.toMatch(RUSSIAN_LEXICON_RE)
    expect(PRODUCT_FAQ_POOL.bg[i].q).not.toBe(PRODUCT_FAQ_POOL.en[i].q)
  }
  expect(failures).toEqual([])
  const allBg = PRODUCT_FAQ_POOL.bg.map((f) => `${f.q} ${f.a}`).join(' ')
  expect(allBg).toMatch(/[щъю]/)
  expect(allBg).toMatch(/щ/)
  expect(allBg).toMatch(/ъ/)
  expect(allBg).toMatch(/ю/)
})
