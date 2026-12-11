import { createFileRoute } from '@tanstack/react-router'

// `/llms.txt` — LLM-friendly company facts card plus a full navigation index
// to every live page (see https://llmstxt.org). Index links are absolute URLs
// (per the spec) so LLMs can fetch pages directly. Derived sections share the
// sitemap rule: edge/legacy-301'd paths never appear as canonical URLs.
//
// The heavy data module (`llm.ts`, which pulls in the full product corpus) and
// the build-time `LLMS_TXT` blob are loaded via dynamic import so they never
// enter the client bundle — this route only ever executes server-side.
//
// The response is streamed section-by-section (pull-based) and each locale's
// overlay graphs are released after its section, keeping isolate heap bounded:
// eager all-at-once building pushed this route past the Workers 128MB limit
// (intermittent 500s). The emitted bytes are identical to the previous
// one-shot concatenation.
const handler = async () => {
  const [{ env }, { LLMS_TXT }, llm, { releaseLocaleGraphs }] = await Promise.all([
    import('@/lib/env'),
    import('@/product/llms-content'),
    import('@/features/site/llm'),
    import('@/features/content/loader'),
  ])
  const origin = new URL(env.BETTER_AUTH_URL).origin
  const sections: { locale?: string; build: () => string }[] = [
    { build: () => LLMS_TXT },
    { build: () => llm.llmBrandIndex(origin) },
    { build: () => llm.llmProductsIndex(origin) },
    { build: () => llm.llmSolutionsIndex(origin) },
    { build: () => llm.llmProjectsIndex(origin) },
    { build: () => llm.llmKnowledgeIndex(origin) },
    { locale: 'es', build: () => llm.llmSpanishIndex(origin) },
    { locale: 'fr', build: () => llm.llmFrenchIndex(origin) },
    { locale: 'de', build: () => llm.llmGermanIndex(origin) },
    { locale: 'it', build: () => llm.llmItalianIndex(origin) },
    { locale: 'pt', build: () => llm.llmPortugueseIndex(origin) },
    { locale: 'nl', build: () => llm.llmDutchIndex(origin) },
    { locale: 'sv', build: () => llm.llmSwedishIndex(origin) },
    { locale: 'no', build: () => llm.llmNorwegianIndex(origin) },
    { locale: 'pl', build: () => llm.llmPolishIndex(origin) },
    { locale: 'da', build: () => llm.llmDanishIndex(origin) },
    { locale: 'fi', build: () => llm.llmFinnishIndex(origin) },
    { locale: 'ru', build: () => llm.llmRussianIndex(origin) },
    { locale: 'cs', build: () => llm.llmCzechIndex(origin) },
    { locale: 'ar', build: () => llm.llmArabicIndex(origin) },
    { locale: 'tr', build: () => llm.llmTurkishIndex(origin) },
    { locale: 'ro', build: () => llm.llmRomanianIndex(origin) },
    { locale: 'hu', build: () => llm.llmHungarianIndex(origin) },
    { locale: 'ja', build: () => llm.llmJapaneseIndex(origin) },
    { locale: 'ko', build: () => llm.llmKoreanIndex(origin) },
    { locale: 'id', build: () => llm.llmIndonesianIndex(origin) },
    { locale: 'th', build: () => llm.llmThaiIndex(origin) },
    { locale: 'tl', build: () => llm.llmTagalogIndex(origin) },
    { locale: 'el', build: () => llm.llmGreekIndex(origin) },
    { locale: 'hr', build: () => llm.llmCroatianIndex(origin) },
    { locale: 'sk', build: () => llm.llmSlovakIndex(origin) },
    { locale: 'bg', build: () => llm.llmBulgarianIndex(origin) },
    { locale: 'sl', build: () => llm.llmSlovenianIndex(origin) },
    { locale: 'sr', build: () => llm.llmSerbianIndex(origin) },
    { locale: 'he', build: () => llm.llmHebrewIndex(origin) },
    { locale: 'ms', build: () => llm.llmMalayIndex(origin) },
    { locale: 'lt', build: () => llm.llmLithuanianIndex(origin) },
    { locale: 'lv', build: () => llm.llmLatvianIndex(origin) },
    { locale: 'et', build: () => llm.llmEstonianIndex(origin) },
  ]
  const encoder = new TextEncoder()
  function* chunks(): Generator<Uint8Array> {
    for (const section of sections) {
      yield encoder.encode(section.build())
      if (section.locale) releaseLocaleGraphs(section.locale)
    }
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
    { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } },
  )
}

export const Route = createFileRoute('/llms.txt')({
  server: { handlers: { GET: handler } },
})
