import * as asyncHooks from 'node:async_hooks'

/**
 * Per-request CSP nonce, propagated through the SSR render (and into the
 * Response headers) via AsyncLocalStorage. Workerd ships nodejs_compat, so
 * this works identically on the local vite dev server and in production.
 * A module-global would race once responses stream; ALS is request-scoped.
 *
 * `node:async_hooks` is a server primitive. TanStack re-bundles this module
 * into the client graph (script tags, router), where AsyncLocalStorage does
 * not exist — so guard the constructor and degrade to no-op there (the client
 * never issues its own CSP, nonce is read-only from the SSR'd HTML).
 *
 * The constructor is read through a *namespace* import, not a named one, and
 * the read is wrapped: Vite dev hands the browser a Proxy for this module that
 * THROWS on property access, and its named-import interop hoists that read to
 * the top of the module — before any `typeof` guard could run — which killed
 * the entire client module graph (no hydration, console error on every page).
 * The namespace object itself is safe to touch; only the property read can
 * throw, so the throw now lands inside this function where it is handled.
 * Production substitutes an empty module instead, so the read yields undefined
 * and the guard below picks `null` there as well.
 */
function resolveAlsCtor(): (new <T>() => { run<R>(value: T, fn: () => R): R; getStore(): T | undefined }) | null {
  try {
    const ctor = asyncHooks.AsyncLocalStorage as
      | (new <T>() => { run<R>(value: T, fn: () => R): R; getStore(): T | undefined })
      | undefined
    return typeof ctor === 'function' ? ctor : null
  } catch {
    return null
  }
}

const AsyncLocalStorageImpl = resolveAlsCtor()

const nonceStore = AsyncLocalStorageImpl ? new AsyncLocalStorageImpl<string>() : null

/** Generate a fresh nonce for this request and run `fn` inside its scope. */
export function runWithNonce<T>(fn: () => T | Promise<T>): Promise<T> {
  if (!nonceStore) return Promise.resolve(fn())
  return Promise.resolve(nonceStore.run(crypto.randomUUID(), fn))
}

/** Read the current request's nonce (SSR components / header middleware). */
export function getNonce(): string | undefined {
  return nonceStore?.getStore()
}
