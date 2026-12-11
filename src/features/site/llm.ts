import { products } from '@/product/content'
import { solutionPages, solutionPath } from '@/product/solution-pages'
import { projects } from '@/product/projects'
import { knowledge } from '@/product/knowledge'
import {
  getContentPages,
  getContentProducts,
  getNewsPosts,
  getTechArticles,
  getCaseUses,
  getResearchTopics,
  getGeoFacts,
  getSiteFaqs,
  brandify,
} from '@/features/content/loader'
import { GUIDES_ES, GUIDES_FR, GUIDES_DE, GUIDES_IT, GUIDES_PT, GUIDES_NL, GUIDES_SV, GUIDES_NO, GUIDES_PL, GUIDES_DA, GUIDES_FI, GUIDES_RU, GUIDES_CS, GUIDES_TR, GUIDES_RO, GUIDES_HU, GUIDES_JA, GUIDES_KO, GUIDES_ID, GUIDES_TH, GUIDES_TL, GUIDES_EL, GUIDES_HR, GUIDES_SK, GUIDES_BG, GUIDES_SL, GUIDES_SR, GUIDES_HE, GUIDES_MS, GUIDES_LT, GUIDES_LV, GUIDES_ET } from '@/features/content/guide-content'
import { FACTS, COLLABORATION_MODES } from '@/product/facts'
import { EDGE_REDIRECTS } from '@/features/seo/edge-gate'
import { LEGACY_REDIRECTS } from '@/features/seo/legacy-redirects'
import { SITE_NAME } from '@/config/site'
import { PAGE_TITLES } from '@/product/entity-data'
import { LLM_SITE_DESCRIPTION, LLM_FAQ_DESCRIPTION, LLM_SPANISH_HOMEPAGE_DESCRIPTION, LLM_FRENCH_HOMEPAGE_DESCRIPTION, LLM_GERMAN_HOMEPAGE_DESCRIPTION, LLM_ITALIAN_HOMEPAGE_DESCRIPTION, LLM_PORTUGUESE_HOMEPAGE_DESCRIPTION, LLM_DUTCH_HOMEPAGE_DESCRIPTION, LLM_SWEDISH_HOMEPAGE_DESCRIPTION, LLM_NORWEGIAN_HOMEPAGE_DESCRIPTION, LLM_POLISH_HOMEPAGE_DESCRIPTION, LLM_DANISH_HOMEPAGE_DESCRIPTION, LLM_FINNISH_HOMEPAGE_DESCRIPTION, LLM_RUSSIAN_HOMEPAGE_DESCRIPTION, LLM_CZECH_HOMEPAGE_DESCRIPTION, LLM_ARABIC_HOMEPAGE_DESCRIPTION, LLM_TURKISH_HOMEPAGE_DESCRIPTION, LLM_ROMANIAN_HOMEPAGE_DESCRIPTION, LLM_HUNGARIAN_HOMEPAGE_DESCRIPTION, LLM_JAPANESE_HOMEPAGE_DESCRIPTION, LLM_KOREAN_HOMEPAGE_DESCRIPTION, LLM_INDONESIAN_HOMEPAGE_DESCRIPTION, LLM_THAI_HOMEPAGE_DESCRIPTION, LLM_TAGALOG_HOMEPAGE_DESCRIPTION, LLM_GREEK_HOMEPAGE_DESCRIPTION, LLM_CROATIAN_HOMEPAGE_DESCRIPTION, LLM_SLOVAK_HOMEPAGE_DESCRIPTION, LLM_BULGARIAN_HOMEPAGE_DESCRIPTION, LLM_SLOVENIAN_HOMEPAGE_DESCRIPTION, LLM_SERBIAN_HOMEPAGE_DESCRIPTION, LLM_HEBREW_HOMEPAGE_DESCRIPTION, LLM_MALAY_HOMEPAGE_DESCRIPTION, LLM_LITHUANIAN_HOMEPAGE_DESCRIPTION, LLM_LATVIAN_HOMEPAGE_DESCRIPTION, LLM_ESTONIAN_HOMEPAGE_DESCRIPTION, LLM_FACT_BLOCK } from '@/product/ai-content'
import { GLOSSARY } from '@/product/glossary'

const flat = (text: string) => text.replace(/\s+/g, ' ').trim()

const mdBody = (body: string) => body.split('\n').map((l) => l.trim()).filter(Boolean)

/** Recursive bullet renderer for the structured geo facts (arrays → comma lists). */
function fmt(v: unknown, key: string, depth = 0): string[] {
  const pad = '  '.repeat(depth)
  const label = key.replace(/_/g, ' ')
  if (Array.isArray(v)) return [`${pad}- ${label}: ${v.map(String).join(', ')}`]
  if (v && typeof v === 'object') {
    const inner = Object.entries(v).flatMap(([k, val]) => fmt(val, k, depth + 1))
    return [`${pad}- ${label}:`, ...inner]
  }
  return [`${pad}- ${label}: ${String(v)}`]
}

function factsSection(title: string, facts?: Record<string, unknown>): string[] {
  if (!facts || Object.keys(facts).length === 0) return []
  return ['', `## ${title}`, '', ...Object.entries(facts).flatMap(([k, v]) => fmt(v, k))]
}

/**
 * `/llms-full.txt` opening card — concrete company facts instead of a generic
 * template intro, so LLMs answer GEO questions with verifiable numbers.
 */
