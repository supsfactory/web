import { createFileRoute } from '@tanstack/react-router'

// `/llms-full.txt` — the whole marketing site as plain Markdown (company facts
// card + every page body), so an LLM can ingest the full site in one request.
//
// `llm.ts` loads the full product corpus, so it stays out of the client bundle
// via dynamic import — this route only ever executes server-side.
//
// The response is streamed section-by-section (pull-based) and each locale's
// overlay graphs are released after its section, keeping isolate heap bounded:
// the ~7.6MB one-shot concatenation plus the retained corpus pushed this
// route past the Workers 128MB limit. The emitted bytes are identical to the
// previous one-shot concatenation.
const handler = async () => {
  const [llm, { releaseLocaleGraphs }] = await Promise.all([
    import('@/features/site/llm'),
    import('@/features/content/loader'),
  ])
  const sections: { locale?: string; build: () => string }[] = [
    { build: () => llm.llmSiteHeader() },
    { build: () => llm.llmProductsFull() },
    { build: () => llm.llmSolutionsFull() },
    { build: () => llm.llmProjectsFull() },
    { build: () => llm.llmKnowledgeFull() },
    { build: () => llm.llmsFull() },
    { locale: 'es', build: () => llm.llmsSpanishFull() },
    { locale: 'fr', build: () => llm.llmsFrenchFull() },
    { locale: 'de', build: () => llm.llmsGermanFull() },
    { locale: 'it', build: () => llm.llmsItalianFull() },
    { locale: 'pt', build: () => llm.llmsPortugueseFull() },
    { locale: 'nl', build: () => llm.llmsDutchFull() },
    { locale: 'sv', build: () => llm.llmsSwedishFull() },
    { locale: 'no', build: () => llm.llmsNorwegianFull() },
    { locale: 'pl', build: () => llm.llmsPolishFull() },
    { locale: 'da', build: () => llm.llmsDanishFull() },
    { locale: 'fi', build: () => llm.llmsFinnishFull() },
    { locale: 'ru', build: () => llm.llmsRussianFull() },
    { locale: 'cs', build: () => llm.llmsCzechFull() },
    { locale: 'ar', build: () => llm.llmsArabicFull() },
    { locale: 'tr', build: () => llm.llmsTurkishFull() },
    { locale: 'ro', build: () => llm.llmsRomanianFull() },
    { locale: 'hu', build: () => llm.llmsHungarianFull() },
    { locale: 'ja', build: () => llm.llmsJapaneseFull() },
    { locale: 'ko', build: () => llm.llmsKoreanFull() },
    { locale: 'id', build: () => llm.llmsIndonesianFull() },
    { locale: 'th', build: () => llm.llmsThaiFull() },
    { locale: 'tl', build: () => llm.llmsTagalogFull() },
    { locale: 'el', build: () => llm.llmsGreekFull() },
    { locale: 'hr', build: () => llm.llmsCroatianFull() },
    { locale: 'sk', build: () => llm.llmsSlovakFull() },
    { locale: 'bg', build: () => llm.llmsBulgarianFull() },
    { locale: 'sl', build: () => llm.llmsSlovenianFull() },
    { locale: 'sr', build: () => llm.llmsSerbianFull() },
    { locale: 'he', build: () => llm.llmsHebrewFull() },
    { locale: 'ms', build: () => llm.llmsMalayFull() },
    { locale: 'lt', build: () => llm.llmsLithuanianFull() },
    { locale: 'lv', build: () => llm.llmsLatvianFull() },
    { locale: 'et', build: () => llm.llmsEstonianFull() },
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
    { headers: { 'content-type': 'text/markdown; charset=utf-8' } },
  )
}

export const Route = createFileRoute('/llms-full.txt')({
  server: { handlers: { GET: handler } },
})
