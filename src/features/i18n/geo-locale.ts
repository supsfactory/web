/**
 * Geo-IP locale negotiation (edge) — architecture parity with afarer
 * (`functions/_middleware.ts`): a visitor whose request carries a Cloudflare
 * geo country (`request.cf.country`) that maps to one of the site's active,
 * non-default locales gets bare (un-prefixed) bilingual marketing paths
 * redirected 302 to their localized variant.
 *
 * The redirect runs in worker.ts BEFORE the edge-cache lookup: the Cache API
 * keys on URL only, so a cached English page must never be served to a
 * geo-matched visitor, and the 302 itself must never enter the cache
 * (`private, no-store`). Internal replayed requests (cache warming, cron)
 * carry no `cf` object and skip the redirect naturally.
 *
 * Only paths listed in PUBLIC_PATHS are candidates — those are the bilingual
 * marketing pages the sitemap emits with hreflang alternates for every active
 * locale, so the localized target is guaranteed to exist (no 404 loops).
 * 302 (not 301) keeps the choice re-negotiable on every visit; a visitor can
 * always follow an explicit language link afterwards.
 */

import { isLocale, localizePath, ACTIVE_LOCALES, DEFAULT_LOCALE, type Locale } from '@/config/locales'
import { PUBLIC_PATHS } from '@/features/seo/seo'

/**
 * Country (ISO 3166-1 alpha-2) → active non-default locale. Heuristic map by
 * official / majority language of the country, restricted to the site's
 * ACTIVE_LOCALES; countries whose best match is the default locale (en) are
 * omitted — no redirect is needed for them.
 */
const COUNTRY_LOCALE: Record<string, Locale> = {
  // es
  ES: 'es', MX: 'es', AR: 'es', CL: 'es', CO: 'es', PE: 'es', VE: 'es', EC: 'es',
  UY: 'es', PY: 'es', BO: 'es', CR: 'es', GT: 'es', HN: 'es', SV: 'es', NI: 'es',
  PA: 'es', DO: 'es', CU: 'es', PR: 'es', GQ: 'es',
  // fr
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr', CD: 'fr', CI: 'fr', SN: 'fr', CM: 'fr',
  GA: 'fr', BJ: 'fr', NE: 'fr', ML: 'fr', BF: 'fr', TG: 'fr', CF: 'fr', MG: 'fr',
  // de
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  // it
  IT: 'it', SM: 'it', VA: 'it',
  // pt
  PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', CV: 'pt', GW: 'pt', ST: 'pt', TL: 'pt',
  // nl
  NL: 'nl',
  // sv / no / da / fi
  SE: 'sv', NO: 'no', DK: 'da', GL: 'da', FI: 'fi',
  // pl / cs / sk
  PL: 'pl', CZ: 'cs', SK: 'sk',
  // ru
  RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru',
  // tr / ro / hu
  TR: 'tr', RO: 'ro', MD: 'ro', HU: 'hu',
  // el / th / hr / tl
  GR: 'el', CY: 'el', TH: 'th', HR: 'hr', BA: 'hr', PH: 'tl',
  // sk handled above; bg / sl / sr
  BG: 'bg', SI: 'sl', RS: 'sr', ME: 'sr',
  // ja / ko
  JP: 'ja', KR: 'ko',
  // id / he / ms
  ID: 'id', IL: 'he', MY: 'ms',
  // lt / lv / et
  LT: 'lt', LV: 'lv', EE: 'et',
  // ar
  SA: 'ar', AE: 'ar', EG: 'ar', LY: 'ar', JO: 'ar', KW: 'ar', QA: 'ar', BH: 'ar',
  OM: 'ar', IQ: 'ar', LB: 'ar', PS: 'ar', YE: 'ar', SD: 'ar', MR: 'ar', SO: 'ar',
  DJ: 'ar', KM: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar', SY: 'ar',
}

const ACTIVE_SET = new Set<string>(ACTIVE_LOCALES)

/** The active, non-default locale for a geo country, or null (en/unmapped). */
export function localeForCountry(country: string | null | undefined): Locale | null {
  if (!country) return null
  const locale = COUNTRY_LOCALE[country.toUpperCase()]
  // Guard against map entries drifting out of ACTIVE_LOCALES — an inactive
  // locale has no localized routes and would 404.
  return locale && ACTIVE_SET.has(locale) ? locale : null
}

/** Bilingual marketing paths eligible for the geo redirect (sitemap SSOT). */
export const GEO_LOCALE_PATHS: ReadonlySet<string> = new Set(PUBLIC_PATHS.map((e) => e.path))

/**
 * Resolve the geo locale redirect target for a request, or null when the
 * request should be served as-is. Pure and allocation-light — runs on every
 * edge fetch before the cache lookup.
 */
export function geoLocaleRedirect(
  pathname: string,
  country: string | null | undefined,
  method: string,
): string | null {
  if (method !== 'GET' && method !== 'HEAD') return null
  if (!GEO_LOCALE_PATHS.has(pathname)) return null
  // Already on a localized tree (/es/..., /de/...) — respect the visitor's choice.
  const first = pathname.split('/')[1]
  if (first !== undefined && isLocale(first)) return null
  const locale = localeForCountry(country)
  if (!locale || locale === DEFAULT_LOCALE) return null
  const target = localizePath(locale, pathname)
  return target === pathname ? null : target
}
