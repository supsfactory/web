/**
 * Unit tests for the notification-retry state machine (no D1 here — the D1
 * round-trip lives in notify-retry.workers.test.ts):
 *  - backoff ladder after N attempts (5m / 30m / 2h / 12h, cap at 12h)
 *  - isRetryEligible: status / attempts cap / age cutoff / backoff window /
 *    pending-grace for never-attempted rows (worker crash recovery)
 */
import { test, expect } from 'vitest'
import { backoffMsFor, isRetryEligible, MAX_NOTIFY_ATTEMPTS } from '@/features/inquiry/notify-retry'
import type { Inquiry } from '@/features/inquiry/inquiry.schema'

const NOW = new Date('2026-12-01T12:00:00Z').getTime()
const MIN = 60_000

function row(overrides: Partial<Inquiry> = {}): Inquiry {
  return {
    id: 'inq-1',
    name: 'x',
    company: '',
    website: '',
    country: '',
    projectType: '',
    existingDesign: '',
    email: 'a@b.com',
    whatsapp: '',
    businessType: 'other',
    quantity: 'unsure',
    category: 'unsure',
    model: 'unsure',
    timeline: 'now',
    targetMarket: '',
    projectStage: '',
    role: '',
    boardPlatform: '',
    construction: '',
    customization: '',
    packaging: '',
    compliance: '',
    docs: '',
    annualVolume: '',
    budget: '',
    nda: 'no',
    consent: '',
    score: 0,
    tier: 'C',
    requirements: '',
    logoKey: null,
    status: 'new',
    notifyStatus: 'failed',
    notifyEmailId: null,
    notifyAttempts: 1,
    notifyError: null,
    notifyLastAttempt: NOW - 6 * MIN,
    locale: 'en',
    createdAt: new Date(NOW - 60 * MIN),
    ...overrides,
  }
}

test('backoff ladder: 5m → 30m → 2h → 12h, capped', () => {
  expect(backoffMsFor(1)).toBe(5 * MIN)
  expect(backoffMsFor(2)).toBe(30 * MIN)
  expect(backoffMsFor(3)).toBe(2 * 3_600_000)
  expect(backoffMsFor(4)).toBe(12 * 3_600_000)
  expect(backoffMsFor(5)).toBe(12 * 3_600_000)
  // No attempt yet → the pending grace window.
  expect(backoffMsFor(0)).toBe(10 * MIN)
})

test('failed row retries once its backoff window elapsed', () => {
  // 1st attempt 6 minutes ago → 5-minute backoff already served.
  expect(isRetryEligible(row({ notifyAttempts: 1, notifyLastAttempt: NOW - 6 * MIN }), NOW)).toBe(true)
  // ...but not 4 minutes in.
  expect(isRetryEligible(row({ notifyAttempts: 1, notifyLastAttempt: NOW - 4 * MIN }), NOW)).toBe(false)
  // 2nd attempt needs the 30-minute window.
  expect(isRetryEligible(row({ notifyAttempts: 2, notifyLastAttempt: NOW - 20 * MIN }), NOW)).toBe(false)
  expect(isRetryEligible(row({ notifyAttempts: 2, notifyLastAttempt: NOW - 31 * MIN }), NOW)).toBe(true)
})

test('attempts cap gives up permanently', () => {
  expect(MAX_NOTIFY_ATTEMPTS).toBe(5)
  expect(isRetryEligible(row({ notifyAttempts: MAX_NOTIFY_ATTEMPTS, notifyLastAttempt: NOW - 24 * 3_600_000 }), NOW)).toBe(false)
})

test('sent rows are never retried', () => {
  expect(isRetryEligible(row({ notifyStatus: 'sent', notifyAttempts: 1, notifyLastAttempt: NOW - 60 * MIN }), NOW)).toBe(false)
})

test('never-attempted pending row: crash recovery gated on the 10-minute grace', () => {
  const crashed = row({ notifyStatus: 'pending', notifyAttempts: 0, notifyLastAttempt: null, createdAt: new Date(NOW - 12 * MIN) })
  expect(isRetryEligible(crashed, NOW)).toBe(true)
  // A fresh insert whose initial send is still in flight must not be raced.
  const inFlight = row({ notifyStatus: 'pending', notifyAttempts: 0, notifyLastAttempt: null, createdAt: new Date(NOW - 2 * MIN) })
  expect(isRetryEligible(inFlight, NOW)).toBe(false)
})

test('never-attempted failed row without a timestamp is not retried (defensive)', () => {
  // failed + attempts 0 + no timestamp should not exist (failed implies an
  // attempt was made); if it does, the grace gate does not unlock it.
  expect(isRetryEligible(row({ notifyStatus: 'failed', notifyAttempts: 0, notifyLastAttempt: null }), NOW)).toBe(false)
})

test('rows older than 30 days are historical — no re-notification', () => {
  const old = row({ notifyAttempts: 1, notifyLastAttempt: NOW - 29 * 24 * 3_600_000, createdAt: new Date(NOW - 31 * 24 * 3_600_000) })
  expect(isRetryEligible(old, NOW)).toBe(false)
})
