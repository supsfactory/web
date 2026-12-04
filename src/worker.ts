/**
 * Cloudflare Worker entry (wrangler `main`). Wraps the framework's default
 * server entry so every deployed response goes through cross-cutting steps:
 *   1. validate required env once per isolate (fail fast on misconfig),
 *   2. serve repeat marketing content / static assets from the edge cache
 *      (deploy-scoped via x-build-id — Cloudflare does not cache Worker
 *      responses on its own, and zone purges never reach Cache API entries),
 *   3. add baseline security headers, and
 *   4. report unhandled exceptions to Sentry (when SENTRY_DSN is set).
 *
 * Importing `@tanstack/react-start/server-entry` reuses the exact handler the
 * framework would otherwise run, so SSR/streaming behaviour is unchanged.
 */
import * as Sentry from '@sentry/cloudflare'
import entry from '@tanstack/react-start/server-entry'
import { withSecurityHeaders } from '@/lib/security-headers'
import { runWithNonce, getNonce } from '@/lib/csp'
import { assertEnvOnce } from '@/lib/env-validate'
import { withMarketingCache, withStaticCache, isEdgeCacheable } from '@/lib/cache-headers'
import { gatePath } from '@/features/seo/edge-gate'
import { geoLocaleRedirect } from '@/features/i18n/geo-locale'
import { SITE_URL, SITE_NAME } from '@/config/site'
import { createDb } from '@/db/client'
import { runCleanup } from '@/features/maintenance/cleanup'

const fetchHandler = (
  entry as { fetch: (request: Request, env: Cloudflare.Env, ctx: ExecutionContext) => Promise<Response> }
).fetch

/** Visitor-specific locale redirect — 302 (re-negotiable), never cached:
 *  the Cache API keys on URL only, so a per-geo response must not enter it. */
function geoResponse(location: string): Response {
  return new Response(null, { status: 302, headers: { location, 'cache-control': 'private, no-store' } })
}

/** Cloudflare geo country of the request (ISO 3166-1 alpha-2), or null for
 *  internal/constructed requests that carry no `cf` object. */
function geoCountry(request: Request): string | null {
  const cf = (request as { cf?: { country?: unknown } }).cf
  return typeof cf?.country === 'string' && cf.country ? cf.country : null
}

