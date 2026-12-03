/**
 * Knowledge Graph — the entity model behind /knowledge-graph.
 *
 * Nodes are the products, technologies, materials, services, audiences,
 * quality systems and facilities of the factory; relations are the typed
 * edges between them. Every node that has a site page carries its `href`,
 * which must be a path from PUBLIC_PATHS (asserted by
 * knowledge-graph.node.test.ts) so the graph doubles as a localized
 * internal-linking layer.
 *
 * Content is intentionally English-only: the terms are the industry
 * vocabulary B2B buyers search for (drop-stitch, OEM, CE), and the page
 * chrome around the graph is fully localized via the `kg.*` UI dictionary.
 */

export type KnowledgeNodeType =
  | 'service'
  | 'product'
  | 'technology'
  | 'material'
  | 'audience'
  | 'quality'
  | 'facility'

export interface KnowledgeNode {
  id: string
  type: KnowledgeNodeType
  name: string
  description: string
  /** Site page for the detail-panel link; must exist in PUBLIC_PATHS. */
  href?: string
}

export type KnowledgeRelationType =
  | 'produces'
  | 'built-with'
  | 'serves'
  | 'produced-at'
  | 'certified-by'
  | 'requires'

export interface KnowledgeRelation {
  source: string
  target: string
  type: KnowledgeRelationType
}

export const KNOWLEDGE_NODE_TYPES: KnowledgeNodeType[] = [
  'service',
  'product',
  'technology',
  'material',
  'audience',
  'quality',
  'facility',
]

export const KNOWLEDGE_NODES: KnowledgeNode[] = [
  // ── Services ────────────────────────────────────────────────────────────
  {
    id: 'oem',
    type: 'service',
    name: 'OEM Manufacturing',
    description:
      'Manufacture proven platforms to your exact specification — your brand, your graphics, your packaging.',
    href: '/oem-manufacturing',
  },
  {
    id: 'odm',
    type: 'service',
    name: 'ODM Manufacturing',
    description:
      'Design-led development: our R&D team engineers the board from concept to a production-ready platform.',
    href: '/odm-manufacturing',
  },
  {
    id: 'private-label',
    type: 'service',
    name: 'Private Label',
    description:
      'Your brand on proven platforms — volume from 90–100+ pcs per configuration, pilot runs from 20–50.',
    href: '/solutions/private-label-sup',
  },
  {
    id: 'product-development',
    type: 'service',
    name: 'SUP Product Development',
    description:
      'Six-step development pipeline — engineering, prototyping, moulds and mass production from one team.',
    href: '/product-development',
  },
  {
    id: 'design-studio',
    type: 'service',
    name: 'SUP Design Studio',
    description:
      'Interactive configurator to explore colors, graphics and specification choices before you commit.',
    href: '/customizer',
  },

  // ── Products ────────────────────────────────────────────────────────────
  {
    id: 'platforms',
    type: 'product',
    name: 'Inflatable SUP Platforms',
    description:
      'Ten customizable series — from all-around classics to designer editions, each a manufacturing platform.',
    href: '/products',
  },
  {
    id: 'paddles',
    type: 'product',
    name: 'OEM Paddles',
    description:
      'Adjustable aluminium and carbon paddles manufactured to match your board program.',
    href: '/oem-paddle',
  },
  {
    id: 'accessories',
    type: 'product',
    name: 'Accessories & Packaging',
    description:
      'Pumps, leashes, fins, repair kits and branded packaging for complete retail-ready kits.',
    href: '/manufacturing-capabilities',
  },

  // ── Technologies ────────────────────────────────────────────────────────
  {
    id: 'drop-stitch',
    type: 'technology',
    name: 'Drop-Stitch Construction',
    description:
      'Thousands of polyester threads connect deck and hull, forming a rigid platform at 12–15 PSI.',
    href: '/research/drop-stitch-technology',
  },
  {
    id: 'rf-welding',
    type: 'technology',
    name: 'RF Welding',
    description:
      'Radio-frequency welding fuses seams at the molecular level for airtight, repeatable joins.',
    href: '/randdcenter/rf-welding',
  },
  {
    id: 'pvc-lamination',
    type: 'technology',
    name: 'PVC Lamination',
    description:
      'Multi-layer lamination bonds reinforcement fabric and PVC skins into one durable shell.',
    href: '/randdcenter/pvc-fabric-lab',
  },
  {
    id: 'hull-engineering',
    type: 'technology',
    name: 'Hull Engineering',
    description:
      'CAD hull design and prototyping, iterated in the hydrodynamic test tank before tooling is cut.',
    href: '/randdcenter/hull-engineering',
  },

  // ── Materials ───────────────────────────────────────────────────────────
  {
    id: 'pvc',
    type: 'material',
    name: 'Marine-Grade PVC',
    description:
      'High-density, UV-stabilized PVC fabric — the standard shell material for inflatable SUPs.',
    href: '/research/pvc-vs-hypalon',
  },
  {
    id: 'eva',
    type: 'material',
    name: 'EVA Deck Pad',
    description:
      'Non-slip, shock-absorbing foam deck, die-cut to your brand pattern.',
  },
  {
    id: 'carbon',
    type: 'material',
    name: 'Carbon Fiber',
    description:
      'Lightweight composite for premium paddle shafts and blades — 30–40% lighter than aluminium.',
    href: '/technology',
  },

  // ── Audiences ───────────────────────────────────────────────────────────
  {
    id: 'brands',
    type: 'audience',
    name: 'SUP Brands',
    description:
      'Established and startup brands launching boards under their own label.',
    href: '/who-we-serve',
  },
  {
    id: 'distributors',
    type: 'audience',
    name: 'Distributors',
    description:
      'Regional distributors consolidating volume across models and markets.',
    href: '/solutions/distributors',
  },
  {
    id: 'resorts',
    type: 'audience',
    name: 'Resorts',
    description:
      'Fleets engineered for rental duty cycles, compact storage and guest safety.',
    href: '/solutions/resort-sup',
  },
  {
    id: 'clubs',
    type: 'audience',
    name: 'Clubs',
    description: 'Team boards with club identity and training-specific specifications.',
    href: '/solutions/club-sup',
  },
  {
    id: 'schools',
    type: 'audience',
    name: 'Schools',
    description: 'Durable, high-visibility school program fleets.',
    href: '/solutions/school-sup',
  },
  {
    id: 'rental',
    type: 'audience',
    name: 'Rental Operators',
    description: 'Rental-grade construction with quick-dry materials and replaceable parts.',
    href: '/solutions/rental-operators',
  },
  {
    id: 'retail',
    type: 'audience',
    name: 'Retail Partners',
    description: 'Retail-ready programs with packaging, display and warranty support.',
    href: '/solutions/retail-partners',
  },

  // ── Quality & compliance ───────────────────────────────────────────────
  {
    id: 'ce',
    type: 'quality',
    name: 'CE Certification',
    description:
      'EU-destined models certified to ISO 25649 and applicable EN standards, scope confirmed per project.',
    href: '/inflatable-sup-certification',
  },
  {
    id: 'iso',
    type: 'quality',
    name: 'ISO 9001 & BSCI',
    description: 'Factory-level quality management and social-compliance audits.',
    href: '/quality',
  },
  {
    id: 'qc',
    type: 'quality',
    name: 'Quality Inspection Lab',
    description:
      'Pressure, structural and material testing on every production batch, with retained records.',
    href: '/randdcenter/quality-inspection-lab',
  },
  {
    id: 'audit',
    type: 'quality',
    name: 'Factory Audit',
    description:
      'Buyer-side audit checklist: what to verify before you commit to a supplier.',
    href: '/factory-audit-checklist',
  },
  {
    id: 'verify',
    type: 'quality',
    name: 'Factory Verification',
    description:
      'Third-party-verifiable evidence of capacity, equipment and track record.',
    href: '/verify-factory',
  },

  // ── Facilities ──────────────────────────────────────────────────────────
  {
    id: 'factory',
    type: 'facility',
    name: 'Qingdao Factory',
    description:
      '12,500 m² in-house plant: cutting, welding, assembly, QC and export packing under one roof.',
    href: '/factory',
  },
  {
    id: 'rnd',
    type: 'facility',
    name: 'R&D Center',
    description: 'Prototype workshop, hydrodynamic test tank, fabric lab and engineering team.',
    href: '/randdcenter',
  },
]

