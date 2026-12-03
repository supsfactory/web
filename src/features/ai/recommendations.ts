/**
 * Intent-based sales recommendations for the AI assistant (afarer
 * ai-recommendation-engine parity, adapted to ISUPFactory's B2B buyers).
 *
 * Pure module: matches the buyer's question against a small rule bank and
 * returns the best intents. The ask pipeline feeds them into the LLM prompt
 * so answers proactively point buyers at the right OEM/ODM, private-label or
 * vertical solution pages instead of waiting for a follow-up question.
 */

export interface RecommendationLink {
  label: string
  url: string
}

export interface RecommendationRule {
  intent: string
  /** Lowercase trigger phrases; single ASCII words match on word boundaries. */
  triggers: readonly string[]
  /** One-line sales context injected into the prompt. */
  context: string
  links: readonly RecommendationLink[]
}

export const RECOMMENDATION_RULES: readonly RecommendationRule[] = [
  {
    intent: 'oem',
    triggers: ['oem', 'original equipment', 'contract manufacturing', 'manufacture for me', '代工'],
    context: 'OEM manufacturing: ISUPFactory builds boards to the buyer\'s own design and specs.',
    links: [
      { label: 'Custom SUP manufacturing', url: '/custom-sup-manufacturing' },
      { label: 'How it works', url: '/how-it-works' },
    ],
  },
  {
    intent: 'odm-development',
    triggers: ['odm', 'own design', 'design for me', 'product development', 'develop a board', 'new design', '设计'],
    context: 'ODM product development: ISUPFactory designs the board together with the buyer.',
    links: [
      { label: 'Custom SUP development', url: '/custom-sup-development' },
      { label: 'Custom SUP manufacturing', url: '/custom-sup-manufacturing' },
    ],
  },
  {
    intent: 'private-label',
    triggers: ['private label', 'own brand', 'my brand', 'white label', 'branding', '贴牌'],
    context: 'Private label: boards produced and branded under the buyer\'s own brand.',
    links: [
      { label: 'Private label SUP', url: '/private-label-sup' },
      { label: 'Solutions: private label', url: '/solutions/private-label-sup' },
    ],
  },
  {
    intent: 'moq-pricing',
    triggers: ['moq', 'minimum order', '起订', 'price', 'pricing', 'cost', 'quote', '报价', '多少钱'],
    context: 'MOQ and pricing are project-confirmed — guide the buyer to request a quote.',
    links: [
      { label: 'Custom SUP manufacturing', url: '/custom-sup-manufacturing' },
      { label: 'Contact for a quote', url: '/contact' },
    ],
  },
  {
    intent: 'samples',
    triggers: ['sample', 'prototype', '打样', '样品'],
    context: 'Samples and prototypes are arranged through the contact form.',
    links: [{ label: 'Contact', url: '/contact' }],
  },
  {
    intent: 'certifications',
    triggers: ['ce', 'certification', 'certified', 'iso', 'bsci', 'compliance', 'en standards', '认证'],
    context: 'Certification and compliance capabilities (CE, ISO, BSCI audit) for target markets.',
    links: [
      { label: 'About ISUPFactory', url: '/about/isupfactory-entity' },
      { label: 'How it works', url: '/how-it-works' },
    ],
  },
  {
    intent: 'resorts',
    triggers: ['resort', 'hotel', 'vacation', 'tour', 'rental', '度假区'],
    context: 'Resort buyers: durable fleet boards for hotels, beach resorts and rental operations.',
    links: [
      { label: 'SUP for resorts', url: '/sup-for-resorts' },
      { label: 'Solutions: resort SUP', url: '/solutions/resort-sup' },
    ],
  },
  {
    intent: 'clubs',
    triggers: ['club', 'paddle club', '俱乐部'],
    context: 'Club buyers: boards for paddle clubs and membership programs.',
    links: [
      { label: 'SUP for clubs', url: '/sup-for-clubs' },
      { label: 'Solutions: club SUP', url: '/solutions/club-sup' },
    ],
  },
  {
    intent: 'schools',
    triggers: ['school', 'academy', 'training', '学校'],
    context: 'School buyers: boards for SUP schools, academies and training centers.',
    links: [
      { label: 'Solutions: school SUP', url: '/solutions/school-sup' },
      { label: 'Who we serve', url: '/who-we-serve' },
    ],
  },
  {
    intent: 'startups',
    triggers: ['startup', 'small brand', 'new brand', 'first order', 'launch a brand'],
    context: 'Startup brands: low-barrier entry for first production runs.',
    links: [{ label: 'SUP for startup brands', url: '/sup-startup-brands' }],
  },
  {
    intent: 'customizer',
    triggers: ['customize', 'custom', 'custom board', 'design my own', 'configurator', '定制'],
    context: 'Online board customizer: buyers can configure their own design.',
    links: [{ label: 'Board customizer', url: '/customizer' }],
  },
  {
    intent: 'materials',
    triggers: ['drop stitch', 'pvc', 'material', 'construction', '材料', '工艺'],
    context: 'Construction and materials: drop-stitch cores, PVC layers and laminations.',
    links: [
      { label: 'How it works', url: '/how-it-works' },
      { label: 'Custom SUP development', url: '/custom-sup-development' },
    ],
  },
  {
    intent: 'lead-time',
    triggers: ['lead time', 'delivery time', 'production time', 'how long', '交期', '交货'],
    context: 'Lead times are project-confirmed — guide the buyer to request a quote.',
    links: [
      { label: 'How it works', url: '/how-it-works' },
      { label: 'Contact', url: '/contact' },
    ],
  },
  {
    intent: 'quality',
    triggers: ['quality', 'qc', 'inspection', 'warranty', 'defect', '质检', '质量'],
    context: 'Quality control: in-house QC and inspection processes back every production run.',
    links: [
      { label: 'How it works', url: '/how-it-works' },
      { label: 'About ISUPFactory', url: '/about/isupfactory-entity' },
    ],
  },
]

const WORD_TRIGGER = /^[a-z0-9]+$/

function triggerMatches(lower: string, trigger: string): boolean {
  // Single ASCII words match on word boundaries (so "ce" never fires inside
  // "ocean") and tolerate simple plurals ("resorts" matches "resort").
  if (WORD_TRIGGER.test(trigger)) return new RegExp(`\\b${trigger}(?:s|es)?\\b`).test(lower)
  return lower.includes(trigger)
}

/** Match a question against the rule bank; most-hit intents first, max `limit`. */
export function matchRecommendations(question: string, limit = 2): RecommendationRule[] {
  const lower = question.toLowerCase()
  const scored = RECOMMENDATION_RULES.map((rule, order) => ({ rule, order, hits: rule.triggers.filter((t) => triggerMatches(lower, t)).length }))
    .filter((s) => s.hits > 0)
  scored.sort((a, b) => b.hits - a.hits || a.order - b.order)
  return scored.slice(0, Math.max(0, limit)).map((s) => s.rule)
}
