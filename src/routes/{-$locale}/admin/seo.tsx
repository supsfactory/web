import { createFileRoute } from '@tanstack/react-router'
import { CheckCircle2, XCircle } from 'lucide-react'
import { AppShell } from '@/components/app/app-shell'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useTranslation } from '@/features/i18n/provider'
import { fmtDateTime } from '@/lib/format-date'
import { getSeoReportFn } from '@/features/admin/middleware'
import { useAdminUser } from '@/features/admin/use-admin-user'

/**
 * Admin SEO report page — read-only view of the daily GEO/SEO automation
 * report (03:00 UTC cron → CACHE KV). The report is monitoring data, not an
 * audit trail: this shows the latest snapshot only.
 */
export const Route = createFileRoute('/{-$locale}/admin/seo')({
  loader: () => getSeoReportFn(),
  component: SeoAdmin,
})

function scoreVariant(score: number): 'ok' | 'warn' | 'free' {
  return score >= 80 ? 'ok' : score >= 50 ? 'warn' : 'free'
}

function SeoAdmin() {
  const report = Route.useLoaderData()
  const user = useAdminUser()
  const { t } = useTranslation()
  return (
    <AppShell
      user={user}
      active="admin-seo"
      crumb={t('admin.navAdmin')}
    >
      <div className="mb-5">
        <h1 className="page-h">{t('admin.seo')}</h1>
        <p className="mt-1.5 text-[14.5px] text-fg-2">{t('admin.seoSub')}</p>
      </div>
      {!report ? (
        <p className="text-sm text-fg-3">{t('admin.seoEmpty')}</p>
      ) : (
        <div className="grid max-w-3xl gap-4">
          <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <div className="text-sm font-medium text-fg-2">{t('admin.seoScore')}</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-bold tabular-nums">{report.score}</span>
                <span className="text-sm text-fg-3">/ 100</span>
                <Badge variant={scoreVariant(report.score)}>{report.score >= 80 ? t('admin.seoAllOk') : t('admin.seoChecks')}</Badge>
              </div>
            </div>
            <div className="text-sm text-fg-3">
              {t('admin.seoGeneratedAt')}: {fmtDateTime(report.generatedAt)}
            </div>
          </Card>
          <section>
            <h2 className="mb-2 font-semibold">{t('admin.seoChecks')}</h2>
            <div className="grid gap-2">
              {report.checks.map((c) => (
                <Card key={c.id} className="flex items-start gap-3 p-3.5">
                  {c.ok
                    ? <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
                    : <XCircle size={17} className="mt-0.5 shrink-0 text-destructive" aria-hidden="true" />}
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{c.label}</div>
                    {c.detail && <div className="mt-0.5 text-xs text-fg-3">{c.detail}</div>}
                  </div>
                </Card>
              ))}
            </div>
          </section>
          <section>
            <h2 className="mb-2 font-semibold">{t('admin.seoTasks')}</h2>
            {report.tasks.length === 0 ? (
              <p className="text-sm text-fg-3">{t('admin.seoNoTasks')}</p>
            ) : (
              <ul className="grid gap-1.5">
                {report.tasks.map((task) => (
                  <li key={task.id} className="rounded-[7px] border border-border bg-background p-3 text-sm">
                    {task.summary}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </AppShell>
  )
}
