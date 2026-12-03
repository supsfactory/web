/**
 * Honeypot input — the client half of the anti-spam layer
 * (src/features/waitlist/antispam.ts): invisible to humans (off-screen, out
 * of the tab order, aria-hidden) but present in the DOM, so bots that
 * autofill every field fill it and get fake-successed by the server fn.
 * Uncontrolled: the server reads it from the submitted FormData/object.
 */
export function Honeypot() {
  return (
    <input
      type="text"
      name="email_confirm"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
    />
  )
}
