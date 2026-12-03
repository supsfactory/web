/**
 * SEO automation pipeline (afarer automation-worker parity): a daily cron job
 * (03:00 UTC, wired in src/worker.ts scheduled) that audits the live site's
 * GEO/SEO machine surfaces, scores readiness, derives a task list from failed
 * checks and persists the report to the CACHE KV namespace. Admins read it
 * via GET /api/seo-report (assertAdmin-gated).
 *
 * Storage: single latest report under one KV key (the score is a monitoring
 * signal, not an audit trail); TTL 14 days keeps a stale report from serving
 * if the cron dies. Failures never throw — a broken audit logs and leaves the
 * previous report in place.
 */

import { runGeoAudit, type GeoCheck } from './geo-score'

export const SEO_REPORT_KV_KEY = 'seo:automation:report'
const SEO_REPORT_TTL_SEC = 14 * 24 * 60 * 60

export interface SeoTask {
  id: string
  summary: string
}

export interface SeoAutomationReport {
  generatedAt: string
  score: number
  checks: GeoCheck[]
  tasks: SeoTask[]
}

/** Failed checks become the actionable task list (afarer task-exporter parity). */
function deriveTasks(checks: GeoCheck[]): SeoTask[] {
  return checks
    .filter((c) => !c.ok)
    .map((c) => ({
      id: c.id,
      summary: `Fix GEO/SEO surface: ${c.label}${c.detail ? ` (${c.detail})` : ''}`,
    }))
}

/**
 * Run the audit against `origin` and persist the report. `fetchImpl` is
 * injectable for tests; production passes the global fetch. KV write errors
 * are logged and swallowed — the audit result is still returned so the cron
 * log line stays meaningful.
 */
export async function runSeoAutomation(
  kv: KVNamespace,
  origin: string,
  fetchImpl: (input: string) => Promise<Response> = (input) => fetch(input),
): Promise<SeoAutomationReport> {
  const audit = await runGeoAudit(origin, fetchImpl)
  const report: SeoAutomationReport = {
    generatedAt: new Date().toISOString(),
    score: audit.score,
    checks: audit.checks,
    tasks: deriveTasks(audit.checks),
  }
  try {
    await kv.put(SEO_REPORT_KV_KEY, JSON.stringify(report), { expirationTtl: SEO_REPORT_TTL_SEC })
  } catch (err) {
    console.error('[seo-automation] report persist failed', err instanceof Error ? err.message : err)
  }
  return report
}

/** Latest stored report, or null when the pipeline has not run (or expired). */
export async function readSeoAutomationReport(kv: KVNamespace): Promise<SeoAutomationReport | null> {
  try {
    const raw = await kv.get(SEO_REPORT_KV_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SeoAutomationReport
    return typeof parsed.score === 'number' && Array.isArray(parsed.checks) ? parsed : null
  } catch {
    return null
  }
}
