/**
 * Cron retry for failed inquiry notifications (afarer resend-failed-inquiries
 * parity). afarer shipped a manual wrangler-CLI script; here the same state
 * machine (status / attempts / last_error columns, MAX 5 attempts) runs on the
 * Cloudflare Cron Triggers with exponential backoff — no operator needed.
 *
 * State machine:
 *   insert → 'pending' (attempts 0)
 *   send ok → 'sent' (email id recorded)
 *   send error → 'failed' (error recorded, attempts+1)
 *   cron picks 'pending' (crashed worker) / 'failed' rows once their backoff
 *   window elapsed, up to MAX_NOTIFY_ATTEMPTS total attempts.
 * The Resend Idempotency-Key (inquiry-notify:<id>) dedupes a retry that races
 * the original in-flight send, so the admin list never gets duplicates.
 */
import { and, asc, eq, gte, inArray, lt } from 'drizzle-orm'
import type { DB } from '@/db/client'
import { inquiry, type Inquiry } from './inquiry.schema'
import { sendInquiryNotification } from './notify'

/** Total send attempts (initial + retries) before the cron gives up. */
export const MAX_NOTIFY_ATTEMPTS = 5
/** Backoff after the Nth attempt (index attempts-1): 5m, 30m, 2h, 12h. */
const BACKOFF_MS: readonly number[] = [5 * 60_000, 30 * 60_000, 2 * 3_600_000, 12 * 3_600_000]
/** Never-attempted 'pending' rows (worker died mid-submit) wait this long, so
 *  the cron can't race the in-flight initial send of a fresh inquiry. */
const PENDING_GRACE_MS = 10 * 60_000
/** Inquiries older than this are historical — not worth re-notifying. */
const RETRY_MAX_AGE_MS = 30 * 24 * 3_600_000
/** Candidates fetched from D1 per run / candidates actually retried per run. */
const CANDIDATE_LIMIT = 50
const BATCH_LIMIT = 10

export interface NotifyRetryOptions {
  apiKey: string | null
  from: string
  admins: string[]
  origin: string
  now: number
}

export interface NotifyRetryResult {
  attempted: number
  sent: number
  failed: number
}

export type InquirySendFn = (row: Inquiry) => Promise<string | null>

/** Backoff before the next attempt, given the attempts already made. */
export function backoffMsFor(attempts: number): number {
  if (attempts < 1) return PENDING_GRACE_MS
  return BACKOFF_MS[Math.min(attempts, BACKOFF_MS.length) - 1]
}

/** Whether the cron may retry this row now. Exported for unit tests. */
export function isRetryEligible(row: Inquiry, now: number): boolean {
  if (row.notifyStatus !== 'pending' && row.notifyStatus !== 'failed') return false
  if (row.notifyAttempts >= MAX_NOTIFY_ATTEMPTS) return false
  const createdAt = row.createdAt.getTime()
  if (now - createdAt > RETRY_MAX_AGE_MS) return false
  if (row.notifyLastAttempt !== null) return now - row.notifyLastAttempt >= backoffMsFor(row.notifyAttempts)
  // No attempt recorded yet: only crash-recovery, gated on the pending grace.
  return row.notifyStatus === 'pending' && now - createdAt >= PENDING_GRACE_MS
}

/** Default sender: the real notification with the inquiry id as idempotency key. */
function defaultSend(opts: NotifyRetryOptions): InquirySendFn {
  return (row) =>
    sendInquiryNotification(
      opts.apiKey,
      opts.from,
      opts.admins,
      {
        inquiry: row,
        fileUrl: row.logoKey ? `${opts.origin}/api/inquiry-logo/${row.id}` : null,
        origin: opts.origin,
      },
      { idempotencyKey: `inquiry-notify:${row.id}` },
    )
}

/**
 * Retry due 'pending'/'failed' notifications. Cheap no-op when nothing is due
 * (runs on every cron tick); safe to run concurrently — the idempotency key
 * plus the status/attempts update keep it side-effect-idempotent.
 */
export async function retryFailedInquiryNotifications(
  db: DB,
  opts: NotifyRetryOptions & { send?: InquirySendFn },
): Promise<NotifyRetryResult> {
  const result: NotifyRetryResult = { attempted: 0, sent: 0, failed: 0 }
  if (opts.admins.length === 0) return result
  const send = opts.send ?? defaultSend(opts)

  const candidates = await db
    .select()
    .from(inquiry)
    .where(
      and(
        inArray(inquiry.notifyStatus, ['pending', 'failed']),
        lt(inquiry.notifyAttempts, MAX_NOTIFY_ATTEMPTS),
        gte(inquiry.createdAt, new Date(opts.now - RETRY_MAX_AGE_MS)),
      ),
    )
    .orderBy(asc(inquiry.createdAt))
    .limit(CANDIDATE_LIMIT)
  const due = candidates.filter((row) => isRetryEligible(row, opts.now)).slice(0, BATCH_LIMIT)

  for (const row of due) {
    result.attempted++
    try {
      const emailId = await send(row)
      await db
        .update(inquiry)
        .set({ notifyStatus: 'sent', notifyEmailId: emailId, notifyError: null, notifyAttempts: row.notifyAttempts + 1, notifyLastAttempt: opts.now })
        .where(eq(inquiry.id, row.id))
      result.sent++
    } catch (err) {
      await db
        .update(inquiry)
        .set({ notifyStatus: 'failed', notifyError: clipError(err), notifyAttempts: row.notifyAttempts + 1, notifyLastAttempt: opts.now })
        .where(eq(inquiry.id, row.id))
      result.failed++
    }
  }
  return result
}

export type ResendNotificationResult =
  | { ok: true; emailId: string | null }
  | { ok: false; reason: 'not-found' | 'send-failed'; error?: string }

/**
 * Manual admin resend of one inquiry's notification. Bypasses the attempts cap
 * and backoff (explicit operator action); the idempotency key still dedupes at
 * Resend if the mail actually went out earlier.
 */
export async function resendInquiryNotificationById(
  db: DB,
  id: string,
  opts: NotifyRetryOptions & { send?: InquirySendFn },
): Promise<ResendNotificationResult> {
  const rows = await db.select().from(inquiry).where(eq(inquiry.id, id)).limit(1)
  const row = rows[0]
  if (!row) return { ok: false, reason: 'not-found' }
  const send = opts.send ?? defaultSend(opts)
  try {
    const emailId = await send(row)
    await db
      .update(inquiry)
      .set({ notifyStatus: 'sent', notifyEmailId: emailId, notifyError: null, notifyAttempts: row.notifyAttempts + 1, notifyLastAttempt: opts.now })
      .where(eq(inquiry.id, row.id))
    return { ok: true, emailId }
  } catch (err) {
    const error = clipError(err)
    await db
      .update(inquiry)
      .set({ notifyStatus: 'failed', notifyError: error, notifyAttempts: row.notifyAttempts + 1, notifyLastAttempt: opts.now })
      .where(eq(inquiry.id, row.id))
    return { ok: false, reason: 'send-failed', error }
  }
}

function clipError(err: unknown, max = 500): string {
  const msg = err instanceof Error ? err.message : String(err)
  return msg.length > max ? `${msg.slice(0, max - 1)}…` : msg
}