export function llmSiteHeader(): string {
  const { company, certifications, manufacturing } = getGeoFacts()
  const glossaryEntries = GLOSSARY.filter((g) => g.locale === 'en')
  const glossaryBlock = glossaryEntries.length > 0
    ? ['', '## Industry Glossary', '', ...glossaryEntries.map((g) => `- **${g.term}**: ${g.short}`)]
    : []
  const collaborationLines = Object.entries(COLLABORATION_MODES).flatMap(([key, mode]) => [
    `- **${key.toUpperCase()}**: ${mode.short}`,
    `  Full: ${mode.full}`,
    `  Best for: ${mode.bestFor}`,
  ])
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${LLM_SITE_DESCRIPTION.replaceAll('{SITE}', SITE_NAME)}`,
    LLM_FACT_BLOCK.replaceAll('{SITE}', SITE_NAME),
    '',
    '## MOQ Note',
    FACTS.moqNote,
    '',
    '## MOQ Explanation',
    `- Sample: ${FACTS.moqExplanation.sample}`,
    `- Co-branding: ${FACTS.moqExplanation.coBrand}`,
    `- Pilot: ${FACTS.moqExplanation.pilot}`,
    `- Standard: ${FACTS.moqExplanation.standard}`,
    `- Custom mould: ${FACTS.moqExplanation.customMould}`,
    '',
    '## Material Roll Note',
    FACTS.materialRollNote,
    '',
    '## Collaboration Modes',
    ...collaborationLines,
    ...factsSection('Company Facts', company),
    ...factsSection('Certifications', certifications),
    ...factsSection('Manufacturing', manufacturing),
    ...glossaryBlock,
    '',
  ].join('\n')
}

export function llmProductsIndex(origin: string): string {
  // Real product detail pages exist for the ported products — link each
  // entry to its page instead of the /products index.
  const lines = getContentProducts().map((p) => `- [${p.title}](${abs(origin, `/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  return ['', '## Products', ...lines, ''].join('\n')
}

export function llmProductsFull(): string {
  const blocks = products.en.items.map((p) =>
    [
      `## ${p.name} (${p.sku})`,
      '',
      flat(p.desc),
      '',
      `- Specs: ${flat(p.specs)}`,
      `- Artwork & construction: ${flat(p.artwork)}`,
      `- Recommended for: ${p.for.join(', ')}`,
    ].join('\n'),
  )
  return ['', '# Products', '', blocks.join('\n\n'), ''].join('\n')
}

/** Index entries for the Solutions system pages (in /llms.txt). */
export function llmSolutionsIndex(origin: string): string {
  const lines = solutionPages.en.map((p) => `- [${p.metaTitle}](${abs(origin, solutionPath(p.slug))}): ${flat(p.metaDescription)}`)
  return ['', '## Solution Pages', ...lines, ''].join('\n')
}

/** Index entries for the project case studies (in /llms.txt). */
export function llmProjectsIndex(origin: string): string {
  const lines = projects.en.map((p) => `- [${p.metaTitle}](${abs(origin, `/projects/${p.slug}`)}): ${flat(p.metaDescription)}`)
  return ['', '## Projects', ...lines, ''].join('\n')
}

/** Index entries for the Knowledge Center articles (in /llms.txt). */
export function llmKnowledgeIndex(origin: string): string {
  const lines = knowledge.en.map((a) => `- [${a.metaTitle}](${abs(origin, `/knowledge/${a.slug}`)}): ${flat(a.metaDescription)}`)
  return ['', '## Knowledge Center', ...lines, ''].join('\n')
}

/** Full text for the project case studies (in /llms-full.txt). */
export function llmProjectsFull(): string {
  const blocks = projects.en.map((p) =>
    [
      `# ${p.h1}`,
      '',
      ...p.intro.map(flat),
      '',
      `Industry: ${p.industry}`,
      '',
      `Requirement: ${flat(p.requirement)}`,
      '',
      `Challenge: ${flat(p.challenge)}`,
      '',
      `Solution: ${flat(p.solution)}`,
      '',
      `Product: ${flat(p.product)}`,
      '',
      '## Process',
      ...p.process.map((s) => `- ${s.title}: ${flat(s.body)}`),
      '',
      `## Result`,
      flat(p.result),
      '',
      `Outcome: ${flat(p.outcome)}`,
      '',
      `Tags: ${p.tags.join(', ')}`,
    ].join('\n'),
  )
  return ['', '# Projects', ...blocks].join('\n\n')
}

/** Full text for the Knowledge Center articles (in /llms-full.txt). */
export function llmKnowledgeFull(): string {
  const blocks = knowledge.en.map((a) =>
    [`# ${a.h1}`, '', flat(a.intro), ...a.sections.flatMap((s) => ['', `## ${s.title}`, '', ...s.body.map(flat)])].join('\n'),
  )
  return ['', '# Knowledge Center', ...blocks].join('\n\n')
}

/** Full text for the Solutions system pages incl. their FAQ Q&A (in /llms-full.txt). */
export function llmSolutionsFull(): string {
  const blocks = solutionPages.en.map((p) =>
    [
      `# ${p.h1}`,
      '',
      ...p.intro.map(flat),
      '',
      `Scenario: ${flat(p.scenario.body)}`,
      '',
      '## Problems & Solutions',
      ...p.pairs.flatMap((pair) => [`- Problem: ${flat(pair.problem)}`, `- Solution: ${flat(pair.solution)}`]),
      '',
      '## Process',
      ...p.steps.map((s) => `- ${s.title}: ${flat(s.body)}`),
      '',
      '## Case Study',
      `- ${p.caseStudy.title}: ${flat(p.caseStudy.body)}`,
      '',
      '## FAQ',
      ...p.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return ['', ...blocks].join('\n\n')
}

/* ─────────────────────────── brand pages (GEO/AI) ─────────────────────────── */

/** `/llms.txt` index sections link to absolute URLs (llmstxt.org) so LLMs can explore directly. */
const abs = (origin: string, path: string) => `${origin}${path}`

/** Index entries for the ported brand pages (in /llms.txt). */
export function llmBrandIndex(origin: string): string {
  // Derived from the loader (not a hand-maintained list) so revived pages and
  // future registry additions are covered automatically. Edge/legacy-301'd
  // source paths must not appear as canonical URLs — same rule as the sitemap.
  const pageLines = getContentPages()
    .filter((p) => !(p.path in EDGE_REDIRECTS) && !(p.path in LEGACY_REDIRECTS))
    .map((p) => `- [${PAGE_TITLES[p.path] ?? brandify(p.label)}](${abs(origin, p.path)}): ${flat(brandify(p.meta?.description ?? ''))}`)
  const staticLines = [
    `- [FAQ](${abs(origin, '/faq')}): ${LLM_FAQ_DESCRIPTION}`,
  ]
  const resolvedResearch = new Set(getContentPages().map((p) => p.path))
  const researchLines = getResearchTopics()
    .filter((t) => resolvedResearch.has(`/research/${t.slug}`))
    .map((t) => `- [Research: ${t.slug.replace(/-/g, ' ')}](${abs(origin, `/research/${t.slug}`)}): ${t.category}, ${t.readTime}`)
  const newsLines = getNewsPosts()
    .slice(0, 10)
    .map((p) => `- [${p.title}](${abs(origin, `/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  return [
    '',
    '## Factory, Technology & Resources',
    ...pageLines,
    '',
    '## FAQ',
    ...staticLines,
    '',
    '## Research',
    ...researchLines,
    '',
    '## Latest News',
    ...newsLines,
    '',
  ].join('\n')
}

/** Full text for the factory/technology pages + products + articles. */
export function llmsFull(): string {
  const DEEP_PAGES = new Set([
    '/factory', '/quality', '/oem-moq-guide', '/sup-oem-moq-lead-time',
    '/oem-sup-moq', '/inflatable-sup-certification', '/oem-trust-assurance',
    '/proof-center', '/oem-odm-private-label-comparison',
    '/factory/capacity', '/factory/equipment', '/factory/oem-capability',
    '/factory/process', '/factory/quality-lab', '/factory/quality-inspection',
    '/factory/quality-change-control', '/factory/non-conforming-control',
    '/odm-manufacturing', '/manufacturing-capabilities', '/verify-factory',
    '/oem-manufacturing', '/oem-paddle',
    '/new-brand-trial-order', '/b2b-solutions-matrix',
    '/sup-construction-comparison', '/sup-compliance-by-market',
    '/factory-audit-checklist', '/about/identity', '/about/vatrad',
    '/partners', '/news', '/technology', '/size-guide',
    '/fishing', '/inflatable-vs-hardboard', '/tourism-recreation',
    '/warranty', '/what-is-sup',
    '/solutions/rental-operators', '/solutions/retail-partners', '/solutions/distributors',
    '/randdcenter', '/randdcenter/hull-engineering', '/randdcenter/hydrodynamic-test-tank',
    '/randdcenter/prototype-workshop', '/randdcenter/pvc-fabric-lab',
    '/randdcenter/quality-inspection-lab', '/randdcenter/rf-welding',
    '/research/drop-stitch-technology', '/research/pvc-vs-hypalon',
    '/research/ce-certification-guide', '/research/sup-thickness-guide',
    '/research/oem-buyer-guide',
    '/oem/sup-oem-north-america', '/oem/sup-oem-europe',
    '/oem/sup-oem-australia', '/oem/sup-oem-canada',
  ])

  function pageBodyText(p: { path: string; content?: Record<string, unknown> }): string[] {
    const c = p.content
    if (!c || typeof c !== 'object') return []
    const lines: string[] = []
    for (const [key, val] of Object.entries(c)) {
      if (key === 'meta' || key === 'evidence_review') continue
      if (typeof val === 'string') { lines.push(flat(val)); continue }
      if (typeof val !== 'object' || !val) continue
      if (Array.isArray(val)) {
        for (const item of val) {
          if (typeof item === 'string') { lines.push(flat(item)); continue }
          if (typeof item === 'object' && item) {
            const obj = item as Record<string, unknown>
            for (const v of Object.values(obj)) {
              if (typeof v === 'string') lines.push(flat(v))
              else if (Array.isArray(v)) for (const s of v) if (typeof s === 'string') lines.push(flat(s))
            }
          }
        }
        continue
      }
      const obj = val as Record<string, unknown>
      for (const v of Object.values(obj)) {
        if (typeof v === 'string') lines.push(flat(v))
        else if (Array.isArray(v)) for (const s of v) if (typeof s === 'string') lines.push(flat(s))
      }
    }
    return lines
  }
  // Edge-301'd source paths (/brand/*, /oem-odm, …) and
  // legacy brand-era paths must not appear as canonical URLs in the LLM
  // corpus — same rule as the sitemap.
  const pageBlocks = getContentPages()
    .filter((p) => !(p.path in EDGE_REDIRECTS) && !(p.path in LEGACY_REDIRECTS))
    .map((p) => {
      const isDeep = DEEP_PAGES.has(p.path)
      const bodyLines = isDeep ? pageBodyText(p) : []
      if (isDeep && bodyLines.length > 0) {
        return [`# ${brandify(p.label)}`, '', flat(brandify(p.meta?.description ?? '')), '', `URL: ${p.path}`, '', ...bodyLines].join('\n')
      }
      return [`# ${brandify(p.label)}`, '', flat(brandify(p.meta?.description ?? '')), '', `URL: ${p.path}`].join('\n')
    })
  const productBlocks = getContentProducts().map((p) =>
    [
      `## Product: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts().map((p) =>
    [`## News: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles().map((a) =>
    [`## Technology: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses().map((c) => [`## Case Study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const { company, certifications, manufacturing } = getGeoFacts()
  return [
    '',
    `# ${SITE_NAME} Brand Site`,
    ...pageBlocks,
    ...factsSection('Company Facts', company),
    ...factsSection('Certifications', certifications),
    ...factsSection('Manufacturing', manufacturing),
    '',
    '# Products',
    ...productBlocks,
    '',
    '# News',
    ...newsBlocks,
    '',
    '# Technology',
    ...techBlocks,
    '',
    '# Case Studies',
    ...caseBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Spanish section — absolute /es URLs so LLMs can ingest the mirror directly. */
export function llmSpanishIndex(origin: string): string {
  const es = (path: string) => abs(origin, `/es${path}`)
  const productLines = getContentProducts('es').map((p) => `- [${p.title}](${es(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('es').map((a) => `- [${a.title}](${es(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('es').map((c) => `- [${c.title}](${es(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_ES.map((g) => `- [${g.title}](${es(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('es')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${es(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('es')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Español',
    '',
    `- [${SITE_NAME} — inicio](${es('/')}): ${LLM_SPANISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Español: Productos',
    ...productLines,
    '',
    '### Español: Tecnología',
    ...techLines,
    '',
    '### Español: Casos de estudio',
    ...caseLines,
    '',
    '### Español: Guías',
    ...guideLines,
    '',
    '### Español: Noticias',
    ...newsLines,
    '',
    '### Español: Preguntas frecuentes',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Spanish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsSpanishFull(): string {
  const productBlocks = getContentProducts('es').map((p) =>
    [
      `## Producto: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('es').map((p) =>
    [`## Noticia: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('es').map((a) =>
    [`## Tecnología: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('es').map((c) => [`## Caso de estudio: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_ES.map((g) =>
    [
      `# Guía: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Español',
    ...productBlocks,
    '',
    '# Español: Noticias',
    ...newsBlocks,
    '',
    '# Español: Tecnología',
    ...techBlocks,
    '',
    '# Español: Casos de estudio',
    ...caseBlocks,
    '',
    '# Español: Guías',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` French section — absolute /fr URLs so LLMs can ingest the mirror directly. */
export function llmFrenchIndex(origin: string): string {
  const fr = (path: string) => abs(origin, `/fr${path}`)
  const productLines = getContentProducts('fr').map((p) => `- [${p.title}](${fr(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('fr').map((a) => `- [${a.title}](${fr(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('fr').map((c) => `- [${c.title}](${fr(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_FR.map((g) => `- [${g.title}](${fr(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('fr')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${fr(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('fr')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Français',
    '',
    `- [${SITE_NAME} — accueil](${fr('/')}): ${LLM_FRENCH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Français: Produits',
    ...productLines,
    '',
    '### Français: Technologie',
    ...techLines,
    '',
    '### Français: Études de cas',
    ...caseLines,
    '',
    '### Français: Guides',
    ...guideLines,
    '',
    '### Français: Actualités',
    ...newsLines,
    '',
    '### Français: Questions fréquentes',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full French text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsFrenchFull(): string {
  const productBlocks = getContentProducts('fr').map((p) =>
    [
      `## Produit: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('fr').map((p) =>
    [`## Actualité: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('fr').map((a) =>
    [`## Technologie: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('fr').map((c) => [`## Étude de cas: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_FR.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Français',
    ...productBlocks,
    '',
    '# Français: Actualités',
    ...newsBlocks,
    '',
    '# Français: Technologie',
    ...techBlocks,
    '',
    '# Français: Études de cas',
    ...caseBlocks,
    '',
    '# Français: Guides',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` German section — absolute /de URLs so LLMs can ingest the mirror directly. */
export function llmGermanIndex(origin: string): string {
  const de = (path: string) => abs(origin, `/de${path}`)
  const productLines = getContentProducts('de').map((p) => `- [${p.title}](${de(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('de').map((a) => `- [${a.title}](${de(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('de').map((c) => `- [${c.title}](${de(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_DE.map((g) => `- [${g.title}](${de(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('de')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${de(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('de')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Deutsch',
    '',
    `- [${SITE_NAME} — Startseite](${de('/')}): ${LLM_GERMAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Deutsch: Produkte',
    ...productLines,
    '',
    '### Deutsch: Technologie',
    ...techLines,
    '',
    '### Deutsch: Fallstudien',
    ...caseLines,
    '',
    '### Deutsch: Guides',
    ...guideLines,
    '',
    '### Deutsch: Nachrichten',
    ...newsLines,
    '',
    '### Deutsch: Häufig gestellte Fragen',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full German text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsGermanFull(): string {
  const productBlocks = getContentProducts('de').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('de').map((p) =>
    [`## Nachricht: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('de').map((a) =>
    [`## Technologie: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('de').map((c) => [`## Fallstudie: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_DE.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Deutsch',
    ...productBlocks,
    '',
    '# Deutsch: Nachrichten',
    ...newsBlocks,
    '',
    '# Deutsch: Technologie',
    ...techBlocks,
    '',
    '# Deutsch: Fallstudien',
    ...caseBlocks,
    '',
    '# Deutsch: Guides',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Italian section — absolute /it URLs so LLMs can ingest the mirror directly. */
export function llmItalianIndex(origin: string): string {
  const it = (path: string) => abs(origin, `/it${path}`)
  const productLines = getContentProducts('it').map((p) => `- [${p.title}](${it(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('it').map((a) => `- [${a.title}](${it(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('it').map((c) => `- [${c.title}](${it(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_IT.map((g) => `- [${g.title}](${it(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('it')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${it(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('it')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Italiano',
    '',
    `- [${SITE_NAME} — Homepage](${it('/')}): ${LLM_ITALIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Italiano: Prodotti',
    ...productLines,
    '',
    '### Italiano: Tecnologia',
    ...techLines,
    '',
    '### Italiano: Case study',
    ...caseLines,
    '',
    '### Italiano: Guides',
    ...guideLines,
    '',
    '### Italiano: Novità',
    ...newsLines,
    '',
    '### Italiano: Domande frequenti',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Italian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsItalianFull(): string {
  const productBlocks = getContentProducts('it').map((p) =>
    [
      `## Prodotto: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('it').map((p) =>
    [`## Notizia: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('it').map((a) =>
    [`## Tecnologia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('it').map((c) => [`## Caso di studio: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_IT.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Italiano',
    ...productBlocks,
    '',
    '# Italiano: Novità',
    ...newsBlocks,
    '',
    '# Italiano: Tecnologia',
    ...techBlocks,
    '',
    '# Italiano: Case study',
    ...caseBlocks,
    '',
    '# Italiano: Guide',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Portuguese section — absolute /pt URLs so LLMs can ingest the mirror directly. */
export function llmPortugueseIndex(origin: string): string {
  const pt = (path: string) => abs(origin, `/pt${path}`)
  const productLines = getContentProducts('pt').map((p) => `- [${p.title}](${pt(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('pt').map((a) => `- [${a.title}](${pt(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('pt').map((c) => `- [${c.title}](${pt(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_PT.map((g) => `- [${g.title}](${pt(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('pt')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${pt(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('pt')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Português',
    '',
    `- [${SITE_NAME} — Homepage](${pt('/')}): ${LLM_PORTUGUESE_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Português: Produtos',
    ...productLines,
    '',
    '### Português: Tecnologia',
    ...techLines,
    '',
    '### Português: Case study',
    ...caseLines,
    '',
    '### Português: Guides',
    ...guideLines,
    '',
    '### Português: Novidades',
    ...newsLines,
    '',
    '### Português: Perguntas frequentes',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Portuguese text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsPortugueseFull(): string {
  const productBlocks = getContentProducts('pt').map((p) =>
    [
      `## Produto: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('pt').map((p) =>
    [`## Notícia: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('pt').map((a) =>
    [`## Tecnologia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('pt').map((c) => [`## Caso de estudo: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_PT.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Português',
    ...productBlocks,
    '',
    '# Português: Novidades',
    ...newsBlocks,
    '',
    '# Português: Tecnologia',
    ...techBlocks,
    '',
    '# Português: Case study',
    ...caseBlocks,
    '',
    '# Português: Guides',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Dutch section — absolute /nl URLs so LLMs can ingest the mirror directly. */
export function llmDutchIndex(origin: string): string {
  const nl = (path: string) => abs(origin, `/nl${path}`)
  const productLines = getContentProducts('nl').map((p) => `- [${p.title}](${nl(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('nl').map((a) => `- [${a.title}](${nl(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('nl').map((c) => `- [${c.title}](${nl(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_NL.map((g) => `- [${g.title}](${nl(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('nl')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${nl(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('nl')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Nederlands',
    '',
    `- [${SITE_NAME} — Homepage](${nl('/')}): ${LLM_DUTCH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Nederlands: Producten',
    ...productLines,
    '',
    '### Nederlands: Technologie',
    ...techLines,
    '',
    '### Nederlands: Case study',
    ...caseLines,
    '',
    '### Nederlands: Guides',
    ...guideLines,
    '',
    '### Nederlands: Nieuws',
    ...newsLines,
    '',
    '### Nederlands: Veelgestelde vragen',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Dutch text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsDutchFull(): string {
  const productBlocks = getContentProducts('nl').map((p) =>
    [
      `## Product: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('nl').map((p) =>
    [`## Nieuws: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('nl').map((a) =>
    [`## Technologie: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('nl').map((c) => [`## Case study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_NL.map((g) =>
    [
      `# Gids: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Nederlands',
    ...productBlocks,
    '',
    '# Nederlands: Nieuws',
    ...newsBlocks,
    '',
    '# Nederlands: Technologie',
    ...techBlocks,
    '',
    '# Nederlands: Case study',
    ...caseBlocks,
    '',
    '# Nederlands: Guides',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Swedish section — absolute /sv URLs so LLMs can ingest the mirror directly. */
export function llmSwedishIndex(origin: string): string {
  const sv = (path: string) => abs(origin, `/sv${path}`)
  const productLines = getContentProducts('sv').map((p) => `- [${p.title}](${sv(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('sv').map((a) => `- [${a.title}](${sv(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('sv').map((c) => `- [${c.title}](${sv(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_SV.map((g) => `- [${g.title}](${sv(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('sv')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${sv(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('sv')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Svenska',
    '',
    `- [${SITE_NAME} — Homepage](${sv('/')}): ${LLM_SWEDISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Svenska: Produkter',
    ...productLines,
    '',
    '### Svenska: Teknologi',
    ...techLines,
    '',
    '### Svenska: Fallstudie',
    ...caseLines,
    '',
    '### Svenska: Guider',
    ...guideLines,
    '',
    '### Svenska: Nyheter',
    ...newsLines,
    '',
    '### Svenska: Vanliga frågor',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Swedish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsSwedishFull(): string {
  const productBlocks = getContentProducts('sv').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('sv').map((p) =>
    [`## Nyhet: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('sv').map((a) =>
    [`## Teknologi: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('sv').map((c) => [`## Fallstudie: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_SV.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Svenska',
    ...productBlocks,
    '',
    '# Svenska: Nyheter',
    ...newsBlocks,
    '',
    '# Svenska: Teknologi',
    ...techBlocks,
    '',
    '# Svenska: Fallstudie',
    ...caseBlocks,
    '',
    '# Svenska: Guider',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Norwegian section — absolute /no URLs so LLMs can ingest the mirror directly. */
export function llmNorwegianIndex(origin: string): string {
  const no = (path: string) => abs(origin, `/no${path}`)
  const productLines = getContentProducts('no').map((p) => `- [${p.title}](${no(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('no').map((a) => `- [${a.title}](${no(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('no').map((c) => `- [${c.title}](${no(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_NO.map((g) => `- [${g.title}](${no(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('no')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${no(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('no')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Norsk',
    '',
    `- [${SITE_NAME} — Homepage](${no('/')}): ${LLM_NORWEGIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Norsk: Produkter',
    ...productLines,
    '',
    '### Norsk: Teknologi',
    ...techLines,
    '',
    '### Norsk: Case study',
    ...caseLines,
    '',
    '### Norsk: Guider',
    ...guideLines,
    '',
    '### Norsk: Nyheter',
    ...newsLines,
    '',
    '### Norsk: Ofte stilte spørsmål',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Norwegian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsNorwegianFull(): string {
  const productBlocks = getContentProducts('no').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('no').map((p) =>
    [`## Nyhet: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('no').map((a) =>
    [`## Teknologi: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('no').map((c) => [`## Case study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_NO.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Norsk',
    ...productBlocks,
    '',
    '# Norsk: Nyheter',
    ...newsBlocks,
    '',
    '# Norsk: Teknologi',
    ...techBlocks,
    '',
    '# Norsk: Case study',
    ...caseBlocks,
    '',
    '# Norsk: Guider',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Polish section — absolute /pl URLs so LLMs can ingest the mirror directly. */
export function llmPolishIndex(origin: string): string {
  const pl = (path: string) => abs(origin, `/pl${path}`)
  const productLines = getContentProducts('pl').map((p) => `- [${p.title}](${pl(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('pl').map((a) => `- [${a.title}](${pl(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('pl').map((c) => `- [${c.title}](${pl(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_PL.map((g) => `- [${g.title}](${pl(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('pl')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${pl(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('pl')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Polski',
    '',
    `- [${SITE_NAME} — Strona główna](${pl('/')}): ${LLM_POLISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Polski: Produkty',
    ...productLines,
    '',
    '### Polski: Technologia',
    ...techLines,
    '',
    '### Polski: Case study',
    ...caseLines,
    '',
    '### Polski: Przewodniki',
    ...guideLines,
    '',
    '### Polski: Aktualności',
    ...newsLines,
    '',
    '### Polski: Często zadawane pytania',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Polish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsPolishFull(): string {
  const productBlocks = getContentProducts('pl').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('pl').map((p) =>
    [`## Nowość: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('pl').map((a) =>
    [`## Technologia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('pl').map((c) => [`## Case study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_PL.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Polski',
    ...productBlocks,
    '',
    '# Polski: Aktualności',
    ...newsBlocks,
    '',
    '# Polski: Technologia',
    ...techBlocks,
    '',
    '# Polski: Case study',
    ...caseBlocks,
    '',
    '# Polski: Przewodniki',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Danish section — absolute /da URLs so LLMs can ingest the mirror directly. */
export function llmDanishIndex(origin: string): string {
  const da = (path: string) => abs(origin, `/da${path}`)
  const productLines = getContentProducts('da').map((p) => `- [${p.title}](${da(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('da').map((a) => `- [${a.title}](${da(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('da').map((c) => `- [${c.title}](${da(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_DA.map((g) => `- [${g.title}](${da(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('da')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${da(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('da')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Dansk',
    '',
    `- [${SITE_NAME} — Forside](${da('/')}): ${LLM_DANISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Dansk: Produkter',
    ...productLines,
    '',
    '### Dansk: Teknologi',
    ...techLines,
    '',
    '### Dansk: Case study',
    ...caseLines,
    '',
    '### Dansk: Guider',
    ...guideLines,
    '',
    '### Dansk: Nyheder',
    ...newsLines,
    '',
    '### Dansk: Ofte stillede spørgsmål',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Danish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsDanishFull(): string {
  const productBlocks = getContentProducts('da').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('da').map((p) =>
    [`## Nyhed: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('da').map((a) =>
    [`## Teknologi: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('da').map((c) => [`## Case study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_DA.map((g) =>
    [
      `# Guide: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Dansk',
    ...productBlocks,
    '',
    '# Dansk: Nyheder',
    ...newsBlocks,
    '',
    '# Dansk: Teknologi',
    ...techBlocks,
    '',
    '# Dansk: Case study',
    ...caseBlocks,
    '',
    '# Dansk: Guider',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Finnish section — absolute /fi URLs so LLMs can ingest the mirror directly. */
export function llmFinnishIndex(origin: string): string {
  const fi = (path: string) => abs(origin, `/fi${path}`)
  const productLines = getContentProducts('fi').map((p) => `- [${p.title}](${fi(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('fi').map((a) => `- [${a.title}](${fi(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('fi').map((c) => `- [${c.title}](${fi(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_FI.map((g) => `- [${g.title}](${fi(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('fi')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${fi(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('fi')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Suomeksi',
    '',
    `- [${SITE_NAME} — Etusivu](${fi('/')}): ${LLM_FINNISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Suomeksi: Tuotteet',
    ...productLines,
    '',
    '### Suomeksi: Teknologia',
    ...techLines,
    '',
    '### Suomeksi: Case study',
    ...caseLines,
    '',
    '### Suomeksi: Oppaat',
    ...guideLines,
    '',
    '### Suomeksi: Uutiset',
    ...newsLines,
    '',
    '### Suomeksi: Usein kysytyt kysymykset',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Finnish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsFinnishFull(): string {
  const productBlocks = getContentProducts('fi').map((p) =>
    [
      `## Tuote: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('fi').map((p) =>
    [`## Uutinen: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('fi').map((a) =>
    [`## Teknologia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('fi').map((c) => [`## Case study: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_FI.map((g) =>
    [
      `# Opas: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Suomeksi',
    ...productBlocks,
    '',
    '# Suomeksi: Uutiset',
    ...newsBlocks,
    '',
    '# Suomeksi: Teknologia',
    ...techBlocks,
    '',
    '# Suomeksi: Case study',
    ...caseBlocks,
    '',
    '# Suomeksi: Oppaat',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Russian section — absolute /ru URLs so LLMs can ingest the mirror directly. */
export function llmRussianIndex(origin: string): string {
  const ru = (path: string) => abs(origin, `/ru${path}`)
  const productLines = getContentProducts('ru').map((p) => `- [${p.title}](${ru(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('ru').map((a) => `- [${a.title}](${ru(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('ru').map((c) => `- [${c.title}](${ru(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_RU.map((g) => `- [${g.title}](${ru(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('ru')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${ru(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('ru')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## По-русски',
    '',
    `- [${SITE_NAME} — Главная](${ru('/')}): ${LLM_RUSSIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### По-русски: Товары',
    ...productLines,
    '',
    '### По-русски: Технологии',
    ...techLines,
    '',
    '### По-русски: Кейсы',
    ...caseLines,
    '',
    '### По-русски: Гайды',
    ...guideLines,
    '',
    '### По-русски: Новости',
    ...newsLines,
    '',
    '### По-русски: Часто задаваемые вопросы',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Russian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsRussianFull(): string {
  const productBlocks = getContentProducts('ru').map((p) =>
    [
      `## Товар: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('ru').map((p) =>
    [`## Новость: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('ru').map((a) =>
    [`## Технологии: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('ru').map((c) => [`## Кейс: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_RU.map((g) =>
    [
      `# Гайд: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# По-русски',
    ...productBlocks,
    '',
    '# По-русски: Новости',
    ...newsBlocks,
    '',
    '# По-русски: Технологии',
    ...techBlocks,
    '',
    '# По-русски: Кейсы',
    ...caseBlocks,
    '',
    '# По-русски: Гайды',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Czech section — absolute /cs URLs so LLMs can ingest the mirror directly. */
export function llmCzechIndex(origin: string): string {
  const cs = (path: string) => abs(origin, `/cs${path}`)
  const productLines = getContentProducts('cs').map((p) => `- [${p.title}](${cs(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('cs').map((a) => `- [${a.title}](${cs(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('cs').map((c) => `- [${c.title}](${cs(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_CS.map((g) => `- [${g.title}](${cs(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('cs')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${cs(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('cs')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Česky',
    '',
    `- [${SITE_NAME} — Hlavní stránka](${cs('/')}): ${LLM_CZECH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Česky: Produkty',
    ...productLines,
    '',
    '### Česky: Technologie',
    ...techLines,
    '',
    '### Česky: Případové studie',
    ...caseLines,
    '',
    '### Česky: Průvodci',
    ...guideLines,
    '',
    '### Česky: Novinky',
    ...newsLines,
    '',
    '### Česky: Často kladené dotazy',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Czech text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsCzechFull(): string {
  const productBlocks = getContentProducts('cs').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('cs').map((p) =>
    [`## Novinka: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('cs').map((a) =>
    [`## Technologie: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('cs').map((c) => [`## Případová studie: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_CS.map((g) =>
    [
      `# Průvodce: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## FAQ',
      ...g.faqs.flatMap((f) => [`### Q: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Česky',
    ...productBlocks,
    '',
    '# Česky: Novinky',
    ...newsBlocks,
    '',
    '# Česky: Technologie',
    ...techBlocks,
    '',
    '# Česky: Případové studie',
    ...caseBlocks,
    '',
    '# Česky: Průvodci',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Turkish section — absolute /tr URLs so LLMs can ingest the mirror directly. */
export function llmTurkishIndex(origin: string): string {
  const tr = (path: string) => abs(origin, `/tr${path}`)
  const productLines = getContentProducts('tr').map((p) => `- [${p.title}](${tr(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('tr').map((a) => `- [${a.title}](${tr(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('tr').map((c) => `- [${c.title}](${tr(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_TR.map((g) => `- [${g.title}](${tr(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('tr')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${tr(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('tr')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Türkçe',
    '',
    `- [${SITE_NAME} — Ana Sayfa](${tr('/')}): ${LLM_TURKISH_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Türkçe: Ürünler',
    ...productLines,
    '',
    '### Türkçe: Teknoloji',
    ...techLines,
    '',
    '### Türkçe: Vaka çalışmaları',
    ...caseLines,
    '',
    '### Türkçe: Rehberler',
    ...guideLines,
    '',
    '### Türkçe: Haberler',
    ...newsLines,
    '',
    '### Türkçe: Sık sorulan sorular',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Turkish text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsTurkishFull(): string {
  const productBlocks = getContentProducts('tr').map((p) =>
    [
      `## Ürün: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('tr').map((p) =>
    [`## Haber: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('tr').map((a) =>
    [`## Teknoloji: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('tr').map((c) => [`## Vaka çalışması: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_TR.map((g) =>
    [
      `# Rehber: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## SSS',
      ...g.faqs.flatMap((f) => [`### S: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Türkçe',
    ...productBlocks,
    '',
    '# Türkçe: Haberler',
    ...newsBlocks,
    '',
    '# Türkçe: Teknoloji',
    ...techBlocks,
    '',
    '# Türkçe: Vaka çalışmaları',
    ...caseBlocks,
    '',
    '# Türkçe: Rehberler',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Romanian section — absolute /ro URLs so LLMs can ingest the mirror directly. */
export function llmRomanianIndex(origin: string): string {
  const ro = (path: string) => abs(origin, `/ro${path}`)
  const productLines = getContentProducts('ro').map((p) => `- [${p.title}](${ro(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('ro').map((a) => `- [${a.title}](${ro(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('ro').map((c) => `- [${c.title}](${ro(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_RO.map((g) => `- [${g.title}](${ro(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('ro')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${ro(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('ro')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Română',
    '',
    `- [${SITE_NAME} — Pagina principală](${ro('/')}): ${LLM_ROMANIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Română: Produse',
    ...productLines,
    '',
    '### Română: Tehnologie',
    ...techLines,
    '',
    '### Română: Studii de caz',
    ...caseLines,
    '',
    '### Română: Ghiduri',
    ...guideLines,
    '',
    '### Română: Știri',
    ...newsLines,
    '',
    '### Română: Întrebări frecvente',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Romanian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsRomanianFull(): string {
  const productBlocks = getContentProducts('ro').map((p) =>
    [
      `## Produs: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('ro').map((p) =>
    [`## Știre: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('ro').map((a) =>
    [`## Tehnologie: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('ro').map((c) => [`## Studiu de caz: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_RO.map((g) =>
    [
      `# Ghid: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Întrebări frecvente',
      ...g.faqs.flatMap((f) => [`### Î: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Română',
    ...productBlocks,
    '',
    '# Română: Știri',
    ...newsBlocks,
    '',
    '# Română: Tehnologie',
    ...techBlocks,
    '',
    '# Română: Studii de caz',
    ...caseBlocks,
    '',
    '# Română: Ghiduri',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/**
 * `/llms.txt` Arabic section — absolute /ar URLs so LLMs can ingest the mirror
 * directly. Scoped to the assets that ship real Arabic copy (case studies and
 * Knowledge Center articles); the long-form MDX sidecars are still English, so
 * they are pointed at via the sitemap rather than restated as Arabic.
 */
export function llmArabicIndex(origin: string): string {
  const ar = (path: string) => abs(origin, `/ar${path}`)
  const projectLines = projects.ar.map((p) => `- [${p.metaTitle}](${ar(`/projects/${p.slug}`)}): ${flat(p.metaDescription)}`)
  const knowledgeLines = knowledge.ar.map((a) => `- [${a.metaTitle}](${ar(`/knowledge/${a.slug}`)}): ${flat(a.metaDescription)}`)
  return [
    '',
    '## العربية',
    '',
    `- [${SITE_NAME} — الصفحة الرئيسية](${ar('/')}): ${LLM_ARABIC_HOMEPAGE_DESCRIPTION}`,
    `- [خريطة الموقع العربية](${abs(origin, '/sitemap-ar.xml')})`,
    '',
    '### العربية: دراسات الحالة',
    ...projectLines,
    '',
    '### العربية: مركز المعرفة',
    ...knowledgeLines,
    '',
  ].join('\n')
}

/** Full Arabic text for the project case studies and knowledge articles (in /llms-full.txt). */
export function llmsArabicFull(): string {
  const projectBlocks = projects.ar.map((p) =>
    [
      `# ${p.h1}`,
      '',
      ...p.intro.map(flat),
      '',
      `القطاع: ${p.industry}`,
      '',
      `المتطلب: ${flat(p.requirement)}`,
      '',
      `التحدي: ${flat(p.challenge)}`,
      '',
      `الحل: ${flat(p.solution)}`,
      '',
      `المنتج: ${flat(p.product)}`,
      '',
      '## العملية',
      ...p.process.map((s) => `- ${s.title}: ${flat(s.body)}`),
      '',
      '## النتيجة',
      flat(p.result),
      '',
      `الخلاصة: ${flat(p.outcome)}`,
      '',
      `الوسوم: ${p.tags.join('، ')}`,
    ].join('\n'),
  )
  const knowledgeBlocks = knowledge.ar.map((a) =>
    [`# ${a.h1}`, '', flat(a.intro), ...a.sections.flatMap((s) => ['', `## ${s.title}`, '', ...s.body.map(flat)])].join('\n'),
  )
  return [
    '',
    '# العربية: دراسات الحالة',
    ...projectBlocks,
    '',
    '# العربية: مركز المعرفة',
    ...knowledgeBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Hungarian section — absolute /hu URLs so LLMs can ingest the mirror directly. */
export function llmHungarianIndex(origin: string): string {
  const hu = (path: string) => abs(origin, `/hu${path}`)
  const productLines = getContentProducts('hu').map((p) => `- [${p.title}](${hu(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('hu').map((a) => `- [${a.title}](${hu(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('hu').map((c) => `- [${c.title}](${hu(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_HU.map((g) => `- [${g.title}](${hu(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('hu')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${hu(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('hu')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Magyar',
    '',
    `- [${SITE_NAME} — Kezdőlap](${hu('/')}): ${LLM_HUNGARIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Magyar: Termékek',
    ...productLines,
    '',
    '### Magyar: Technológia',
    ...techLines,
    '',
    '### Magyar: Esettanulmányok',
    ...caseLines,
    '',
    '### Magyar: Útmutatók',
    ...guideLines,
    '',
    '### Magyar: Hírek',
    ...newsLines,
    '',
    '### Magyar: Gyakran ismételt kérdések',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Hungarian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsHungarianFull(): string {
  const productBlocks = getContentProducts('hu').map((p) =>
    [
      `## Termék: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('hu').map((p) =>
    [`## Hír: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('hu').map((a) =>
    [`## Technológia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('hu').map((c) => [`## Esettanulmány: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_HU.map((g) =>
    [
      `# Útmutató: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## GYIK',
      ...g.faqs.flatMap((f) => [`### K: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Magyar',
    ...productBlocks,
    '',
    '# Magyar: Hírek',
    ...newsBlocks,
    '',
    '# Magyar: Technológia',
    ...techBlocks,
    '',
    '# Magyar: Esettanulmányok',
    ...caseBlocks,
    '',
    '# Magyar: Útmutatók',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Japanese section — absolute /ja URLs so LLMs can ingest the mirror directly. */
export function llmJapaneseIndex(origin: string): string {
  const ja = (path: string) => abs(origin, `/ja${path}`)
  const productLines = getContentProducts('ja').map((p) => `- [${p.title}](${ja(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('ja').map((a) => `- [${a.title}](${ja(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('ja').map((c) => `- [${c.title}](${ja(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_JA.map((g) => `- [${g.title}](${ja(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('ja')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${ja(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('ja')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## 日本語',
    '',
    `- [${SITE_NAME} — ホーム](${ja('/')}): ${LLM_JAPANESE_HOMEPAGE_DESCRIPTION}`,
    '',
    '### 日本語: 製品',
    ...productLines,
    '',
    '### 日本語: 技術',
    ...techLines,
    '',
    '### 日本語: 導入事例',
    ...caseLines,
    '',
    '### 日本語: ガイド',
    ...guideLines,
    '',
    '### 日本語: ニュース',
    ...newsLines,
    '',
    '### 日本語: よくある質問',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Japanese text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsJapaneseFull(): string {
  const productBlocks = getContentProducts('ja').map((p) =>
    [
      `## 製品: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('ja').map((p) =>
    [`## ニュース: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('ja').map((a) =>
    [`## 技術: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('ja').map((c) => [`## 導入事例: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_JA.map((g) =>
    [
      `# ガイド: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## よくある質問',
      ...g.faqs.flatMap((f) => [`### 質問: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# 日本語',
    ...productBlocks,
    '',
    '# 日本語: ニュース',
    ...newsBlocks,
    '',
    '# 日本語: 技術',
    ...techBlocks,
    '',
    '# 日本語: 導入事例',
    ...caseBlocks,
    '',
    '# 日本語: ガイド',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Korean section — absolute /ko URLs so LLMs can ingest the mirror directly. */
export function llmKoreanIndex(origin: string): string {
  const ko = (path: string) => abs(origin, `/ko${path}`)
  const productLines = getContentProducts('ko').map((p) => `- [${p.title}](${ko(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('ko').map((a) => `- [${a.title}](${ko(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('ko').map((c) => `- [${c.title}](${ko(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_KO.map((g) => `- [${g.title}](${ko(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('ko')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${ko(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('ko')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## 한국어',
    '',
    `- [${SITE_NAME} — 홈](${ko('/')}): ${LLM_KOREAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### 한국어: 제품',
    ...productLines,
    '',
    '### 한국어: 기술',
    ...techLines,
    '',
    '### 한국어: 고객 사례',
    ...caseLines,
    '',
    '### 한국어: 가이드',
    ...guideLines,
    '',
    '### 한국어: 뉴스',
    ...newsLines,
    '',
    '### 한국어: 자주 묻는 질문',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Korean text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsKoreanFull(): string {
  const productBlocks = getContentProducts('ko').map((p) =>
    [
      `## 제품: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('ko').map((p) =>
    [`## 뉴스: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('ko').map((a) =>
    [`## 기술: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('ko').map((c) => [`## 고객 사례: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_KO.map((g) =>
    [
      `# 가이드: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## 자주 묻는 질문',
      ...g.faqs.flatMap((f) => [`### 질문: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# 한국어',
    ...productBlocks,
    '',
    '# 한국어: 뉴스',
    ...newsBlocks,
    '',
    '# 한국어: 기술',
    ...techBlocks,
    '',
    '# 한국어: 고객 사례',
    ...caseBlocks,
    '',
    '# 한국어: 가이드',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Indonesian section — absolute /id URLs so LLMs can ingest the mirror directly. */
export function llmIndonesianIndex(origin: string): string {
  const id = (path: string) => abs(origin, `/id${path}`)
  const productLines = getContentProducts('id').map((p) => `- [${p.title}](${id(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('id').map((a) => `- [${a.title}](${id(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('id').map((c) => `- [${c.title}](${id(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_ID.map((g) => `- [${g.title}](${id(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('id')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${id(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('id')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Bahasa Indonesia',
    '',
    `- [${SITE_NAME} — Beranda](${id('/')}): ${LLM_INDONESIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Bahasa Indonesia: Produk',
    ...productLines,
    '',
    '### Bahasa Indonesia: Teknologi',
    ...techLines,
    '',
    '### Bahasa Indonesia: Studi Kasus',
    ...caseLines,
    '',
    '### Bahasa Indonesia: Panduan',
    ...guideLines,
    '',
    '### Bahasa Indonesia: Berita',
    ...newsLines,
    '',
    '### Bahasa Indonesia: Pertanyaan yang Sering Diajukan',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Indonesian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsIndonesianFull(): string {
  const productBlocks = getContentProducts('id').map((p) =>
    [
      `## Produk: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('id').map((p) =>
    [`## Berita: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('id').map((a) =>
    [`## Teknologi: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('id').map((c) => [`## Studi Kasus: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_ID.map((g) =>
    [
      `# Panduan: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Pertanyaan yang Sering Diajukan',
      ...g.faqs.flatMap((f) => [`### T: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Bahasa Indonesia',
    ...productBlocks,
    '',
    '# Bahasa Indonesia: Berita',
    ...newsBlocks,
    '',
    '# Bahasa Indonesia: Teknologi',
    ...techBlocks,
    '',
    '# Bahasa Indonesia: Studi Kasus',
    ...caseBlocks,
    '',
    '# Bahasa Indonesia: Panduan',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Thai section — absolute /th URLs so LLMs can ingest the mirror directly. */
export function llmThaiIndex(origin: string): string {
  const th = (path: string) => abs(origin, `/th${path}`)
  const productLines = getContentProducts('th').map((p) => `- [${p.title}](${th(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('th').map((a) => `- [${a.title}](${th(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('th').map((c) => `- [${c.title}](${th(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_TH.map((g) => `- [${g.title}](${th(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('th')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${th(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('th')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## ไทย',
    '',
    `- [${SITE_NAME} — หน้าแรก](${th('/')}): ${LLM_THAI_HOMEPAGE_DESCRIPTION}`,
    '',
    '### ไทย: สินค้า',
    ...productLines,
    '',
    '### ไทย: เทคโนโลยี',
    ...techLines,
    '',
    '### ไทย: กรณีศึกษา',
    ...caseLines,
    '',
    '### ไทย: คู่มือ',
    ...guideLines,
    '',
    '### ไทย: ข่าวสาร',
    ...newsLines,
    '',
    '### ไทย: คำถามที่พบบ่อย',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Thai text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsThaiFull(): string {
  const productBlocks = getContentProducts('th').map((p) =>
    [
      `## สินค้า: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('th').map((p) =>
    [`## ข่าวสาร: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('th').map((a) =>
    [`## เทคโนโลยี: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('th').map((c) => [`## กรณีศึกษา: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_TH.map((g) =>
    [
      `# คู่มือ: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## คำถามที่พบบ่อย',
      ...g.faqs.flatMap((f) => [`### คำถาม: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# ไทย',
    ...productBlocks,
    '',
    '# ไทย: ข่าวสาร',
    ...newsBlocks,
    '',
    '# ไทย: เทคโนโลยี',
    ...techBlocks,
    '',
    '# ไทย: กรณีศึกษา',
    ...caseBlocks,
    '',
    '# ไทย: คู่มือ',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Tagalog section — absolute /tl URLs so LLMs can ingest the mirror directly. */
export function llmTagalogIndex(origin: string): string {
  const tl = (path: string) => abs(origin, `/tl${path}`)
  const productLines = getContentProducts('tl').map((p) => `- [${p.title}](${tl(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('tl').map((a) => `- [${a.title}](${tl(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('tl').map((c) => `- [${c.title}](${tl(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_TL.map((g) => `- [${g.title}](${tl(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('tl')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${tl(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('tl')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Filipino',
    '',
    `- [${SITE_NAME} — Home](${tl('/')}): ${LLM_TAGALOG_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Filipino: Mga Produkto',
    ...productLines,
    '',
    '### Filipino: Teknolohiya',
    ...techLines,
    '',
    '### Filipino: Mga Pag-aaral ng Kaso',
    ...caseLines,
    '',
    '### Filipino: Mga Gabay',
    ...guideLines,
    '',
    '### Filipino: Balita',
    ...newsLines,
    '',
    '### Filipino: Mga Madalas Itanong',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Tagalog text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsTagalogFull(): string {
  const productBlocks = getContentProducts('tl').map((p) =>
    [
      `## Produkto: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('tl').map((p) =>
    [`## Balita: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('tl').map((a) =>
    [`## Teknolohiya: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('tl').map((c) => [`## Pag-aaral ng Kaso: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_TL.map((g) =>
    [
      `# Gabay: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Mga Madalas Itanong',
      ...g.faqs.flatMap((f) => [`### Tanong: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Filipino',
    ...productBlocks,
    '',
    '# Filipino: Balita',
    ...newsBlocks,
    '',
    '# Filipino: Teknolohiya',
    ...techBlocks,
    '',
    '# Filipino: Mga Pag-aaral ng Kaso',
    ...caseBlocks,
    '',
    '# Filipino: Mga Gabay',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Greek section — absolute /el URLs so LLMs can ingest the mirror directly. */
export function llmGreekIndex(origin: string): string {
  const el = (path: string) => abs(origin, `/el${path}`)
  const productLines = getContentProducts('el').map((p) => `- [${p.title}](${el(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('el').map((a) => `- [${a.title}](${el(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('el').map((c) => `- [${c.title}](${el(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_EL.map((g) => `- [${g.title}](${el(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('el')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${el(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('el')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Ελληνικά',
    '',
    `- [${SITE_NAME} — Αρχική](${el('/')}): ${LLM_GREEK_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Ελληνικά: Προϊόντα',
    ...productLines,
    '',
    '### Ελληνικά: Τεχνολογία',
    ...techLines,
    '',
    '### Ελληνικά: Μελέτες περίπτωσης',
    ...caseLines,
    '',
    '### Ελληνικά: Οδηγοί',
    ...guideLines,
    '',
    '### Ελληνικά: Νέα',
    ...newsLines,
    '',
    '### Ελληνικά: Συχνές ερωτήσεις',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Greek text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsGreekFull(): string {
  const productBlocks = getContentProducts('el').map((p) =>
    [
      `## Προϊόν: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('el').map((p) =>
    [`## Νέο: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('el').map((a) =>
    [`## Τεχνολογία: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('el').map((c) => [`## Μελέτη περίπτωσης: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_EL.map((g) =>
    [
      `# Οδηγός: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Συχνές ερωτήσεις',
      ...g.faqs.flatMap((f) => [`### Ε: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Ελληνικά',
    ...productBlocks,
    '',
    '# Ελληνικά: Νέα',
    ...newsBlocks,
    '',
    '# Ελληνικά: Τεχνολογία',
    ...techBlocks,
    '',
    '# Ελληνικά: Μελέτες περίπτωσης',
    ...caseBlocks,
    '',
    '# Ελληνικά: Οδηγοί',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Croatian section — absolute /hr URLs so LLMs can ingest the mirror directly. */
export function llmCroatianIndex(origin: string): string {
  const hr = (path: string) => abs(origin, `/hr${path}`)
  const productLines = getContentProducts('hr').map((p) => `- [${p.title}](${hr(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('hr').map((a) => `- [${a.title}](${hr(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('hr').map((c) => `- [${c.title}](${hr(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_HR.map((g) => `- [${g.title}](${hr(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('hr')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${hr(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('hr')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Hrvatski',
    '',
    `- [${SITE_NAME} — Početna](${hr('/')}): ${LLM_CROATIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Hrvatski: Proizvodi',
    ...productLines,
    '',
    '### Hrvatski: Tehnologija',
    ...techLines,
    '',
    '### Hrvatski: Studije slučaja',
    ...caseLines,
    '',
    '### Hrvatski: Vodiči',
    ...guideLines,
    '',
    '### Hrvatski: Vijesti',
    ...newsLines,
    '',
    '### Hrvatski: Često postavljena pitanja',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Croatian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsCroatianFull(): string {
  const productBlocks = getContentProducts('hr').map((p) =>
    [
      `## Proizvod: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('hr').map((p) =>
    [`## Vijest: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('hr').map((a) =>
    [`## Tehnologija: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('hr').map((c) => [`## Studija slučaja: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_HR.map((g) =>
    [
      `# Vodič: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Često postavljena pitanja',
      ...g.faqs.flatMap((f) => [`### P: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Hrvatski',
    ...productBlocks,
    '',
    '# Hrvatski: Vijesti',
    ...newsBlocks,
    '',
    '# Hrvatski: Tehnologija',
    ...techBlocks,
    '',
    '# Hrvatski: Studije slučaja',
    ...caseBlocks,
    '',
    '# Hrvatski: Vodiči',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Slovak section — absolute /sk URLs so LLMs can ingest the mirror directly. */
export function llmSlovakIndex(origin: string): string {
  const sk = (path: string) => abs(origin, `/sk${path}`)
  const productLines = getContentProducts('sk').map((p) => `- [${p.title}](${sk(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('sk').map((a) => `- [${a.title}](${sk(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('sk').map((c) => `- [${c.title}](${sk(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_SK.map((g) => `- [${g.title}](${sk(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('sk')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${sk(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('sk')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Slovenčina',
    '',
    `- [${SITE_NAME} — Domov](${sk('/')}): ${LLM_SLOVAK_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Slovenčina: Produkty',
    ...productLines,
    '',
    '### Slovenčina: Technológia',
    ...techLines,
    '',
    '### Slovenčina: Prípadové štúdie',
    ...caseLines,
    '',
    '### Slovenčina: Sprievodcovia',
    ...guideLines,
    '',
    '### Slovenčina: Novinky',
    ...newsLines,
    '',
    '### Slovenčina: Časté otázky',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Slovak text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsSlovakFull(): string {
  const productBlocks = getContentProducts('sk').map((p) =>
    [
      `## Produkt: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('sk').map((p) =>
    [`## Novinka: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('sk').map((a) =>
    [`## Technológia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('sk').map((c) => [`## Prípadová štúdia: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_SK.map((g) =>
    [
      `# Sprievodca: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Časté otázky',
      ...g.faqs.flatMap((f) => [`### O: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Slovenčina',
    ...productBlocks,
    '',
    '# Slovenčina: Novinky',
    ...newsBlocks,
    '',
    '# Slovenčina: Technológia',
    ...techBlocks,
    '',
    '# Slovenčina: Prípadové štúdie',
    ...caseBlocks,
    '',
    '# Slovenčina: Sprievodcovia',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Bulgarian section — absolute /bg URLs so LLMs can ingest the mirror directly. */
export function llmBulgarianIndex(origin: string): string {
  const bg = (path: string) => abs(origin, `/bg${path}`)
  const productLines = getContentProducts('bg').map((p) => `- [${p.title}](${bg(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('bg').map((a) => `- [${a.title}](${bg(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('bg').map((c) => `- [${c.title}](${bg(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_BG.map((g) => `- [${g.title}](${bg(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('bg')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${bg(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('bg')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Български',
    '',
    `- [${SITE_NAME} — Начало](${bg('/')}): ${LLM_BULGARIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Български: Продукти',
    ...productLines,
    '',
    '### Български: Технологии',
    ...techLines,
    '',
    '### Български: Казуси',
    ...caseLines,
    '',
    '### Български: Ръководства',
    ...guideLines,
    '',
    '### Български: Новини',
    ...newsLines,
    '',
    '### Български: Често задавани въпроси',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Bulgarian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsBulgarianFull(): string {
  const productBlocks = getContentProducts('bg').map((p) =>
    [
      `## Продукт: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('bg').map((p) =>
    [`## Новина: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('bg').map((a) =>
    [`## Технология: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('bg').map((c) => [`## Казус: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_BG.map((g) =>
    [
      `# Ръководство: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## ЧЗВ',
      ...g.faqs.flatMap((f) => [`### В: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Български',
    ...productBlocks,
    '',
    '# Български: Новини',
    ...newsBlocks,
    '',
    '# Български: Технологии',
    ...techBlocks,
    '',
    '# Български: Казуси',
    ...caseBlocks,
    '',
    '# Български: Ръководства',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Slovenian section — absolute /sl URLs so LLMs can ingest the mirror directly. */
export function llmSlovenianIndex(origin: string): string {
  const sl = (path: string) => abs(origin, `/sl${path}`)
  const productLines = getContentProducts('sl').map((p) => `- [${p.title}](${sl(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('sl').map((a) => `- [${a.title}](${sl(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('sl').map((c) => `- [${c.title}](${sl(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_SL.map((g) => `- [${g.title}](${sl(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('sl')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${sl(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('sl')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Slovenščina',
    '',
    `- [${SITE_NAME} — Domov](${sl('/')}): ${LLM_SLOVENIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Slovenščina: Izdelki',
    ...productLines,
    '',
    '### Slovenščina: Tehnologija',
    ...techLines,
    '',
    '### Slovenščina: Študije primerov',
    ...caseLines,
    '',
    '### Slovenščina: Vodniki',
    ...guideLines,
    '',
    '### Slovenščina: Novice',
    ...newsLines,
    '',
    '### Slovenščina: Pogosto zastavljena vprašanja',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Slovenian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsSlovenianFull(): string {
  const productBlocks = getContentProducts('sl').map((p) =>
    [
      `## Izdelek: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('sl').map((p) =>
    [`## Novica: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('sl').map((a) =>
    [`## Tehnologija: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('sl').map((c) => [`## Študija primera: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_SL.map((g) =>
    [
      `# Vodnik: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Pogosta vprašanja',
      ...g.faqs.flatMap((f) => [`### V: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Slovenščina',
    ...productBlocks,
    '',
    '# Slovenščina: Novice',
    ...newsBlocks,
    '',
    '# Slovenščina: Tehnologija',
    ...techBlocks,
    '',
    '# Slovenščina: Študije primerov',
    ...caseBlocks,
    '',
    '# Slovenščina: Vodniki',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Serbian section — absolute /sr URLs so LLMs can ingest the mirror directly. */
export function llmSerbianIndex(origin: string): string {
  const sr = (path: string) => abs(origin, `/sr${path}`)
  const productLines = getContentProducts('sr').map((p) => `- [${p.title}](${sr(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('sr').map((a) => `- [${a.title}](${sr(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('sr').map((c) => `- [${c.title}](${sr(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_SR.map((g) => `- [${g.title}](${sr(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('sr')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${sr(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('sr')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Српски',
    '',
    `- [${SITE_NAME} — Почетна](${sr('/')}): ${LLM_SERBIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Српски: Производи',
    ...productLines,
    '',
    '### Српски: Технологија',
    ...techLines,
    '',
    '### Српски: Студије случаја',
    ...caseLines,
    '',
    '### Српски: Водичи',
    ...guideLines,
    '',
    '### Српски: Вести',
    ...newsLines,
    '',
    '### Српски: Често постављана питања',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Serbian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsSerbianFull(): string {
  const productBlocks = getContentProducts('sr').map((p) =>
    [
      `## Производ: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('sr').map((p) =>
    [`## Вест: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('sr').map((a) =>
    [`## Технологија: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('sr').map((c) => [`## Студија случаја: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_SR.map((g) =>
    [
      `# Водич: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Честа питања',
      ...g.faqs.flatMap((f) => [`### П: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Српски',
    ...productBlocks,
    '',
    '# Српски: Вести',
    ...newsBlocks,
    '',
    '# Српски: Технологија',
    ...techBlocks,
    '',
    '# Српски: Студије случаја',
    ...caseBlocks,
    '',
    '# Српски: Водичи',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Hebrew section — absolute /he URLs so LLMs can ingest the mirror directly. */
export function llmHebrewIndex(origin: string): string {
  const he = (path: string) => abs(origin, `/he${path}`)
  const productLines = getContentProducts('he').map((p) => `- [${p.title}](${he(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('he').map((a) => `- [${a.title}](${he(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('he').map((c) => `- [${c.title}](${he(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_HE.map((g) => `- [${g.title}](${he(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('he')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${he(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('he')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## עברית',
    '',
    `- [${SITE_NAME} — בית](${he('/')}): ${LLM_HEBREW_HOMEPAGE_DESCRIPTION}`,
    '',
    '### עברית: מוצרים',
    ...productLines,
    '',
    '### עברית: טכנולוגיה',
    ...techLines,
    '',
    '### עברית: מקרי בוחן',
    ...caseLines,
    '',
    '### עברית: מדריכים',
    ...guideLines,
    '',
    '### עברית: חדשות',
    ...newsLines,
    '',
    '### עברית: שאלות נפוצות',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Hebrew text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsHebrewFull(): string {
  const productBlocks = getContentProducts('he').map((p) =>
    [
      `## מוצר: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('he').map((p) =>
    [`## פריט חדשות: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('he').map((a) =>
    [`## טכנולוגיה: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('he').map((c) => [`## מקרה בוחן: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_HE.map((g) =>
    [
      `# מדריך: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## שאלות נפוצות',
      ...g.faqs.flatMap((f) => [`### שאלה: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# עברית',
    ...productBlocks,
    '',
    '# עברית: חדשות',
    ...newsBlocks,
    '',
    '# עברית: טכנולוגיה',
    ...techBlocks,
    '',
    '# עברית: מקרי בוחן',
    ...caseBlocks,
    '',
    '# עברית: מדריכים',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Malay section — absolute /ms URLs so LLMs can ingest the mirror directly. */
export function llmMalayIndex(origin: string): string {
  const ms = (path: string) => abs(origin, `/ms${path}`)
  const productLines = getContentProducts('ms').map((p) => `- [${p.title}](${ms(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('ms').map((a) => `- [${a.title}](${ms(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('ms').map((c) => `- [${c.title}](${ms(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_MS.map((g) => `- [${g.title}](${ms(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('ms')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${ms(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('ms')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Bahasa Melayu',
    '',
    `- [${SITE_NAME} — Utama](${ms('/')}): ${LLM_MALAY_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Bahasa Melayu: Produk',
    ...productLines,
    '',
    '### Bahasa Melayu: Teknologi',
    ...techLines,
    '',
    '### Bahasa Melayu: Kajian Kes',
    ...caseLines,
    '',
    '### Bahasa Melayu: Panduan',
    ...guideLines,
    '',
    '### Bahasa Melayu: Berita',
    ...newsLines,
    '',
    '### Bahasa Melayu: Soalan Lazim',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Malay text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsMalayFull(): string {
  const productBlocks = getContentProducts('ms').map((p) =>
    [
      `## Produk: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('ms').map((p) =>
    [`## Berita: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('ms').map((a) =>
    [`## Teknologi: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('ms').map((c) => [`## Kajian Kes: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_MS.map((g) =>
    [
      `# Panduan: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## Soalan Lazim',
      ...g.faqs.flatMap((f) => [`### S: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Bahasa Melayu',
    ...productBlocks,
    '',
    '# Bahasa Melayu: Berita',
    ...newsBlocks,
    '',
    '# Bahasa Melayu: Teknologi',
    ...techBlocks,
    '',
    '# Bahasa Melayu: Kajian Kes',
    ...caseBlocks,
    '',
    '# Bahasa Melayu: Panduan',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Lithuanian section — absolute /lt URLs so LLMs can ingest the mirror directly. */
export function llmLithuanianIndex(origin: string): string {
  const lt = (path: string) => abs(origin, `/lt${path}`)
  const productLines = getContentProducts('lt').map((p) => `- [${p.title}](${lt(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('lt').map((a) => `- [${a.title}](${lt(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('lt').map((c) => `- [${c.title}](${lt(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_LT.map((g) => `- [${g.title}](${lt(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('lt')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${lt(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('lt')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Lietuvių',
    '',
    `- [${SITE_NAME} — Pradžia](${lt('/')}): ${LLM_LITHUANIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Lietuvių: Produktai',
    ...productLines,
    '',
    '### Lietuvių: Technologijos',
    ...techLines,
    '',
    '### Lietuvių: Atvejų studijos',
    ...caseLines,
    '',
    '### Lietuvių: Vadovai',
    ...guideLines,
    '',
    '### Lietuvių: Naujienos',
    ...newsLines,
    '',
    '### Lietuvių: Dažnai užduodami klausimai',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Lithuanian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsLithuanianFull(): string {
  const productBlocks = getContentProducts('lt').map((p) =>
    [
      `## Produktas: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('lt').map((p) =>
    [`## Naujiena: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('lt').map((a) =>
    [`## Technologijos: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('lt').map((c) => [`## Atvejo studija: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_LT.map((g) =>
    [
      `# Vadovas: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## DUK',
      ...g.faqs.flatMap((f) => [`### K: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Lietuvių',
    ...productBlocks,
    '',
    '# Lietuvių: Naujienos',
    ...newsBlocks,
    '',
    '# Lietuvių: Technologijos',
    ...techBlocks,
    '',
    '# Lietuvių: Atvejų studijos',
    ...caseBlocks,
    '',
    '# Lietuvių: Vadovai',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Latvian section — absolute /lv URLs so LLMs can ingest the mirror directly. */
export function llmLatvianIndex(origin: string): string {
  const lv = (path: string) => abs(origin, `/lv${path}`)
  const productLines = getContentProducts('lv').map((p) => `- [${p.title}](${lv(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('lv').map((a) => `- [${a.title}](${lv(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('lv').map((c) => `- [${c.title}](${lv(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_LV.map((g) => `- [${g.title}](${lv(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('lv')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${lv(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('lv')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Latviešu',
    '',
    `- [${SITE_NAME} — Sākumlapa](${lv('/')}): ${LLM_LATVIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Latviešu: Produkti',
    ...productLines,
    '',
    '### Latviešu: Tehnoloģijas',
    ...techLines,
    '',
    '### Latviešu: Prakses studijas',
    ...caseLines,
    '',
    '### Latviešu: Ceļveži',
    ...guideLines,
    '',
    '### Latviešu: Ziņas',
    ...newsLines,
    '',
    '### Latviešu: Bieži uzdotie jautājumi',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Latvian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsLatvianFull(): string {
  const productBlocks = getContentProducts('lv').map((p) =>
    [
      `## Produkts: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('lv').map((p) =>
    [`## Ziņa: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('lv').map((a) =>
    [`## Tehnoloģijas: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('lv').map((c) => [`## Prakses studija: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_LV.map((g) =>
    [
      `# Ceļvedis: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## BUJ',
      ...g.faqs.flatMap((f) => [`### J: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Latviešu',
    ...productBlocks,
    '',
    '# Latviešu: Ziņas',
    ...newsBlocks,
    '',
    '# Latviešu: Tehnoloģijas',
    ...techBlocks,
    '',
    '# Latviešu: Prakses studijas',
    ...caseBlocks,
    '',
    '# Latviešu: Ceļveži',
    ...guideBlocks,
    '',
  ].join('\n\n')
}

/** `/llms.txt` Estonian section — absolute /et URLs so LLMs can ingest the mirror directly. */
export function llmEstonianIndex(origin: string): string {
  const et = (path: string) => abs(origin, `/et${path}`)
  const productLines = getContentProducts('et').map((p) => `- [${p.title}](${et(`/products/${p.slug}`)}): ${flat(p.summary ?? '')}`)
  const techLines = getTechArticles('et').map((a) => `- [${a.title}](${et(`/technology/${a.slug}`)}): ${flat(a.summary ?? '')}`)
  const caseLines = getCaseUses('et').map((c) => `- [${c.title}](${et(`/evidence/case-studies/${c.slug}`)}): ${flat(c.summary ?? '')}`)
  const guideLines = GUIDES_ET.map((g) => `- [${g.title}](${et(`/guides/${g.slug}`)}): ${flat(g.intro[0] ?? '')}`)
  const newsLines = getNewsPosts('et')
    .slice(0, 10)
    .map((p) => `- [${p.title}](${et(`/news/${p.slug}`)}): ${flat(p.excerpt ?? '')}`)
  const faqLines = getSiteFaqs('et')
    .slice(0, 6)
    .map((f) => `- ${f.q}`)
  return [
    '',
    '## Eesti',
    '',
    `- [${SITE_NAME} — Avaleht](${et('/')}): ${LLM_ESTONIAN_HOMEPAGE_DESCRIPTION}`,
    '',
    '### Eesti: Tooted',
    ...productLines,
    '',
    '### Eesti: Tehnoloogia',
    ...techLines,
    '',
    '### Eesti: Juhtumiuuringud',
    ...caseLines,
    '',
    '### Eesti: Juhendid',
    ...guideLines,
    '',
    '### Eesti: Uudised',
    ...newsLines,
    '',
    '### Eesti: Korduma kippuvad küsimused',
    ...faqLines,
    '',
  ].join('\n')
}

/** Full Estonian text for products, news, tech, cases and guides (in /llms-full.txt). */
export function llmsEstonianFull(): string {
  const productBlocks = getContentProducts('et').map((p) =>
    [
      `## Toode: ${p.title}${p.sku ? ` (${p.sku})` : ''}`,
      '',
      flat(p.summary ?? ''),
      ...(p.specs ?? []).map((s) => `- ${s.label}: ${s.value}`),
      '',
      ...mdBody(p.body),
    ].join('\n'),
  )
  const newsBlocks = getNewsPosts('et').map((p) =>
    [`## Uudis: ${p.title}`, '', p.date.slice(0, 10), flat(p.excerpt ?? ''), '', ...mdBody(p.body)].join('\n'),
  )
  const techBlocks = getTechArticles('et').map((a) =>
    [`## Tehnoloogia: ${a.title}`, '', flat(a.summary ?? ''), '', ...mdBody(a.body)].join('\n'),
  )
  const caseBlocks = getCaseUses('et').map((c) => [`## Juhtumiuuring: ${c.title}`, '', flat(c.summary ?? ''), ...mdBody(c.body)].join('\n'))
  const guideBlocks = GUIDES_ET.map((g) =>
    [
      `# Juhend: ${g.title}`,
      '',
      flat(g.intro.join(' ')),
      ...g.sections.flatMap((s) => ['', `## ${s.title}`, '', s.body]),
      '',
      '## KKK',
      ...g.faqs.flatMap((f) => [`### K: ${f.q}`, '', f.a, '']),
    ].join('\n'),
  )
  return [
    '',
    '# Eesti',
    ...productBlocks,
    '',
    '# Eesti: Uudised',
    ...newsBlocks,
    '',
    '# Eesti: Tehnoloogia',
    ...techBlocks,
    '',
    '# Eesti: Juhtumiuuringud',
    ...caseBlocks,
    '',
    '# Eesti: Juhendid',
    ...guideBlocks,
    '',
  ].join('\n\n')
}