const handler = {
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext): Promise<Response> {
    await assertEnvOnce()
    const url = new URL(request.url)

    // www → apex 301 (single hop, before anything else): the canonical origin
    // is SITE_URL; the www hostname only exists as a DNS/redirect shard, so it
    // must never hit the app (cache keys, cookies and canonicals are per-host).
    if (url.hostname === `www.${new URL(SITE_URL).hostname}`) {
      return new Response(null, {
        status: 301,
        headers: { location: `${SITE_URL}${url.pathname}${url.search}`, 'cache-control': 'public, max-age=86400' },
      })
    }

    // Edge cache first: Cloudflare does not cache Worker responses by itself,
    // so every request would otherwise hit the worker (cold TTFB 2-6s). The
    // Cache API keyed on URL absorbs repeat marketing content and static
    // assets; TTL follows the Cache-Control max-age set below.
    //
    // The cache lookup sits AFTER the URL gate and geo negotiation below —
    // both are pure/cheap, and the Cache API keys on URL only, so a cached
    // English page must not shadow the visitor-specific locale redirect.

    // Edge URL policy: 301 merges, 410 for removed template pages, and
    // trailing-slash normalisation — before any route/API handler runs.
    // Cache-Control: max-age=3600 (not longer) so redirects stay easy to amend.
    const gate = gatePath(url.pathname)
    if (gate.action === 'gone') {
      return new Response('Gone', { status: 410, headers: { 'cache-control': 'max-age=3600' } })
    }
    if (gate.action === 'redirect') {
      return new Response(null, { status: 301, headers: { location: gate.to, 'cache-control': 'max-age=3600' } })
    }
    if (gate.action === 'slash') {
      // Trailing-slash normalisation and the geo negotiation compose into a
      // single hop when both apply (/about/ + German visitor → /de/about).
      const geoSlash = geoLocaleRedirect(gate.to, geoCountry(request), request.method)
      if (geoSlash) return geoResponse(geoSlash + url.search)
      return new Response(null, { status: 301, headers: { location: gate.to, 'cache-control': 'max-age=3600' } })
    }

    // Geo-IP locale negotiation (afarer-parity): bare bilingual marketing
    // paths 302 to the visitor's locale when their geo country maps to an
    // active one. 302 + private/no-store: visitor-specific and never cached
    // (the Cache API keys on URL only and would poison other visitors).
    const geo = geoLocaleRedirect(url.pathname, geoCountry(request), request.method)
    if (geo) return geoResponse(geo + url.search)

    const cache = (caches as unknown as { default: Cache }).default
    // Deploy-scoped edge cache: every entry is stamped with the deploying
    // commit (x-build-id, from the BUILD_ID var gen-wrangler.mjs injects) and
    // only served while the stamp matches. Zone cache purges do NOT
    // invalidate Cache API entries — without this gate the worker kept
    // serving weeks-old sitemaps/HTML long after the code changed (found
    // 2026-12-04: a pre-refactor hreflang order live in prod weeks later).
    // No BUILD_ID (local dev / unconfigured) → gate off, TTL-only freshness.
    const buildId = env.BUILD_ID ?? ''
    const cached = await cache.match(request)
    if (cached && (!buildId || cached.headers.get('x-build-id') === buildId)) {
      // Cached responses already carry their own security headers (incl. the
      // CSP nonce used by their inline scripts) — return them verbatim.
      return cached
    }

    // The nonce scope must wrap BOTH the SSR render (script tags read it) and
    // header construction (CSP references it) — ALS makes that request-scoped.
    return runWithNonce(async () => {
      const response = await fetchHandler(request, env, ctx)
      let final = withSecurityHeaders(withStaticCache(request, withMarketingCache(request, response)), getNonce())
      if (isEdgeCacheable(request, final)) {
        if (buildId && final.headers.get('x-build-id') !== buildId) {
          // Re-wrap instead of mutating: the framework response may carry
          // immutable headers. The stamp rides into the Cache API copy and
          // the served response alike (curl -I shows the live build).
          const headers = new Headers(final.headers)
          headers.set('x-build-id', buildId)
          final = new Response(final.body, { status: final.status, statusText: final.statusText, headers })
        }
        ctx.waitUntil(cache.put(request, final.clone()))
      }
      return final
    })
  },

  // Cron Triggers entry (schedule in wrangler.jsonc → triggers.crons). Runs the
  // maintenance cleanup (03:00 UTC), rebuilds the AI knowledge index (03:00 UTC,
  // idempotent — safe to run from both crons) and warms the edge cache for the
  // hottest marketing URLs, so real users hit the edge instead of a cold worker.
  async scheduled(_controller: ScheduledController, env: Cloudflare.Env, _ctx: ExecutionContext): Promise<void> {
    const now = Date.now()
    // Daily maintenance cleanup — the "0 3 * * *" cron fires at exactly 03:00
    // UTC; the hourly window keeps it idempotent across the two crons.
    if (new Date(now).getUTCHours() === 3) {
      const result = await runCleanup(createDb(env.DB), now)
      console.log('[cron] cleanup', result)
      // AI knowledge index rebuild (bge-m3 embeddings → Vectorize). Graceful:
      // without AI/Vectorize bindings the assistant simply serves FAQ answers.
      if (env.AI && env.VECTORIZE) {
        try {
          const { rebuildAiIndex } = await import('@/features/ai/ingest')
          const stats = await rebuildAiIndex({ AI: env.AI, VECTORIZE: env.VECTORIZE, CACHE: env.CACHE })
          console.log('[cron] ai index rebuilt', stats)
        } catch (err) {
          console.error('[cron] ai index rebuild failed', err instanceof Error ? err.message : err)
        }
      } else {
        console.log('[cron] ai index rebuild skipped (no AI/Vectorize bindings)')
      }
      // SEO/GEO automation (afarer automation-worker parity): re-audit the
      // live machine surfaces (llms.txt / entity.json / sitemaps / robots AI
      // policy / RSS / search index), score GEO readiness and persist the
      // report for /api/seo-report. Never fatal to the maintenance window.
      try {
        const { runSeoAutomation } = await import('@/features/seo/automation/seo-automation.server')
        const report = await runSeoAutomation(env.CACHE, new URL(env.BETTER_AUTH_URL).origin)
        console.log('[cron] seo automation', report.score, `${report.checks.filter((c) => c.ok).length}/${report.checks.length} checks`)
      } catch (err) {
        console.error('[cron] seo automation failed', err instanceof Error ? err.message : err)
      }
    }
    // Inquiry notification retry (afarer resend-failed-inquiries parity): D1-
    // tracked delivery status + exponential backoff, so a Resend outage never
    // silently drops a lead notification. Cheap no-op on every cron tick.
    try {
      const admins = (env.ADMIN_EMAILS || '').split(',').map((e) => e.trim()).filter(Boolean)
      if (env.RESEND_API_KEY && admins.length > 0) {
        const { retryFailedInquiryNotifications } = await import('@/features/inquiry/notify-retry')
        const { BRAND_CONTACT } = await import('@/config/branding')
        const result = await retryFailedInquiryNotifications(createDb(env.DB), {
          apiKey: env.RESEND_API_KEY,
          from: env.EMAIL_FROM || `${SITE_NAME} <${BRAND_CONTACT.email}>`,
          admins,
          origin: new URL(env.BETTER_AUTH_URL).origin,
          now,
        })
        if (result.attempted > 0) console.log('[cron] inquiry notify retry', result)
      }
    } catch (err) {
      console.error('[cron] inquiry notify retry failed', err instanceof Error ? err.message : err)
    }
    await warmEdgeCache(env, _ctx)
  },
}

