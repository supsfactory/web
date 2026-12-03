import { createFileRoute } from '@tanstack/react-router'
import { localeHead } from '@/features/seo/seo'
import { getOrigin } from '@/features/seo/seo.fns'
import { SITE_NAME } from '@/config/site'
import type { Locale } from '@/features/i18n/locale'
import { getDictionary, translate } from '@/features/i18n/locale'
import { useTranslation } from '@/features/i18n/provider'
import { useLocalizePath } from '@/features/i18n/use-localize-path'
import { KNOWLEDGE_NODES, KNOWLEDGE_RELATIONS, KNOWLEDGE_NODE_TYPES } from '@/product/knowledge-graph'
import { GRAPH_COLORS, GraphCanvas, type GraphLabels } from '@/components/knowledge-graph/graph-canvas'
import { MarketingShell } from '@/components/marketing/shell'
import { PageHero } from '@/components/marketing/section-head'
import { JsonLd, siteBreadcrumbLd } from '@/features/seo/jsonld'

/**
 * /knowledge-graph — interactive map of the factory's products, technologies,
 * materials, services, audiences, quality systems and facilities. Bilingual
 * chrome via the `kg.*` UI dictionary; node content is the shared B2B
 * vocabulary (see src/product/knowledge-graph.ts).
 */
export const Route = createFileRoute('/{-$locale}/knowledge-graph')({
  loader: async () => ({ origin: await getOrigin() }),
  head: ({ loaderData, params }) => {
    const origin = loaderData?.origin ?? ''
    const locale = ((params as { locale?: string }).locale ?? 'en') as Locale
    const d = getDictionary(locale)
    const { meta, links } = localeHead({
      origin,
      locale,
      path: '/knowledge-graph',
      title: translate(d, 'kg.seoTitle', { siteName: SITE_NAME }),
      description: translate(d, 'kg.seoDesc', { siteName: SITE_NAME }),
    })
    return { meta, links }
  },
  component: KnowledgeGraphPage,
})

function KnowledgeGraphPage() {
  const { t } = useTranslation()
  const fl = useLocalizePath()

  const labels: GraphLabels = {
    clickHint: t('kg.clickHint'),
    legend: t('kg.legend'),
    relations: t('kg.relations'),
    connected: t('kg.connected'),
    viewPage: t('kg.viewPage'),
    zoomIn: t('kg.zoomIn'),
    zoomOut: t('kg.zoomOut'),
    resetView: t('kg.resetView'),
    typeLabels: Object.fromEntries(
      KNOWLEDGE_NODE_TYPES.map((type) => [type, t(`kg.type.${type}`)]),
    ) as GraphLabels['typeLabels'],
    relationLabels: {
      produces: t('kg.rel.produces'),
      'built-with': t('kg.rel.built-with'),
      serves: t('kg.rel.serves'),
      'produced-at': t('kg.rel.produced-at'),
      'certified-by': t('kg.rel.certified-by'),
      requires: t('kg.rel.requires'),
    },
  }

  return (
    <MarketingShell>
      <PageHero kicker={t('kg.kicker')} title={t('kg.title')} sub={t('kg.subtitle')} />

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <GraphCanvas nodes={KNOWLEDGE_NODES} relations={KNOWLEDGE_RELATIONS} labels={labels} />

        {/* Crawlable/linkable index of every entity — the canvas is invisible
            to crawlers and screen readers, so the graph content is repeated
            here as localized internal links. */}
        <div className="mt-14">
          <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
            {t('kg.allEntities').replace('{count}', String(KNOWLEDGE_NODES.length))}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {KNOWLEDGE_NODES.map((n) => {
              const color = GRAPH_COLORS[n.type]
              const inner = (
                <>
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color.bg }} aria-hidden="true" />
                  {n.name}
                </>
              )
              return n.href ? (
                <a
                  key={n.id}
                  href={fl(n.href)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-alt px-3.5 py-1.5 text-[13px] font-medium text-fg-2 transition-transform hover:-translate-y-0.5"
                >
                  {inner}
                </a>
              ) : (
                <span
                  key={n.id}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-alt px-3.5 py-1.5 text-[13px] font-medium text-fg-2"
                >
                  {inner}
                </span>
              )
            })}
          </div>
        </div>
      </section>
      <JsonLd
        data={siteBreadcrumbLd([
          { name: t('content.nav.home'), path: '/' },
          { name: t('kg.kicker'), path: '/knowledge-graph' },
        ])}
      />
    </MarketingShell>
  )
}
