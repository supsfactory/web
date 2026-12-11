import { test, expect } from 'vitest'
import { llmsFull, llmBrandIndex, llmFrenchIndex, llmsFrenchFull, llmGermanIndex, llmsGermanFull, llmItalianIndex, llmsItalianFull, llmPortugueseIndex, llmsPortugueseFull, llmDutchIndex, llmsDutchFull, llmSwedishIndex, llmsSwedishFull, llmNorwegianIndex, llmsNorwegianFull, llmPolishIndex, llmsPolishFull, llmDanishIndex, llmsDanishFull, llmFinnishIndex, llmsFinnishFull, llmRussianIndex, llmsRussianFull, llmCzechIndex, llmsCzechFull, llmArabicIndex, llmsArabicFull, llmTurkishIndex, llmsTurkishFull, llmRomanianIndex, llmsRomanianFull, llmHungarianIndex, llmsHungarianFull, llmJapaneseIndex, llmsJapaneseFull, llmKoreanIndex, llmsKoreanFull, llmIndonesianIndex, llmsIndonesianFull, llmThaiIndex, llmsThaiFull, llmTagalogIndex, llmsTagalogFull, llmGreekIndex, llmsGreekFull, llmCroatianIndex, llmsCroatianFull, llmSlovakIndex, llmsSlovakFull, llmBulgarianIndex, llmsBulgarianFull, llmSlovenianIndex, llmsSlovenianFull, llmSerbianIndex, llmsSerbianFull, llmHebrewIndex, llmsHebrewFull, llmMalayIndex, llmsMalayFull, llmLithuanianIndex, llmsLithuanianFull, llmLatvianIndex, llmsLatvianFull, llmEstonianIndex, llmsEstonianFull } from '@/features/site/llm'
import { getContentPages } from '@/features/content/loader'
import { GUIDES_FR, GUIDES_DE, GUIDES_IT, GUIDES_PT, GUIDES_NL, GUIDES_SV, GUIDES_NO, GUIDES_PL, GUIDES_DA, GUIDES_FI, GUIDES_RU, GUIDES_CS, GUIDES_TR, GUIDES_RO, GUIDES_HU, GUIDES_JA, GUIDES_KO, GUIDES_ID, GUIDES_TH, GUIDES_TL, GUIDES_EL, GUIDES_HR, GUIDES_SK, GUIDES_BG, GUIDES_SL, GUIDES_SR, GUIDES_HE, GUIDES_MS, GUIDES_LT, GUIDES_LV, GUIDES_ET } from '@/features/content/guide-content'
import { EDGE_REDIRECTS } from '@/features/seo/edge-gate'
import { LEGACY_REDIRECTS } from '@/features/seo/legacy-redirects'
import { projects } from '@/product/projects'
import { knowledge } from '@/product/knowledge'

const urlLines = (text: string): Set<string> => {
  const paths = new Set<string>()
  for (const m of text.matchAll(/^URL: (.+)$/gm)) paths.add(m[1])
  return paths
}

const indexPaths = (text: string): Set<string> => {
  const paths = new Set<string>()
  for (const m of text.matchAll(/^- \[[^\]]+\]\(([^)]+)\):/gm)) paths.add(m[1])
  return paths
}

const SHADOWED = new Set([...Object.keys(EDGE_REDIRECTS), ...Object.keys(LEGACY_REDIRECTS)])

test('llms-full.txt contains every live page (no truncation regression)', () => {
  const full = llmsFull()
  const urls = urlLines(full)
  const expected = getContentPages()
    .filter((p) => !SHADOWED.has(p.path))
    .map((p) => p.path)
  for (const path of expected) {
    expect(urls, `llms-full.txt missing live page ${path}`).toContain(path)
  }
  expect(expected.length).toBeGreaterThan(30)
})

test('llms-full.txt never advertises edge-301 or legacy-shadowed paths', () => {
  const urls = urlLines(llmsFull())
  for (const shadowed of SHADOWED) {
    expect(urls, `llms-full.txt must not contain shadowed path ${shadowed}`).not.toContain(shadowed)
  }
})

test('llms.txt index covers every live page and no shadowed paths', () => {
  const index = llmBrandIndex('https://isupfactory.com')
  const listed = indexPaths(index)
  const live = getContentPages().map((p) => `${index.includes('https://isupfactory.com') ? 'https://isupfactory.com' : ''}${p.path}`)

  // Coverage via the path portion (index links are now absolute URLs).
  const listedPaths = new Set([...listed].map((u) => (u.startsWith('https://') ? new URL(u).pathname : u)))
  for (const path of live.map((p) => (p.startsWith('https://') ? new URL(p).pathname : p))) {
    if (SHADOWED.has(path)) {
      expect(listedPaths, `llms.txt index must not list shadowed path ${path}`).not.toContain(path)
    } else {
      expect(listedPaths, `llms.txt index missing live page ${path}`).toContain(path)
    }
  }
})

test('llms.txt French section: /fr absolute links, French homepage note and guides', () => {
  const section = llmFrenchIndex('https://isupfactory.com')
  expect(section).toContain('## Français')
  expect(section).toContain('— accueil')
  expect(section).toContain('### Français: Produits')
  expect(section).toContain('### Français: Guides')
  expect(section).toContain('### Français: Questions fréquentes')
  expect(section).toContain('https://isupfactory.com/fr/')
  for (const g of GUIDES_FR) {
    expect(section, `llms.txt French section missing guide ${g.slug}`).toContain(`https://isupfactory.com/fr/guides/${g.slug}`)
  }
})

