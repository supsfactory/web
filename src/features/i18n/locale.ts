import { en, type Dict } from './dictionaries/en'
import { getCachedDictionary, getWindowDictionary } from './dictionary-loader'
import { ACTIVE_LOCALES, DEFAULT_LOCALE as CONFIG_DEFAULT_LOCALE, isLocale as configIsLocale, localizePath as configLocalizePath, stripDefaultLocalePrefix as configStripDefaultLocalePrefix, negotiateLocale as configNegotiateLocale, type Locale as ConfigLocale } from '@/config/locales'

export const locales = ACTIVE_LOCALES
export type Locale = ConfigLocale
export const defaultLocale: Locale = CONFIG_DEFAULT_LOCALE

/**
 * Sync dictionary access with a three-tier fallback, so every consumer
 * (route head(), 404/error components, provider) keeps working without
 * touching the 18-dictionary static import graph:
 *  1. module cache — populated by the root/layout loaders (SSR + client nav)
 *  2. window.__I18N__ — planted by the SSR inline hydration script
 *  3. the statically bundled `en` dictionary (last-resort fallback; keeps
 *     exotic paths like failed chunk loads rendering English, never keys)
 */
export function getDictionary(locale: Locale): Dict {
  return getCachedDictionary(locale) ?? getWindowDictionary(locale) ?? en
}

export function isLocale(value: unknown): value is Locale {
  return configIsLocale(value)
}

export function isLocalePrefixedPath(path: string): boolean {
  const segment = path.split('/')[1]
  return segment !== undefined && isLocale(segment)
}

export function getLocaleFromPath(path: string): Locale {
  const segment = path.split('/')[1]
  if (segment && isLocale(segment)) return segment as Locale
  return defaultLocale
}

type Params = Record<string, string | number>

export function translate(dict: Dict, key: string, params?: Params): string {
  const value = key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) return (acc as Record<string, unknown>)[part]
    return undefined
  }, dict)
  if (typeof value !== 'string') return key
  if (!params) return value
  return value.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in params ? String(params[name]) : `{${name}}`,
  )
}

export function stripDefaultLocalePrefix(href: string): string {
  return configStripDefaultLocalePrefix(href)
}

export function localizePath(locale: Locale, path: string): string {
  return configLocalizePath(locale, path)
}

export function negotiateLocale(
  cookieLocale: string | undefined,
  acceptLanguage: string | null,
): Locale {
  return configNegotiateLocale(cookieLocale, acceptLanguage)
}
