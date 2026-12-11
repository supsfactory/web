import { parse } from 'yaml'
import { assetUrl } from './assets'
import { brandify as configBrandify } from './brand'
import { defaultLocale, type Locale } from '@/features/i18n/locale'
import { PUBLIC_PATHS } from '@/features/seo/seo'
import { SHADOWED_PATHS, EXTRA_PATHS } from '@/product/route-registry'
import type {
  ContentArticle,
  ContentCaseUse,
  ContentPage,
  ContentPost,
  ContentProduct,
  ContentResearchTopic,
  ContentSectionDef,
} from './types'

/**
 * Content loader.
 *
 * All sources live in src/content/site/ and are bundled at build time as
 * raw strings (Vite glob + `?raw`), so this works on Cloudflare Workers where
 * there is no filesystem at runtime. Parsing is cached at module level.
 *
 * NOTE: Vite requires import.meta.glob() paths to be static string literals.
 * The content directory path cannot be parameterized at runtime; changing
 * the content directory requires updating all glob paths below.
 */

const siteGlob = import.meta.glob('../../content/site/site/*.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const pageGlob = import.meta.glob('../../content/site/pages/*.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const siteLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/site/*.es.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/site/*.fr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/site/*.de.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/site/*.it.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/site/*.pt.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/site/*.nl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/site/*.sv.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/site/*.no.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/site/*.pl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/site/*.da.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/site/*.fi.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/site/*.ru.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/site/*.cs.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/site/*.tr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/site/*.ro.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/site/*.hu.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/site/*.el.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/site/*.th.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/site/*.hr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/site/*.tl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/site/*.sk.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/site/*.bg.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/site/*.sl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/site/*.sr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/site/*.ja.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/site/*.ko.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/site/*.id.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/site/*.he.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/site/*.ms.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/site/*.lt.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/site/*.lv.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/site/*.et.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const pageLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/pages/*.es.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/pages/*.fr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/pages/*.de.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/pages/*.it.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/pages/*.pt.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/pages/*.nl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/pages/*.sv.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/pages/*.no.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/pages/*.pl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/pages/*.da.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/pages/*.fi.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/pages/*.ru.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/pages/*.cs.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/pages/*.tr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/pages/*.ro.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/pages/*.hu.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/pages/*.el.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/pages/*.th.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/pages/*.hr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/pages/*.tl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/pages/*.sk.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/pages/*.bg.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/pages/*.sl.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/pages/*.sr.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/pages/*.ja.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/pages/*.ko.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/pages/*.id.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/pages/*.he.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/pages/*.ms.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/pages/*.lt.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/pages/*.lv.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/pages/*.et.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const productGlob = import.meta.glob('../../content/site/products/*.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const newsGlob = import.meta.glob('../../content/site/news/*.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const newsLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/news/*.es.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/news/*.fr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/news/*.de.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/news/*.it.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/news/*.pt.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/news/*.nl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/news/*.sv.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/news/*.no.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/news/*.pl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/news/*.da.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/news/*.fi.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/news/*.ru.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/news/*.cs.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/news/*.tr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/news/*.ro.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/news/*.hu.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/news/*.el.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/news/*.th.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/news/*.hr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/news/*.tl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/news/*.sk.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/news/*.bg.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/news/*.sl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/news/*.sr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/news/*.ja.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/news/*.ko.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/news/*.id.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/news/*.he.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/news/*.ms.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/news/*.lt.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/news/*.lv.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/news/*.et.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const techGlob = import.meta.glob('../../content/site/technology/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const caseGlob = import.meta.glob('../../content/site/case-use/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const productLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/products/*.es.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/products/*.fr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/products/*.de.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/products/*.it.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/products/*.pt.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/products/*.nl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/products/*.sv.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/products/*.no.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/products/*.pl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/products/*.da.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/products/*.fi.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/products/*.ru.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/products/*.cs.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/products/*.tr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/products/*.ro.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/products/*.hu.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/products/*.el.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/products/*.th.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/products/*.hr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/products/*.tl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/products/*.sk.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/products/*.bg.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/products/*.sl.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/products/*.sr.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/products/*.ja.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/products/*.ko.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/products/*.id.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/products/*.he.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/products/*.ms.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/products/*.lt.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/products/*.lv.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/products/*.et.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const techLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/technology/*.es.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/technology/*.fr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/technology/*.de.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/technology/*.it.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/technology/*.pt.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/technology/*.nl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/technology/*.sv.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/technology/*.no.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/technology/*.pl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/technology/*.da.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/technology/*.fi.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/technology/*.ru.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/technology/*.cs.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/technology/*.tr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/technology/*.ro.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/technology/*.hu.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/technology/*.el.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/technology/*.th.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/technology/*.hr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/technology/*.tl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/technology/*.sk.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/technology/*.bg.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/technology/*.sl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/technology/*.sr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/technology/*.ja.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/technology/*.ko.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/technology/*.id.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/technology/*.he.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/technology/*.ms.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/technology/*.lt.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/technology/*.lv.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/technology/*.et.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const caseLocaleGlobs: Record<string, Record<string, string>> = {
  es: import.meta.glob('../../content/site/case-use/*.es.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fr: import.meta.glob('../../content/site/case-use/*.fr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  de: import.meta.glob('../../content/site/case-use/*.de.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  it: import.meta.glob('../../content/site/case-use/*.it.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pt: import.meta.glob('../../content/site/case-use/*.pt.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  nl: import.meta.glob('../../content/site/case-use/*.nl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sv: import.meta.glob('../../content/site/case-use/*.sv.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  no: import.meta.glob('../../content/site/case-use/*.no.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  pl: import.meta.glob('../../content/site/case-use/*.pl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  da: import.meta.glob('../../content/site/case-use/*.da.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  fi: import.meta.glob('../../content/site/case-use/*.fi.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ru: import.meta.glob('../../content/site/case-use/*.ru.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  cs: import.meta.glob('../../content/site/case-use/*.cs.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tr: import.meta.glob('../../content/site/case-use/*.tr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ro: import.meta.glob('../../content/site/case-use/*.ro.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hu: import.meta.glob('../../content/site/case-use/*.hu.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  el: import.meta.glob('../../content/site/case-use/*.el.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  th: import.meta.glob('../../content/site/case-use/*.th.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  hr: import.meta.glob('../../content/site/case-use/*.hr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  tl: import.meta.glob('../../content/site/case-use/*.tl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sk: import.meta.glob('../../content/site/case-use/*.sk.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  bg: import.meta.glob('../../content/site/case-use/*.bg.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sl: import.meta.glob('../../content/site/case-use/*.sl.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  sr: import.meta.glob('../../content/site/case-use/*.sr.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ja: import.meta.glob('../../content/site/case-use/*.ja.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ko: import.meta.glob('../../content/site/case-use/*.ko.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  id: import.meta.glob('../../content/site/case-use/*.id.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  he: import.meta.glob('../../content/site/case-use/*.he.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  ms: import.meta.glob('../../content/site/case-use/*.ms.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lt: import.meta.glob('../../content/site/case-use/*.lt.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  lv: import.meta.glob('../../content/site/case-use/*.lv.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
  et: import.meta.glob('../../content/site/case-use/*.et.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
}
const geoGlob = import.meta.glob('../../product/geo/*.json', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const stripBom = (s: string) => s.replace(/^\uFEFF/, '')

/** Locale suffix of a sidecar filename (`about.es.yaml` → `es`). */
const LOCALE_KEY_RE = /\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|cs|ru|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)$/i

