import { createServerFn } from '@tanstack/react-start'

/** Server fn: returns the site origin (protocol + host) for SEO head tags. */
const getOriginFn = createServerFn({ method: 'GET' }).handler(
  async (): Promise<string> => {
    // Lazy env import (repo convention): keeps cloudflare:workers out of node test graphs.
    const { env } = await import('@/lib/env')
    return new URL(env.BETTER_AUTH_URL).origin
  },
)

// Client-side navigations re-run route loaders, and every loader call would be
// a fresh RPC round-trip for a deploy-time constant. Memoize the promise so
// each browser session fetches the origin once (SSR resolves locally anyway).
let originPromise: Promise<string> | null = null

/** Memoized origin fetch — safe to call from every loader on every nav. */
export function getOrigin(): Promise<string> {
  originPromise ??= getOriginFn()
  return originPromise
}
