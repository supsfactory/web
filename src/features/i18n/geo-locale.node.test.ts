import { test, expect } from 'vitest'
import { localeForCountry, geoLocaleRedirect, GEO_LOCALE_PATHS } from '@/features/i18n/geo-locale'
import { PUBLIC_PATHS } from '@/features/seo/seo'

test('localeForCountry：映射到活跃非默认语言', () => {
  expect(localeForCountry('DE')).toBe('de')
  expect(localeForCountry('FR')).toBe('fr')
  expect(localeForCountry('ES')).toBe('es')
  expect(localeForCountry('BR')).toBe('pt')
  expect(localeForCountry('MX')).toBe('es')
  expect(localeForCountry('CH')).toBe('de')
  expect(localeForCountry('SA')).toBe('ar')
  expect(localeForCountry('CZ')).toBe('cs')
  expect(localeForCountry('JP')).toBe('ja')
  expect(localeForCountry('KR')).toBe('ko')
  expect(localeForCountry('TH')).toBe('th')
  expect(localeForCountry('GR')).toBe('el')
  expect(localeForCountry('IL')).toBe('he')
  expect(localeForCountry('PL')).toBe('pl')
  expect(localeForCountry('LT')).toBe('lt')
  expect(localeForCountry('SK')).toBe('sk')
})

test('localeForCountry：默认语言国家 / 未映射国家 / 缺省返回 null', () => {
  expect(localeForCountry('US')).toBeNull()
  expect(localeForCountry('GB')).toBeNull()
  expect(localeForCountry('XX')).toBeNull()
  expect(localeForCountry(undefined)).toBeNull()
  expect(localeForCountry(null)).toBeNull()
  expect(localeForCountry('')).toBeNull()
})

test('geoLocaleRedirect：白名单路径 + 映射国家 → 本地化路径', () => {
  expect(geoLocaleRedirect('/', 'DE', 'GET')).toBe('/de')
  expect(geoLocaleRedirect('/about', 'FR', 'GET')).toBe('/fr/about')
  expect(geoLocaleRedirect('/solutions', 'TR', 'GET')).toBe('/tr/solutions')
  expect(geoLocaleRedirect('/research/drop-stitch-technology', 'RU', 'GET')).toBe('/ru/research/drop-stitch-technology')
})

test('geoLocaleRedirect：非 GET/HEAD、白名单外路径返回 null', () => {
  expect(geoLocaleRedirect('/about', 'DE', 'POST')).toBeNull()
  expect(geoLocaleRedirect('/api/ask', 'DE', 'GET')).toBeNull()
  expect(geoLocaleRedirect('/admin', 'DE', 'GET')).toBeNull()
  expect(geoLocaleRedirect('/not-a-public-path', 'DE', 'GET')).toBeNull()
  expect(geoLocaleRedirect('/llms.txt', 'DE', 'GET')).toBeNull()
})

test('geoLocaleRedirect：已带语言前缀的路径尊重访客选择', () => {
  expect(geoLocaleRedirect('/es/about', 'DE', 'GET')).toBeNull()
  expect(geoLocaleRedirect('/de', 'FR', 'GET')).toBeNull()
})

test('geoLocaleRedirect：默认/未映射国家不重定向', () => {
  expect(geoLocaleRedirect('/about', 'US', 'GET')).toBeNull()
  expect(geoLocaleRedirect('/about', undefined, 'GET')).toBeNull()
  expect(geoLocaleRedirect('/', 'XX', 'GET')).toBeNull()
})

test('GEO_LOCALE_PATHS 与 PUBLIC_PATHS（sitemap 双语 SSOT）一致', () => {
  expect(GEO_LOCALE_PATHS.size).toBe(PUBLIC_PATHS.length)
  expect(GEO_LOCALE_PATHS.has('/')).toBe(true)
  expect(GEO_LOCALE_PATHS.has('/solutions/private-label-sup')).toBe(true)
})
