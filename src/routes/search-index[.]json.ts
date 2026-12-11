import { createFileRoute } from '@tanstack/react-router'
import { env } from '@/lib/env'

// `/search-index.json` — full-site search index for the header search dialog.
//
// The index (~29MB of JSON) is a pure function of the committed content
// corpus, so it is PREBUILT at build time (scripts/gen-search-index.mjs →
// public/search-index.json.gz, ~7.4MB gzip, shipped as a Workers static
// asset). Building it per-request inside the 128MB Workers isolate truncated
// the streamed response mid-flight in production (CF error 1102, invalid
// JSON served with HTTP 200).
//
// Serving path: fetch the prebuilt gzip from the asset binding and pipe it
// through DecompressionStream — the isolate only ever holds small chunks.
// The emitted bytes are exactly JSON.stringify(buildFullIndex()).
//
// Fallback: when the asset binding or the prebuilt file is unavailable
// (vite dev, exotic setups), fall back to the lazy per-locale streaming
// build — fine on unrestricted runtimes, and the locale graphs are released
// after each locale to keep the peak heap bounded.
const HEADERS: Record<string, string> = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'public, max-age=3600',
}

async function prebuiltResponse(request: Request): Promise<Response | null> {
  try {
    const assets = (env as unknown as { ASSETS?: { fetch: typeof fetch } }).ASSETS
    if (!assets) return null
    const gz = await assets.fetch(new Request(new URL('/search-index.json.gz', request.url)))
    if (!gz.ok || !gz.body) return null
    return new Response(gz.body.pipeThrough(new DecompressionStream('gzip')), { status: 200, headers: HEADERS })
  } catch {
    return null
  }
}

const handler = async ({ request }: { request: Request }) => {
  const prebuilt = await prebuiltResponse(request)
  if (prebuilt) return prebuilt

  const [{ locales }, { buildExtendedIndex }, { releaseLocaleGraphs }] = await Promise.all([
    import('@/features/i18n/locale'),
    import('@/features/site/search-index.server'),
    import('@/features/content/loader'),
  ])
  const seen = new Set<string>()
  const encoder = new TextEncoder()
  function* chunks(): Generator<Uint8Array> {
    yield encoder.encode('[')
    let first = true
    for (const locale of locales) {
      let fragment = ''
      for (const it of buildExtendedIndex(locale)) {
        if (seen.has(it.url)) continue
        seen.add(it.url)
        fragment += `${first ? '' : ','}${JSON.stringify(it)}`
        first = false
      }
      yield encoder.encode(fragment)
      releaseLocaleGraphs(locale)
    }
    yield encoder.encode(']')
  }
  const gen = chunks()
  return new Response(
    new ReadableStream({
      pull(controller) {
        const { value, done } = gen.next()
        if (done) controller.close()
        else controller.enqueue(value)
      },
    }),
    { status: 200, headers: HEADERS },
  )
}

export const Route = createFileRoute('/search-index.json')({
  server: { handlers: { GET: handler } },
})