test('llms-full.txt French section: product/news/tech/case/guide bodies present', () => {
  const fr = llmsFrenchFull()
  expect(fr).toContain('# Français')
  expect(fr).toContain('## Produit:')
  expect(fr).toContain('## Actualité:')
  expect(fr).toContain('## Technologie:')
  expect(fr).toContain('## Étude de cas:')
  expect(fr).toContain('# Guide:')
  for (const g of GUIDES_FR) {
    expect(fr, `llms-full.txt French section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt German section: /de absolute links, German homepage note and guides', () => {
  const section = llmGermanIndex('https://isupfactory.com')
  expect(section).toContain('## Deutsch')
  expect(section).toContain('— Startseite')
  expect(section).toContain('### Deutsch: Produkte')
  expect(section).toContain('### Deutsch: Guides')
  expect(section).toContain('### Deutsch: Häufig gestellte Fragen')
  expect(section).toContain('https://isupfactory.com/de/')
  for (const g of GUIDES_DE) {
    expect(section, `llms.txt German section missing guide ${g.slug}`).toContain(`https://isupfactory.com/de/guides/${g.slug}`)
  }
})

test('llms-full.txt German section: product/news/tech/case/guide bodies present', () => {
  const de = llmsGermanFull()
  expect(de).toContain('# Deutsch')
  expect(de).toContain('## Produkt:')
  expect(de).toContain('## Nachricht:')
  expect(de).toContain('## Technologie:')
  expect(de).toContain('## Fallstudie:')
  expect(de).toContain('# Guide:')
  for (const g of GUIDES_DE) {
    expect(de, `llms-full.txt German section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Italian section: /it absolute links, Italian homepage note and guides', () => {
  const section = llmItalianIndex('https://isupfactory.com')
  expect(section).toContain('## Italiano')
  expect(section).toContain('— Homepage')
  expect(section).toContain('### Italiano: Prodotti')
  expect(section).toContain('### Italiano: Guides')
  expect(section).toContain('### Italiano: Domande frequenti')
  expect(section).toContain('https://isupfactory.com/it/')
  for (const g of GUIDES_IT) {
    expect(section, `llms.txt Italian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/it/guides/${g.slug}`)
  }
})

test('llms-full.txt Italian section: product/news/tech/case/guide bodies present', () => {
  const it = llmsItalianFull()
  expect(it).toContain('# Italiano')
  expect(it).toContain('## Prodotto:')
  expect(it).toContain('## Notizia:')
  expect(it).toContain('## Tecnologia:')
  expect(it).toContain('## Caso di studio:')
  expect(it).toContain('# Guide:')
  for (const g of GUIDES_IT) {
    expect(it, `llms-full.txt Italian section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Portuguese section: /pt absolute links, Portuguese homepage note and guides', () => {
  const section = llmPortugueseIndex('https://isupfactory.com')
  expect(section).toContain('## Português')
  expect(section).toContain('— Homepage')
  expect(section).toContain('### Português: Produtos')
  expect(section).toContain('### Português: Guides')
  expect(section).toContain('### Português: Perguntas frequentes')
  expect(section).toContain('https://isupfactory.com/pt/')
  for (const g of GUIDES_PT) {
    expect(section, `llms.txt Portuguese section missing guide ${g.slug}`).toContain(`https://isupfactory.com/pt/guides/${g.slug}`)
  }
})

test('llms-full.txt Portuguese section: product/news/tech/case/guide bodies present', () => {
  const pt = llmsPortugueseFull()
  expect(pt).toContain('# Português')
  expect(pt).toContain('## Produto:')
  expect(pt).toContain('## Notícia:')
  expect(pt).toContain('## Tecnologia:')
  expect(pt).toContain('## Caso de estudo:')
  expect(pt).toContain('# Guide:')
  for (const g of GUIDES_PT) {
    expect(pt, `llms-full.txt Portuguese section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Dutch section: /nl absolute links, Dutch homepage note and guides', () => {
  const section = llmDutchIndex('https://isupfactory.com')
  expect(section).toContain('## Nederlands')
  expect(section).toContain('— Homepage')
  expect(section).toContain('### Nederlands: Producten')
  expect(section).toContain('### Nederlands: Guides')
  expect(section).toContain('### Nederlands: Veelgestelde vragen')
  expect(section).toContain('https://isupfactory.com/nl/')
  for (const g of GUIDES_NL) {
    expect(section, `llms.txt Dutch section missing guide ${g.slug}`).toContain(`https://isupfactory.com/nl/guides/${g.slug}`)
  }
})

test('llms-full.txt Dutch section: product/news/tech/case/guide bodies present', () => {
  const nl = llmsDutchFull()
  expect(nl).toContain('# Nederlands')
  expect(nl).toContain('## Product:')
  expect(nl).toContain('## Nieuws:')
  expect(nl).toContain('## Technologie:')
  expect(nl).toContain('## Case study:')
  expect(nl).toContain('# Gids:')
  for (const g of GUIDES_NL) {
    expect(nl, `llms-full.txt Dutch section missing guide ${g.slug}`).toContain(`# Gids: ${g.title}`)
  }
})

test('llms.txt Swedish section: /sv absolute links, Swedish homepage note and guides', () => {
  const section = llmSwedishIndex('https://isupfactory.com')
  expect(section).toContain('## Svenska')
  expect(section).toContain('— Homepage')
  expect(section).toContain('### Svenska: Produkter')
  expect(section).toContain('### Svenska: Guider')
  expect(section).toContain('### Svenska: Vanliga frågor')
  expect(section).toContain('https://isupfactory.com/sv/')
  for (const g of GUIDES_SV) {
    expect(section, `llms.txt Swedish section missing guide ${g.slug}`).toContain(`https://isupfactory.com/sv/guides/${g.slug}`)
  }
})

test('llms-full.txt Swedish section: product/news/tech/case/guide bodies present', () => {
  const sv = llmsSwedishFull()
  expect(sv).toContain('# Svenska')
  expect(sv).toContain('## Produkt:')
  expect(sv).toContain('## Nyhet:')
  expect(sv).toContain('## Teknologi:')
  expect(sv).toContain('## Fallstudie:')
  expect(sv).toContain('# Guide:')
  for (const g of GUIDES_SV) {
    expect(sv, `llms-full.txt Swedish section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Norwegian section: /no absolute links, Norwegian homepage note and guides', () => {
  const section = llmNorwegianIndex('https://isupfactory.com')
  expect(section).toContain('## Norsk')
  expect(section).toContain('— Homepage')
  expect(section).toContain('### Norsk: Produkter')
  expect(section).toContain('### Norsk: Guider')
  expect(section).toContain('### Norsk: Ofte stilte spørsmål')
  expect(section).toContain('https://isupfactory.com/no/')
  for (const g of GUIDES_NO) {
    expect(section, `llms.txt Norwegian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/no/guides/${g.slug}`)
  }
})

test('llms-full.txt Norwegian section: product/news/tech/case/guide bodies present', () => {
  const no = llmsNorwegianFull()
  expect(no).toContain('# Norsk')
  expect(no).toContain('## Produkt:')
  expect(no).toContain('## Nyhet:')
  expect(no).toContain('## Teknologi:')
  expect(no).toContain('## Case study:')
  expect(no).toContain('# Guide:')
  for (const g of GUIDES_NO) {
    expect(no, `llms-full.txt Norwegian section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Polish section: /pl absolute links, Polish homepage note and guides', () => {
  const section = llmPolishIndex('https://isupfactory.com')
  expect(section).toContain('## Polski')
  expect(section).toContain('— Strona główna')
  expect(section).toContain('### Polski: Produkty')
  expect(section).toContain('### Polski: Przewodniki')
  expect(section).toContain('### Polski: Często zadawane pytania')
  expect(section).toContain('https://isupfactory.com/pl/')
  for (const g of GUIDES_PL) {
    expect(section, `llms.txt Polish section missing guide ${g.slug}`).toContain(`https://isupfactory.com/pl/guides/${g.slug}`)
  }
})

test('llms-full.txt Polish section: product/news/tech/case/guide bodies present', () => {
  const pl = llmsPolishFull()
  expect(pl).toContain('# Polski')
  expect(pl).toContain('## Produkt:')
  expect(pl).toContain('## Nowość:')
  expect(pl).toContain('## Technologia:')
  expect(pl).toContain('## Case study:')
  expect(pl).toContain('# Guide:')
  for (const g of GUIDES_PL) {
    expect(pl, `llms-full.txt Polish section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Danish section: /da absolute links, Danish homepage note and guides', () => {
  const section = llmDanishIndex('https://isupfactory.com')
  expect(section).toContain('## Dansk')
  expect(section).toContain('— Forside')
  expect(section).toContain('### Dansk: Produkter')
  expect(section).toContain('### Dansk: Guider')
  expect(section).toContain('### Dansk: Ofte stillede spørgsmål')
  expect(section).toContain('https://isupfactory.com/da/')
  for (const g of GUIDES_DA) {
    expect(section, `llms.txt Danish section missing guide ${g.slug}`).toContain(`https://isupfactory.com/da/guides/${g.slug}`)
  }
})

test('llms-full.txt Danish section: product/news/tech/case/guide bodies present', () => {
  const da = llmsDanishFull()
  expect(da).toContain('# Dansk')
  expect(da).toContain('## Produkt:')
  expect(da).toContain('## Nyhed:')
  expect(da).toContain('## Teknologi:')
  expect(da).toContain('## Case study:')
  expect(da).toContain('# Guide:')
  for (const g of GUIDES_DA) {
    expect(da, `llms-full.txt Danish section missing guide ${g.slug}`).toContain(`# Guide: ${g.title}`)
  }
})

test('llms.txt Finnish section: /fi absolute links, Finnish homepage note and guides', () => {
  const section = llmFinnishIndex('https://isupfactory.com')
  expect(section).toContain('## Suomeksi')
  expect(section).toContain('— Etusivu')
  expect(section).toContain('### Suomeksi: Tuotteet')
  expect(section).toContain('### Suomeksi: Oppaat')
  expect(section).toContain('### Suomeksi: Usein kysytyt kysymykset')
  expect(section).toContain('https://isupfactory.com/fi/')
  for (const g of GUIDES_FI) {
    expect(section, `llms.txt Finnish section missing guide ${g.slug}`).toContain(`https://isupfactory.com/fi/guides/${g.slug}`)
  }
})

test('llms-full.txt Finnish section: product/news/tech/case/guide bodies present', () => {
  const fi = llmsFinnishFull()
  expect(fi).toContain('# Suomeksi')
  expect(fi).toContain('## Tuote:')
  expect(fi).toContain('## Uutinen:')
  expect(fi).toContain('## Teknologia:')
  expect(fi).toContain('## Case study:')
  expect(fi).toContain('# Opas:')
  for (const g of GUIDES_FI) {
    expect(fi, `llms-full.txt Finnish section missing guide ${g.slug}`).toContain(`# Opas: ${g.title}`)
  }
})

test('llms.txt Russian section: /ru absolute links, Russian homepage note and guides', () => {
  const section = llmRussianIndex('https://isupfactory.com')
  expect(section).toContain('## По-русски')
  expect(section).toContain('— Главная')
  expect(section).toContain('### По-русски: Товары')
  expect(section).toContain('### По-русски: Гайды')
  expect(section).toContain('### По-русски: Часто задаваемые вопросы')
  expect(section).toContain('https://isupfactory.com/ru/')
  for (const g of GUIDES_RU) {
    expect(section, `llms.txt Russian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/ru/guides/${g.slug}`)
  }
})

test('llms-full.txt Russian section: product/news/tech/case/guide bodies present', () => {
  const ru = llmsRussianFull()
  expect(ru).toContain('# По-русски')
  expect(ru).toContain('## Товар:')
  expect(ru).toContain('## Новость:')
  expect(ru).toContain('## Технологии:')
  expect(ru).toContain('## Кейс:')
  expect(ru).toContain('# Гайд:')
  for (const g of GUIDES_RU) {
    expect(ru, `llms-full.txt Russian section missing guide ${g.slug}`).toContain(`# Гайд: ${g.title}`)
  }
})

test('llms.txt Czech section: /cs absolute links, Czech homepage note and guides', () => {
  const section = llmCzechIndex('https://isupfactory.com')
  expect(section).toContain('## Česky')
  expect(section).toContain('— Hlavní stránka')
  expect(section).toContain('### Česky: Produkty')
  expect(section).toContain('### Česky: Technologie')
  expect(section).toContain('### Česky: Případové studie')
  expect(section).toContain('### Česky: Průvodci')
  expect(section).toContain('### Česky: Novinky')
  expect(section).toContain('### Česky: Často kladené dotazy')
  expect(section).toContain('https://isupfactory.com/cs/')
  for (const g of GUIDES_CS) {
    expect(section, `llms.txt Czech section missing guide ${g.slug}`).toContain(`https://isupfactory.com/cs/guides/${g.slug}`)
  }
})

test('llms-full.txt Czech section: product/news/tech/case/guide bodies present', () => {
  const cs = llmsCzechFull()
  expect(cs).toContain('# Česky')
  expect(cs).toContain('## Produkt:')
  expect(cs).toContain('## Novinka:')
  expect(cs).toContain('## Technologie:')
  expect(cs).toContain('## Případová studie:')
  expect(cs).toContain('# Průvodce:')
  for (const g of GUIDES_CS) {
    expect(cs, `llms-full.txt Czech section missing guide ${g.slug}`).toContain(`# Průvodce: ${g.title}`)
  }
})

test('llms.txt Arabic section: /ar absolute links, Arabic homepage note, case studies and knowledge', () => {
  const section = llmArabicIndex('https://isupfactory.com')
  expect(section).toContain('## العربية')
  expect(section).toContain('— الصفحة الرئيسية')
  expect(section).toContain('### العربية: دراسات الحالة')
  expect(section).toContain('### العربية: مركز المعرفة')
  expect(section).toContain('https://isupfactory.com/ar/')
  expect(section).toContain('https://isupfactory.com/sitemap-ar.xml')
  for (const p of projects.ar) {
    expect(section, `llms.txt Arabic section missing case study ${p.slug}`).toContain(`https://isupfactory.com/ar/projects/${p.slug}`)
  }
  for (const a of knowledge.ar) {
    expect(section, `llms.txt Arabic section missing article ${a.slug}`).toContain(`https://isupfactory.com/ar/knowledge/${a.slug}`)
  }
  // Every /ar link must be absolute — the llmstxt.org spec requires it.
  for (const url of indexPaths(section)) {
    expect(url.startsWith('https://isupfactory.com/')).toBe(true)
  }
})

test('llms-full.txt Arabic section: case study and knowledge bodies present', () => {
  const ar = llmsArabicFull()
  expect(ar).toContain('# العربية: دراسات الحالة')
  expect(ar).toContain('# العربية: مركز المعرفة')
  for (const p of projects.ar) {
    expect(ar, `llms-full.txt Arabic section missing case study ${p.slug}`).toContain(`# ${p.h1}`)
  }
  for (const a of knowledge.ar) {
    expect(ar, `llms-full.txt Arabic section missing article ${a.slug}`).toContain(`# ${a.h1}`)
  }
})

test('llms.txt Turkish section: /tr absolute links, Turkish homepage note and guides', () => {
  const section = llmTurkishIndex('https://isupfactory.com')
  expect(section).toContain('## Türkçe')
  expect(section).toContain('— Ana Sayfa')
  expect(section).toContain('### Türkçe: Ürünler')
  expect(section).toContain('### Türkçe: Teknoloji')
  expect(section).toContain('### Türkçe: Vaka çalışmaları')
  expect(section).toContain('### Türkçe: Rehberler')
  expect(section).toContain('### Türkçe: Haberler')
  expect(section).toContain('### Türkçe: Sık sorulan sorular')
  expect(section).toContain('https://isupfactory.com/tr/')
  for (const g of GUIDES_TR) {
    expect(section, `llms.txt Turkish section missing guide ${g.slug}`).toContain(`https://isupfactory.com/tr/guides/${g.slug}`)
  }
})

test('llms-full.txt Turkish section: product/news/tech/case/guide bodies present', () => {
  const tr = llmsTurkishFull()
  expect(tr).toContain('# Türkçe')
  expect(tr).toContain('## Ürün:')
  expect(tr).toContain('## Haber:')
  expect(tr).toContain('## Teknoloji:')
  expect(tr).toContain('## Vaka çalışması:')
  expect(tr).toContain('# Rehber:')
  for (const g of GUIDES_TR) {
    expect(tr, `llms-full.txt Turkish section missing guide ${g.slug}`).toContain(`# Rehber: ${g.title}`)
  }
})

test('llms.txt Romanian section: /ro absolute links, Romanian homepage note and guides', () => {
  const section = llmRomanianIndex('https://isupfactory.com')
  expect(section).toContain('## Română')
  expect(section).toContain('— Pagina principală')
  expect(section).toContain('### Română: Produse')
  expect(section).toContain('### Română: Tehnologie')
  expect(section).toContain('### Română: Studii de caz')
  expect(section).toContain('### Română: Ghiduri')
  expect(section).toContain('### Română: Știri')
  expect(section).toContain('### Română: Întrebări frecvente')
  expect(section).toContain('https://isupfactory.com/ro/')
  for (const g of GUIDES_RO) {
    expect(section, `llms.txt Romanian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/ro/guides/${g.slug}`)
  }
})

test('llms-full.txt Romanian section: product/news/tech/case/guide bodies present', () => {
  const ro = llmsRomanianFull()
  expect(ro).toContain('# Română')
  expect(ro).toContain('## Produs:')
  expect(ro).toContain('## Știre:')
  expect(ro).toContain('## Tehnologie:')
  expect(ro).toContain('## Studiu de caz:')
  expect(ro).toContain('# Ghid:')
  for (const g of GUIDES_RO) {
    expect(ro, `llms-full.txt Romanian section missing guide ${g.slug}`).toContain(`# Ghid: ${g.title}`)
  }
})

test('llms.txt Hungarian section: /hu absolute links, Hungarian homepage note and guides', () => {
  const section = llmHungarianIndex('https://isupfactory.com')
  expect(section).toContain('## Magyar')
  expect(section).toContain('— Kezdőlap')
  expect(section).toContain('### Magyar: Termékek')
  expect(section).toContain('### Magyar: Technológia')
  expect(section).toContain('### Magyar: Esettanulmányok')
  expect(section).toContain('### Magyar: Útmutatók')
  expect(section).toContain('### Magyar: Hírek')
  expect(section).toContain('### Magyar: Gyakran ismételt kérdések')
  expect(section).toContain('https://isupfactory.com/hu/')
  for (const g of GUIDES_HU) {
    expect(section, `llms.txt Hungarian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/hu/guides/${g.slug}`)
  }
})

test('llms-full.txt Hungarian section: product/news/tech/case/guide bodies present', () => {
  const hu = llmsHungarianFull()
  expect(hu).toContain('# Magyar')
  expect(hu).toContain('## Termék:')
  expect(hu).toContain('## Hír:')
  expect(hu).toContain('## Technológia:')
  expect(hu).toContain('## Esettanulmány:')
  expect(hu).toContain('# Útmutató:')
  for (const g of GUIDES_HU) {
    expect(hu, `llms-full.txt Hungarian section missing guide ${g.slug}`).toContain(`# Útmutató: ${g.title}`)
  }
})

test('llms.txt Japanese section: /ja absolute links, Japanese homepage note and guides', () => {
  const section = llmJapaneseIndex('https://isupfactory.com')
  expect(section).toContain('## 日本語')
  expect(section).toContain('— ホーム')
  expect(section).toContain('### 日本語: 製品')
  expect(section).toContain('### 日本語: 技術')
  expect(section).toContain('### 日本語: 導入事例')
  expect(section).toContain('### 日本語: ガイド')
  expect(section).toContain('### 日本語: ニュース')
  expect(section).toContain('### 日本語: よくある質問')
  expect(section).toContain('https://isupfactory.com/ja/')
  for (const g of GUIDES_JA) {
    expect(section, `llms.txt Japanese section missing guide ${g.slug}`).toContain(`https://isupfactory.com/ja/guides/${g.slug}`)
  }
})

test('llms-full.txt Japanese section: product/news/tech/case/guide bodies present', () => {
  const ja = llmsJapaneseFull()
  expect(ja).toContain('# 日本語')
  expect(ja).toContain('## 製品:')
  expect(ja).toContain('## ニュース:')
  expect(ja).toContain('## 技術:')
  expect(ja).toContain('## 導入事例:')
  expect(ja).toContain('# ガイド:')
  for (const g of GUIDES_JA) {
    expect(ja, `llms-full.txt Japanese section missing guide ${g.slug}`).toContain(`# ガイド: ${g.title}`)
  }
})

test('llms.txt Korean section: /ko absolute links, Korean homepage note and guides', () => {
  const section = llmKoreanIndex('https://isupfactory.com')
  expect(section).toContain('## 한국어')
  expect(section).toContain('— 홈')
  expect(section).toContain('### 한국어: 제품')
  expect(section).toContain('### 한국어: 기술')
  expect(section).toContain('### 한국어: 고객 사례')
  expect(section).toContain('### 한국어: 가이드')
  expect(section).toContain('### 한국어: 뉴스')
  expect(section).toContain('### 한국어: 자주 묻는 질문')
  expect(section).toContain('https://isupfactory.com/ko/')
  for (const g of GUIDES_KO) {
    expect(section, `llms.txt Korean section missing guide ${g.slug}`).toContain(`https://isupfactory.com/ko/guides/${g.slug}`)
  }
})

test('llms-full.txt Korean section: product/news/tech/case/guide bodies present', () => {
  const ko = llmsKoreanFull()
  expect(ko).toContain('# 한국어')
  expect(ko).toContain('## 제품:')
  expect(ko).toContain('## 뉴스:')
  expect(ko).toContain('## 기술:')
  expect(ko).toContain('## 고객 사례:')
  expect(ko).toContain('# 가이드:')
  for (const g of GUIDES_KO) {
    expect(ko, `llms-full.txt Korean section missing guide ${g.slug}`).toContain(`# 가이드: ${g.title}`)
  }
})

test('llms.txt Indonesian section: /id absolute links, Indonesian homepage note and guides', () => {
  const section = llmIndonesianIndex('https://isupfactory.com')
  expect(section).toContain('## Bahasa Indonesia')
  expect(section).toContain('— Beranda')
  expect(section).toContain('### Bahasa Indonesia: Produk')
  expect(section).toContain('### Bahasa Indonesia: Teknologi')
  expect(section).toContain('### Bahasa Indonesia: Studi Kasus')
  expect(section).toContain('### Bahasa Indonesia: Panduan')
  expect(section).toContain('### Bahasa Indonesia: Berita')
  expect(section).toContain('### Bahasa Indonesia: Pertanyaan yang Sering Diajukan')
  expect(section).toContain('https://isupfactory.com/id/')
  for (const g of GUIDES_ID) {
    expect(section, `llms.txt Indonesian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/id/guides/${g.slug}`)
  }
})

test('llms-full.txt Indonesian section: product/news/tech/case/guide bodies present', () => {
  const id = llmsIndonesianFull()
  expect(id).toContain('# Bahasa Indonesia')
  expect(id).toContain('## Produk:')
  expect(id).toContain('## Berita:')
  expect(id).toContain('## Teknologi:')
  expect(id).toContain('## Studi Kasus:')
  expect(id).toContain('# Panduan:')
  for (const g of GUIDES_ID) {
    expect(id, `llms-full.txt Indonesian section missing guide ${g.slug}`).toContain(`# Panduan: ${g.title}`)
  }
})

test('llms.txt Thai section: /th absolute links, Thai homepage note and guides', () => {
  const section = llmThaiIndex('https://isupfactory.com')
  expect(section).toContain('## ไทย')
  expect(section).toContain('— หน้าแรก')
  expect(section).toContain('### ไทย: สินค้า')
  expect(section).toContain('### ไทย: เทคโนโลยี')
  expect(section).toContain('### ไทย: กรณีศึกษา')
  expect(section).toContain('### ไทย: คู่มือ')
  expect(section).toContain('### ไทย: ข่าวสาร')
  expect(section).toContain('### ไทย: คำถามที่พบบ่อย')
  expect(section).toContain('https://isupfactory.com/th/')
  for (const g of GUIDES_TH) {
    expect(section, `llms.txt Thai section missing guide ${g.slug}`).toContain(`https://isupfactory.com/th/guides/${g.slug}`)
  }
})

test('llms-full.txt Thai section: product/news/tech/case/guide bodies present', () => {
  const th = llmsThaiFull()
  expect(th).toContain('# ไทย')
  expect(th).toContain('## สินค้า:')
  expect(th).toContain('## ข่าวสาร:')
  expect(th).toContain('## เทคโนโลยี:')
  expect(th).toContain('## กรณีศึกษา:')
  expect(th).toContain('# คู่มือ:')
  for (const g of GUIDES_TH) {
    expect(th, `llms-full.txt Thai section missing guide ${g.slug}`).toContain(`# คู่มือ: ${g.title}`)
  }
})

test('llms.txt Tagalog section: /tl absolute links, Tagalog homepage note and guides', () => {
  const section = llmTagalogIndex('https://isupfactory.com')
  expect(section).toContain('## Filipino')
  expect(section).toContain('— Home')
  expect(section).toContain('### Filipino: Mga Produkto')
  expect(section).toContain('### Filipino: Teknolohiya')
  expect(section).toContain('### Filipino: Mga Pag-aaral ng Kaso')
  expect(section).toContain('### Filipino: Mga Gabay')
  expect(section).toContain('### Filipino: Balita')
  expect(section).toContain('### Filipino: Mga Madalas Itanong')
  expect(section).toContain('https://isupfactory.com/tl/')
  for (const g of GUIDES_TL) {
    expect(section, `llms.txt Tagalog section missing guide ${g.slug}`).toContain(`https://isupfactory.com/tl/guides/${g.slug}`)
  }
})

test('llms-full.txt Tagalog section: product/news/tech/case/guide bodies present', () => {
  const tl = llmsTagalogFull()
  expect(tl).toContain('# Filipino')
  expect(tl).toContain('## Produkto:')
  expect(tl).toContain('## Balita:')
  expect(tl).toContain('## Teknolohiya:')
  expect(tl).toContain('## Pag-aaral ng Kaso:')
  expect(tl).toContain('# Gabay:')
  for (const g of GUIDES_TL) {
    expect(tl, `llms-full.txt Tagalog section missing guide ${g.slug}`).toContain(`# Gabay: ${g.title}`)
  }
})

test('llms.txt Greek section: /el absolute links, Greek homepage note and guides', () => {
  const section = llmGreekIndex('https://isupfactory.com')
  expect(section).toContain('## Ελληνικά')
  expect(section).toContain('— Αρχική')
  expect(section).toContain('### Ελληνικά: Προϊόντα')
  expect(section).toContain('### Ελληνικά: Τεχνολογία')
  expect(section).toContain('### Ελληνικά: Μελέτες περίπτωσης')
  expect(section).toContain('### Ελληνικά: Οδηγοί')
  expect(section).toContain('### Ελληνικά: Νέα')
  expect(section).toContain('### Ελληνικά: Συχνές ερωτήσεις')
  expect(section).toContain('https://isupfactory.com/el/')
  for (const g of GUIDES_EL) {
    expect(section, `llms.txt Greek section missing guide ${g.slug}`).toContain(`https://isupfactory.com/el/guides/${g.slug}`)
  }
})

test('llms-full.txt Greek section: product/news/tech/case/guide bodies present', () => {
  const el = llmsGreekFull()
  expect(el).toContain('# Ελληνικά')
  expect(el).toContain('## Προϊόν:')
  expect(el).toContain('## Νέο:')
  expect(el).toContain('## Τεχνολογία:')
  expect(el).toContain('## Μελέτη περίπτωσης:')
  expect(el).toContain('# Οδηγός:')
  for (const g of GUIDES_EL) {
    expect(el, `llms-full.txt Greek section missing guide ${g.slug}`).toContain(`# Οδηγός: ${g.title}`)
  }
})

test('llms.txt Croatian section: /hr absolute links, Croatian homepage note and guides', () => {
  const section = llmCroatianIndex('https://isupfactory.com')
  expect(section).toContain('## Hrvatski')
  expect(section).toContain('— Početna')
  expect(section).toContain('### Hrvatski: Proizvodi')
  expect(section).toContain('### Hrvatski: Tehnologija')
  expect(section).toContain('### Hrvatski: Studije slučaja')
  expect(section).toContain('### Hrvatski: Vodiči')
  expect(section).toContain('### Hrvatski: Vijesti')
  expect(section).toContain('### Hrvatski: Često postavljena pitanja')
  expect(section).toContain('https://isupfactory.com/hr/')
  for (const g of GUIDES_HR) {
    expect(section, `llms.txt Croatian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/hr/guides/${g.slug}`)
  }
})

test('llms-full.txt Croatian section: product/news/tech/case/guide bodies present', () => {
  const hr = llmsCroatianFull()
  expect(hr).toContain('# Hrvatski')
  expect(hr).toContain('## Proizvod:')
  expect(hr).toContain('## Vijest:')
  expect(hr).toContain('## Tehnologija:')
  expect(hr).toContain('## Studija slučaja:')
  expect(hr).toContain('# Vodič:')
  for (const g of GUIDES_HR) {
    expect(hr, `llms-full.txt Croatian section missing guide ${g.slug}`).toContain(`# Vodič: ${g.title}`)
  }
})

test('llms.txt Slovak section: /sk absolute links, Slovak homepage note and guides', () => {
  const section = llmSlovakIndex('https://isupfactory.com')
  expect(section).toContain('## Slovenčina')
  expect(section).toContain('— Domov')
  expect(section).toContain('### Slovenčina: Produkty')
  expect(section).toContain('### Slovenčina: Technológia')
  expect(section).toContain('### Slovenčina: Prípadové štúdie')
  expect(section).toContain('### Slovenčina: Sprievodcovia')
  expect(section).toContain('### Slovenčina: Novinky')
  expect(section).toContain('### Slovenčina: Časté otázky')
  expect(section).toContain('https://isupfactory.com/sk/')
  for (const g of GUIDES_SK) {
    expect(section, `llms.txt Slovak section missing guide ${g.slug}`).toContain(`https://isupfactory.com/sk/guides/${g.slug}`)
  }
})

test('llms-full.txt Slovak section: product/news/tech/case/guide bodies present', () => {
  const sk = llmsSlovakFull()
  expect(sk).toContain('# Slovenčina')
  expect(sk).toContain('## Produkt:')
  expect(sk).toContain('## Novinka:')
  expect(sk).toContain('## Technológia:')
  expect(sk).toContain('## Prípadová štúdia:')
  expect(sk).toContain('# Sprievodca:')
  for (const g of GUIDES_SK) {
    expect(sk, `llms-full.txt Slovak section missing guide ${g.slug}`).toContain(`# Sprievodca: ${g.title}`)
  }
})

test('llms.txt Bulgarian section: /bg absolute links, Bulgarian homepage note and guides', () => {
  const section = llmBulgarianIndex('https://isupfactory.com')
  expect(section).toContain('## Български')
  expect(section).toContain('— Начало')
  expect(section).toContain('### Български: Продукти')
  expect(section).toContain('### Български: Технологии')
  expect(section).toContain('### Български: Казуси')
  expect(section).toContain('### Български: Ръководства')
  expect(section).toContain('### Български: Новини')
  expect(section).toContain('### Български: Често задавани въпроси')
  expect(section).toContain('https://isupfactory.com/bg/')
  for (const g of GUIDES_BG) {
    expect(section, `llms.txt Bulgarian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/bg/guides/${g.slug}`)
  }
})

test('llms-full.txt Bulgarian section: product/news/tech/case/guide bodies present', () => {
  const bg = llmsBulgarianFull()
  expect(bg).toContain('# Български')
  expect(bg).toContain('## Продукт:')
  expect(bg).toContain('## Новина:')
  expect(bg).toContain('## Технология:')
  expect(bg).toContain('## Казус:')
  expect(bg).toContain('# Ръководство:')
  for (const g of GUIDES_BG) {
    expect(bg, `llms-full.txt Bulgarian section missing guide ${g.slug}`).toContain(`# Ръководство: ${g.title}`)
  }
})

test('llms.txt Slovenian section: /sl absolute links, Slovenian homepage note and guides', () => {
  const section = llmSlovenianIndex('https://isupfactory.com')
  expect(section).toContain('## Slovenščina')
  expect(section).toContain('— Domov')
  expect(section).toContain('### Slovenščina: Izdelki')
  expect(section).toContain('### Slovenščina: Tehnologija')
  expect(section).toContain('### Slovenščina: Študije primerov')
  expect(section).toContain('### Slovenščina: Vodniki')
  expect(section).toContain('### Slovenščina: Novice')
  expect(section).toContain('### Slovenščina: Pogosto zastavljena vprašanja')
  expect(section).toContain('https://isupfactory.com/sl/')
  for (const g of GUIDES_SL) {
    expect(section, `llms.txt Slovenian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/sl/guides/${g.slug}`)
  }
})

test('llms-full.txt Slovenian section: product/news/tech/case/guide bodies present', () => {
  const sl = llmsSlovenianFull()
  expect(sl).toContain('# Slovenščina')
  expect(sl).toContain('## Izdelek:')
  expect(sl).toContain('## Novica:')
  expect(sl).toContain('## Tehnologija:')
  expect(sl).toContain('## Študija primera:')
  expect(sl).toContain('# Vodnik:')
  for (const g of GUIDES_SL) {
    expect(sl, `llms-full.txt Slovenian section missing guide ${g.slug}`).toContain(`# Vodnik: ${g.title}`)
  }
})

test('llms.txt Serbian section: /sr absolute links, Serbian homepage note and guides', () => {
  const section = llmSerbianIndex('https://isupfactory.com')
  expect(section).toContain('## Српски')
  expect(section).toContain('— Почетна')
  expect(section).toContain('### Српски: Производи')
  expect(section).toContain('### Српски: Технологија')
  expect(section).toContain('### Српски: Студије случаја')
  expect(section).toContain('### Српски: Водичи')
  expect(section).toContain('### Српски: Вести')
  expect(section).toContain('### Српски: Често постављана питања')
  expect(section).toContain('https://isupfactory.com/sr/')
  for (const g of GUIDES_SR) {
    expect(section, `llms.txt Serbian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/sr/guides/${g.slug}`)
  }
})

test('llms-full.txt Serbian section: product/news/tech/case/guide bodies present', () => {
  const sr = llmsSerbianFull()
  expect(sr).toContain('# Српски')
  expect(sr).toContain('## Производ:')
  expect(sr).toContain('## Вест:')
  expect(sr).toContain('## Технологија:')
  expect(sr).toContain('## Студија случаја:')
  expect(sr).toContain('# Водич:')
  for (const g of GUIDES_SR) {
    expect(sr, `llms-full.txt Serbian section missing guide ${g.slug}`).toContain(`# Водич: ${g.title}`)
  }
})

test('llms.txt Hebrew section: /he absolute links, Hebrew homepage note and guides', () => {
  const section = llmHebrewIndex('https://isupfactory.com')
  expect(section).toContain('## עברית')
  expect(section).toContain('— בית')
  expect(section).toContain('### עברית: מוצרים')
  expect(section).toContain('### עברית: טכנולוגיה')
  expect(section).toContain('### עברית: מקרי בוחן')
  expect(section).toContain('### עברית: מדריכים')
  expect(section).toContain('### עברית: חדשות')
  expect(section).toContain('### עברית: שאלות נפוצות')
  expect(section).toContain('https://isupfactory.com/he/')
  for (const g of GUIDES_HE) {
    expect(section, `llms.txt Hebrew section missing guide ${g.slug}`).toContain(`https://isupfactory.com/he/guides/${g.slug}`)
  }
})

test('llms-full.txt Hebrew section: product/news/tech/case/guide bodies present', () => {
  const he = llmsHebrewFull()
  expect(he).toContain('# עברית')
  expect(he).toContain('## מוצר:')
  expect(he).toContain('## פריט חדשות:')
  expect(he).toContain('## טכנולוגיה:')
  expect(he).toContain('## מקרה בוחן:')
  expect(he).toContain('# מדריך:')
  for (const g of GUIDES_HE) {
    expect(he, `llms-full.txt Hebrew section missing guide ${g.slug}`).toContain(`# מדריך: ${g.title}`)
  }
})

test('llms.txt Malay section: /ms absolute links, Malay homepage note and guides', () => {
  const section = llmMalayIndex('https://isupfactory.com')
  expect(section).toContain('## Bahasa Melayu')
  expect(section).toContain('— Utama')
  expect(section).toContain('### Bahasa Melayu: Produk')
  expect(section).toContain('### Bahasa Melayu: Teknologi')
  expect(section).toContain('### Bahasa Melayu: Kajian Kes')
  expect(section).toContain('### Bahasa Melayu: Panduan')
  expect(section).toContain('### Bahasa Melayu: Berita')
  expect(section).toContain('### Bahasa Melayu: Soalan Lazim')
  expect(section).toContain('https://isupfactory.com/ms/')
  for (const g of GUIDES_MS) {
    expect(section, `llms.txt Malay section missing guide ${g.slug}`).toContain(`https://isupfactory.com/ms/guides/${g.slug}`)
  }
})

test('llms-full.txt Malay section: product/news/tech/case/guide bodies present', () => {
  const ms = llmsMalayFull()
  expect(ms).toContain('# Bahasa Melayu')
  expect(ms).toContain('## Produk:')
  expect(ms).toContain('## Berita:')
  expect(ms).toContain('## Teknologi:')
  expect(ms).toContain('## Kajian Kes:')
  expect(ms).toContain('# Panduan:')
  for (const g of GUIDES_MS) {
    expect(ms, `llms-full.txt Malay section missing guide ${g.slug}`).toContain(`# Panduan: ${g.title}`)
  }
})

test('llms.txt Lithuanian section: /lt absolute links, Lithuanian homepage note and guides', () => {
  const section = llmLithuanianIndex('https://isupfactory.com')
  expect(section).toContain('## Lietuvių')
  expect(section).toContain('— Pradžia')
  expect(section).toContain('### Lietuvių: Produktai')
  expect(section).toContain('### Lietuvių: Technologijos')
  expect(section).toContain('### Lietuvių: Atvejų studijos')
  expect(section).toContain('### Lietuvių: Vadovai')
  expect(section).toContain('### Lietuvių: Naujienos')
  expect(section).toContain('### Lietuvių: Dažnai užduodami klausimai')
  expect(section).toContain('https://isupfactory.com/lt/')
  for (const g of GUIDES_LT) {
    expect(section, `llms.txt Lithuanian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/lt/guides/${g.slug}`)
  }
})

test('llms-full.txt Lithuanian section: product/news/tech/case/guide bodies present', () => {
  const lt = llmsLithuanianFull()
  expect(lt).toContain('# Lietuvių')
  expect(lt).toContain('## Produktas:')
  expect(lt).toContain('## Naujiena:')
  expect(lt).toContain('## Technologijos:')
  expect(lt).toContain('## Atvejo studija:')
  expect(lt).toContain('# Vadovas:')
  for (const g of GUIDES_LT) {
    expect(lt, `llms-full.txt Lithuanian section missing guide ${g.slug}`).toContain(`# Vadovas: ${g.title}`)
  }
})

test('llms.txt Latvian section: /lv absolute links, Latvian homepage note and guides', () => {
  const section = llmLatvianIndex('https://isupfactory.com')
  expect(section).toContain('## Latviešu')
  expect(section).toContain('— Sākumlapa')
  expect(section).toContain('### Latviešu: Produkti')
  expect(section).toContain('### Latviešu: Tehnoloģijas')
  expect(section).toContain('### Latviešu: Prakses studijas')
  expect(section).toContain('### Latviešu: Ceļveži')
  expect(section).toContain('### Latviešu: Ziņas')
  expect(section).toContain('### Latviešu: Bieži uzdotie jautājumi')
  expect(section).toContain('https://isupfactory.com/lv/')
  for (const g of GUIDES_LV) {
    expect(section, `llms.txt Latvian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/lv/guides/${g.slug}`)
  }
})

test('llms-full.txt Latvian section: product/news/tech/case/guide bodies present', () => {
  const lv = llmsLatvianFull()
  expect(lv).toContain('# Latviešu')
  expect(lv).toContain('## Produkts:')
  expect(lv).toContain('## Ziņa:')
  expect(lv).toContain('## Tehnoloģijas:')
  expect(lv).toContain('## Prakses studija:')
  expect(lv).toContain('# Ceļvedis:')
  for (const g of GUIDES_LV) {
    expect(lv, `llms-full.txt Latvian section missing guide ${g.slug}`).toContain(`# Ceļvedis: ${g.title}`)
  }
})

test('llms.txt Estonian section: /et absolute links, Estonian homepage note and guides', () => {
  const section = llmEstonianIndex('https://isupfactory.com')
  expect(section).toContain('## Eesti')
  expect(section).toContain('— Avaleht')
  expect(section).toContain('### Eesti: Tooted')
  expect(section).toContain('### Eesti: Tehnoloogia')
  expect(section).toContain('### Eesti: Juhtumiuuringud')
  expect(section).toContain('### Eesti: Juhendid')
  expect(section).toContain('### Eesti: Uudised')
  expect(section).toContain('### Eesti: Korduma kippuvad küsimused')
  expect(section).toContain('https://isupfactory.com/et/')
  for (const g of GUIDES_ET) {
    expect(section, `llms.txt Estonian section missing guide ${g.slug}`).toContain(`https://isupfactory.com/et/guides/${g.slug}`)
  }
})

test('llms-full.txt Estonian section: product/news/tech/case/guide bodies present', () => {
  const et = llmsEstonianFull()
  expect(et).toContain('# Eesti')
  expect(et).toContain('## Toode:')
  expect(et).toContain('## Uudis:')
  expect(et).toContain('## Tehnoloogia:')
  expect(et).toContain('## Juhtumiuuring:')
  expect(et).toContain('# Juhend:')
  for (const g of GUIDES_ET) {
    expect(et, `llms-full.txt Estonian section missing guide ${g.slug}`).toContain(`# Juhend: ${g.title}`)
  }
})