/**
 * Prime the Cloudflare edge cache (Cache API) for the hottest public URLs by
 * replaying a normal GET through this same handler. After the first warm run
 * every visitor gets an edge hit (~tens of ms) instead of a cold worker
 * render. Non-production domains (staging/local) fail DNS and are skipped.
 *
 * The product list is derived from the content loader (dynamically imported so
 * the 1.6MB corpus stays out of the worker's startup dependency graph — it is
 * only loaded inside scheduled events, and module-level parse results are
 * cached per isolate).
 */
async function warmEdgeCache(env: Cloudflare.Env, ctx: ExecutionContext): Promise<void> {
  const paths = [
    '/', '/es', '/fr', '/de',
    '/solutions', '/solutions/custom-sup', '/solutions/private-label-sup', '/solutions/resort-sup', '/solutions/club-sup', '/solutions/school-sup',
    '/fr/solutions', '/fr/solutions/custom-sup', '/fr/solutions/private-label-sup', '/fr/solutions/resort-sup', '/fr/solutions/club-sup', '/fr/solutions/school-sup',
    '/de/solutions', '/de/solutions/custom-sup', '/de/solutions/private-label-sup', '/de/solutions/resort-sup', '/de/solutions/club-sup', '/de/solutions/school-sup',
    '/factory', '/quality', '/oem-odm-manufacturer',
    '/fr/factory', '/fr/quality', '/fr/oem-odm-manufacturer',
    '/de/factory', '/de/quality', '/de/oem-odm-manufacturer',
    '/oem-moq-guide', '/oem-trust-assurance', '/proof-center',
    '/sup-oem-moq-lead-time',
  ]
  try {
    const { getPublicPaths } = await import('@/features/content/loader')
    paths.push(...getPublicPaths().filter((p) => p.startsWith('/products/')))
    paths.push(...getPublicPaths().filter((p) => p.startsWith('/products/')).map((p) => `/fr${p}`))
    paths.push(...getPublicPaths().filter((p) => p.startsWith('/products/')).map((p) => `/de${p}`))
  } catch (err) {
    console.log('[cron] warm fallback list', err instanceof Error ? err.message : String(err))
  }
  const cache = (caches as unknown as { default: Cache }).default
  for (const path of paths) {
    // Warm requests use a fresh cache-busting query so the replay misses the
    // Cache API, renders the latest SSR output and then overwrites the clean
    // URL entry — otherwise a stale cached page would keep refreshing itself
    // (e.g. after every deploy) until its TTL expires.
    const cleanUrl = `${SITE_URL}${path}`
    const warmUrl = `${cleanUrl}?warm=${Date.now()}`
    try {
      const res = await handler.fetch(new Request(warmUrl, { headers: { 'accept': 'text/html' } }), env, ctx)
      if (res.status === 200) {
        ctx.waitUntil(cache.put(new Request(cleanUrl), res.clone()))
      } else {
        console.log('[cron] warm', path, res.status)
      }
      res.body?.cancel()
    } catch (err) {
      console.log('[cron] warm skipped', path, err instanceof Error ? err.message : String(err))
    }
  }
}

// withSentry catches unhandled exceptions / promise rejections in the worker.
// Returning undefined when no DSN is set disables Sentry entirely (degrades
// gracefully). tracesSampleRate: 0 keeps it errors-only — cheap by default.
export default Sentry.withSentry(
  (env: Cloudflare.Env) =>
    env.SENTRY_DSN ? { dsn: env.SENTRY_DSN, tracesSampleRate: 0, sendDefaultPii: false } : undefined,
  handler,
)
