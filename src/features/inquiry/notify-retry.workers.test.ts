/**
 * D1 coverage for the notification-retry state machine (afarer
 * resend-failed-inquiries parity):
 *  - retryFailedInquiryNotifications: due 'failed'/'pending' rows are re-sent
 *    and their status/attempts/error columns updated; rows still inside their
 *    backoff window, exhausted rows and 'sent' rows are left untouched.
 *  - resendInquiryNotificationById: manual admin resend (success / send-failure
 *    / not-found).
 * The send function is injected — the workers pool does not auto-apply drizzle
 *  migrations (repo convention), and the real Resend call is notify.node.test
 *  / notify-retry.node.test territory.
 */
import { test, expect, beforeAll } from 'vitest'
import { env } from 'cloudflare:test'
import { eq } from 'drizzle-orm'
import { createDb } from '@/db/client'
import { inquiry } from '@/features/inquiry/inquiry.schema'
import { retryFailedInquiryNotifications, resendInquiryNotificationById, type InquirySendFn } from '@/features/inquiry/notify-retry'

const NOW = new Date('2026-12-01T12:00:00Z').getTime()
const MIN = 60_000

beforeAll(async () => {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS "inquiry" (
      "id" TEXT PRIMARY KEY NOT NULL, "name" TEXT NOT NULL, "company" TEXT NOT NULL DEFAULT '',
      "website" TEXT NOT NULL DEFAULT '', "country" TEXT NOT NULL DEFAULT '',
      "project_type" TEXT NOT NULL DEFAULT '', "existing_design" TEXT NOT NULL DEFAULT '',
      "email" TEXT NOT NULL, "whatsapp" TEXT NOT NULL DEFAULT '',
      "business_type" TEXT NOT NULL DEFAULT 'other', "quantity" TEXT NOT NULL DEFAULT 'unsure',
      "product_type" TEXT NOT NULL DEFAULT 'unsure', "model" TEXT NOT NULL DEFAULT 'unsure',
      "timeline" TEXT NOT NULL DEFAULT 'now', "target_market" TEXT NOT NULL DEFAULT '',
      "project_stage" TEXT NOT NULL DEFAULT '', "role" TEXT NOT NULL DEFAULT '',
      "board_platform" TEXT NOT NULL DEFAULT '', "construction" TEXT NOT NULL DEFAULT '',
      "customization" TEXT NOT NULL DEFAULT '', "packaging" TEXT NOT NULL DEFAULT '',
      "compliance" TEXT NOT NULL DEFAULT '', "docs" TEXT NOT NULL DEFAULT '',
      "annual_volume" TEXT NOT NULL DEFAULT '', "budget" TEXT NOT NULL DEFAULT '',
      "nda" TEXT NOT NULL DEFAULT 'no', "consent" TEXT NOT NULL DEFAULT '',
      "score" INTEGER NOT NULL DEFAULT 0, "tier" TEXT NOT NULL DEFAULT 'C',
      "requirements" TEXT NOT NULL DEFAULT '', "logo_key" TEXT,
      "status" TEXT NOT NULL DEFAULT 'new', "locale" TEXT NOT NULL,
      "notify_status" TEXT NOT NULL DEFAULT 'pending', "notify_email_id" TEXT,
      "notify_attempts" INTEGER NOT NULL DEFAULT 0, "notify_error" TEXT, "notify_last_attempt" INTEGER,
      "created_at" INTEGER NOT NULL)`,
  ).run()
})

async function insert(overrides: Partial<typeof inquiry.$inferInsert>): Promise<void> {
  await createDb(env.DB).insert(inquiry).values({
    id: 'x',
    name: 'x',
    email: 'a@b.com',
    locale: 'en',
    createdAt: new Date(NOW - 60 * MIN),
    notifyStatus: 'failed',
    notifyAttempts: 1,
    notifyLastAttempt: NOW - 6 * MIN,
    ...overrides,
  })
}

async function byId(id: string) {
  const rows = await createDb(env.DB).select().from(inquiry).where(eq(inquiry.id, id)).limit(1)
  return rows[0]
}

const OPTS = { apiKey: 'test-key', from: 'from@isupfactory.com', admins: ['admin@isupfactory.com'], origin: 'https://isupfactory.com', now: NOW }

/** Sender that succeeds and reports a fake provider id. */
const okSend: InquirySendFn = async (row) => `re_${row.id}`

test('due failed row is retried and recorded as sent with the provider id', async () => {
  await insert({ id: 'due-failed', notifyError: 'Resend send failed: 429' })
  const result = await retryFailedInquiryNotifications(createDb(env.DB), { ...OPTS, send: okSend })
  expect(result.attempted).toBe(1)
  expect(result.sent).toBe(1)
  expect(result.failed).toBe(0)
  const row = await byId('due-failed')
  expect(row.notifyStatus).toBe('sent')
  expect(row.notifyEmailId).toBe('re_due-failed')
  expect(row.notifyError).toBeNull()
  expect(row.notifyAttempts).toBe(2)
  expect(row.notifyLastAttempt).toBe(NOW)
})

test('send failure during retry records the error and increments attempts', async () => {
  await insert({ id: 'retry-fails' })
  const boom: InquirySendFn = async () => {
    throw new Error('Resend send failed: rate_limited: too many requests')
  }
  const result = await retryFailedInquiryNotifications(createDb(env.DB), { ...OPTS, send: boom })
  expect(result.sent).toBe(0)
  expect(result.failed).toBe(1)
  const row = await byId('retry-fails')
  expect(row.notifyStatus).toBe('failed')
  expect(row.notifyAttempts).toBe(2)
  expect(row.notifyError).toContain('rate_limited')
  expect(row.notifyLastAttempt).toBe(NOW)
})

test('rows inside the backoff window, exhausted, sent or fresh-pending are untouched', async () => {
  await insert({ id: 'backoff', notifyAttempts: 2, notifyLastAttempt: NOW - 10 * MIN })
  await insert({ id: 'exhausted', notifyAttempts: 5, notifyLastAttempt: NOW - 24 * 60 * MIN })
  await insert({ id: 'already-sent', notifyStatus: 'sent', notifyAttempts: 1, notifyLastAttempt: NOW - 6 * MIN })
  await insert({ id: 'fresh-pending', notifyStatus: 'pending', notifyAttempts: 0, notifyLastAttempt: null, createdAt: new Date(NOW - 2 * MIN) })
  const sent: string[] = []
  const spy: InquirySendFn = async (row) => {
    sent.push(row.id)
    return null
  }
  const result = await retryFailedInquiryNotifications(createDb(env.DB), { ...OPTS, send: spy })
  expect(sent).toEqual([])
  expect(result.attempted).toBe(0)
  expect((await byId('backoff')).notifyAttempts).toBe(2)
  expect((await byId('exhausted')).notifyAttempts).toBe(5)
  expect((await byId('already-sent')).notifyStatus).toBe('sent')
  expect((await byId('fresh-pending')).notifyStatus).toBe('pending')
})

test('crashed pending row (never attempted, past grace) is recovered', async () => {
  await insert({ id: 'crashed', notifyStatus: 'pending', notifyAttempts: 0, notifyLastAttempt: null, createdAt: new Date(NOW - 15 * MIN) })
  const result = await retryFailedInquiryNotifications(createDb(env.DB), { ...OPTS, send: okSend })
  expect(result.sent).toBe(1)
  const row = await byId('crashed')
  expect(row.notifyStatus).toBe('sent')
  expect(row.notifyEmailId).toBe('re_crashed')
})

test('no admin recipients → cheap no-op', async () => {
  await insert({ id: 'no-admins', notifyError: 'x' })
  const result = await retryFailedInquiryNotifications(createDb(env.DB), { ...OPTS, admins: [], send: okSend })
  expect(result).toEqual({ attempted: 0, sent: 0, failed: 0 })
  expect((await byId('no-admins')).notifyStatus).toBe('failed')
})

test('manual resend: success, failure and not-found', async () => {
  await insert({ id: 'manual', notifyStatus: 'sent', notifyAttempts: 1, notifyLastAttempt: NOW - 90 * MIN })
  const ok = await resendInquiryNotificationById(createDb(env.DB), 'manual', { ...OPTS, send: okSend })
  expect(ok).toEqual({ ok: true, emailId: 're_manual' })
  const row = await byId('manual')
  expect(row.notifyStatus).toBe('sent')
  expect(row.notifyAttempts).toBe(2)

  const failing: InquirySendFn = async () => {
    throw new Error('boom')
  }
  const bad = await resendInquiryNotificationById(createDb(env.DB), 'manual', { ...OPTS, send: failing })
  expect(bad).toEqual({ ok: false, reason: 'send-failed', error: 'boom' })
  expect((await byId('manual')).notifyStatus).toBe('failed')

  const missing = await resendInquiryNotificationById(createDb(env.DB), 'does-not-exist', { ...OPTS, send: okSend })
  expect(missing).toEqual({ ok: false, reason: 'not-found' })
})
