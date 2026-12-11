import { createFileRoute } from '@tanstack/react-router'

// `/search-index.json` — full-site search index for the header search dialog.
// The index builder walks the whole product/content corpus, so it is loaded
// dynamically (server-only) and never enters the client bundle.
//
// The response is streamed locale-by-locale: the full index is ~29MB of JSON
// and building it in a single buffer exhausted the Workers 128MB isolate
// limit (CF error 1102). Each locale's overlay graphs are released right
// after its entries are emitted, and the pull-based stream keeps at most one
// locale's chunk queued, so peak heap stays bounded no matter how many
// locales ship. The emitted JSON is byte-identical to the previous
// `JSON.stringify(buildFullIndex())` payload.
const handler = async () => {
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
    { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' } },
  )
}

export const Route = createFileRoute('/search-index.json')({
  server: { handlers: { GET: handler } },
})