function suffixMatch(glob: Record<string, string>, suffix: string): string | undefined {
  const key = Object.keys(glob).find((k) => k.endsWith(suffix))
  return key ? glob[key] : undefined
}

function basename(path: string): string {
  return path.split(/[\\/]/).pop() ?? ''
}

/**
 * Parses a YAML glob into a name-keyed map. `stripLocale` drops the locale
 * suffix from the key (`about.es` → `about`); `skipLocaleFiles` skips
 * locale-suffixed files entirely — the base (English) parses must not touch
 * the ~20MB of locale sidecars, which are parsed lazily per locale instead.
 */
function parseYamlMap(glob: Record<string, string>, stripLocale = false, skipLocaleFiles = false): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [key, raw] of Object.entries(glob)) {
    let name = basename(key).replace(/\.(yaml|yml)$/i, '')
    if (skipLocaleFiles && !stripLocale && LOCALE_KEY_RE.test(name)) continue
    if (stripLocale) name = name.replace(LOCALE_KEY_RE, '')
    out[name] = parse(stripBom(raw))
  }
  return out
}

/** Splits `---\n<yaml>\n---\n<body>` MDX/MD frontmatter. */
function parseFrontmatter<T>(raw: string): { data: T; body: string } {
  const clean = stripBom(raw)
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(clean)
  if (!m) return { data: {} as T, body: clean }
  return { data: parse(m[1]) as T, body: clean.slice(m[0].length) }
}