export const KNOWLEDGE_RELATIONS: KnowledgeRelation[] = [
  // services → products
  { source: 'oem', target: 'platforms', type: 'produces' },
  { source: 'odm', target: 'platforms', type: 'produces' },
  { source: 'private-label', target: 'platforms', type: 'produces' },
  { source: 'product-development', target: 'platforms', type: 'produces' },

  // products → technologies / materials
  { source: 'platforms', target: 'drop-stitch', type: 'built-with' },
  { source: 'platforms', target: 'rf-welding', type: 'built-with' },
  { source: 'platforms', target: 'pvc-lamination', type: 'built-with' },
  { source: 'platforms', target: 'eva', type: 'built-with' },
  { source: 'platforms', target: 'pvc', type: 'built-with' },
  { source: 'paddles', target: 'carbon', type: 'built-with' },
  { source: 'accessories', target: 'pvc', type: 'built-with' },

  // technologies → materials / facilities
  { source: 'drop-stitch', target: 'pvc', type: 'requires' },
  { source: 'rf-welding', target: 'pvc', type: 'requires' },
  { source: 'pvc-lamination', target: 'pvc', type: 'requires' },
  { source: 'hull-engineering', target: 'rnd', type: 'produced-at' },

  // products / services → facility
  { source: 'platforms', target: 'factory', type: 'produced-at' },
  { source: 'paddles', target: 'factory', type: 'produced-at' },
  { source: 'accessories', target: 'factory', type: 'produced-at' },

  // services → audiences
  { source: 'oem', target: 'brands', type: 'serves' },
  { source: 'oem', target: 'distributors', type: 'serves' },
  { source: 'oem', target: 'rental', type: 'serves' },
  { source: 'private-label', target: 'brands', type: 'serves' },
  { source: 'private-label', target: 'retail', type: 'serves' },
  { source: 'odm', target: 'brands', type: 'serves' },
  { source: 'product-development', target: 'brands', type: 'serves' },
  { source: 'design-studio', target: 'brands', type: 'serves' },
  { source: 'private-label', target: 'resorts', type: 'serves' },
  { source: 'private-label', target: 'clubs', type: 'serves' },
  { source: 'private-label', target: 'schools', type: 'serves' },

  // products → quality
  { source: 'platforms', target: 'ce', type: 'certified-by' },
  { source: 'platforms', target: 'qc', type: 'certified-by' },
  { source: 'factory', target: 'iso', type: 'certified-by' },

  // quality → facilities
  { source: 'qc', target: 'rnd', type: 'produced-at' },
  { source: 'audit', target: 'factory', type: 'requires' },
  { source: 'verify', target: 'factory', type: 'requires' },
]
