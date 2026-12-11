import { test, expect } from 'vitest'
import { runGeoAudit } from '@/features/seo/automation/geo-score'
import {
  runSeoAutomation,
  readSeoAutomationReport,
  SEO_REPORT_KV_KEY,
} from '@/features/seo/automation/seo-automation.server'

const ORIGIN = 'https://isupfactory.com'

/** Deterministic happy-path fixture for every audited surface. */
const OK_BODIES: Record<string, string> = {
  '/llms.txt': '# iSupfactory knowledge index\n'.repeat(80),
  '/llms-full.txt': '# full corpus\n'.repeat(80),
  '/entity.json': JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'iSupfactory' }),
  '/robots.txt': 'Content-Signal: search=yes, ai-input=yes\nUser-agent: GPTBot\nAllow: /',
  '/sitemap.xml': `<?xml version="1.0"?><sitemapindex>${'<sitemap><loc>https://isupfactory.com/sitemap-pages.xml</loc></sitemap>'.repeat(6)}</sitemapindex>`,
  '/sitemap-de.xml': '<?xml version="1.0"?><urlset><url><loc>x</loc><xhtml:link rel="alternate" hreflang="de-DE" href="y"/></url></urlset>',
  '/rss.xml': '<?xml version="1.0"?><rss version="2.0"><channel><title>News</title></channel></rss>',
  '/search-index.json': JSON.stringify([{ title: 'a', url: '/a' }]),
  '/manifest.json': JSON.stringify({ name: 'iSupfactory', icons: [{ src: '/logo192.png' }] }),
  '/': '<!doctype html><html lang="en"><body>SSR</body></html>',
}

function fakeFetch(overrides: Record<string, { status?: number; body?: string }> = {}) {
  return async (input: string): Promise<Response> => {
    const url = new URL(input)
    const o = overrides[url.pathname]
    if (o) return new Response(o.body ?? '', { status: o.status ?? 200 })
    const body = OK_BODIES[url.pathname]
    if (body === undefined) return new Response('Not Found', { status: 404 })
    return new Response(body, { status: 200 })
  }
}

function fakeKv() {
  const store = new Map<string, string>()
  return {
    store,
    kv: {
      get: async (k: string) => store.get(k) ?? null,
      put: async (k: string, v: string) => {
        store.set(k, v)
      },
    } as unknown as KVNamespace,
  }
}

test('runGeoAudit：全绿得 100 分且检查项齐全', async () => {
  const audit = await runGeoAudit(ORIGIN, fakeFetch())
  expect(audit.checks.map((c) => c.id)).toEqual([
    'llms-txt', 'llms-full-txt', 'entity-json', 'robots-ai-policy', 'sitemap-index',
    'sitemap-hreflang', 'rss', 'search-index', 'manifest', 'homepage',
  ])
  expect(audit.checks.every((c) => c.ok)).toBe(true)
  expect(audit.score).toBe(100)
})

test('runGeoAudit：llms.txt 掉线 → 该项失败、得分 90', async () => {
  const audit = await runGeoAudit(ORIGIN, fakeFetch({ '/llms.txt': { status: 404, body: '' } }))
  const llms = audit.checks.find((c) => c.id === 'llms-txt')
  expect(llms?.ok).toBe(false)
  expect(llms?.detail).toContain('404')
  expect(audit.score).toBe(90)
})

test('runGeoAudit：entity.json 结构损坏 → 失败', async () => {
  const audit = await runGeoAudit(ORIGIN, fakeFetch({ '/entity.json': { status: 200, body: 'not-json' } }))
  expect(audit.checks.find((c) => c.id === 'entity-json')?.ok).toBe(false)
})

test('runGeoAudit：巨型 search-index（> 前缀上限）仍通过且不全量读取', async () => {
  // ~200KB corpus — larger than the 64KB prefix cap; the probe must pass the
  // check on the prefix alone (regression: full .text()+JSON.parse on the
  // real 29MB corpus crashed the cron isolate).
  const entry = JSON.stringify({ title: 't', url: '/u', content: 'x'.repeat(80) })
  const mega = `[${`${entry},`.repeat(2000)}${entry}]`
  const audit = await runGeoAudit(ORIGIN, fakeFetch({ '/search-index.json': { status: 200, body: mega } }))
  const search = audit.checks.find((c) => c.id === 'search-index')
  expect(search?.ok).toBe(true)
  expect(search?.detail).toContain('≥')
})

test('runGeoAudit：网络异常不抛出，仅记失败', async () => {
  const failing = async () => {
    throw new Error('network down')
  }
  const audit = await runGeoAudit(ORIGIN, failing)
  expect(audit.checks.every((c) => !c.ok)).toBe(true)
  expect(audit.score).toBe(0)
})

test('runSeoAutomation：报告落 KV，失败检查派生任务', async () => {
  const { kv, store } = fakeKv()
  const report = await runSeoAutomation(kv, ORIGIN, fakeFetch({ '/sitemap.xml': { status: 500, body: 'boom' } }))
  expect(report.score).toBe(90)
  expect(report.tasks.map((t) => t.id)).toEqual(['sitemap-index'])
  expect(report.generatedAt).toBeTruthy()
  expect(store.has(SEO_REPORT_KV_KEY)).toBe(true)
  const stored = JSON.parse(store.get(SEO_REPORT_KV_KEY) ?? '{}')
  expect(stored.score).toBe(90)
  expect(stored.tasks).toHaveLength(1)
})

test('runSeoAutomation：KV 写入失败不致命（报告仍返回）', async () => {
  const brokenKv = {
    get: async () => null,
    put: async () => {
      throw new Error('kv down')
    },
  } as unknown as KVNamespace
  const report = await runSeoAutomation(brokenKv, ORIGIN, fakeFetch())
  expect(report.score).toBe(100)
})

test('readSeoAutomationReport：读回 KV 报告 / 无报告返回 null', async () => {
  const { kv, store } = fakeKv()
  expect(await readSeoAutomationReport(kv)).toBeNull()
  await runSeoAutomation(kv, ORIGIN, fakeFetch())
  const report = await readSeoAutomationReport(kv)
  expect(report?.score).toBe(100)
  expect(report?.checks).toHaveLength(10)
  // 篡改 KV 内容（非法 JSON / 结构不对）时安全返回 null
  store.set(SEO_REPORT_KV_KEY, 'not-json')
  expect(await readSeoAutomationReport(kv)).toBeNull()
  store.set(SEO_REPORT_KV_KEY, JSON.stringify({ nope: true }))
  expect(await readSeoAutomationReport(kv)).toBeNull()
})