const normalizePath = (p: string): string => `/${p.replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '') || '/'

/* ───────────────────────── registry pages ───────────────────────── */

interface RegistryEntry {
  slug: string
  label?: string
  path?: string
  permalink?: string
  sections?: { key: string; type: string; label?: string }[]
}

const REGISTRY_RAW = suffixMatch(siteGlob, 'pages.yaml') ?? ''
const REGISTRY = (parse(stripBom(REGISTRY_RAW)) as RegistryEntry[]) ?? []
const PAGES_YAML = parseYamlMap(pageGlob, false, true)

/** Locale page overlays, parsed lazily per locale (memoized). The eager
 * all-locale parse kept every locale's page graph on the isolate heap at
 * once and pushed the heavy SEO routes past the Workers 128MB limit. */
const PAGE_LOCALE_MEMO = new Map<string, Record<string, unknown>>()
function pageLocaleOverlay(locale: string): Record<string, unknown> | undefined {
  let overlay = PAGE_LOCALE_MEMO.get(locale)
  if (overlay === undefined) {
    const glob = pageLocaleGlobs[locale]
    if (!glob) return undefined
    overlay = parseYamlMap(glob, true)
    PAGE_LOCALE_MEMO.set(locale, overlay)
  }
  return overlay
}

/** Global market regions the product serves, sourced from the distributor coverage list. */
const REGION_COUNT = (() => {
  const dist = (PAGES_YAML['solutions-distributors'] ?? {}) as { coverage?: { regions?: unknown[] } }
  const regions = dist.coverage?.regions
  if (Array.isArray(regions) && regions.length > 0) return regions.length
  return 6
})()

/** Type inference for pages that ship no registry entry (dedicated-route pages). */
function inferSectionType(value: unknown, key: string): string {
  if (key === 'hero' || key.includes('hero')) return 'hero'
  if (key === 'hero_text') return 'hero_text'
  if (key === 'stats' || key.includes('stats') || key.includes('numbers')) return 'stats'
  if (key === 'cta' || key.includes('cta')) return 'cta'
  if (key.includes('faq')) return 'faqs'
  if (key === 'content_html' || key.includes('html')) return 'html'
  if (key === 'answer' || key === 'direct_answer') return 'answer'
  if (Array.isArray(value)) {
    const first = value[0]
    if (first && typeof first === 'object' && 'value' in first) return 'stats'
    if (first && typeof first === 'object' && ('q' in first || 'question' in first)) return 'faqs'
    return 'features'
  }
  return 'content'
}

function deriveSections(content: Record<string, unknown>): ContentSectionDef[] {
  const keys = Object.keys(content).filter((k) => !['meta', 'back_text', 'backText', 'home_label', 'homeLabel'].includes(k))
  // hero first, cta last, everything else in source order
  const ordered = [...keys].sort((a, b) => {
    const rank = (k: string) => (k === 'hero' || k.includes('hero') ? 0 : k.includes('cta') ? 2 : 1)
    return rank(a) - rank(b)
  })
  return ordered.map((k) => ({ key: k, type: inferSectionType(content[k], k) }))
}

const REGISTERED_PAGES: ContentPage[] = REGISTRY.flatMap((entry) => {
  const path = normalizePath(entry.permalink || entry.path || `/${entry.slug}`)
  if (SHADOWED_PATHS.has(path)) return []
  const content = (PAGES_YAML[entry.slug] ?? {}) as Record<string, unknown>
  return [
    {
      slug: entry.slug,
      label: entry.label ?? entry.slug,
      path,
      meta: content.meta as ContentPage['meta'],
      sections: entry.sections ?? deriveSections(content),
      content,
    },
  ]
})

const EXTRA_PAGES: ContentPage[] = Object.entries(EXTRA_PATHS).map(([path, slug]) => {
  const content = (PAGES_YAML[slug] ?? {}) as Record<string, unknown>
  return {
    slug,
    label: slug,
    path: normalizePath(path),
    meta: content.meta as ContentPage['meta'],
    sections: deriveSections(content),
    content,
  }
})

// EXTRA_PATHS used to double-ship paths that are also in the pages.yaml
// registry (e.g. /about/identity) — the registry entry wins; the EXTRA copy
// only covers dedicated routes with no registry entry.
const ALL_PAGES = [
  ...REGISTERED_PAGES,
  ...EXTRA_PAGES.filter((p) => !REGISTERED_PAGES.some((r) => r.path === p.path)),
]

const PAGE_BY_PATH = new Map(ALL_PAGES.map((p) => [p.path, p]))

/** PUBLIC_PATHS minus the content-registry paths, for the sitemap handlers'
 *  bilingual/locale emission. Registry pages ship separately from
 *  getContentPages()/getLocalePaths() with the 17-locale content grid —
 *  content ships no ar, so if they also stayed in PUBLIC_PATHS every sitemap
 *  would list them twice, the full-grid copy claiming /ar hreflang targets
 *  that are noindexed EN duplicates. */
export const TEMPLATE_SITEMAP_PATHS = PUBLIC_PATHS.filter((e) => !PAGE_BY_PATH.has(e.path))

/* ───────────────────────── articles (MDX) ───────────────────────── */

/** Parses an MDX/MD glob's frontmatter into a slug-keyed map. Locale-suffixed
 * sidecars are parsed lazily per locale (see the *_LOCALE_MEMO maps), so the
 * base parses skip them via `skipLocaleFiles`. */
function parseMdxFiles<T>(glob: Record<string, string>, skipLocaleFiles = false): Record<string, T> {
  const out: Record<string, T> = {}
  for (const [key, raw] of Object.entries(glob)) {
    const slug = basename(key).replace(/\.mdx?$/i, '')
    if (skipLocaleFiles && LOCALE_KEY_RE.test(slug)) continue
    out[slug] = parseFrontmatter<T>(raw).data
  }
  return out
}

function postFrom(slug: string, d: Record<string, unknown>, en?: ContentPost, body = mdxBodyOf(newsGlob, slug)): ContentPost {
  const rec = d as Record<string, unknown>
  return {
    slug,
    title: rec.title ? String(rec.title) : (en?.title ?? slug),
    date: rec.publishDate ? String(rec.publishDate) : (en?.date ?? ''),
    excerpt: rec.excerpt ? String(rec.excerpt) : en?.excerpt,
    image: en?.image ?? (rec.image ? assetUrl(String(rec.image)) : undefined),
    category: rec.category ? String(rec.category) : en?.category,
    author: rec.author ? String(rec.author) : en?.author,
    tags: Array.isArray(rec.tags) ? rec.tags.map(String) : (en?.tags ?? []),
    metadata: (rec.metadata as ContentPost['metadata']) ?? en?.metadata,
    body,
  }
}

const PRODUCT_DATA = parseMdxFiles<Record<string, unknown>>(productGlob, true)
const NEWS_DATA = parseMdxFiles<Record<string, unknown>>(newsGlob, true)
const TECH_DATA = parseMdxFiles<Record<string, unknown>>(techGlob, true)
const CASE_DATA = parseMdxFiles<Record<string, unknown>>(caseGlob, true)

function mdxBodyOf(glob: Record<string, string>, slug: string): string {
  const key = Object.keys(glob).find((k) => basename(k).replace(/\.mdx?$/i, '') === slug)
  return key ? parseFrontmatter(glob[key]).body : ''
}

function productOf(slug: string, d: Record<string, unknown>, body: string): ContentProduct {
  const rec = { ...(d as object) } as Record<string, unknown>
  if (typeof rec.image === 'string') rec.image = assetUrl(rec.image)
  if (Array.isArray(rec.gallery)) {
    rec.gallery = (rec.gallery as { url?: unknown; alt?: unknown }[]).map((g) => ({
      ...g,
      url: typeof g.url === 'string' ? assetUrl(g.url) : g.url,
    }))
  }
  return { slug, body, ...rec } as unknown as ContentProduct
}

const PRODUCTS: ContentProduct[] = Object.entries(PRODUCT_DATA)
  .filter(([slug]) => !/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|cs|ru|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)$/.test(slug))
  .map(([slug, d]) => productOf(slug, d as Record<string, unknown>, mdxBodyOf(productGlob, slug)))
  .sort((a, b) => a.title.localeCompare(b.title))

const NEWS: ContentPost[] = Object.entries(NEWS_DATA)
  .filter(([slug]) => !/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|cs|ru|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)$/.test(slug))
  .map(([slug, d]) => postFrom(slug, d as Record<string, unknown>))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

/** Locale overlays keyed by locale code, then canonical slug — parsed lazily
 * per locale (memoized) and releasable via releaseLocaleGraphs(). */
const NEWS_LOCALE_MEMO = new Map<string, Record<string, ContentPost>>()
function newsLocaleMap(locale: string): Record<string, ContentPost> | undefined {
  let map = NEWS_LOCALE_MEMO.get(locale)
  if (map === undefined) {
    const glob = newsLocaleGlobs[locale]
    if (!glob) return undefined
    const data = parseMdxFiles<Record<string, unknown>>(glob)
    map = {}
    for (const [slug, d] of Object.entries(data)) {
      const base = slug.replace(LOCALE_KEY_RE, '')
      const en = NEWS.find((p) => p.slug === base)
      if (en) map[base] = postFrom(base, d as Record<string, unknown>, en, mdxBodyOf(glob, slug))
    }
    NEWS_LOCALE_MEMO.set(locale, map)
  }
  return map
}

const PRODUCTS_LOCALE_MEMO = new Map<string, Record<string, ContentProduct>>()
function productsLocaleMap(locale: string): Record<string, ContentProduct> | undefined {
  let map = PRODUCTS_LOCALE_MEMO.get(locale)
  if (map === undefined) {
    const glob = productLocaleGlobs[locale]
    if (!glob) return undefined
    const data = parseMdxFiles<Record<string, unknown>>(glob)
    map = {}
    for (const [slug, d] of Object.entries(data)) {
      const base = slug.replace(LOCALE_KEY_RE, '')
      if (PRODUCTS.some((p) => p.slug === base)) map[base] = productOf(base, d as Record<string, unknown>, mdxBodyOf(glob, slug))
    }
    PRODUCTS_LOCALE_MEMO.set(locale, map)
  }
  return map
}

function articleOf(slug: string, d: Record<string, unknown>, body: string): ContentArticle {
  const rec = d as Record<string, unknown>
  return {
    slug,
    title: String(rec.title ?? slug),
    summary: rec.summary ? String(rec.summary) : undefined,
    description: rec.description ? String(rec.description) : undefined,
    category: rec.category ? String(rec.category) : undefined,
    tags: Array.isArray(rec.tags) ? rec.tags.map(String) : [],
    dateModified: rec.dateModified ? String(rec.dateModified) : rec.publishDate ? String(rec.publishDate) : undefined,
    body,
  }
}

const TECH: ContentArticle[] = Object.entries(TECH_DATA)
  .filter(([slug]) => !/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|cs|ru|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)$/.test(slug))
  .map(([slug, d]) => articleOf(slug, d as Record<string, unknown>, mdxBodyOf(techGlob, slug)))

const TECH_LOCALE_MEMO = new Map<string, Record<string, ContentArticle>>()
function techLocaleMap(locale: string): Record<string, ContentArticle> | undefined {
  let map = TECH_LOCALE_MEMO.get(locale)
  if (map === undefined) {
    const glob = techLocaleGlobs[locale]
    if (!glob) return undefined
    const data = parseMdxFiles<Record<string, unknown>>(glob)
    map = {}
    for (const [slug, d] of Object.entries(data)) {
      const base = slug.replace(LOCALE_KEY_RE, '')
      if (TECH.some((t) => t.slug === base)) map[base] = articleOf(base, d as Record<string, unknown>, mdxBodyOf(glob, slug))
    }
    TECH_LOCALE_MEMO.set(locale, map)
  }
  return map
}

function caseOf(slug: string, d: Record<string, unknown>, body: string): ContentCaseUse {
  const rec = d as Record<string, unknown>
  return {
    slug,
    title: String(rec.title ?? slug),
    summary: rec.summary ? String(rec.summary) : undefined,
    description: rec.description ? String(rec.description) : undefined,
    category: rec.category ? String(rec.category) : undefined,
    environment: rec.environment ? String(rec.environment) : undefined,
    skill: rec.skill ? String(rec.skill) : undefined,
    products: Array.isArray(rec.products) ? rec.products.map(String) : [],
    tags: Array.isArray(rec.tags) ? rec.tags.map(String) : [],
    body,
  }
}

const CASE_USES: ContentCaseUse[] = Object.entries(CASE_DATA)
  .filter(([slug]) => !/\.(es|fr|de|it|pt|nl|sv|no|pl|da|fi|cs|ru|tr|ro|hu|ar|el|th|hr|tl|sk|bg|sl|sr|ja|ko|id|he|ms|lt|lv|et)$/.test(slug))
  .map(([slug, d]) => caseOf(slug, d as Record<string, unknown>, mdxBodyOf(caseGlob, slug)))

const CASE_LOCALE_MEMO = new Map<string, Record<string, ContentCaseUse>>()
function caseLocaleMap(locale: string): Record<string, ContentCaseUse> | undefined {
  let map = CASE_LOCALE_MEMO.get(locale)
  if (map === undefined) {
    const glob = caseLocaleGlobs[locale]
    if (!glob) return undefined
    const data = parseMdxFiles<Record<string, unknown>>(glob)
    map = {}
    for (const [slug, d] of Object.entries(data)) {
      const base = slug.replace(LOCALE_KEY_RE, '')
      if (CASE_USES.some((c) => c.slug === base)) map[base] = caseOf(base, d as Record<string, unknown>, mdxBodyOf(glob, slug))
    }
    CASE_LOCALE_MEMO.set(locale, map)
  }
  return map
}

/* ───────────────────────── research topics ───────────────────────── */

const RESEARCH_RAW = suffixMatch(siteGlob, 'research.yaml') ?? ''
const RESEARCH_TOPICS = ((parse(stripBom(RESEARCH_RAW)) as { topics?: ContentResearchTopic[] }).topics ?? []).map((t) => ({
  ...t,
  slug: String(t.slug),
}))

/* ───────────────────────── geo ───────────────────────── */

function geoJson(name: string): Record<string, unknown> | undefined {
  const raw = suffixMatch(geoGlob, `${name}.json`)
  // source data allows duplicate keys (e.g., sameAs in entity.json), yaml strict mode rejects —disable unique-key check
  return raw ? (parse(stripBom(raw), { uniqueKeys: false }) as Record<string, unknown>) : undefined
}

/* ───────────────────────── locale graph release ───────────────────────── */

/**
 * Drops the memoized overlay graphs for `locale` (all but the default
 * locale). Streamed heavy routes (llms.txt, llms-full.txt, search-index.json)
 * call this after finishing a locale's section so the isolate heap stays
 * bounded while walking all 33 locales; the next access transparently
 * re-parses. The default locale's graphs are always kept.
 */
export function releaseLocaleGraphs(locale: string): void {
  if (locale === defaultLocale) return
  PAGE_LOCALE_MEMO.delete(locale)
  NEWS_LOCALE_MEMO.delete(locale)
  PRODUCTS_LOCALE_MEMO.delete(locale)
  TECH_LOCALE_MEMO.delete(locale)
  CASE_LOCALE_MEMO.delete(locale)
}

/* ───────────────────────── public API ───────────────────────── */

export function getContentPage(path: string, locale: Locale = defaultLocale): ContentPage | undefined {
  const page = PAGE_BY_PATH.get(normalizePath(path))
  if (!page) return undefined
  if (locale === defaultLocale) return page
  const overlay = pageLocaleOverlay(locale)
  if (!overlay) return page
  const localized = overlay[page.slug]
  if (!localized) return page
  const localizedContent = localized as Record<string, unknown>
  return { ...page, content: localizedContent, meta: (localizedContent.meta as ContentPage['meta']) ?? page.meta }
}

/** True when a locale variant exists for the page at `path`. */
export function isContentPageTranslated(path: string, locale: Locale): boolean {
  if (locale === defaultLocale) return false
  return hasLocaleVariant(path, locale)
}

/**
 * True when a locale variant exists for any content at `path` —
 * registry pages, /faq, or the sidecar overlays (news, products, technology,
 * case-use). Guides live in guide-content.ts and are checked by the caller.
 */
export function hasLocaleVariant(path: string, locale: string): boolean {
  const p = normalizePath(path)
  const page = PAGE_BY_PATH.get(p)
  if (page) return !!pageLocaleOverlay(locale)?.[page.slug]
  if (p === '/faq') return !!suffixMatch(siteLocaleGlobs[locale] ?? {}, `faqs.${locale}.yaml`)
  const slug = p.split('/').filter(Boolean).pop() ?? ''
  if (p.startsWith('/products/')) return !!productsLocaleMap(locale)?.[slug]
  if (p.startsWith('/news/')) return !!newsLocaleMap(locale)?.[slug]
  if (p.startsWith('/technology/')) return !!techLocaleMap(locale)?.[slug]
  if (p.startsWith('/evidence/case-studies/')) return !!caseLocaleMap(locale)?.[slug]
  return false
}

/** @deprecated Use hasLocaleVariant instead. */
export const hasSpanishVariant = hasLocaleVariant

/** Live page paths that have a locale variant (for sitemap generation). */
export function getLocalePaths(locale: string): string[] {
  const overlay = pageLocaleOverlay(locale)
  const pages = overlay ? ALL_PAGES.filter((p) => overlay[p.slug]).map((p) => p.path) : []
  if (suffixMatch(siteLocaleGlobs[locale] ?? {}, `faqs.${locale}.yaml`)) pages.push('/faq')
  return pages
}

/** @deprecated Use getLocalePaths instead. */
export const getEsPaths = () => getLocalePaths('es')

/** Detail paths (news/products/technology/case-use) that have a locale sidecar. */
export function getLocaleContentPaths(locale: string): string[] {
  const paths: string[] = []
  for (const slug of Object.keys(newsLocaleMap(locale) ?? {})) paths.push(`/news/${slug}`)
  for (const slug of Object.keys(productsLocaleMap(locale) ?? {})) paths.push(`/products/${slug}`)
  for (const slug of Object.keys(techLocaleMap(locale) ?? {})) paths.push(`/technology/${slug}`)
  for (const slug of Object.keys(caseLocaleMap(locale) ?? {})) paths.push(`/evidence/case-studies/${slug}`)
  return paths
}

/** @deprecated Use getLocaleContentPaths instead. */
export const getEsContentPaths = () => getLocaleContentPaths('es')

export function getContentPages(): ContentPage[] {
  return ALL_PAGES
}

/** Pages that are actually renderable (registry + extra), for sitemap/llms. */
export function getPublicPaths(): string[] {
  return ALL_PAGES.map((p) => p.path)
}

export function getContentProducts(locale?: string): ContentProduct[] {
  if (!(locale && locale !== defaultLocale)) return PRODUCTS
  const overlays = productsLocaleMap(locale)
  return overlays ? PRODUCTS.map((item) => overlays[item.slug] ?? item) : PRODUCTS
}

export function getContentProduct(slug: string, locale?: string): ContentProduct | undefined {
  const base = slug.endsWith('.es') ? slug.replace(/\.es$/, '') : slug
  const p = PRODUCTS.find((x) => x.slug === base)
  if (!p) return undefined
  return locale && locale !== defaultLocale ? (productsLocaleMap(locale)?.[base] ?? p) : p
}

export function getNewsPosts(locale?: string): ContentPost[] {
  if (!(locale && locale !== defaultLocale)) return NEWS
  const overlays = newsLocaleMap(locale)
  return overlays ? NEWS.map((item) => overlays[item.slug] ?? item) : NEWS
}

export function getNewsPost(slug: string, locale?: string): ContentPost | undefined {
  const base = slug.endsWith('.es') ? slug.replace(/\.es$/, '') : slug
  const p = NEWS.find((x) => x.slug === base)
  if (!p) return undefined
  return locale && locale !== defaultLocale ? (newsLocaleMap(locale)?.[base] ?? p) : p
}

export function getTechArticles(locale?: string): ContentArticle[] {
  if (!(locale && locale !== defaultLocale)) return TECH
  const overlays = techLocaleMap(locale)
  return overlays ? TECH.map((item) => overlays[item.slug] ?? item) : TECH
}

export function getTechArticle(slug: string, locale?: string): ContentArticle | undefined {
  const base = slug.endsWith('.es') ? slug.replace(/\.es$/, '') : slug
  const t = TECH.find((x) => x.slug === base)
  if (!t) return undefined
  return locale && locale !== defaultLocale ? (techLocaleMap(locale)?.[base] ?? t) : t
}

export function getCaseUses(locale?: string): ContentCaseUse[] {
  if (!(locale && locale !== defaultLocale)) return CASE_USES
  const overlays = caseLocaleMap(locale)
  return overlays ? CASE_USES.map((item) => overlays[item.slug] ?? item) : CASE_USES
}

export function getCaseUse(slug: string, locale?: string): ContentCaseUse | undefined {
  const base = slug.endsWith('.es') ? slug.replace(/\.es$/, '') : slug
  const c = CASE_USES.find((x) => x.slug === base)
  if (!c) return undefined
  return locale && locale !== defaultLocale ? (caseLocaleMap(locale)?.[base] ?? c) : c
}

export function getResearchTopics(locale?: string): ContentResearchTopic[] {
  if (locale && locale !== defaultLocale) {
    const raw = suffixMatch(siteLocaleGlobs[locale] ?? {}, `research.${locale}.yaml`)
    if (raw) {
      const localized = (parse(stripBom(raw)) as { topics?: ContentResearchTopic[] }).topics ?? []
      if (localized.length > 0) return localized.map((t) => ({ ...t, slug: String(t.slug) }))
    }
  }
  return RESEARCH_TOPICS
}

export function getGeoEntity(): Record<string, unknown> | undefined {
  return geoJson('entity')
}

/** Structured company / certification / manufacturing facts for GEO exposure. */
export function getGeoFacts(): {
  company?: Record<string, unknown>
  certifications?: Record<string, unknown>
  manufacturing?: Record<string, unknown>
} {
  return {
    company: geoJson('company-facts'),
    certifications: geoJson('certification-facts'),
    manufacturing: geoJson('manufacturing-facts'),
  }
}

/** Site-wide FAQ Q&A (src/content/site/site/faqs.yaml), for the /faq page. */
export function getSiteFaqs(locale: Locale = defaultLocale): { q: string; a: string }[] {
  let source = ''
  if (locale !== defaultLocale) {
    source = suffixMatch(siteLocaleGlobs[locale] ?? {}, `faqs.${locale}.yaml`) ?? ''
  }
  source = source || suffixMatch(siteGlob, 'faqs.yaml') || ''
  if (!source) return []
  const parsed = parse(stripBom(source)) as { faqs?: { q: string; a: string }[] }
  return Array.isArray(parsed.faqs) ? parsed.faqs : []
}

export function brandify(text: string): string {
  return configBrandify(text)
}

/** Number of global market regions served (brand `{count}` value). */
export function getRegionCount(): number {
  return REGION_COUNT
}
