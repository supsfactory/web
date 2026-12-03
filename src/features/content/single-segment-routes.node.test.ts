import { test, expect } from 'vitest'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { getContentPage, getContentPages } from '@/features/content/loader'
import { gatePath } from '@/features/seo/edge-gate'

const routesRoot = resolve(process.cwd(), 'src/routes')
const groupRoot = join(routesRoot, '{-$locale}')

const routeName = (f: string): string | null => {
  if (!f.endsWith('.tsx')) return null
  if (f.endsWith('.lazy.tsx')) return null
  const name = f.slice(0, -4)
  if (name.includes('.') || name.includes('$')) return null
  if (name === 'index') return null
  return name
}

/** Dedicated root routes (`factory.tsx` �?`/factory`) that outrank the `{- $locale}` group. */
const rootRoutes = readdirSync(routesRoot)
  .map(routeName)
  .filter((n): n is string => n != null)
  .map((n) => `/${n}`)

/**
 * Direct `{- $locale}` children that also match bare single-segment URLs with
 * locale=undefined: flat files (`faq.tsx`) *and* directories with an index route
 * (`knowledge/index.tsx` → `/knowledge`). Missing the directories made this
 * guard blind to the hub pages, which is how the shadowed root `/knowledge` stub
 * could sit next to `{-$locale}/knowledge/` and only surface as a router
 * "Generated path ... matched route ... instead" warning at dev time.
 */
const localeGroupChildren = [
  ...readdirSync(groupRoot)
    .map(routeName)
    .filter((n): n is string => n != null),
  ...readdirSync(groupRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(groupRoot, e.name, 'index.tsx')))
    .map((e) => e.name),
].map((n) => `/${n}`)

const singleSegmentPages = getContentPages()
  .map((p) => p.path)
  .filter((p) => p !== '/' && !p.slice(1).includes('/'))

test('every single-segment content page has a serving route (P0 regression guard)', () => {
  expect(singleSegmentPages.length).toBeGreaterThan(0)
  for (const p of singleSegmentPages) {
    // The optional `{- $locale}` group terminates on a bare segment BEFORE the
    // root `/$` catch-all is considered, so single-segment registry pages must
    // be covered by a dedicated root route (contentSingleRoute), a `{- $locale}`
    // child (locale=undefined), or an edge-gate redirect/410.
    const covered = rootRoutes.includes(p) || localeGroupChildren.includes(p) || gatePath(p).action !== 'ok'
    expect(covered, `${p} would 404 through the {- $locale} group �?add a dedicated route via contentSingleRoute`).toBe(true)
  }
})

test('oem-moq-guide regression: bare EN path served by a dedicated route', () => {
  expect(rootRoutes).toContain('/oem-moq-guide')
  expect(singleSegmentPages).toContain('/oem-moq-guide')
})

test('no single-segment URL is claimed by two routes (shadowed stub guard)', () => {
  // A root stub and a `{- $locale}` child that resolve to the same URL is not a
  // precedence question the repo gets to answer: the `{- $locale}` child wins the
  // match, so the stub never renders. It only surfaced as
  // `Generated path "/x" for route "/x" matched route "/{-$locale}/x/" instead`
  // in the dev server, with the dead route still counted as coverage above.
  const doubled = rootRoutes.filter((p) => localeGroupChildren.includes(p))
  expect(
    doubled,
    `claimed by both a root route and a {- $locale} child: ${doubled.join(', ')} — delete the shadowed stub`,
  ).toEqual([])
})

test('shadowed dedicated-route pages resolve through the content loader (SHADOWED vs EXTRA_PATHS guard)', () => {
  // These paths are SHADOWED (reserved for dedicated root routes) and therefore
  // not served from the registry — they must be wired up via EXTRA_PATHS.
  // llms.txt / entity-data advertise them, so a missing EXTRA_PATHS entry turns
  // the dedicated route into a 404 while sitemaps still list the URL.
  for (const p of ['/oem-sup-moq', '/inflatable-sup-certification']) {
    expect(getContentPage(p), `${p} must resolve from the loader (EXTRA_PATHS)`).toBeDefined()
  }
})