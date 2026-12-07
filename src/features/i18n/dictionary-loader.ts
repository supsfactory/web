/**
 * Per-locale dictionary loading (首屏 JS 瘦身): the 18 merged dictionaries
 * used to be statically imported by locale.ts, pulling a ~394KB gzipped
 * provider chunk into every page's preload graph. Now each dictionary is a
 * lazily-fetched chunk:
 *
 *  - SSR: the root loader awaits loadDictionary() so head()/404/error paths
 *    read the module cache synchronously (getDictionary in locale.ts).
 *  - Hydration: the root component emits a small inline script that plants
 *    the active dictionary on window.__I18N__, so the first client render
 *    (before any loader re-runs) resolves the exact same dict as SSR — no
 *    hydration mismatch, no locale flash.
 *  - Client-side locale navigation: the {-$locale} layout loader awaits
 *    loadDictionary() for the target locale, fetching just that chunk.
 */

import type { Dict } from './dictionaries/en'
import type { Locale } from '@/config/locales'

const cache = new Map<Locale, Dict>()

declare global {
  interface Window {
    __I18N__?: { locale: string; dict: Dict }
  }
}

/** Dictionary already resident in this isolate (loader-side effect), or null. */
export function getCachedDictionary(locale: Locale): Dict | undefined {
  return cache.get(locale)
}

/** Dictionary planted by the SSR inline hydration script, or null. */
export function getWindowDictionary(locale: Locale): Dict | undefined {
  if (typeof window === 'undefined') return undefined
  const hydrated = window.__I18N__
  if (hydrated && hydrated.locale === locale && hydrated.dict) return hydrated.dict
  return undefined
}

/** Load (and memoize) the dictionary for one locale as a lazy chunk. */
export async function loadDictionary(locale: Locale): Promise<Dict> {
  const hit = cache.get(locale)
  if (hit) return hit
  const dict = await importDictionary(locale)
  cache.set(locale, dict)
  return dict
}

async function importDictionary(locale: Locale): Promise<Dict> {
  switch (locale) {
    case 'es':
      return (await import('./dictionaries/es')).es
    case 'fr':
      return (await import('./dictionaries/fr')).fr
    case 'de':
      return (await import('./dictionaries/de')).de
    case 'it':
      return (await import('./dictionaries/it')).it
    case 'pt':
      return (await import('./dictionaries/pt')).pt
    case 'nl':
      return (await import('./dictionaries/nl')).nl
    case 'sv':
      return (await import('./dictionaries/sv')).sv
    case 'no':
      return (await import('./dictionaries/no')).no
    case 'pl':
      return (await import('./dictionaries/pl')).pl
    case 'da':
      return (await import('./dictionaries/da')).da
    case 'fi':
      return (await import('./dictionaries/fi')).fi
    case 'ru':
      return (await import('./dictionaries/ru')).ru
    case 'cs':
      return (await import('./dictionaries/cs')).cs
    case 'tr':
      return (await import('./dictionaries/tr')).tr
    case 'ro':
      return (await import('./dictionaries/ro')).ro
    case 'hu':
      return (await import('./dictionaries/hu')).hu
    case 'ar':
      return (await import('./dictionaries/ar')).ar
    case 'el':
      return (await import('./dictionaries/el')).el
    case 'th':
      return (await import('./dictionaries/th')).th
    case 'hr':
      return (await import('./dictionaries/hr')).hr
    case 'tl':
      return (await import('./dictionaries/tl')).tl
    case 'sk':
      return (await import('./dictionaries/sk')).sk
    case 'bg':
      return (await import('./dictionaries/bg')).bg
    case 'sl':
      return (await import('./dictionaries/sl')).sl
    case 'sr':
      return (await import('./dictionaries/sr')).sr
    case 'ja':
      return (await import('./dictionaries/ja')).ja
    case 'ko':
      return (await import('./dictionaries/ko')).ko
    case 'id':
      return (await import('./dictionaries/id')).id
    case 'he':
      return (await import('./dictionaries/he')).he
    case 'ms':
      return (await import('./dictionaries/ms')).ms
    case 'lt':
      return (await import('./dictionaries/lt')).lt
    case 'lv':
      return (await import('./dictionaries/lv')).lv
    case 'et':
      return (await import('./dictionaries/et')).et
    case 'en':
    default:
      return (await import('./dictionaries/en')).en
  }
}

/**
 * Inline <script> body that plants the active dictionary on window before
 * hydration. `<` is escaped so JSON content can never break out of the
 * script element (</script> inside a string, etc.).
 */
export function dictionaryDehydrateScript(locale: Locale, dict: Dict): string {
  const json = JSON.stringify({ locale, dict }).replace(/</g, '\\u003c')
  return `window.__I18N__=${json}`
}
