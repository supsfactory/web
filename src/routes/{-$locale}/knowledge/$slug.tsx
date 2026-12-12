import { createFileRoute, notFound } from '@tanstack/react-router'
import { localeHead } from '@/features/seo/seo'
import { getOrigin } from '@/features/seo/seo.fns'
import type { Locale } from '@/features/i18n/locale'
import { KnowledgeArticlePage } from '@/components/marketing/knowledge-article-page'
import type { KnowledgeArticle } from '@/product/knowledge'

export const Route = createFileRoute('/{-$locale}/knowledge/$slug')({
  loader: async ({ params }) => {
    const { locale, slug } = params as { locale?: string; slug: string }
    const l = (locale ?? 'en') as Locale
    // Dynamic import keeps the knowledge module out of the eager entry chunk;
    // article + next are resolved once here and flow to head/component via
    // loaderData.
    const { getArticle, nextArticle } = await import('@/product/knowledge')
    const article = getArticle(l, slug)
    if (!article) throw notFound()
    const next = nextArticle(l, slug)
    return { origin: await getOrigin(), article, next }
  },
  head: ({ loaderData, params }) => {
    const origin = loaderData?.origin ?? ''
    const { locale, slug } = params as { locale?: string; slug: string }
    const l = (locale ?? 'en') as Locale
    const article = loaderData?.article
    if (!article) return {}
    const { meta, links } = localeHead({
      origin,
      locale: l,
      path: `/knowledge/${slug}`,
      title: article.metaTitle,
      description: article.metaDescription,
    })
    return { meta, links }
  },
  component: KnowledgeArticle,
})

function KnowledgeArticle() {
  const { article, next } = Route.useLoaderData() as { article: KnowledgeArticle; next?: KnowledgeArticle }
  return <KnowledgeArticlePage article={article} next={next} />
}
