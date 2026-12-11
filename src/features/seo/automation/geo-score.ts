/**
 * GEO (Generative Engine Optimization) readiness audit — the scoring core of
 * the daily SEO automation pipeline (afarer automation-worker `/geo/score`
 * parity). Probes the site's live machine surfaces over HTTP and scores each
 * check pass/fail; the pipeline (seo-automation.server.ts) persists the
 * report, and /api/seo-report serves it to admins.
 *
 * Pure & injectable: `fetchImpl` is a parameter so unit tests can stub the
 * network (no live binding needed), while the cron and manual runs pass the
 * global fetch. Checks are intentionally cheap (10 GETs against CDN-cached
 * machine files) and never throw — a failed probe is a failed check, not a
 * failed audit.
 */

export interface GeoCheck {
  id: string
  label: string
  ok: boolean
  detail?: string
}

export interface GeoAudit {
  score: number
  checks: GeoCheck[]
}

type FetchLike = (input: string) => Promise<Response>

interface Probe {
  status: number
  body: string
}

/**
 * Byte cap for probing the mega machine files (llms-full.txt ~7.6MB,
 * search-index.json ~29MB). Reading either fully inside the 128MB Workers
 * isolate — and JSON.parse on the search index — crashed the daily cron
 * mid-audit (the report never reached KV). A bounded prefix is enough for
 * the reachability/shape checks, and the stream is cancelled right after
 * so the rest never enters the isolate.
 */
const MEGAFILE_PROBE_BYTES = 64 * 1024

async function probe(fetchImpl: FetchLike, origin: string, path: string, maxBytes = Number.POSITIVE_INFINITY): Promise<Probe | null> {
  try {
    const res = await fetchImpl(`${origin}${path}`)
    if (res.status !== 200) return { status: res.status, body: '' }
    if (!res.body || maxBytes === Number.POSITIVE_INFINITY) {
      return { status: res.status, body: await res.text() }
    }
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let body = ''
    let received = 0
    while (received < maxBytes) {
      const { done, value } = await reader.read()
      if (done) break
      const take = value.subarray(0, Math.min(value.byteLength, maxBytes - received))
      received += take.byteLength
      body += decoder.decode(take, { stream: true })
    }
    try {
      await reader.cancel()
    } catch {
      // cancel is best-effort: the prefix we needed is already in hand
    }
    return { status: res.status, body }
  } catch {
    return null
  }
}

function parseJson(body: string): unknown | null {
  try {
    return JSON.parse(body)
  } catch {
    return null
  }
}

/** True when the parsed JSON-LD-ish object's @type mentions `type`. */
function jsonTypeIs(parsed: unknown, type: string): boolean {
  if (!parsed || typeof parsed !== 'object') return false
  const at = (parsed as { '@type'?: unknown })['@type']
  if (typeof at === 'string') return at.toLowerCase() === type.toLowerCase()
  if (Array.isArray(at)) return at.some((t) => typeof t === 'string' && t.toLowerCase() === type.toLowerCase())
  return false
}

/**
 * Audit the site's GEO surfaces. Each check weighs equally; the score is the
 * passed share in percent (0–100). Small machine files are read fully; the
 * mega files (llms-full.txt, search-index.json) are probed as a bounded
 * prefix so the audit stays well inside the Workers isolate memory budget.
 */
