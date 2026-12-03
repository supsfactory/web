import { test, expect } from 'vitest'
import {
  HONEYPOT_FIELD,
  isHoneypotFilled,
  isDisposableEmail,
  isSpamText,
  countLinks,
  MAX_TEXT_LINKS,
} from '@/features/waitlist/antispam'

test('HONEYPOT_FIELD 固定为蜜罐字段名', () => {
  expect(HONEYPOT_FIELD).toBe('email_confirm')
})

test('isHoneypotFilled：非空字符串才算机器人填了蜜罐', () => {
  expect(isHoneypotFilled('bot@spam.com')).toBe(true)
  expect(isHoneypotFilled('  ')).toBe(false) // 纯空白不算（浏览器 autofill 豁免）
  expect(isHoneypotFilled('')).toBe(false)
  expect(isHoneypotFilled(undefined)).toBe(false)
  expect(isHoneypotFilled(123)).toBe(false)
})

test('isDisposableEmail：一次性邮箱域名命中黑名单', () => {
  expect(isDisposableEmail('throwaway@mailinator.com')).toBe(true)
  expect(isDisposableEmail('x@10minutemail.com')).toBe(true)
  expect(isDisposableEmail('x@yopmail.fr')).toBe(true)
  expect(isDisposableEmail('x@temp-mail.org')).toBe(true)
  expect(isDisposableEmail('x@GRR.LA')).toBe(true) // 大写域名归一化
})

test('isDisposableEmail：正常邮箱不命中', () => {
  expect(isDisposableEmail('buyer@gmail.com')).toBe(false) // 消费邮箱 ≠ 一次性邮箱
  expect(isDisposableEmail('procurement@acme-marine.de')).toBe(false)
  expect(isDisposableEmail('not-an-email')).toBe(false)
  expect(isDisposableEmail('')).toBe(false)
})

test('isSpamText：经典垃圾关键词命中', () => {
  expect(isSpamText('buy cheap viagra online')).toBe(true)
  expect(isSpamText('Best casino bonus codes')).toBe(true)
  expect(isSpamText('We offer SEO services for your website')).toBe(true)
  expect(isSpamText('Get 5000 backlinks now')).toBe(true)
})

test('isSpamText：正常 B2B 询盘文本不命中', () => {
  expect(isSpamText('')).toBe(false)
  expect(isSpamText('We need 200 custom logo boards for our Miami rental fleet, delivered Q3.')).toBe(false)
  expect(isSpamText('Please quote double-layer drop-stitch construction with EVA deck.')).toBe(false)
  expect(
    isSpamText('Reference board: https://example.com/board and our site https://acme.com — MOQ 100pcs.'),
  ).toBe(false) // 两个参考链接在限度内
})

test('isSpamText：链接堆砌与 BBCode 命中', () => {
  expect(isSpamText('Visit http://a.com http://b.com http://c.com now')).toBe(true) // 3 个链接超限
  expect(isSpamText('[url=http://spam.example]click[/url]')).toBe(true)
})

test('countLinks 与 MAX_TEXT_LINKS 语义一致', () => {
  expect(countLinks('no links here')).toBe(0)
  expect(countLinks('see https://example.com/a and www.example2.com/x')).toBe(2)
  expect(countLinks('a https://x.com b www.y.com c http://z.com')).toBe(3)
  expect(MAX_TEXT_LINKS).toBe(2)
})
