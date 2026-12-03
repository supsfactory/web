import { createFileRoute } from '@tanstack/react-router'

/**
 * GET /api/seo-report — latest SEO/GEO automation report (admin-only).
 * The pipeline runs daily at 03:00 UTC from the cron in src/worker.ts and
 * persists to the CACHE KV namespace. Non-admins get a 404 (the admin surface
 * must not be discoverable — same gate as the admin pages and CSV exports).
 */

export const Route = createFileRoute('/api/seo-report')({
  server: {
    handlers: {
      GET: async () => {
        const { assertAdmin } = await import('@/features/admin/assert-admin.server')
        try {
          await assertAdmin()
        } catch {
          return new Response('Not Found', { status: 404 })
        }
        const { env } = await import('@/lib/env')
        const { readSeoAutomationReport } = await import('@/features/seo/automation/seo-automation.server')
        const report = await readSeoAutomationReport(env.CACHE)
        return Response.json(
          { ok: true, report },
          { headers: { 'cache-control': 'no-store' } },
        )
      },
    },
  },
})