export async function runGeoAudit(origin: string, fetchImpl: FetchLike): Promise<GeoAudit> {
  const checks: GeoCheck[] = []
  const add = (id: string, label: string, ok: boolean, detail?: string) => checks.push({ id, label, ok, detail })

  // 1. llms.txt — the AI crawler entry point (must exist and be substantive).
  const llms = await probe(fetchImpl, origin, '/llms.txt')
  add('llms-txt', 'llms.txt AI knowledge entry point', !!llms && llms.status === 200 && llms.body.length > 500,
    llms ? `HTTP ${llms.status}, ${llms.body.length} bytes` : 'unreachable')

  // 2. llms-full.txt — the full-corpus variant for grounding (~7.6MB: prefix probe).
  const llmsFull = await probe(fetchImpl, origin, '/llms-full.txt', MEGAFILE_PROBE_BYTES)
  add('llms-full-txt', 'llms-full.txt full corpus', !!llmsFull && llmsFull.status === 200 && llmsFull.body.length > 500,
    llmsFull ? `HTTP ${llmsFull.status}, ≥${llmsFull.body.length} bytes` : 'unreachable')

  // 3. entity.json — schema.org Organization entity for knowledge graphs.
  const entity = await probe(fetchImpl, origin, '/entity.json')
  const entityJson = entity && entity.status === 200 ? parseJson(entity.body) : null
  add('entity-json', 'entity.json Organization graph', jsonTypeIs(entityJson, 'Organization'),
    entity ? `HTTP ${entity.status}` : 'unreachable')

  // 4. robots.txt — AI crawler policy (explicit Allow + content signals).
  const robots = await probe(fetchImpl, origin, '/robots.txt')
  const robotsOk = !!robots && robots.status === 200 && robots.body.includes('GPTBot') && robots.body.includes('Content-Signal')
  add('robots-ai-policy', 'robots.txt AI crawler policy', robotsOk, robots ? `HTTP ${robots.status}` : 'unreachable')

  // 5. sitemap.xml — index aggregating the per-section files.
  const sitemap = await probe(fetchImpl, origin, '/sitemap.xml')
  const sitemapCount = sitemap ? (sitemap.body.match(/<sitemap>/g) ?? []).length : 0
  add('sitemap-index', 'sitemap.xml index', !!sitemap && sitemap.status === 200 && sitemap.body.includes('<sitemapindex') && sitemapCount >= 5,
    sitemap ? `HTTP ${sitemap.status}, ${sitemapCount} child sitemaps` : 'unreachable')

  // 6. locale sitemap — hreflang alternates present (de = active locale).
  const sitemapDe = await probe(fetchImpl, origin, '/sitemap-de.xml')
  add('sitemap-hreflang', 'locale sitemap hreflang alternates',
    !!sitemapDe && sitemapDe.status === 200 && sitemapDe.body.includes('hreflang'),
    sitemapDe ? `HTTP ${sitemapDe.status}` : 'unreachable')

  // 7. rss.xml — news feed syndication.
  const rss = await probe(fetchImpl, origin, '/rss.xml')
  add('rss', 'rss.xml news feed', !!rss && rss.status === 200 && rss.body.includes('<rss'),
    rss ? `HTTP ${rss.status}` : 'unreachable')

  // 8. search-index.json — client search corpus (~29MB: prefix probe, no full
  // parse — JSON.parse on the whole corpus is what crashed the cron isolate).
  const search = await probe(fetchImpl, origin, '/search-index.json', MEGAFILE_PROBE_BYTES)
  const searchOk = !!search && search.status === 200 &&
    search.body.trimStart().startsWith('[{"') && search.body.includes('"url"')
  add('search-index', 'search-index.json corpus', searchOk,
    search ? `HTTP ${search.status}, ≥${search.body.length} bytes` : 'unreachable')

  // 9. manifest.json — PWA installability.
  const manifest = await probe(fetchImpl, origin, '/manifest.json')
  const manifestJson = manifest && manifest.status === 200 ? parseJson(manifest.body) : null
  const manifestOk =
    !!manifestJson && typeof manifestJson === 'object' &&
    typeof (manifestJson as { name?: unknown }).name === 'string' &&
    Array.isArray((manifestJson as { icons?: unknown }).icons)
  add('manifest', 'manifest.json PWA', manifestOk, manifest ? `HTTP ${manifest.status}` : 'unreachable')

  // 10. homepage — SSR reachable.
  const home = await probe(fetchImpl, origin, '/')
  add('homepage', 'homepage SSR reachable', !!home && home.status === 200 && home.body.includes('<html'),
    home ? `HTTP ${home.status}` : 'unreachable')

  const passed = checks.filter((c) => c.ok).length
  const score = Math.round((passed / checks.length) * 100)
  return { score, checks }
}
