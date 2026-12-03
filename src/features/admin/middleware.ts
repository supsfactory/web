import { createServerFn } from '@tanstack/react-start'
import { env } from '@/lib/env'
import { createDb } from '@/db/client'
import { SITE_NAME } from '@/config/site'
import { BRAND_CONTACT } from '@/config/branding'
import { assertAdmin } from './assert-admin.server'
import { clampPage, clampPageSize, clampSortDir } from './params'
import { getAdminStats, type AdminStats } from './admin.server'
import { getAdminUsers, type AdminUsersParams, type AdminUserRow } from './getAdminUsers'
import { getWaitlist, type WaitlistRow } from '@/features/waitlist/getWaitlist'
import { listFeedbackForAdmin, setFeedbackStatus, type AdminFeedbackRow } from '@/features/feedback/feedback.server'
import type { FeedbackStatus } from '@/features/feedback/feedback.shared'
import { listInquiries, setInquiryStatus, type InquiryRow } from '@/features/inquiry/inquiry.server'
import { STATUSES, TIERS, type InquiryStatus, type InquiryTier } from '@/features/inquiry/inquiry.shared'
import { readSeoAutomationReport, type SeoAutomationReport } from '@/features/seo/automation/seo-automation.server'

export type { AdminStats }
export type { AdminUserRow }
export type { WaitlistRow }
export type { AdminFeedbackRow }
export type { InquiryRow }
export type { SeoAutomationReport }

/** 仅管理员可过；非管理员 → 404（不泄露 admin 存在）。返回 admin user。 */
export const requireAdmin = createServerFn({ method: 'GET' }).handler(() => assertAdmin())

/** server fn：assertAdmin → 聚合。 */
export const getAdminStatsFn = createServerFn({ method: 'GET' }).handler(async (): Promise<AdminStats> => {
  await assertAdmin()
  return getAdminStats(createDb(env.DB), Date.now())
})

/** server fn: assertAdmin → latest daily GEO/SEO automation report (or null). */
export const getSeoReportFn = createServerFn({ method: 'GET' }).handler(async (): Promise<SeoAutomationReport | null> => {
  await assertAdmin()
  return readSeoAutomationReport(env.CACHE)
})

/** server fn: assertAdmin → list waitlist entries paginated. */
export const getWaitlistFn = createServerFn({ method: 'GET' })
  .validator((d: { page?: number; pageSize?: number }) => ({ page: clampPage(d?.page), pageSize: clampPageSize(d?.pageSize) }))
  .handler(async ({ data }): Promise<{ rows: WaitlistRow[]; total: number }> => {
    await assertAdmin()
    return getWaitlist(createDb(env.DB), data)
  })

/** server fn: assertAdmin → list users (email/name search). */
export const getAdminUsersFn = createServerFn({ method: 'GET' })
  .validator((d: Partial<AdminUsersParams>) => ({
    q: typeof d?.q === 'string' ? d.q.slice(0, 200) : undefined,
    page: clampPage(d?.page),
    pageSize: clampPageSize(d?.pageSize),
    sortBy: typeof d?.sortBy === 'string' ? d.sortBy : 'createdAt', // getAdminUsers 内部再按白名单回退
    sortDir: clampSortDir(d?.sortDir),
  }))
  .handler(async ({ data }): Promise<{ rows: AdminUserRow[]; total: number }> => {
    await assertAdmin()
    return getAdminUsers(createDb(env.DB), data)
  })

/** server fn: assertAdmin → 反馈治理列表（含提交人与 Pro 徽章派生）。 */
export const getFeedbackFn = createServerFn({ method: 'GET' })
  .validator((d: { page?: number; pageSize?: number }) => ({ page: clampPage(d?.page), pageSize: clampPageSize(d?.pageSize) }))
  .handler(async ({ data }): Promise<{ rows: AdminFeedbackRow[]; total: number }> => {
    await assertAdmin()
    return listFeedbackForAdmin(createDb(env.DB), data)
  })

/** server fn: assertAdmin → 项目询盘列表（分页，可按 tier 过滤 + 关键词搜索）。 */
export const getInquiriesFn = createServerFn({ method: 'GET' })
  .validator((d: { page?: number; pageSize?: number; tier?: string; q?: string }): { page: number; pageSize: number; tier: InquiryTier | ''; q?: string } => {
    const tierIn = typeof d?.tier === 'string' ? d.tier : ''
    return {
      page: clampPage(d?.page),
      pageSize: clampPageSize(d?.pageSize),
      tier: TIERS.includes(tierIn as InquiryTier) ? (tierIn as InquiryTier) : '',
      q: typeof d?.q === 'string' && d.q.trim() ? d.q.trim().slice(0, 200) : undefined,
    }
  })
  .handler(async ({ data }): Promise<{ rows: InquiryRow[]; total: number }> => {
    await assertAdmin()
    return listInquiries(createDb(env.DB), data)
  })

/** server fn: assertAdmin → 询盘状态流转。 */
export const setInquiryStatusFn = createServerFn({ method: 'POST' })
  .validator((d: { id: string; status: InquiryStatus }) => ({
    id: typeof d?.id === 'string' ? d.id : '',
    status: STATUSES.includes(d?.status as InquiryStatus) ? (d.status as InquiryStatus) : 'new',
  }))
  .handler(async ({ data }): Promise<void> => {
    await assertAdmin()
    await setInquiryStatus(createDb(env.DB), data.id, data.status)
  })

export type ResendNotificationResponse =
  | { ok: true }
  | { ok: false; reason: 'not-found' | 'send-failed' | 'no-recipients' | 'no-api-key' }

/** server fn：assertAdmin → 手动重发询盘通知（绕过退避/次数上限；幂等键防重复）。 */
export const resendInquiryNotificationFn = createServerFn({ method: 'POST' })
  .validator((d: { id: string }) => ({ id: typeof d?.id === 'string' ? d.id : '' }))
  .handler(async ({ data }): Promise<ResendNotificationResponse> => {
    await assertAdmin()
    // 生产缺 RESEND_API_KEY 时 dev transport 只会“假装成功”——显式报错更诚实。
    if (!env.RESEND_API_KEY && import.meta.env.PROD) return { ok: false, reason: 'no-api-key' }
    const admins = (env.ADMIN_EMAILS || '').split(',').map((e) => e.trim()).filter(Boolean)
    if (admins.length === 0) return { ok: false, reason: 'no-recipients' }
    const { resendInquiryNotificationById } = await import('@/features/inquiry/notify-retry')
    const result = await resendInquiryNotificationById(createDb(env.DB), data.id, {
      apiKey: env.RESEND_API_KEY || null,
      from: env.EMAIL_FROM || `${SITE_NAME} <${BRAND_CONTACT.email}>`,
      admins,
      origin: new URL(env.BETTER_AUTH_URL).origin,
      now: Date.now(),
    })
    return result.ok ? { ok: true } : { ok: false, reason: result.reason }
  })

/** server fn: assertAdmin → 状态流转 + 可选一句话回复。 */
export const setFeedbackStatusFn = createServerFn({ method: 'POST' })
  .validator((d: { id: string; status: FeedbackStatus; adminNote?: string }) => d)
  .handler(async ({ data }): Promise<void> => {
    await assertAdmin()
    await setFeedbackStatus(createDb(env.DB), data.id, data.status, data.adminNote ?? null, Date.now())
  })
