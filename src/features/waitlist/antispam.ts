/**
 * Form anti-spam hardening (afarer contact-worker parity) — layered defenses
 * shared by the waitlist and inquiry server functions:
 *
 *   1. Honeypot field (`email_confirm`): a visually/a11y-hidden input real
 *      users never see but spam bots that blindly autofill every field do.
 *      A filled honeypot returns fake success — the bot thinks it won and
 *      never retries, and no operator time is spent on obvious garbage.
 *   2. Disposable-email domain blacklist: throwaway inbox providers are lead
 *      spam, not customers. Mapped to the caller's invalid-email/invalid
 *      status (no separate surface for bots to probe).
 *   3. Spam-text heuristics for free-text fields: classic keyword patterns,
 *      link-count limits and BBCode URL markup — B2B RFQs never carry three
 *      links or `[url=…]` markup.
 *
 * Pure module (node-testable): the server fns apply the verdicts; the form
 * components render the Honeypot input.
 */

export const HONEYPOT_FIELD = 'email_confirm' as const

/** A filled honeypot means bot traffic — treat as bot when non-empty. */
export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== ''
}

/**
 * Throwaway / disposable inbox providers (10-minute-mail style). Deliberately
 * curated — consumer mailboxes (gmail etc.) are NOT disposable (see
 * FREE_MAIL_DOMAINS in the inquiry scorer for the lead-quality side).
 */
export const DISPOSABLE_EMAIL_DOMAINS: ReadonlySet<string> = new Set([
  'mailinator.com', '10minutemail.com', '10minutemail.net', 'guerrillamail.com', 'guerrillamail.net',
  'guerrillamail.org', 'guerrillamail.biz', 'sharklasers.com', 'grr.la', 'guerrillamailblock.com',
  'yopmail.com', 'yopmail.net', 'yopmail.fr', 'cool.fr.nf', 'jetable.fr.nf', 'nospam.ze.tc',
  'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'tempmailo.com', 'tempmail.plus',
  'throwawaymail.com', 'throwawaymail.net', 'dispostable.com', 'maildrop.cc', 'mailnesia.com',
  'trashmail.com', 'trashmail.net', 'trash-mail.com', 'mytemp.email', 'fakeinbox.com',
  'tempinbox.com', 'mailcatch.com', 'mintemail.com', 'spam4.me', 'mailsac.com', 'inboxkitten.com',
  'mohmal.com', 'dropmail.me', 'emailondeck.com', 'tempr.email', 'burnermail.io', '33mail.com',
  'mail7.io', 'getnada.com', 'getairmail.com', 'mailpoof.com', 'minuteinbox.com', 'minutemail.com',
  'instantemailaddress.com', 'linshiyouxiang.net', 'smailpro.com', 'email-fake.com', '1secmail.com',
  '1secmail.net', '1secmail.org', 'esiix.com', 'wwjmp.com', 'xojxe.com', 'yoggm.com',
])

/** True when the email's domain is a known throwaway provider. */
export function isDisposableEmail(email: string): boolean {
  const at = email.lastIndexOf('@')
  if (at < 0) return false
  const domain = email.slice(at + 1).trim().toLowerCase()
  return DISPOSABLE_EMAIL_DOMAINS.has(domain)
}

/** Classic spam keyword patterns — tuned to NOT match B2B SUP sourcing text. */
const SPAM_TEXT_PATTERNS: RegExp[] = [
  /\bviagra\b/i,
  /\bcialis\b/i,
  /\bcasino\b/i,
  /\bpoker\b/i,
  /\bslot(s)? machine\b/i,
  /\bporn\b/i,
  /\bescort(s)? \w*\b/i,
  /\breplica (watch|bag|handbag|shoe)s?\b/i,
  /\bback-?links?\b/i,
  /\bguest post\b/i,
  /\bseo (service|package|offer|agency)\b/i,
  /\bwe offer seo\b/i,
  /\bbitcoin\b/i,
  /\bcrypto (invest|profit|signal|giveaway)s?\b/i,
  /\b(cheap )?essay writing\b/i,
  /\b(write my )?(essay|dissertation|thesis) for\b/i,
  /\bpayday loan\b/i,
  /\bforex (signal|robot|account management)\b/i,
]

/** URL-ish occurrences (http/https/www) in a free-text field. */
export function countLinks(text: string): number {
  return (text.match(/https?:\/\/\S+|(?<![\w.])www\.\S+/gi) ?? []).length
}

/** B2B RFQs never carry more than a couple of reference links. */
export const MAX_TEXT_LINKS = 2

/**
 * Spam verdict for a free-text field (e.g. inquiry requirements): keyword
 * hits, BBCode URL markup, or link stuffing. Legit sourcing text ("we need
 * 200 logo boards for our Miami rental fleet") stays clean.
 */
export function isSpamText(text: string): boolean {
  if (!text) return false
  if (countLinks(text) > MAX_TEXT_LINKS) return true
  if (/\[url=/i.test(text)) return true
  return SPAM_TEXT_PATTERNS.some((re) => re.test(text))
}
