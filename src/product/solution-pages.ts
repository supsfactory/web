import type { Locale } from '@/features/i18n/locale'
import type { Localized } from './content'
import { pick } from './content'

/**
 * Solutions system (/solutions/custom-sup, /solutions/private-label-sup,
 * /solutions/resort-sup, /solutions/club-sup, /solutions/school-sup).
 *
 * Every page follows the same business logic: scenario → problems →
 * solution → process → case study → FAQ → CTA. Each page carries a CTA
 * temperature instead of a hard "Request Quote" pitch:
 *   cold → Learn More · warm → Discuss Your Project · hot → Request Manufacturing Proposal
 */

export type CtaLevel = 'cold' | 'warm' | 'hot'

export interface SolutionPageData {
  slug: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  kicker: string
  h1: string
  /** schema.org Service type (GEO entity). */
  serviceType: string
  /** 40–70 word direct answer to the page's core buying question (AEO). */
  answer: string
  intro: string[]
  scenario: { title: string; body: string }
  pairs: { problem: string; solution: string }[]
  steps: { title: string; body: string }[]
  caseStudy: { title: string; body: string; tags: string[] }
  faqs: { q: string; a: string }[]
  ctaLevel: CtaLevel
  /** Per-page CTA label override (falls back to the temperature label). */
  ctaLabel?: string
}

/**
 * Canonical public path per solution slug. The flagship custom-SUP topic is
 * served by the product-development content pillar page (pipeline, FAQs and
 * schema in one place); `/solutions/custom-sup` and the legacy pages are
 * 301 stubs onto it. Everything else keeps its `/solutions/{slug}` path.
 */
export const SOLUTION_PATHS: Record<string, string> = {
  'custom-sup': '/product-development',
}

export function solutionPath(slug: string): string {
  return SOLUTION_PATHS[slug] ?? `/solutions/${slug}`
}

export const solutionPages: Localized<SolutionPageData[]> = {
  en: [
    {
      slug: 'custom-sup',
      navLabel: 'Custom SUP Manufacturing',
      metaTitle: 'Custom SUP Development | Customized Paddle Board Solutions',
      metaDescription:
        'Develop custom SUP products with iSupfactory. We support product requirements, customization, prototypes and manufacturing for businesses and organizations.',
      kicker: 'Custom SUP Manufacturer',
      serviceType: 'Custom SUP Product Development',
      answer:
        'We develop custom inflatable SUPs, hard boards and accessories from your requirement — shape, graphics, materials and packaging — through engineering, sampling and production. Custom projects start at 90–100+ pcs per 150 m roll (volume); samples ship in 7–12 days, and production runs 25–35 days after confirmed PO and deposit.',
      h1: 'Custom SUP Products Built Around Your Requirements',
      intro: [
        'You need paddle boards built to your specification — shape, graphics, materials, packaging — without running a factory yourself. We are the manufacturing partner that takes your requirement and returns a deliverable product.',
        'Every project is handled by a dedicated specialist who manages design, samples, production and delivery, so you always know where your order stands.',
      ],
      scenario: {
        title: 'You need boards built to your specification',
        body: 'A product requirement — not a catalog pick. Your shape preferences, your graphics, your quality level, your packaging. We engineer, sample and produce it on proven platforms, with flexibility from the first small run.',
      },
      pairs: [
        {
          problem: 'Factory catalogs only offer stock designs you cannot change.',
          solution: 'We produce custom boards with your shapes, graphics and specifications — from first sample to full production runs.',
        },
        {
          problem: 'Big minimums lock you into inventory before the market is validated.',
          solution: 'Custom volume production starts from 90–100+ pcs per design, while pilot runs on existing platforms start from 20–50 pcs — so first runs stay small while unit pricing stays fair.',
        },
        {
          problem: 'You have no design or engineering team on your side.',
          solution: 'Our in-house design and engineering team turns an idea, sketch or reference board into production-ready drawings.',
        },
        {
          problem: 'Unknown factory quality and slow communication.',
          solution: 'A project specialist owns samples, QC milestones and delivery timelines from start to finish — one point of contact, clear updates.',
        },
      ],
      steps: [
        { title: 'Submit your project', body: 'Tell us your requirements, or share sketches and reference images.' },
        { title: 'Design & sample', body: 'We develop drawings and ship a physical sample within 7–12 days.' },
        { title: 'Approve & produce', body: 'After your approval, production runs 25–35 days with multi-point QC.' },
        { title: 'Deliver & reorder', body: 'Worldwide export with professional packing, plus reorder support at consistent quality.' },
      ],
      caseStudy: {
        title: 'Outdoor brand product extension',
        body: 'An outdoor gear brand moved into paddle sports with a branded touring board. We developed the board from a rough sketch, reached sample approval in 15 days and produced the first production run in 25–35 days.',
        tags: ['Board development', 'Branded graphics', 'First production run'],
      },
      faqs: [
        {
          q: 'Can you develop a SUP product from my idea?',
          a: 'Yes. We help evaluate your requirements and develop a production-ready solution — from concept and drawings to a physical sample.',
        },
        {
          q: 'Can I customize SUP graphics and colors?',
          a: 'Yes. Custom graphics, colors and branding elements can be developed according to project requirements.',
        },
        {
          q: 'What is the minimum order for custom SUP manufacturing?',
          a: 'Custom volume production starts from 90–100+ pcs per design, with pilot runs from 20–50 pcs on existing platforms. Larger quantities unlock better unit pricing, and reorders keep your tooling and designs.',
        },
        {
          q: 'What can be customized on a board?',
          a: 'Shape and dimensions, construction and materials, graphics and logos, EVA pad layout, accessories (paddle, pump, bag) and packaging.',
        },
        {
          q: 'Do you provide samples before production?',
          a: 'Yes — a physical sample is produced and approved before any production run. Sample time is typically 7–12 days.',
        },
        {
          q: 'Can you handle my brand assets only, without a full design team?',
          a: 'Yes. Our design team develops production-ready artwork from your logo, brand colors or a rough concept.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Discuss Your Custom SUP Project',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Private Label Paddle Boards',
      metaTitle: 'Private Label SUP Manufacturing | Custom SUP Production',
      metaDescription:
        'iSupfactory provides private label SUP manufacturing support for existing brands, helping develop customized SUP products from specifications to production.',
      kicker: 'Private Label Paddle Boards',
      serviceType: 'Private Label SUP Manufacturing',
      answer:
        'Private label puts your brand on proven, ready-to-produce SUP platforms without new tooling. Pick a base model, apply your logo, colors, packaging and accessories, and order from 90–100+ pcs per 150 m roll (volume). It is the fastest, lowest-risk way to launch; samples take 7–12 days and production 25–35 days after PO.',
      h1: 'Private Label SUP Manufacturing Support For Your Brand',
      intro: [
        'Private label production lets you launch a paddle board line under your own brand without investing in tooling or a factory. Your logo, colors and packaging go on quality-verified platforms, with quantities that grow with demand.',
        'We support the product side so you can focus on the brand side: design, packaging and reorder management are handled by us.',
      ],
      scenario: {
        title: 'You have a brand — and need a product under it',
        body: 'A brand identity without inventory. You want a sellable paddle board line carrying your name, at a quantity that matches your stage — from a first validation batch to repeat fleets.',
      },
      pairs: [
        {
          problem: 'Branding only on a sticker — the product still looks generic.',
          solution: 'Full brand integration: board graphics, logo, EVA pad layout, branded paddle, pump, bag and packaging.',
        },
        {
          problem: 'First orders force you to buy hundreds of units you may not sell.',
          solution: 'Start with a 20–50 unit pilot batch on a standard platform, then scale to a standard volume run from 90–100+ pcs — validate the market before big batches.',
        },
        {
          problem: 'Design and packaging development feels out of reach.',
          solution: 'Your brand assets are turned into production-ready board and packaging artwork by our design team.',
        },
        {
          problem: 'Reorders drift in quality or availability.',
          solution: 'Tooling and designs stay yours, and reorders run on the same verified platforms at consistent quality.',
        },
      ],
      steps: [
        { title: 'Share your brand', body: 'Send your logo, colors and any existing brand assets.' },
        { title: 'Develop artwork', body: 'We design board graphics, EVA layout and packaging around your brand.' },
        { title: 'Approve sample', body: 'A physical sample confirms colors, finish and packaging.' },
        { title: 'Produce & deliver', body: 'Production runs to your quantity, with QC and export handled end to end.' },
      ],
      caseStudy: {
        title: 'New brand, first production order',
        body: 'A sports retailer launched its own paddle board line from just a logo. We developed the full board and packaging artwork, produced a first run of 50pcs for market testing, then scaled to a full production order within one season.',
        tags: ['Brand development', 'Packaging design', 'Scaled production'],
      },
      faqs: [
        {
          q: 'What is private label SUP manufacturing?',
          a: 'Private label SUP manufacturing allows businesses to sell SUP products under their own brand with customized specifications and production support.',
        },
        {
          q: 'Can existing brands develop new SUP products?',
          a: 'Yes. iSupfactory supports brands looking to expand into SUP products — product selection, specification adjustment, custom graphics and manufacturing.',
        },
        {
          q: 'What is included in a private label SUP program?',
          a: 'Your brand on the board itself — graphics, logo, EVA pad — plus optional branded paddle, pump, backpack and packaging: a complete sellable product under your name.',
        },
        {
          q: 'Can the design change between orders?',
          a: 'Yes. Once brand assets are production-ready, reorders can refresh graphics, colors or packaging at any time.',
        },
        {
          q: 'We only have a logo. Can you still help?',
          a: 'Yes. Our design team develops the full board and packaging artwork from your logo and brand colors.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Discuss Your Private Label Project',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Resort Paddle Boards',
      metaTitle: 'Custom SUP Equipment for Resorts | Branded Boards',
      metaDescription:
        'Create customized SUP equipment for resorts and hotels with branded boards, accessories and production support from iSupfactory.',
      kicker: 'Resort Paddle Boards',
      serviceType: 'Resort & Hotel SUP Equipment',
      answer:
        'We supply branded inflatable SUPs for resorts and hotels, built for daily guest use: high-pressure drop-stitch construction, reinforced seams and tiered MOQs from 20–50 pilot units up to 90–100+ for fleet rollouts. Boards carry your logo and colors, and we advise on storage, maintenance and reorder schedules.',
      h1: 'Custom SUP Equipment Solutions For Resorts & Hotels',
      intro: [
        'Resort paddle board fleets need to survive daily guest use, store easily between seasons and carry your brand. We build durable, guest-friendly boards in your colors and structure the fleet program around your operation.',
        'Quantities are recommended from usage patterns, not guesses — and reorder programs keep the fleet fresh season after season.',
      ],
      scenario: {
        title: 'You run water activities for guests',
        body: 'Guests expect a memorable water experience, and the equipment represents your property. You need boards that are durable enough for daily rental, easy to store, and branded to match the resort.',
      },
      pairs: [
        {
          problem: 'Guest fleets wear out fast with daily rental use.',
          solution: 'Rental-grade construction with reinforced rails and UV-resistant materials built for repeated sessions.',
        },
        {
          problem: 'Storage space is limited outside the season.',
          solution: 'Storage-friendly inflatable options that pack into a closet when the season ends.',
        },
        {
          problem: 'Equipment looks generic, not like your property.',
          solution: 'Full-board graphics, logos and EVA branding in your resort colors — including branded accessories.',
        },
        {
          problem: 'Replacing and refreshing the fleet is uncoordinated.',
          solution: 'A fleet reorder program with consistent quality, spare parts support and honest quantity guidance.',
        },
      ],
      steps: [
        { title: 'Describe your operation', body: 'Guest volume, shoreline, storage and season length.' },
        { title: 'Get a fleet plan', body: 'We recommend board types and quantities based on usage patterns.' },
        { title: 'Approve branded sample', body: 'Your colors and logo confirmed on a physical board.' },
        { title: 'Receive and maintain', body: 'Delivery, spare parts and a reorder program for future seasons.' },
      ],
      caseStudy: {
        title: 'Coastal resort guest fleet',
        body: 'A coastal resort equipped its beach program with 40 branded inflatable boards in resort colors, including branded paddles and pumps. Boards store in a single closet off-season, and the fleet was refreshed after the second season at consistent quality.',
        tags: ['Branded guest fleet', 'Inflatable storage', 'Seasonal refresh'],
      },
      faqs: [
        {
          q: 'Can resorts customize SUP equipment with their logo?',
          a: 'Yes. Resorts can customize graphics, colors and accessories according to project requirements — full-board branding in your property colors.',
        },
        {
          q: 'Can you supply multiple SUP units for resort operations?',
          a: 'Yes. Production solutions can be developed based on fleet requirements, from a starter fleet to seasonal refresh programs.',
        },
        {
          q: 'How many boards does a resort need?',
          a: 'Most resorts start with 20–50 boards and scale with demand. We recommend quantities based on your guest volume and shoreline, not guesses.',
        },
        {
          q: 'Are inflatable boards suitable for resort use?',
          a: 'Yes. Modern inflatable SUP boards are extremely durable and much easier to store and transport — the popular choice for resorts with limited storage.',
        },
        {
          q: 'Can the fleet carry our logo and colors?',
          a: 'Yes — full-board graphics, logo printing, EVA pad branding and branded accessories are all part of the resort program.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Request A Resort SUP Solution',
    },
    {
      slug: 'club-sup',
      navLabel: 'Custom SUP Team Boards',
      metaTitle: 'Custom SUP Equipment for Clubs & Teams',
      metaDescription:
        'iSupfactory provides customized SUP equipment solutions for clubs, teams and events including graphics, specifications and production support.',
      kicker: 'Custom SUP Team Boards',
      serviceType: 'Club & Team SUP Equipment',
      answer:
        'Clubs and teams get durable, consistent fleets in their colors: logo placement, custom paddle lengths and accessory bundles on one standardized board spec, so repairs and spares stay simple across reorders. MOQ starts at 90–100+ pcs (volume); pilot runs from 20–50 units are available to validate the spec first.',
      h1: 'Custom SUP Equipment For Clubs And Teams',
      intro: [
        'Paddling clubs need boards that survive daily training, look like the team and stay consistent across reorders. We produce custom team boards with your club name and colors, at fleet-friendly pricing.',
        'Club programs also include the practical side: spare parts, repair guidance and reorder support at the same quality.',
      ],
      scenario: {
        title: 'Your club runs training and team sessions',
        body: 'Boards are used by members daily and represent the club at events and regattas. You want durable team equipment with club branding, without managing factory relationships yourself.',
      },
      pairs: [
        {
          problem: 'Training boards get heavy repeated use.',
          solution: 'Reinforced construction built for daily professional use, with repair guidance and spare parts support.',
        },
        {
          problem: 'Fleets look mismatched and unbranded.',
          solution: 'Club name, colors and logo printed on every board for a unified team fleet.',
        },
        {
          problem: 'Growing the fleet means hunting for matching stock.',
          solution: 'Reorders run on the same verified platforms, so new boards match existing ones.',
        },
        {
          problem: 'Fleet budgets are tight.',
          solution: 'Fleet pricing and a dedicated contact for reorders, parts and maintenance questions.',
        },
      ],
      steps: [
        { title: 'Tell us about the club', body: 'Number of members, session types and current equipment.' },
        { title: 'Choose board types', body: 'Training, beginner and team shapes matched to your program.' },
        { title: 'Add club branding', body: 'Your name, colors and logo on boards and accessories.' },
        { title: 'Order & grow', body: 'Fleet supply, spare parts and consistent reorders.' },
      ],
      caseStudy: {
        title: 'Club fleet refresh',
        body: 'A paddling club rebranded and refreshed its fleet with 25 branded training boards and replacement parts. Members train on matching equipment, and the club extended the fleet the following season with an identical reorder.',
        tags: ['Club branding', 'Fleet refresh', 'Parts support'],
      },
      faqs: [
        {
          q: 'Can SUP clubs customize team boards?',
          a: 'Yes. Clubs can customize graphics, colors and product configurations — club name, colors and logo on every board.',
        },
        {
          q: 'Can you support event-based SUP production?',
          a: 'Yes. Production planning can be developed according to event requirements, including event edition boards and accessories.',
        },
        {
          q: 'What boards are best for club training?',
          a: 'Stable, durable boards suited to your members’ level — wide beginner shapes for lessons, touring shapes for distance training.',
        },
        {
          q: 'Do you offer fleet pricing for clubs?',
          a: 'Yes — volume pricing applies to club fleets, with a dedicated contact for reorders, parts and maintenance questions.',
        },
        {
          q: 'Can damaged boards be repaired or replaced?',
          a: 'We provide replacement parts, repair guidance and reorder support so the fleet stays consistent.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Discuss Your Club SUP Project',
    },
    {
      slug: 'school-sup',
      navLabel: 'School Paddle Board Program',
      metaTitle: 'School SUP Equipment | Custom Paddle Boards for Education',
      metaDescription:
        'Provide safe and reliable SUP equipment solutions for schools, camps and organizations with customized production support from iSupfactory.',
      kicker: 'School Paddle Board Program',
      serviceType: 'School & Program SUP Equipment',
      answer:
        'For schools and education programs we supply stable, beginner-friendly boards with printed safety guidance, padded paddles and protective accessories, sized to your class count and storage setup. Standard volume batch is 90–100+ pcs per 150 m roll with pilot runs from 20–50 units; lead times support the school procurement cycle.',
      h1: 'Safe And Reliable SUP Solutions For Schools And Programs',
      intro: [
        'Schools run paddle sports differently: large classes, mixed ability, strict safety needs and education budgets. Our school program provides stable, beginner-friendly boards, package options that fit class sizes, and guidance from an instructors’ perspective.',
        'Bulk supply and reorder support keep the equipment available year after year for new student cohorts.',
      ],
      scenario: {
        title: 'You teach paddle sports to students',
        body: 'Classes are large and ability levels vary. You need boards that are stable and safe for first-timers, quantities that match class sizes, and an equipment program that fits a school budget and procurement cycle.',
      },
      pairs: [
        {
          problem: 'Students need maximum stability on the water.',
          solution: 'Wide, high-volume beginner boards and multi-person boards designed to be forgiving for first-timers.',
        },
        {
          problem: 'Class sizes demand consistent equipment at scale.',
          solution: 'Bulk program pricing for class quantities, with the same quality across every board.',
        },
        {
          problem: 'Instructors manage safety with limited help.',
          solution: 'Boards come with clear user guidance, and we advise on quantities and layouts for your water area.',
        },
        {
          problem: 'Equipment must survive multiple student cohorts.',
          solution: 'Reinforced construction plus spare parts and reorder support for long program life.',
        },
      ],
      steps: [
        { title: 'Share your program', body: 'Class sizes, water area, instructor setup and budget cycle.' },
        { title: 'Build the package', body: 'Board types and quantities matched to instruction, not guesses.' },
        { title: 'Approve sample', body: 'Verify stability, construction and finish on a physical board.' },
        { title: 'Deliver & renew', body: 'Bulk supply, spare parts and reorders for new cohorts.' },
      ],
      caseStudy: {
        title: 'School water sports program',
        body: 'A school launched a paddle sports elective with a 15-board beginner fleet and multi-person boards for first lessons. Instructors reported faster first-session progress on the stable platforms, and the program renewed equipment with a matching reorder the next year.',
        tags: ['Beginner fleet', 'Program launch', 'Renewal orders'],
      },
      faqs: [
        {
          q: 'What SUP equipment is suitable for schools?',
          a: 'SUP equipment selection depends on user age, application environment and program requirements — wide, stable boards are the standard choice for instruction.',
        },
        {
          q: 'Can schools customize SUP equipment?',
          a: 'Yes. Schools can customize graphics, colors and equipment packages according to their program.',
        },
        {
          q: 'What boards are best for school SUP lessons?',
          a: 'Wide, stable beginner boards and multi-person boards are ideal — their volume makes them forgiving for first-timers and stable under several riders.',
        },
        {
          q: 'Can quantities match our class sizes?',
          a: 'Yes — program pricing is built around class quantities, and we recommend numbers based on your water area and rotation.',
        },
        {
          q: 'Do you work with school procurement timelines?',
          a: 'Yes. We plan sample and production lead times around school budget and season cycles.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Discuss Your School SUP Program',
    },
  ],
  es: [
    {
      slug: 'custom-sup',
      navLabel: 'Fabricación de SUP personalizados',
      metaTitle: 'Desarrollo de productos SUP | Soluciones a medida',
      metaDescription:
        'Desarrolla productos SUP personalizados con iSupfactory. Ofrecemos apoyo de requisitos, personalización, muestras y fabricación para empresas y organizaciones.',
      kicker: 'Fabricante de SUP personalizados',
      serviceType: 'Desarrollo de productos SUP personalizados',
      answer:
        'Desarrollamos SUP hinchables, tablas rígidas y accesorios personalizados a partir de tu requisito — forma, arte, materiales y embalaje — con ingeniería, muestras y producción. Los proyectos personalizados parten de 90–100+ uds. por rollo de 150 m (volumen); las muestras llegan en 7–12 días y la producción tarda 25–35 días tras el PO y el depósito.',
      h1: 'Productos SUP personalizados según tus requisitos',
      intro: [
        'Necesitas tablas producidas según tus propias especificaciones — forma, arte, materiales, embalaje — sin gestionar tu propia fábrica. Somos ese socio de fabricación: recibimos tus requisitos y entregamos el producto terminado.',
        'Cada proyecto cuenta con un especialista dedicado que se ocupa del diseño, las muestras, la producción y la entrega, para que siempre sepas cómo va tu pedido.',
      ],
      scenario: {
        title: 'Necesitas tablas producidas según especificación',
        body: 'Esto es un requisito de producto, no una elección de catálogo. Tu preferencia de forma, tu arte, tus requisitos de calidad, tu embalaje. Ejecutamos ingeniería, muestras y producción sobre plataformas probadas, manteniendo flexibilidad desde pequeños lotes.',
      },
      pairs: [
        {
          problem: 'El catálogo de la fábrica solo tiene diseños existentes que no se pueden modificar.',
          solution: 'Producimos tablas personalizadas según tu forma, arte y especificaciones, de la primera muestra a la producción completa.',
        },
        {
          problem: 'Los pedidos mínimos grandes te encierran en inventario antes de validar el mercado.',
          solution: 'Producción personalizada desde 90–100+ unidades por rollo de 150 m (volumen), con pedidos piloto desde 20–50 unidades y precios unitarios justos.',
        },
        {
          problem: 'No tienes equipo de diseño ni de ingeniería.',
          solution: 'Contamos con equipo propio de diseño e ingeniería que convierte tu idea, boceto o tabla de referencia en planos producibles.',
        },
        {
          problem: 'Calidad de fábrica desconocida y comunicación lenta.',
          solution: 'Un especialista de proyecto dedicado gestiona muestras, puntos de control de calidad y plazos de entrega de principio a fin: un solo interlocutor y progreso transparente.',
        },
      ],
      steps: [
        { title: 'Envía tu proyecto', body: 'Cuéntanos tu requisito o comparte bocetos e imágenes de referencia.' },
        { title: 'Diseña y muestra', body: 'Desarrollamos los planos y enviamos una muestra física en 7–12 días.' },
        { title: 'Confirma y produce', body: 'Tras aprobar la muestra, producción en 25–35 días con control de calidad multipunto.' },
        { title: 'Entrega y reordena', body: 'Exportación mundial con embalaje profesional y soporte de reorden para mantener la calidad.' },
      ],
      caseStudy: {
        title: 'Extensión de línea de una marca outdoor',
        body: 'Una marca de equipamiento outdoor entró en el remo con una tabla de viaje con marca. Desarrollamos la tabla desde un boceto bruto: aprobación de muestra en 15 días y primera producción entregada en 25–35 días.',
        tags: ['Desarrollo de tabla', 'Arte de marca', 'Primera producción'],
      },
      faqs: [
        {
          q: '¿Podéis desarrollar un producto SUP a partir de mi idea?',
          a: 'Sí. Te ayudamos a evaluar el requisito y a desarrollar una solución fabricable: del concepto y los planos a la muestra física.',
        },
        {
          q: '¿Se pueden personalizar el arte y los colores del SUP?',
          a: 'Sí. El arte, los colores y los elementos de marca se pueden desarrollar según los requisitos del proyecto.',
        },
        {
          q: '¿Cuál es el pedido mínimo para fabricación de SUP personalizados?',
          a: 'Producción personalizada desde 90–100+ unidades por rollo de 150 m (volumen). A mayor cantidad, mejor precio unitario; los moldes y el diseño se conservan para los pedidos posteriores.',
        },
        {
          q: '¿Qué partes de una tabla se pueden personalizar?',
          a: 'Forma y tamaño, construcción y materiales, arte y logo, distribución del piso EVA, accesorios (remo, bomba, bolsa) y embalaje.',
        },
        {
          q: '¿Proporcionáis muestras antes de la producción?',
          a: 'Sí: la muestra física se produce y aprueba antes de la producción en serie; el muestreo suele tardar 7–12 días.',
        },
        {
          q: 'No tenemos un equipo de diseño completo, solo material de marca. ¿Podemos trabajar juntos?',
          a: 'Sí. Nuestro equipo de diseño desarrolla planos producibles a partir de tu logo, colores de marca o concepto aproximado.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Comenta tu proyecto de SUP personalizado',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Tablas de marca privada',
      metaTitle: 'Fabricación SUP de marca privada | Producción',
      metaDescription:
        'iSupfactory ofrece soporte de fabricación SUP de marca privada para marcas existentes, del desarrollo a la producción de productos SUP personalizados.',
      kicker: 'Tablas de marca privada',
      serviceType: 'Fabricación SUP de marca privada',
      answer:
        'La marca privada pone tu marca sobre plataformas de SUP probadas y listas para producir, sin utillaje nuevo. Elige un modelo base, aplica tu logo, colores, embalaje y accesorios, y pide desde 90–100+ uds. por rollo de 150 m (volumen). Es la vía más rápida y de menor riesgo para lanzar; las muestras tardan 7–12 días y la producción 25–35 días tras el PO.',
      h1: 'Fabricación SUP de marca privada para tu marca',
      intro: [
        'La marca privada te permite lanzar una línea de tablas con tu propia marca sin invertir en moldes ni fábrica. Tu logo, colores y embalaje se aplican sobre plataformas verificadas por calidad, y las cantidades crecen según la demanda.',
        'Nosotros nos ocupamos del lado del producto para que tú te centres en el lado de la marca: diseño, embalaje y logística de reorden corren de nuestra cuenta.',
      ],
      scenario: {
        title: 'Tienes una marca — necesitas los productos que la lleven',
        body: 'Una identidad de marca sin inventario. Quieres una línea de tablas vendible con tu nombre, en cantidades que encajen con tu etapa: de la validación del primer lote a las flotas de reorden.',
      },
      pairs: [
        {
          problem: 'La marca solo vive en la pegatina: el producto sigue pareciendo genérico.',
          solution: 'Integración de marca completa: arte de cubierta, logo, distribución del piso EVA, remo, bomba, bolsa y embalaje de marca.',
        },
        {
          problem: 'El primer pedido te obliga a comprar cientos de tablas que quizá no vendas.',
          solution: 'Empieza con un lote piloto de 20–50 unidades sobre una plataforma estándar y escala al lote de volumen estándar desde 90–100+ unidades: valida el mercado antes de los lotes grandes.',
        },
        {
          problem: 'El desarrollo de diseño y embalaje parece inalcanzable.',
          solution: 'Nuestro equipo de diseño convierte tu material de marca en planos de cubierta y embalaje listos para producción.',
        },
        {
          problem: 'Los reordenes son inestables en calidad o plazos.',
          solution: 'Los moldes y diseños son tuyos; los reordenes se producen en las mismas plataformas verificadas con calidad constante.',
        },
      ],
      steps: [
        { title: 'Comparte tu marca', body: 'Envía tu logo, colores y material de marca existente.' },
        { title: 'Desarrollamos los planos', body: 'Diseñamos el arte de cubierta, la distribución EVA y el embalaje alrededor de tu marca.' },
        { title: 'Confirma la muestra', body: 'La muestra física confirma colores, acabado y embalaje.' },
        { title: 'Produce y entrega', body: 'Producimos tus cantidades con control de calidad y exportación de principio a fin.' },
      ],
      caseStudy: {
        title: 'Marca nueva, primer pedido de producción',
        body: 'Un minorista deportivo lanzó su línea de tablas con solo un logo. Completamos todo el diseño de cubierta y embalaje, produjimos 50 unidades para probar el mercado y escalamos a un pedido completo de producción en un trimestre.',
        tags: ['Desarrollo de marca', 'Diseño de embalaje', 'Producción escalada'],
      },
      faqs: [
        {
          q: '¿Qué es la fabricación SUP de marca privada?',
          a: 'La fabricación SUP de marca privada permite a las empresas vender productos SUP bajo su propia marca, con especificaciones personalizadas y soporte de producción.',
        },
        {
          q: '¿Una marca existente puede desarrollar nuevos productos SUP?',
          a: 'Sí. iSupfactory apoya a marcas que quieren ampliarse al SUP: selección de productos, ajuste de especificaciones, arte personalizado y fabricación.',
        },
        {
          q: '¿Qué incluye un proyecto SUP de marca privada?',
          a: 'La marca vive en la tabla misma: arte, logo y piso EVA, además de remo, bomba, bolsa y embalaje opcionales: un producto vendible completo con tu nombre.',
        },
        {
          q: '¿Se puede modificar el diseño entre pedidos?',
          a: 'Sí. Una vez que tu material de marca está listo para producción, puedes actualizar el arte, los colores o el embalaje en cualquier reorden.',
        },
        {
          q: 'Solo tenemos un logo, ¿podéis ayudarnos?',
          a: 'Sí. Nuestro equipo de diseño completa todos los planos de cubierta y embalaje con solo tu logo y tus colores de marca.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Comenta tu proyecto de marca privada',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Tablas para resorts',
      metaTitle: 'Equipamiento SUP para resorts | Tablas de resort con marca',
      metaDescription:
        'Crea equipamiento SUP personalizado para resorts y hoteles con iSupfactory: tablas con marca, accesorios y soporte de producción.',
      kicker: 'Tablas para resorts',
      serviceType: 'Equipamiento SUP para resorts y hoteles',
      answer:
        'Suministramos SUP hinchables con marca para resorts y hoteles, pensados para el uso diario de los huéspedes: construcción drop-stitch de alta presión, costuras reforzadas y MOQ escalonado desde 20–50 uds. de piloto hasta 90–100+ para despliegues de flota. Las tablas llevan tu logo y colores, y asesoramos sobre almacenamiento, mantenimiento y reorden.',
      h1: 'Equipamiento SUP personalizado para resorts y hoteles',
      intro: [
        'Las flotas de tablas de resort deben soportar el uso diario de los huéspedes, guardarse con facilidad fuera de temporada y representar tu marca. Producimos tablas duraderas, fáciles de usar y con los colores del resort, y planificamos la flota alrededor de tu operación.',
        'Las cantidades se recomiendan según patrones de uso, no por conjetura: los planes de reorden mantienen la flota fresca temporada tras temporada.',
      ],
      scenario: {
        title: 'Gestionas actividades acuáticas para huéspedes',
        body: 'Los huéspedes esperan experiencias inolvidables en el agua, y el equipamiento representa a tu hotel. Necesitas tablas duraderas, fáciles de guardar y con la identidad de tu resort.',
      },
      pairs: [
        {
          problem: 'El uso diario de alquiler desgasta rápido las flotas.',
          solution: 'Construcción de grado alquiler con rails reforzados y materiales anti-UV, diseñada para el uso repetido.',
        },
        {
          problem: 'El espacio de almacenamiento fuera de temporada es limitado.',
          solution: 'Opciones hinchables fáciles de guardar que caben en un cuarto de almacenamiento al final de la temporada.',
        },
        {
          problem: 'El equipamiento parece genérico, no es tu propiedad.',
          solution: 'Arte a toda cubierta, logo y marca EVA en los colores del resort, con accesorios de marca.',
        },
        {
          problem: 'La renovación y actualización de la flota carece de coordinación.',
          solution: 'Plan de reorden de flota: calidad constante, soporte de accesorios y recomendaciones de cantidad prácticas.',
        },
      ],
      steps: [
        { title: 'Describe tu operación', body: 'Afluencia, zona acuática, condiciones de almacenamiento y duración de la temporada.' },
        { title: 'Recibe el plan de flota', body: 'Recomendamos tipos de tabla y cantidades según los patrones de uso.' },
        { title: 'Confirma la muestra de marca', body: 'Verifica tus colores y logo en una tabla física.' },
        { title: 'Recibe y mantiene', body: 'Entrega, accesorios y plan de reorden para las próximas temporadas.' },
      ],
      caseStudy: {
        title: 'Flota para huéspedes en un resort costero',
        body: 'Un resort costero equipó su programa de playa con 40 tablas hinchables de marca en los colores del resort, con remos y bombas de marca. Todo se guardó en un cuarto de almacenamiento fuera de temporada y la flota se renovó con calidad constante tras la segunda temporada.',
        tags: ['Flota con marca para huéspedes', 'Almacenamiento de hinchables', 'Renovación por temporada'],
      },
      faqs: [
        {
          q: '¿Puede un resort personalizar el equipamiento SUP con su logo?',
          a: 'Sí. Los resorts pueden personalizar arte, colores y accesorios según los requisitos del proyecto: marca a toda cubierta en los colores de la propiedad.',
        },
        {
          q: '¿Podéis suministrar múltiples tablas SUP para la operación de un resort?',
          a: 'Sí. Podemos desarrollar planes de producción según las necesidades de la flota, de la flota inicial a los planes de renovación por temporada.',
        },
        {
          q: '¿Cuántas tablas necesita un resort?',
          a: 'La mayoría de los resorts empiezan con 20–50 tablas y crecen según la demanda. Recomendamos según la afluencia y la zona acuática, no por conjetura.',
        },
        {
          q: '¿Las tablas hinchables sirven para un resort?',
          a: 'Sí. Los SUP hinchables modernos son muy duraderos y mucho más fáciles de almacenar y transportar: una opción popular para resorts con espacio limitado.',
        },
        {
          q: '¿La flota puede llevar nuestro logo y colores?',
          a: 'Sí: arte a toda cubierta, impresión del logo, marca del piso EVA y accesorios de marca forman parte de los proyectos de resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Solicita el plan SUP para tu resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Tablas de equipo personalizadas para clubes',
      metaTitle: 'Equipamiento SUP para clubes y equipos',
      metaDescription:
        'iSupfactory ofrece soluciones de equipamiento SUP personalizado para clubes, equipos y eventos, incluidos arte, especificaciones y soporte de producción.',
      kicker: 'Tablas de equipo personalizadas para clubes',
      serviceType: 'Equipamiento SUP para clubes y equipos',
      answer:
        'Los clubes y equipos obtienen flotas duraderas y consistentes con sus colores: logo, longitudes de pala a medida y paquetes de accesorios sobre una única especificación de tabla estandarizada, de modo que las reparaciones y recambios sigan siendo simples en los reordenes. El MOQ parte de 90–100+ uds. (volumen); hay lotes piloto desde 20–50 uds. para validar primero.',
      h1: 'Equipamiento SUP personalizado para clubes y equipos',
      intro: [
        'Los clubes de remo necesitan tablas que aguanten el entrenamiento diario, luzcan uniformes como un equipo y se mantengan consistentes en los reordenes. Producimos tablas de equipo personalizadas con el nombre y los colores del club, con precios favorables para flotas.',
        'Los proyectos de club también incluyen el lado práctico: accesorios, guía de reparación y soporte de reorden con calidad constante.',
      ],
      scenario: {
        title: 'Tu club entrena y organiza actividades de equipo',
        body: 'Las tablas las usan los miembros a diario y representan al club en actividades y competiciones. Quieres equipamiento de equipo con la marca del club, duradero y sin gestionar tú la relación con la fábrica.',
      },
      pairs: [
        {
          problem: 'Las tablas de entrenamiento soportan mucho uso repetido.',
          solution: 'Construcción reforzada diseñada para el uso profesional diario, con guía de reparación y soporte de accesorios.',
        },
        {
          problem: 'La flota se ve desigual y sin marca.',
          solution: 'Cada tabla lleva el nombre, los colores y el logo del club: una flota de equipo unificada.',
        },
        {
          problem: 'Al ampliar la flota hay que buscar existencias que encajen por todas partes.',
          solution: 'Los reordenes se producen en las mismas plataformas verificadas: las tablas nuevas coinciden con las existentes.',
        },
        {
          problem: 'El presupuesto de la flota es limitado.',
          solution: 'Precios por volumen para flotas y un interlocutor dedicado para reordenes, accesorios y mantenimiento.',
        },
      ],
      steps: [
        { title: 'Presenta tu club', body: 'Número de miembros, tipos de actividad y equipamiento actual.' },
        { title: 'Elige los tipos de tabla', body: 'Tablas de entrenamiento, de iniciación y de equipo, ajustadas a tu programa.' },
        { title: 'Añade la marca del club', body: 'Nombre, colores y logo aplicados a tablas y accesorios.' },
        { title: 'Pide y crece', body: 'Entrega de la flota, accesorios y reordenes con calidad constante.' },
      ],
      caseStudy: {
        title: 'Renovación de la flota de un club',
        body: 'Un club de remo renovó su imagen con 25 tablas de entrenamiento de marca y accesorios de repuesto. Los miembros entrenaron con equipamiento uniforme y al año siguiente el club amplió la flota con un reorden idéntico.',
        tags: ['Marca del club', 'Renovación de flota', 'Soporte de accesorios'],
      },
      faqs: [
        {
          q: '¿Puede un club de SUP personalizar tablas de equipo?',
          a: 'Sí. Los clubes pueden personalizar arte, colores y configuración del producto: cada tabla lleva el nombre, los colores y el logo del club.',
        },
        {
          q: '¿Podéis apoyar la producción de SUP basada en eventos?',
          a: 'Sí. Podemos crear planes de producción según las necesidades del evento, incluidas tablas y accesorios de edición para el evento.',
        },
        {
          q: '¿Qué tablas son mejores para el entrenamiento de un club?',
          a: 'Tablas estables y duraderas que encajen con el nivel de los miembros: tablas anchas de iniciación para las clases y tablas de travesía para el entrenamiento de distancia.',
        },
        {
          q: '¿Los clubes tienen precios por volumen de flota?',
          a: 'Sí: las flotas de club disfrutan de precios por volumen y de un interlocutor dedicado para reordenes, accesorios y mantenimiento.',
        },
        {
          q: '¿Se pueden reparar o sustituir las tablas dañadas?',
          a: 'Ofrecemos accesorios de repuesto, guía de reparación y soporte de reorden para mantener la coherencia de la flota.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Comenta tu proyecto SUP de club',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programas de SUP escolares',
      metaTitle: 'Equipamiento SUP escolar | Tablas personalizadas',
      metaDescription:
        'Soluciones de equipamiento SUP seguras y fiables para escuelas, campamentos e instituciones, con soporte de producción personalizada de iSupfactory.',
      kicker: 'Programas de SUP escolares',
      serviceType: 'Equipamiento SUP para escuelas y programas',
      answer:
        'Para escuelas y programas educativos suministramos tablas estables y fáciles de usar para principiantes, con guía de seguridad impresa, palas acolchadas y accesorios de protección, ajustadas a tu número de alumnos y espacio de almacenamiento. El lote de volumen estándar es de 90–100+ uds. por rollo de 150 m, con pilotos desde 20–50 uds.; la entrega se adapta al ciclo de compra escolar.',
      h1: 'Soluciones SUP seguras y fiables para escuelas y programas',
      intro: [
        'Las escuelas abordan el remo de otra manera: clases grandes, niveles mixtos, requisitos de seguridad estrictos y presupuestos educativos. Nuestro programa escolar ofrece tablas estables y fáciles de usar, opciones de paquete que encajan con el tamaño de las clases y orientación desde la perspectiva del instructor.',
        'El suministro por volumen y el soporte de reorden mantienen el equipamiento sirviendo a nuevas promociones año tras año.',
      ],
      scenario: {
        title: 'Enseñas remo a estudiantes',
        body: 'Clases numerosas y niveles de habilidad variados. Necesitas tablas estables y seguras para principiantes, cantidades que encajen con el tamaño de las clases y un programa adecuado al presupuesto y los ciclos de compra escolares.',
      },
      pairs: [
        {
          problem: 'Los estudiantes necesitan máxima estabilidad en el agua.',
          solution: 'Tablas de iniciación anchas, de alto volumen, y tablas multiusuario, diseñadas para principiantes con gran tolerancia.',
        },
        {
          problem: 'El tamaño de las clases exige cantidades suficientes y consistentes.',
          solution: 'Precios de programa por volumen basados en el tamaño de la clase, con calidad idéntica en cada tabla.',
        },
        {
          problem: 'Los instructores gestionan la seguridad con apoyo limitado.',
          solution: 'Las tablas incluyen orientación de uso clara, y recomendamos cantidades y disposición para tu zona acuática.',
        },
        {
          problem: 'El equipamiento debe aguantar a muchas promociones de estudiantes.',
          solution: 'Construcción reforzada con accesorios y soporte de reorden para prolongar la vida del equipamiento del programa.',
        },
      ],
      steps: [
        { title: 'Comparte tu programa', body: 'Tamaño de las clases, zona acuática, configuración de instructores y ciclo presupuestario.' },
        { title: 'Construye el paquete', body: 'Tipos y cantidades de tabla ajustados a la enseñanza, no por conjetura.' },
        { title: 'Confirma la muestra', body: 'Verifica estabilidad, construcción y acabado en una tabla física.' },
        { title: 'Entrega y renueva', body: 'Entrega por volumen, accesorios y reordenes para las nuevas promociones.' },
      ],
      caseStudy: {
        title: 'Programa acuático escolar',
        body: 'Una escuela lanzó una optativa de remo con 15 tablas de iniciación y multiusuario. Los instructores reportaron un progreso más rápido en la primera sesión gracias a las plataformas estables, y el programa renovó el equipamiento con un reorden idéntico al año siguiente.',
        tags: ['Flota de iniciación', 'Lanzamiento del programa', 'Pedidos de renovación'],
      },
      faqs: [
        {
          q: '¿Qué equipamiento SUP es adecuado para escuelas?',
          a: 'La selección de equipamiento SUP depende de la edad de los usuarios, el entorno de aplicación y los requisitos del programa: las tablas anchas y estables son la elección estándar para la enseñanza.',
        },
        {
          q: '¿Pueden las escuelas personalizar el equipamiento SUP?',
          a: 'Sí. Las escuelas pueden personalizar arte, colores y paquetes de equipamiento según su programa.',
        },
        {
          q: '¿Qué tablas son mejores para las clases de SUP escolares?',
          a: 'Las tablas de iniciación anchas y estables y las tablas multiusuario son ideales: su volumen las hace tolerantes para los principiantes y estables con varios remadores.',
        },
        {
          q: '¿Pueden las cantidades coincidir con el tamaño de nuestras clases?',
          a: 'Sí: los precios de programa se construyen alrededor de las cantidades de clase, y recomendamos números según tu zona acuática y rotación.',
        },
        {
          q: '¿Trabajáis con los plazos de compra escolares?',
          a: 'Sí. Planificamos los plazos de muestras y producción alrededor de los ciclos presupuestarios y de temporada escolares.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Comenta tu programa SUP escolar',
    },
  ],
  fr: [
    {
      slug: 'custom-sup',
      navLabel: 'Fabrication de SUP personnalisés',
      metaTitle: 'Développement de produits SUP sur mesure | Solutions personnalisées',
      metaDescription:
        'Développez des produits SUP personnalisés avec iSupfactory. Nous accompagnons vos exigences, la personnalisation, les prototypes et la fabrication pour entreprises et organisations.',
      kicker: 'Fabricant de SUP personnalisés',
      serviceType: 'Développement de produits SUP sur mesure',
      answer:
        'Nous développons des SUP gonflables, des planches rigides et des accessoires personnalisés à partir de votre cahier des charges — forme, graphisme, matériaux et emballage — de l\'ingénierie à l\'échantillonnage et à la production. Les projets sur mesure démarrent à 90–100+ unités par rouleau de 150 m (volume) ; les échantillons sont expédiés sous 7–12 jours et la production dure 25–35 jours après confirmation du bon de commande et versement de l\'acompte.',
      h1: 'Produits SUP personnalisés selon vos exigences',
      intro: [
        'Vous avez besoin de planches fabriquées selon vos propres spécifications — forme, graphisme, matériaux, emballage — sans gérer votre propre usine. Nous sommes le partenaire de fabrication qui prend en charge vos exigences et vous livre un produit fini.',
        'Chaque projet est suivi par un spécialiste dédié qui gère la conception, les échantillons, la production et la livraison, afin que vous sachiez toujours où en est votre commande.',
      ],
      scenario: {
        title: 'Vous avez besoin de planches fabriquées sur spécification',
        body: 'Un cahier des charges produit, pas un choix de catalogue. Vos préférences de forme, votre graphisme, votre niveau de qualité, votre emballage. Nous assurons l\'ingénierie, l\'échantillonnage et la production sur des plateformes éprouvées, avec une flexibilité dès les petits premiers lots.',
      },
      pairs: [
        {
          problem: 'Les catalogues d\'usine ne proposent que des designs existants que vous ne pouvez pas modifier.',
          solution: 'Nous produisons des planches personnalisées selon vos formes, votre graphisme et vos spécifications — de la première échantillonne à la production complète.',
        },
        {
          problem: 'Les grands minimums vous engagent dans du stock avant de valider le marché.',
          solution: 'La production personnalisée commence à 90–100+ unités par design, tandis que les lots pilotes sur plateformes existantes démarrent à 20–50 unités — les premiers lots restent petits tout en maintenant un prix unitaire avantageux.',
        },
        {
          problem: 'Vous n\'avez pas d\'équipe de conception ni d\'ingénierie en interne.',
          solution: 'Notre équipe de conception et d\'ingénierie interne transforme une idée, un croquis ou une planche de référence en dessins prêts pour la production.',
        },
        {
          problem: 'Qualité d\'usine inconnue et communication lente.',
          solution: 'Un chef de projet dédié gère les échantillons, les étapes de contrôle qualité et les délais de livraison de bout en bout — un seul interlocuteur, des mises à jour claires.',
        },
      ],
      steps: [
        { title: 'Soumettez votre projet', body: 'Exposez vos exigences ou partagez des croquis et des images de référence.' },
        { title: 'Conception et échantillonnage', body: 'Nous développons les dessins et expédions un échantillon physique sous 7–12 jours.' },
        { title: 'Validation et production', body: 'Après votre approbation, la production dure 25–35 jours avec un contrôle qualité multi-étapes.' },
        { title: 'Livraison et réassort', body: 'Export mondial avec emballage professionnel, et accompagnement pour les réassorts à qualité constante.' },
      ],
      caseStudy: {
        title: 'Extension de gamme d\'une marque outdoor',
        body: 'Une marque d\'équipement outdoor s\'est lancée dans le paddle avec une planche de voyage à marque. Nous avons développé la planche à partir d\'un croquis sommaire, obtenu l\'approbation de l\'échantillon en 15 jours et livré la première production en 25–35 jours.',
        tags: ['Développement de planche', 'Graphisme de marque', 'Première production'],
      },
      faqs: [
        {
          q: 'Pouvez-vous développer un produit SUP à partir de mon idée ?',
          a: 'Oui. Nous vous aidons à évaluer vos exigences et à développer une solution prête pour la production — du concept et des dessins à l\'échantillon physique.',
        },
        {
          q: 'Puis-je personnaliser les graphismes et les couleurs du SUP ?',
          a: 'Oui. Les graphismes, les couleurs et les éléments de marque peuvent être développés selon les exigences du projet.',
        },
        {
          q: 'Quelle est la commande minimale pour la fabrication de SUP personnalisés ?',
          a: 'La production personnalisée commence à 90–100+ unités par design, avec des lots pilotes de 20–50 unités sur les plateformes existantes. Les quantités plus importantes débloquent un meilleur prix unitaire, et les réassorts conservent vos outillages et designs.',
        },
        {
          q: 'Qu\'est-ce qui peut être personnalisé sur une planche ?',
          a: 'Forme et dimensions, construction et matériaux, graphismes et logos, disposition du tapis EVA, accessoires (pagaie, pompe, sac) et emballage.',
        },
        {
          q: 'Fournissez-vous des échantillons avant la production ?',
          a: 'Oui — un échantillon physique est produit et approuvé avant toute production. Le délai d\'échantillonnage est généralement de 7–12 jours.',
        },
        {
          q: 'Pouvez-vous travailler uniquement à partir de mes éléments de marque, sans équipe de conception complète ?',
          a: 'Oui. Notre équipe de conception développe des fichiers de production prêts à partir de votre logo, de vos couleurs de marque ou d\'un concept approximatif.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Parlez de votre projet SUP personnalisé',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Planches de marque privée',
      metaTitle: 'Fabrication SUP en marque privée | Production personnalisée',
      metaDescription:
        'iSupfactory accompagne la fabrication SUP en marque privée pour les marques existantes, du développement à la production de produits SUP personnalisés.',
      kicker: 'Planches de marque privée',
      serviceType: 'Fabrication SUP en marque privée',
      answer:
        'La marque privée place votre marque sur des plateformes de SUP éprouvées et prêtes à produire, sans nouvel outillage. Choisissez un modèle de base, appliquez votre logo, vos couleurs, votre emballage et vos accessoires, et commandez dès 90–100+ unités par rouleau de 150 m (volume). C\'est la voie la plus rapide et la moins risquée pour se lancer ; les échantillons prennent 7–12 jours et la production 25–35 jours après le bon de commande.',
      h1: 'Fabrication SUP en marque privée pour votre marque',
      intro: [
        'La production en marque privée vous permet de lancer une gamme de planches sous votre propre marque sans investir dans de l\'outillage ni dans une usine. Votre logo, vos couleurs et votre emballage sont appliqués sur des plateformes vérifiées en qualité, avec des quantités qui évoluent selon la demande.',
        'Nous gérons le volet produit pour que vous puissiez vous concentrer sur le volet marque : conception, emballage et gestion des réassorts sont de notre ressort.',
      ],
      scenario: {
        title: 'Vous avez une marque — et avez besoin de produits qui la portent',
        body: 'Une identité de marque sans stock. Vous souhaitez une gamme de planches vendables à votre nom, en quantités adaptées à votre étape — du premier lot de validation aux flottes en réassort.',
      },
      pairs: [
        {
          problem: 'La marque ne vit que sur l\'étiquette — le produit reste générique.',
          solution: 'Intégration complète de la marque : graphismes de la planche, logo, disposition du tapis EVA, pagaie, pompe, sac et emballage à marque.',
        },
        {
          problem: 'La première commande vous oblige à acheter des centaines d\'unités que vous risquez de ne pas écouter.',
          solution: 'Commencez par un lot pilote de 20–50 unités sur une plateforme standard, puis passez à un lot en volume de 90–100+ unités — validez le marché avant les grands volumes.',
        },
        {
          problem: 'Le développement du design et de l\'emballage vous semble inaccessible.',
          solution: 'Notre équipe de conception transforme vos éléments de marque en fichiers de planche et d\'emballage prêts pour la production.',
        },
        {
          problem: 'Les réassorts sont instables en qualité ou en délais.',
          solution: 'Les outillages et les designs vous appartiennent, et les réassorts s\'effectuent sur les mêmes plateformes vérifiées avec une qualité constante.',
        },
      ],
      steps: [
        { title: 'Présentez votre marque', body: 'Envoyez votre logo, vos couleurs et tout élément de marque existant.' },
        { title: 'Développement du design', body: 'Nous concevons les graphismes de la planche, la disposition EVA et l\'emballage autour de votre marque.' },
        { title: 'Validation de l\'échantillon', body: 'Un échantillon physique confirme les couleurs, la finition et l\'emballage.' },
        { title: 'Production et livraison', body: 'Nous produisons les quantités demandées avec contrôle qualité et export gérés de bout en bout.' },
      ],
      caseStudy: {
        title: 'Nouvelle marque, première commande de production',
        body: 'Un détaillant sportif a lancé sa gamme de planches de paddle avec uniquement un logo. Nous avons développé l\'ensemble du design de planche et d\'emballage, produit un premier lot de 50 unités pour tester le marché, puis passé à une commande de production complète en une saison.',
        tags: ['Développement de marque', 'Design d\'emballage', 'Production escalée'],
      },
      faqs: [
        {
          q: 'Qu\'est-ce que la fabrication SUP en marque privée ?',
          a: 'La fabrication SUP en marque privée permet aux entreprises de vendre des produits SUP sous leur propre marque avec des spécifications personnalisées et un accompagnement de production.',
        },
        {
          q: 'Les marques existantes peuvent-elles développer de nouveaux produits SUP ?',
          a: 'Oui. iSupfactory accompagne les marques souhaitant s\'étendre au SUP : sélection de produits, ajustement de spécifications, graphismes personnalisés et fabrication.',
        },
        {
          q: 'Qu\'est-ce qu\'inclus dans un programme SUP en marque privée ?',
          a: 'Votre marque sur la planche elle-même — graphismes, logo, tapis EVA — plus en option la pagaie, la pompe, le sac et l\'emballage à marque : un produit complet et vendable sous votre nom.',
        },
        {
          q: 'Le design peut-il changer entre les commandes ?',
          a: 'Oui. Une fois vos éléments de marque prêts pour la production, les réassorts peuvent actualiser les graphismes, les couleurs ou l\'emballage à tout moment.',
        },
        {
          q: 'Nous n\'avons qu\'un logo. Pouvez-vous quand même nous aider ?',
          a: 'Oui. Notre équipe de conception développe l\'ensemble du design de planche et d\'emballage à partir de votre logo et de vos couleurs de marque.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Parlez de votre projet en marque privée',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Planches pour resorts',
      metaTitle: 'Équipement SUP pour resorts | Planches personnalisées',
      metaDescription:
        'Créez des équipements SUP personnalisés pour resorts et hôtels avec iSupfactory : planches à marque, accessoires et accompagnement de production.',
      kicker: 'Planches pour resorts',
      serviceType: 'Équipement SUP pour resorts et hôtels',
      answer:
        'Nous fournissons des SUP gonflables à marque pour resorts et hôtels, conçus pour un usage quotidien par les clients : construction drop-stitch haute pression, coutures renforcées et MOQ progressifs de 20–50 unités pilotes à 90–100+ pour les déploiements de flotte. Les planches portent votre logo et vos couleurs, et nous conseillons sur le stockage, l\'entretien et les réassorts.',
      h1: 'Équipement SUP personnalisé pour resorts et hôtels',
      intro: [
        'Les flottes de planches de resort doivent résister à un usage quotidien par les clients, se stocker facilement hors saison et porter votre marque. Nous fabriquons des planches durables, adaptées aux clients et dans vos couleurs, et structurons le programme de flotte autour de votre exploitation.',
        'Les quantités sont recommandées selon les schémas d\'utilisation réels, pas selon des estimations — et les programmes de réassort maintiennent la flotte en bon état saison après saison.',
      ],
      scenario: {
        title: 'Vous gérez des activités nautiques pour vos clients',
        body: 'Les clients attendent une expérience mémorable sur l\'eau, et l\'équipement représente votre établissement. Vous avez besoin de planches suffisamment robustes pour la location quotidienne, faciles à ranger et à l\'image de votre resort.',
      },
      pairs: [
        {
          problem: 'Les flottes s\'usent rapidement avec l\'usage intensif de la location.',
          solution: 'Construction de qualité location avec rails renforcés et matériaux résistants aux UV, conçue pour des sessions répétées.',
        },
        {
          problem: 'L\'espace de stockage est limité hors saison.',
          solution: 'Options gonflables faciles à ranger qui se glissent dans un placard en fin de saison.',
        },
        {
          problem: 'L\'équipement est générique et ne reflète pas votre établissement.',
          solution: 'Graphismes complets sur la planche, logo et marquage EVA dans les couleurs de votre resort, avec accessoires à marque.',
        },
        {
          problem: 'Le renouvellement et la mise à jour de la flotte manquent de coordination.',
          solution: 'Programme de réassort de flotte avec qualité constante, support pour les pièces détachées et recommandations de quantités réalistes.',
        },
      ],
      steps: [
        { title: 'Décrivez votre exploitation', body: 'Volume de clients, littoral, capacités de stockage et durée de la saison.' },
        { title: 'Recevez le plan de flotte', body: 'Nous recommandons les types de planches et les quantités selon les schémas d\'utilisation.' },
        { title: 'Validation de l\'échantillon à marque', body: 'Vos couleurs et votre logo confirmés sur une planche physique.' },
        { title: 'Réception et entretien', body: 'Livraison, pièces détachées et programme de réassort pour les saisons futures.' },
      ],
      caseStudy: {
        title: 'Flotte clients pour un resort côtier',
        body: 'Un resort côtier a équipé son programme de plage avec 40 planches gonflables à marque dans les couleurs du resort, avec des pagaies et des pompes à marque. Les planches se stockent dans un seul placard hors saison, et la flotte a été renouvelée à qualité constante après la deuxième saison.',
        tags: ['Flotte clients à marque', 'Stockage gonflable', 'Renouvellement saisonnier'],
      },
      faqs: [
        {
          q: 'Les resorts peuvent-ils personnaliser l\'équipement SUP avec leur logo ?',
          a: 'Oui. Les resorts peuvent personnaliser les graphismes, les couleurs et les accessoires selon les exigences du projet — marquage complet de la planche dans les couleurs de l\'établissement.',
        },
        {
          q: 'Pouvez-vous fournir plusieurs unités SUP pour l\'exploitation d\'un resort ?',
          a: 'Oui. Des solutions de production peuvent être développées selon les besoins de la flotte, de la flotte de démarrage aux programmes de renouvellement saisonnier.',
        },
        {
          q: 'Combien de planches un resort a-t-il besoin ?',
          a: 'La plupart des resorts commencent avec 20–50 planches et évoluent selon la demande. Nous recommandons selon le volume de clients et le littoral, pas selon des estimations.',
        },
        {
          q: 'Les planches gonflables conviennent-elles à un usage en resort ?',
          a: 'Oui. Les SUP gonflables modernes sont extrêmement durables et beaucoup plus faciles à stocker et à transporter — le choix populaire pour les resorts avec un espace de stockage limité.',
        },
        {
          q: 'La flotte peut-elle porter notre logo et nos couleurs ?',
          a: 'Oui — graphismes complets sur la planche, impression du logo, marquage EVA et accessoires à marque font partie intégrante du programme resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Demandez une solution SUP pour votre resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Planches d\'équipe pour clubs',
      metaTitle: 'Équipement SUP pour clubs et équipes',
      metaDescription:
        'iSupfactory propose des solutions d\'équipement SUP personnalisé pour clubs, équipes et événements, incluant le graphisme, les spécifications et l\'accompagnement de production.',
      kicker: 'Planches d\'équipe pour clubs',
      serviceType: 'Équipement SUP pour clubs et équipes',
      answer:
        'Les clubs et équipes obtiennent des flottes durables et cohérentes dans leurs couleurs : placement du logo, longueurs de pagaie personnalisées et lots d\'accessoires sur une seule spécification de planche standardisée, afin que les réparations et les pièces de rechange restent simples lors des réassorts. Le MOQ démarre à 90–100+ unités (volume) ; des lots pilotes de 20–50 unités sont disponibles pour valider la spécification.',
      h1: 'Équipement SUP personnalisé pour clubs et équipes',
      intro: [
        'Les clubs de paddle ont besoin de planches qui résistent à l\'entraînement quotidien, affichent les couleurs de l\'équipe et restent cohérentes lors des réassorts. Nous fabriquons des planches d\'équipe personnalisées avec le nom et les couleurs de votre club, à des tarifs avantageux pour les flottes.',
        'Les programmes de club incluent également le volet pratique : pièces détachées, guide de réparation et accompagnement des réassorts à qualité constante.',
      ],
      scenario: {
        title: 'Votre club organise des entraînements et des sessions d\'équipe',
        body: 'Les planches sont utilisées quotidiennement par les membres et représentent le club lors d\'événements et de compétitions. Vous souhaitez un équipement d\'équipe à l\'image de votre club, robuste et sans gérer vous-même la relation avec l\'usine.',
      },
      pairs: [
        {
          problem: 'Les planches d\'entraînement subissent un usage intensif et répété.',
          solution: 'Construction renforcée conçue pour un usage professionnel quotidien, avec guide de réparation et support pour les pièces détachées.',
        },
        {
          problem: 'La flotte apparaît disparate et sans identité.',
          solution: 'Le nom, les couleurs et le logo du club imprimés sur chaque planche pour une flotte d\'équipe unifiée.',
        },
        {
          problem: 'L\'extension de la flotte nécessite de rechercher des références compatibles.',
          solution: 'Les réassorts s\'effectuent sur les mêmes plateformes vérifiées : les nouvelles planches correspondent parfaitement aux existantes.',
        },
        {
          problem: 'Les budgets flotte sont limités.',
          solution: 'Tarifs dégressifs pour les flottes et interlocuteur dédié pour les réassorts, les pièces et la maintenance.',
        },
      ],
      steps: [
        { title: 'Présentez votre club', body: 'Nombre de membres, types de sessions et équipement actuel.' },
        { title: 'Choisissez les types de planches', body: 'Planches d\'entraînement, de début et d\'équipe adaptées à votre programme.' },
        { title: 'Ajoutez la marque du club', body: 'Nom, couleurs et logo appliqués sur les planches et les accessoires.' },
        { title: 'Commandez et développez', body: 'Approvisionnement de la flotte, pièces détachées et réassorts à qualité constante.' },
      ],
      caseStudy: {
        title: 'Renouvellement de la flotte d\'un club',
        body: 'Un club de paddle a renouvelé son image avec 25 planches d\'entraînement à marque et des pièces de rechange. Les membres s\'entraînent avec un équipement unifié, et le club a étendu sa flotte la saison suivante avec un réassort identique.',
        tags: ['Marque du club', 'Renouvellement de flotte', 'Support pièces'],
      },
      faqs: [
        {
          q: 'Les clubs de SUP peuvent-ils personnaliser les planches d\'équipe ?',
          a: 'Oui. Les clubs peuvent personnaliser les graphismes, les couleurs et les configurations produit — le nom, les couleurs et le logo du club sur chaque planche.',
        },
        {
          q: 'Pouvez-vous assurer une production SUP pour des événements ?',
          a: 'Oui. Des plans de production peuvent être développés selon les besoins de l\'événement, incluant des planches et accessoires édition spéciale.',
        },
        {
          q: 'Quelles planches conviennent le mieux à l\'entraînement en club ?',
          a: 'Des planches stables et robustes adaptées au niveau des membres — planches larges de début pour les cours et planches de randonnée pour l\'entraînement en distance.',
        },
        {
          q: 'Les clubs bénéficient-ils de tarifs dégressifs pour les flottes ?',
          a: 'Oui — les flottes de club bénéficient de tarifs dégressifs et d\'un interlocuteur dédié pour les réassorts, les pièces et la maintenance.',
        },
        {
          q: 'Les planches endommagées peuvent-elles être réparées ou remplacées ?',
          a: 'Nous fournissons des pièces de rechange, un guide de réparation et un accompagnement pour les réassorts afin de maintenir la cohérence de la flotte.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Parlez de votre projet SUP club',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programme SUP scolaire',
      metaTitle: 'Équipement SUP scolaire | Planches personnalisées pour l\'éducation',
      metaDescription:
        'Des solutions d\'équipement SUP sûres et fiables pour écoles, camps et organismes, avec un accompagnement de production personnalisée de iSupfactory.',
      kicker: 'Programme SUP scolaire',
      serviceType: 'Équipement SUP pour écoles et programmes',
      answer:
        'Pour les écoles et programmes éducatifs, nous fournissons des planches stables et accessibles aux débutants, avec guide de sécurité imprimé, pagaies rembourrées et accessoires de protection, dimensionnées en fonction de vos effectifs et de vos contraintes de stockage. Le lot standard est de 90–100+ unités par rouleau de 150 m, avec des lots pilotes de 20–50 unités ; les délais s\'adaptent au calendrier d\'approvisionnement scolaire.',
      h1: 'Solutions SUP sûres et fiables pour écoles et programmes',
      intro: [
        'Les écoles abordent le paddle différemment : grands groupes, niveaux hétérogènes, exigences de sécurité strictes et budgets éducatifs. Notre programme scolaire propose des planches stables et accessibles aux débutants, des packs adaptés aux effectifs et des conseils du point de vue de l\'instructeur.',
        'L\'approvisionnement en volume et l\'accompagnement des réassorts maintiennent l\'équipement disponible pour de nouvelles promotions année après année.',
      ],
      scenario: {
        title: 'Vous enseignez le paddle à des élèves',
        body: 'Les groupes sont importants et les niveaux de compétence variés. Vous avez besoin de planches stables et sûres pour les débutants, de quantités adaptées à la taille des groupes et d\'un programme compatible avec le budget et les cycles d\'approvisionnement scolaires.',
      },
      pairs: [
        {
          problem: 'Les élèves ont besoin d\'une stabilité maximale sur l\'eau.',
          solution: 'Planches de début larges et à grand volume, et planches multi-places conçues pour être indulgentes avec les premières fois.',
        },
        {
          problem: 'La taille des groupes exige un équipement suffisant et uniforme.',
          solution: 'Tarifs de programme en volume selon la taille des groupes, avec une qualité identique sur chaque planche.',
        },
        {
          problem: 'Les instructeurs gèrent la sécurité avec peu de moyens.',
          solution: 'Les planches incluent des consignes d\'utilisation claires, et nous recommandons les quantités et l\'agencement pour votre zone d\'eau.',
        },
        {
          problem: 'L\'équipement doit durer sur plusieurs promotions d\'élèves.',
          solution: 'Construction renforcée avec pièces détachées et accompagnement des réassorts pour une longue durée de vie du programme.',
        },
      ],
      steps: [
        { title: 'Présentez votre programme', body: 'Taille des groupes, zone d\'eau, configuration des instructeurs et cycle budgétaire.' },
        { title: 'Construisez le pack', body: 'Types et quantités de planches adaptés à la pédagogie, pas à des estimations.' },
        { title: 'Validation de l\'échantillon', body: 'Vérifiez la stabilité, la construction et la finition sur une planche physique.' },
        { title: 'Livraison et renouvellement', body: 'Approvisionnement en volume, pièces détachées et réassorts pour les nouvelles promotions.' },
      ],
      caseStudy: {
        title: 'Programme nautique scolaire',
        body: 'Une école a lancé un cours de paddle avec 15 planches de début et des planches multi-places pour les premières leçons. Les instructeurs ont constaté des progrès plus rapides lors de la première session grâce aux plateformes stables, et le programme a renouvelé l\'équipement avec un réassort identique l\'année suivante.',
        tags: ['Flotte de début', 'Lancement de programme', 'Commandes de renouvellement'],
      },
      faqs: [
        {
          q: 'Quel équipement SUP convient aux écoles ?',
          a: 'Le choix de l\'équipement SUP dépend de l\'âge des utilisateurs, du contexte d\'utilisation et des exigences du programme — les planches larges et stables sont le choix standard pour l\'enseignement.',
        },
        {
          q: 'Les écoles peuvent-elles personnaliser l\'équipement SUP ?',
          a: 'Oui. Les écoles peuvent personnaliser les graphismes, les couleurs et les packs d\'équipement selon leur programme.',
        },
        {
          q: 'Quelles planches conviennent le mieux aux cours de SUP scolaires ?',
          a: 'Les planches de début larges et stables et les planches multi-places sont idéales — leur volume les rend indulgentes pour les débutants et stables avec plusieurs rameurs.',
        },
        {
          q: 'Les quantités peuvent-elles correspondre à la taille de nos groupes ?',
          a: 'Oui — les tarifs de programme sont construits autour des quantités par groupe, et nous recommandons les chiffres selon votre zone d\'eau et votre rythme de rotation.',
        },
        {
          q: 'Travaillez-vous avec les calendriers d\'approvisionnement scolaires ?',
          a: 'Oui. Nous planifions les délais d\'échantillonnage et de production en fonction des cycles budgétaires et saisonniers scolaires.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Parlez de votre programme SUP scolaire',
    },
  ],
  de: [
    {
      slug: 'custom-sup',
      navLabel: 'Individuelle SUP-Fertigung',
      metaTitle: 'Individuelle SUP-Entwicklung | Lösungen für maßgeschneiderte Paddelboards',
      metaDescription:
        'Entwickeln Sie individuelle SUP-Produkte mit iSupfactory. Wir unterstützen Produktanforderungen, Individualisierung, Prototypen und Fertigung für Unternehmen und Organisationen.',
      kicker: 'Hersteller individueller SUPs',
      serviceType: 'Entwicklung individueller SUP-Produkte',
      answer:
        'Wir entwickeln aufblasbare SUPs, Hardboards und Zubehör nach Ihren Anforderungen — Form, Grafiken, Materialien und Verpackung — von der Konstruktion über Muster bis zur Produktion. Individuelle Projekte starten ab 90–100+ Stück pro 150-m-Rolle (Menge); Muster versenden wir in 7–12 Tagen, die Produktion dauert 25–35 Tage nach bestätigter Bestellung und Anzahlung.',
      h1: 'Individuelle SUP-Produkte, die auf Ihre Anforderungen zugeschnitten sind',
      intro: [
        'Sie brauchen Paddelboards nach Ihrer Spezifikation — Form, Grafiken, Materialien, Verpackung — ohne selbst eine Fabrik zu betreiben. Wir sind der Fertigungspartner, der Ihre Anforderung aufnimmt und ein lieferbares Produkt zurückgibt.',
        'Jedes Projekt wird von einem festen Spezialisten betreut, der Design, Muster, Produktion und Lieferung steuert, sodass Sie jederzeit wissen, wo Ihr Auftrag steht.',
      ],
      scenario: {
        title: 'Sie brauchen Boards nach Ihrer Spezifikation',
        body: 'Eine Produktanforderung — kein Katalogprodukt. Ihre Formpräferenzen, Ihre Grafiken, Ihr Qualitätsniveau, Ihre Verpackung. Wir konstruieren, bemustern und produzieren auf erprobten Plattformen, mit Flexibilität schon ab dem ersten kleinen Los.',
      },
      pairs: [
        {
          problem: 'Fabrikkataloge bieten nur Standarddesigns, die Sie nicht ändern können.',
          solution: 'Wir produzieren individuelle Boards mit Ihren Formen, Grafiken und Spezifikationen — vom ersten Muster bis zur vollen Serienproduktion.',
        },
        {
          problem: 'Hohe Mindestmengen binden Sie an Lagerbestände, bevor der Markt validiert ist.',
          solution: 'Individuelle Mengenproduktion startet ab 90–100+ Stück pro Design, während Pilotproduktionen auf bestehenden Plattformen ab 20–50 Stück möglich sind — erste Lose bleiben klein, der Stückpreis bleibt fair.',
        },
        {
          problem: 'Sie haben kein Design- oder Engineering-Team an Ihrer Seite.',
          solution: 'Unser hauseigenes Design- und Engineering-Team verwandelt Idee, Skizze oder Referenzboard in produktionsreife Zeichnungen.',
        },
        {
          problem: 'Unbekannte Fabrikqualität und langsame Kommunikation.',
          solution: 'Ein Projektspezialist betreut Muster, Qualitätskontroll-Meilensteine und Liefertermine vom Anfang bis zum Ende — ein Ansprechpartner, klare Updates.',
        },
      ],
      steps: [
        { title: 'Projekt einreichen', body: 'Teilen Sie uns Ihre Anforderungen mit oder senden Sie Skizzen und Referenzbilder.' },
        { title: 'Design und Muster', body: 'Wir entwickeln die Zeichnungen und versenden innerhalb von 7–12 Tagen ein physisches Muster.' },
        { title: 'Freigabe und Produktion', body: 'Nach Ihrer Freigabe läuft die Produktion 25–35 Tage mit mehrstufiger Qualitätskontrolle.' },
        { title: 'Lieferung und Nachbestellung', body: 'Weltweiter Export mit professioneller Verpackung, plus Nachbestell-Service bei gleichbleibender Qualität.' },
      ],
      caseStudy: {
        title: 'Sortimentserweiterung einer Outdoor-Marke',
        body: 'Eine Outdoor-Ausrüstungsmarke stieg mit einem gebrandeten Touring-Board in den Paddelsport ein. Wir entwickelten das Board aus einer groben Skizze, erreichten die Musterfreigabe in 15 Tagen und fertigten die erste Serie in 25–35 Tagen.',
        tags: ['Board-Entwicklung', 'Gebrandete Grafiken', 'Erste Serienproduktion'],
      },
      faqs: [
        {
          q: 'Können Sie ein SUP-Produkt aus meiner Idee entwickeln?',
          a: 'Ja. Wir unterstützen Sie bei der Bewertung Ihrer Anforderungen und entwickeln eine produktionsreife Lösung — vom Konzept und den Zeichnungen bis zum physischen Muster.',
        },
        {
          q: 'Kann ich SUP-Grafiken und Farben individualisieren?',
          a: 'Ja. Individuelle Grafiken, Farben und Branding-Elemente können je nach Projektanforderung entwickelt werden.',
        },
        {
          q: 'Wie hoch ist die Mindestbestellmenge für individuelle SUP-Fertigung?',
          a: 'Individuelle Mengenproduktion startet ab 90–100+ Stück pro Design, mit Pilotproduktionen ab 20–50 Stück auf bestehenden Plattformen. Größere Mengen sichern bessere Stückpreise, und Nachbestellungen behalten Ihr Werkzeug und Ihre Designs.',
        },
        {
          q: 'Was kann an einem Board individualisiert werden?',
          a: 'Form und Maße, Konstruktion und Materialien, Grafiken und Logos, EVA-Pad-Layout, Zubehör (Paddel, Pumpe, Tasche) und Verpackung.',
        },
        {
          q: 'Stellen Sie vor der Produktion Muster bereit?',
          a: 'Ja — vor jeder Serie wird ein physisches Muster produziert und freigegeben. Die Musterzeit beträgt in der Regel 7–12 Tage.',
        },
        {
          q: 'Können Sie nur mit meinen Marken-Assets arbeiten, ohne ein volles Designteam?',
          a: 'Ja. Unser Designteam entwickelt produktionsreife Vorlagen aus Ihrem Logo, Ihren Markenfarben oder einem groben Konzept.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Besprechen Sie Ihr individuelles SUP-Projekt',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Paddleboards unter Privatlabel',
      metaTitle: 'SUP-Fertigung unter Privatlabel | Individuelle SUP-Produktion',
      metaDescription:
        'iSupfactory unterstützt die SUP-Fertigung unter Privatlabel für bestehende Marken — von der Spezifikation bis zur Produktion individueller SUP-Produkte.',
      kicker: 'Paddleboards unter Privatlabel',
      serviceType: 'SUP-Fertigung unter Privatlabel',
      answer:
        'Privatlabel bringt Ihre Marke auf erprobte, produktionsreife SUP-Plattformen ohne neues Werkzeug. Wählen Sie ein Basismodell, bringen Sie Logo, Farben, Verpackung und Zubehör an und bestellen Sie ab 90–100+ Stück pro 150-m-Rolle (Menge). Das ist der schnellste und risikoärmste Weg zum Launch; Muster dauern 7–12 Tage, die Produktion 25–35 Tage nach Bestellung.',
      h1: 'Unterstützung bei der SUP-Fertigung unter Privatlabel für Ihre Marke',
      intro: [
        'Die Privatlabel-Produktion ermöglicht es Ihnen, eine Paddelboard-Linie unter eigener Marke zu launchen, ohne in Werkzeug oder eine Fabrik zu investieren. Logo, Farben und Verpackung kommen auf qualitätsgeprüfte Plattformen, mit Mengen, die mit der Nachfrage wachsen.',
        'Wir übernehmen die Produktseite, damit Sie sich auf die Marke konzentrieren können: Design, Verpackung und Nachbestell-Management liegen bei uns.',
      ],
      scenario: {
        title: 'Sie haben eine Marke — und brauchen ein Produkt darunter',
        body: 'Eine Markenidentität ohne Lagerbestand. Sie wollen eine verkaufsfähige Paddelboard-Linie mit Ihrem Namen, in einer Menge, die zu Ihrer Phase passt — vom ersten Validierungslos bis zu wiederkehrenden Flotten.',
      },
      pairs: [
        {
          problem: 'Branding nur auf einem Aufkleber — das Produkt wirkt weiterhin generisch.',
          solution: 'Volle Markenintegration: Board-Grafiken, Logo, EVA-Pad-Layout, gebrandetes Paddel, Pumpe, Tasche und Verpackung.',
        },
        {
          problem: 'Die ersten Bestellungen zwingen Sie, Hunderte Einheiten zu kaufen, die Sie vielleicht nicht verkaufen.',
          solution: 'Starten Sie mit einem Pilotlos von 20–50 Einheiten auf einer Standardplattform und skalieren Sie auf eine Standard-Mengenproduktion ab 90–100+ Stück — validieren Sie den Markt vor großen Losen.',
        },
        {
          problem: 'Design- und Verpackungsentwicklung scheint unerreichbar.',
          solution: 'Ihre Marken-Assets werden von unserem Designteam in produktionsreife Board- und Verpackungsvorlagen überführt.',
        },
        {
          problem: 'Nachbestellungen schwanken in Qualität oder Verfügbarkeit.',
          solution: 'Werkzeug und Designs bleiben Ihr Eigentum, und Nachbestellungen laufen auf denselben geprüften Plattformen bei gleichbleibender Qualität.',
        },
      ],
      steps: [
        { title: 'Marke teilen', body: 'Senden Sie Ihr Logo, Ihre Farben und vorhandene Marken-Assets.' },
        { title: 'Vorlagen entwickeln', body: 'Wir gestalten Board-Grafiken, EVA-Layout und Verpackung rund um Ihre Marke.' },
        { title: 'Muster freigeben', body: 'Ein physisches Muster bestätigt Farben, Finish und Verpackung.' },
        { title: 'Produzieren und liefern', body: 'Die Produktion läuft nach Ihrer Menge, mit Qualitätskontrolle und Export komplett aus einer Hand.' },
      ],
      caseStudy: {
        title: 'Neue Marke, erster Produktionsauftrag',
        body: 'Ein Sport-Händler startete seine Paddelboard-Linie mit nur einem Logo. Wir entwickelten die komplette Board- und Verpackungsvorlage, produzierten eine erste Charge von 50 Stück zum Markttest und skalierten innerhalb einer Saison auf einen vollen Produktionsauftrag.',
        tags: ['Markenentwicklung', 'Verpackungsdesign', 'Skalierte Produktion'],
      },
      faqs: [
        {
          q: 'Was ist SUP-Fertigung unter Privatlabel?',
          a: 'Privatlabel-SUP-Fertigung ermöglicht es Unternehmen, SUP-Produkte unter eigener Marke mit individuellen Spezifikationen und Produktionsunterstützung zu verkaufen.',
        },
        {
          q: 'Können bestehende Marken neue SUP-Produkte entwickeln?',
          a: 'Ja. iSupfactory unterstützt Marken beim Einstieg ins SUP-Segment — Produktauswahl, Spezifikationsanpassung, individuelle Grafiken und Fertigung.',
        },
        {
          q: 'Was ist in einem Privatlabel-SUP-Programm enthalten?',
          a: 'Ihre Marke auf dem Board selbst — Grafiken, Logo, EVA-Pad — plus optional gebrandetes Paddel, Pumpe, Rucksack und Verpackung: ein komplettes verkaufsfähiges Produkt unter Ihrem Namen.',
        },
        {
          q: 'Kann das Design zwischen Bestellungen geändert werden?',
          a: 'Ja. Sobald die Marken-Assets produktionsreif sind, können Nachbestellungen Grafiken, Farben oder Verpackung jederzeit aktualisieren.',
        },
        {
          q: 'Wir haben nur ein Logo. Können Sie trotzdem helfen?',
          a: 'Ja. Unser Designteam entwickelt die komplette Board- und Verpackungsvorlage aus Ihrem Logo und Ihren Markenfarben.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Besprechen Sie Ihr Privatlabel-Projekt',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Paddleboards für Resorts',
      metaTitle: 'SUP-Ausrüstung für Resorts | Gebrandete Boards',
      metaDescription:
        'Erstellen Sie individuelle SUP-Ausrüstung für Resorts und Hotels mit gebrandeten Boards, Zubehör und Produktionsunterstützung von iSupfactory.',
      kicker: 'Paddleboards für Resorts',
      serviceType: 'SUP-Ausrüstung für Resorts und Hotels',
      answer:
        'Wir liefern gebrandete aufblasbare SUPs für Resorts und Hotels, ausgelegt für den täglichen Gästeeinsatz: Hochdruck-Drop-Stitch-Konstruktion, verstärkte Nähte und gestaffelte MOQs von 20–50 Piloteinheiten bis 90–100+ für Flotten-Rollouts. Die Boards tragen Ihr Logo und Ihre Farben, und wir beraten zu Lagerung, Wartung und Nachbestell-Zeitplänen.',
      h1: 'Individuelle SUP-Lösungen für Resorts und Hotels',
      intro: [
        'Paddleboard-Flotten in Resorts müssen täglichen Gästeeinsatz überstehen, sich zwischen den Saisons leicht lagern lassen und Ihre Marke tragen. Wir bauen langlebige, gastfreundliche Boards in Ihren Farben und strukturieren das Flottenprogramm um Ihren Betrieb herum.',
        'Mengen werden aus tatsächlichen Nutzungsmustern abgeleitet, nicht geschätzt — und Nachbestellprogramme halten die Flotte Saison für Saison aktuell.',
      ],
      scenario: {
        title: 'Sie betreiben Wasseraktivitäten für Gäste',
        body: 'Gäste erwarten ein unvergessliches Wassererlebnis, und die Ausrüstung repräsentiert Ihr Haus. Sie brauchen Boards, die für die tägliche Vermietung robust genug, leicht zu lagern und auf Ihr Resort abgestimmt sind.',
      },
      pairs: [
        {
          problem: 'Gästeflotten nutzen sich bei täglichem Verleih schnell ab.',
          solution: 'Verleihtaugliche Konstruktion mit verstärkten Rails und UV-beständigen Materialien, gebaut für wiederholte Einsätze.',
        },
        {
          problem: 'Der Lagerraum außerhalb der Saison ist begrenzt.',
          solution: 'Lagerfreundliche aufblasbare Optionen, die nach Saisonende in einen Schrank passen.',
        },
        {
          problem: 'Die Ausrüstung wirkt generisch, nicht wie Ihr Haus.',
          solution: 'Vollflächige Grafiken, Logos und EVA-Branding in Ihren Resortfarben — inklusive gebrandetem Zubehör.',
        },
        {
          problem: 'Austausch und Erneuerung der Flotte erfolgen unkoordiniert.',
          solution: 'Ein Flotten-Nachbestellprogramm mit gleichbleibender Qualität, Ersatzteil-Support und ehrlicher Mengenberatung.',
        },
      ],
      steps: [
        { title: 'Betrieb beschreiben', body: 'Gästevolumen, Uferbereich, Lagerung und Saisonlänge.' },
        { title: 'Flottenplan erhalten', body: 'Wir empfehlen Board-Typen und Mengen auf Basis der Nutzungsmuster.' },
        { title: 'Gebrandetes Muster freigeben', body: 'Ihre Farben und Ihr Logo auf einem physischen Board bestätigt.' },
        { title: 'Erhalten und pflegen', body: 'Lieferung, Ersatzteile und ein Nachbestellprogramm für kommende Saisons.' },
      ],
      caseStudy: {
        title: 'Gästeflotte eines Küstenresorts',
        body: 'Ein Küstenresort stattete sein Strandprogramm mit 40 gebrandeten aufblasbaren Boards in Resortfarben aus, inklusive gebrandeter Paddel und Pumpen. Off-Season passen die Boards in einen einzigen Schrank, und die Flotte wurde nach der zweiten Saison bei gleichbleibender Qualität erneuert.',
        tags: ['Gebrandete Gästeflotte', 'Lagerung aufblasbarer Boards', 'Saisonale Erneuerung'],
      },
      faqs: [
        {
          q: 'Können Resorts SUP-Ausrüstung mit ihrem Logo individualisieren?',
          a: 'Ja. Resorts können Grafiken, Farben und Zubehör nach Projektanforderung individualisieren — vollflächiges Branding in den Farben Ihres Hauses.',
        },
        {
          q: 'Können Sie mehrere SUP-Einheiten für den Resortbetrieb liefern?',
          a: 'Ja. Produktionslösungen können nach Flottenbedarf entwickelt werden — von der Startflotte bis zu saisonalen Erneuerungsprogrammen.',
        },
        {
          q: 'Wie viele Boards braucht ein Resort?',
          a: 'Die meisten Resorts starten mit 20–50 Boards und skalieren mit der Nachfrage. Wir empfehlen Mengen anhand von Gästevolumen und Uferbereich, nicht nach Bauchgefühl.',
        },
        {
          q: 'Sind aufblasbare Boards für den Resorteinsatz geeignet?',
          a: 'Ja. Moderne aufblasbare SUP-Boards sind extrem langlebig und deutlich einfacher zu lagern und zu transportieren — die beliebte Wahl für Resorts mit begrenztem Stauraum.',
        },
        {
          q: 'Kann die Flotte unser Logo und unsere Farben tragen?',
          a: 'Ja — vollflächige Grafiken, Logodruck, EVA-Pad-Branding und gebrandetes Zubehör gehören zum Resortprogramm.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Resort-SUP-Lösung anfragen',
    },
    {
      slug: 'club-sup',
      navLabel: 'Individuelle Team-Boards für Clubs',
      metaTitle: 'SUP-Ausrüstung für Clubs und Teams',
      metaDescription:
        'iSupfactory bietet individuelle SUP-Ausrüstungslösungen für Clubs, Teams und Events — inklusive Grafiken, Spezifikationen und Produktionsunterstützung.',
      kicker: 'Individuelle Team-Boards für Clubs',
      serviceType: 'SUP-Ausrüstung für Clubs und Teams',
      answer:
        'Clubs und Teams erhalten langlebige, konsistente Flotten in ihren Farben: Logo-Platzierung, individuelle Paddellängen und Zubehörpakete auf einer standardisierten Board-Spezifikation, sodass Reparaturen und Ersatzteile über Nachbestellungen hinweg einfach bleiben. Das MOQ startet bei 90–100+ Stück (Menge); Pilotproduktionen ab 20–50 Einheiten sind verfügbar, um die Spezifikation vorab zu validieren.',
      h1: 'Individuelle SUP-Ausrüstung für Clubs und Teams',
      intro: [
        'Paddelclubs brauchen Boards, die tägliches Training überstehen, wie das Team aussehen und über Nachbestellungen hinweg konsistent bleiben. Wir produzieren individuelle Team-Boards mit Ihrem Clubnamen und Ihren Farben zu flottenfreundlichen Konditionen.',
        'Clubprogramme umfassen auch die praktische Seite: Ersatzteile, Reparaturhinweise und Nachbestell-Support bei gleicher Qualität.',
      ],
      scenario: {
        title: 'Ihr Club betreibt Training und Team-Sessions',
        body: 'Die Boards werden täglich von Mitgliedern genutzt und repräsentieren den Club bei Events und Regatten. Sie wollen langlebige Team-Ausrüstung mit Club-Branding, ohne selbst die Fabrikbeziehung managen zu müssen.',
      },
      pairs: [
        {
          problem: 'Trainings-Boards werden stark und wiederholt genutzt.',
          solution: 'Verstärkte Konstruktion für den täglichen professionellen Einsatz, mit Reparaturhinweisen und Ersatzteil-Support.',
        },
        {
          problem: 'Flotten wirken zusammengewürfelt und ohne Branding.',
          solution: 'Clubname, Farben und Logo auf jedem Board für eine einheitliche Team-Flotte.',
        },
        {
          problem: 'Flottenausbau bedeutet die Jagd nach passenden Beständen.',
          solution: 'Nachbestellungen laufen auf denselben geprüften Plattformen, sodass neue Boards zu bestehenden passen.',
        },
        {
          problem: 'Flottenbudgets sind knapp.',
          solution: 'Flottenpreise und ein fester Ansprechpartner für Nachbestellungen, Teile und Wartungsfragen.',
        },
      ],
      steps: [
        { title: 'Über den Club berichten', body: 'Mitgliederzahl, Session-Arten und aktuelle Ausrüstung.' },
        { title: 'Board-Typen wählen', body: 'Trainings-, Einsteiger- und Team-Formen passend zu Ihrem Programm.' },
        { title: 'Club-Branding ergänzen', body: 'Name, Farben und Logo auf Boards und Zubehör.' },
        { title: 'Bestellen und wachsen', body: 'Flottenbelieferung, Ersatzteile und konsistente Nachbestellungen.' },
      ],
      caseStudy: {
        title: 'Flottenerneuerung eines Clubs',
        body: 'Ein Paddelclub erneuerte mit 25 gebrandeten Trainings-Boards und Ersatzteilen sein Image. Die Mitglieder trainieren auf einheitlicher Ausrüstung, und der Club erweiterte die Flotte in der Folgesaison mit einer identischen Nachbestellung.',
        tags: ['Club-Branding', 'Flottenerneuerung', 'Ersatzteil-Support'],
      },
      faqs: [
        {
          q: 'Können SUP-Clubs Team-Boards individualisieren?',
          a: 'Ja. Clubs können Grafiken, Farben und Produktkonfigurationen individualisieren — Clubname, Farben und Logo auf jedem Board.',
        },
        {
          q: 'Unterstützen Sie eventbasierte SUP-Produktion?',
          a: 'Ja. Produktionsplanung kann nach Eventanforderungen entwickelt werden, einschließlich Event-Edition-Boards und Zubehör.',
        },
        {
          q: 'Welche Boards eignen sich am besten für das Clubtraining?',
          a: 'Stabile, langlebige Boards passend zum Niveau Ihrer Mitglieder — breite Einsteigerformen für den Unterricht und Touring-Formen für das Distanztraining.',
        },
        {
          q: 'Bieten Sie Flottenpreise für Clubs?',
          a: 'Ja — Mengenrabatte gelten für Clubflotten, mit einem festen Ansprechpartner für Nachbestellungen, Teile und Wartungsfragen.',
        },
        {
          q: 'Können beschädigte Boards repariert oder ersetzt werden?',
          a: 'Wir stellen Ersatzteile, Reparaturhinweise und Nachbestell-Support bereit, damit die Flotte konsistent bleibt.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Besprechen Sie Ihr Club-SUP-Projekt',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP-Programm für Schulen',
      metaTitle: 'SUP-Ausrüstung für Schulen | Individuelle Paddelboards für den Unterricht',
      metaDescription:
        'Sichere und zuverlässige SUP-Ausrüstungslösungen für Schulen, Camps und Organisationen mit individueller Produktionsunterstützung von iSupfactory.',
      kicker: 'SUP-Programm für Schulen',
      serviceType: 'SUP-Ausrüstung für Schulen und Programme',
      answer:
        'Für Schulen und Bildungsprogramme liefern wir stabile, anfängergeeignete Boards mit gedruckten Sicherheitshinweisen, gepolsterten Paddeln und Schutzzubehör, abgestimmt auf Ihre Klassengrößen und Lagerung. Die Standard-Mengencharge beträgt 90–100+ Stück pro 150-m-Rolle mit Pilotproduktionen ab 20–50 Einheiten; die Lieferzeiten folgen dem Beschaffungszyklus der Schulen.',
      h1: 'Sichere und zuverlässige SUP-Lösungen für Schulen und Programme',
      intro: [
        'Schulen betreiben Paddelsport anders: große Klassen, gemischte Könnensniveaus, strenge Sicherheitsanforderungen und Bildungsbudgets. Unser Schulprogramm bietet stabile, anfängergeeignete Boards, Paketoptionen passend zur Klassengröße und Beratung aus der Perspektive von Instruktoren.',
        'Mengenbelieferung und Nachbestell-Support halten die Ausrüstung Jahr für Jahr für neue Schülerjahrgänge verfügbar.',
      ],
      scenario: {
        title: 'Sie unterrichten Paddelsport bei Schülern',
        body: 'Klassen sind groß, und die Könnensniveaus variieren. Sie brauchen Boards, die für Anfänger stabil und sicher sind, Mengen passend zur Klassengröße und ein Ausrüstungsprogramm, das in Schulbudget und Beschaffungszyklus passt.',
      },
      pairs: [
        {
          problem: 'Schüler benötigen maximale Stabilität auf dem Wasser.',
          solution: 'Breite, voluminöse Einsteiger-Boards und Mehrpersonen-Boards, die Anfängern Fehler verzeihen.',
        },
        {
          problem: 'Klassengrößen fordern konsistente Ausrüstung im großen Stil.',
          solution: 'Programmpreise für Klassenmengen, mit identischer Qualität auf jedem Board.',
        },
        {
          problem: 'Instruktoren managen die Sicherheit mit begrenzter Unterstützung.',
          solution: 'Die Boards kommen mit klaren Nutzungshinweisen, und wir beraten zu Mengen und Anordnung für Ihre Wasserfläche.',
        },
        {
          problem: 'Die Ausrüstung muss mehrere Schülerjahrgänge überstehen.',
          solution: 'Verstärkte Konstruktion plus Ersatzteile und Nachbestell-Support für eine lange Programmlaufzeit.',
        },
      ],
      steps: [
        { title: 'Programm teilen', body: 'Klassengrößen, Wasserfläche, Instruktoren-Setup und Budgetzyklus.' },
        { title: 'Paket bauen', body: 'Board-Typen und Mengen passend zum Unterricht, nicht nach Schätzung.' },
        { title: 'Muster freigeben', body: 'Stabilität, Konstruktion und Finish an einem physischen Board prüfen.' },
        { title: 'Liefern und erneuern', body: 'Mengenbelieferung, Ersatzteile und Nachbestellungen für neue Jahrgänge.' },
      ],
      caseStudy: {
        title: 'Schulisches Wassersportprogramm',
        body: 'Eine Schule startete ein Paddelsport-Wahlfach mit einer Einsteigerflotte von 15 Boards und Mehrpersonen-Boards für die ersten Stunden. Die Instruktoren meldeten schnellere Fortschritte in der ersten Session dank der stabilen Plattformen, und das Programm erneuerte die Ausrüstung im Folgejahr mit einer identischen Nachbestellung.',
        tags: ['Einsteigerflotte', 'Programm-Launch', 'Erneuerungsbestellungen'],
      },
      faqs: [
        {
          q: 'Welche SUP-Ausrüstung eignet sich für Schulen?',
          a: 'Die Auswahl hängt von Alter, Einsatzumfeld und Programmanforderungen ab — breite, stabile Boards sind die Standardwahl für den Unterricht.',
        },
        {
          q: 'Können Schulen SUP-Ausrüstung individualisieren?',
          a: 'Ja. Schulen können Grafiken, Farben und Ausrüstungspakete nach ihrem Programm individualisieren.',
        },
        {
          q: 'Welche Boards eignen sich am besten für den Schulunterricht?',
          a: 'Breite, stabile Einsteiger-Boards und Mehrpersonen-Boards sind ideal — ihr Volumen macht sie anfängertauglich und auch mit mehreren Riders stabil.',
        },
        {
          q: 'Können die Mengen an unsere Klassengrößen angepasst werden?',
          a: 'Ja — die Programmkonditionen sind auf Klassenmengen ausgelegt, und wir empfehlen Zahlen auf Basis Ihrer Wasserfläche und Rotation.',
        },
        {
          q: 'Arbeiten Sie mit schulischen Beschaffungszeitplänen?',
          a: 'Ja. Wir planen Muster- und Produktionslaufzeiten rund um Schulbudget- und Saisonzyklen.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Besprechen Sie Ihr Schul-SUP-Programm',
    },
  ],
  it: [
    {
      slug: 'custom-sup',
      navLabel: 'Produzione SUP personalizzata',
      metaTitle: 'Sviluppo SUP personalizzato | Soluzioni per paddle board personalizzate',
      metaDescription:
        'Sviluppate prodotti SUP personalizzati con iSupfactory. Supportiamo i requisiti di prodotto, la personalizzazione, i prototipi e la produzione per aziende e organizzazioni.',
      kicker: 'Produttore di SUP personalizzati',
      serviceType: 'Sviluppo di prodotti SUP personalizzati',
      answer:
        "Sviluppiamo SUP gonfiabili, tavole rigide e accessori in base ai vostri requisiti — forma, grafiche, materiali e imballaggio — dalla progettazione ai campioni fino alla produzione. I progetti personalizzati partono da 90–100+ pz per rotolo da 150 m (volume); inviamo i campioni in 7–12 giorni e la produzione richiede 25–35 giorni dopo conferma dell’ordine e acconto.",
      h1: 'Prodotti SUP personalizzati in base ai vostri requisiti',
      intro: [
        'Vi servono paddle board costruite secondo le vostre specifiche — forma, grafiche, materiali, imballaggio — senza gestire una fabbrica da soli. Siamo il partner di produzione che recepisce la vostra esigenza e vi consegna un prodotto pronto.',
        'Ogni progetto è seguito da uno specialista dedicato che gestisce design, campioni, produzione e consegna, così sapete sempre a che punto è il vostro ordine.',
      ],
      scenario: {
        title: 'Vi servono tavole secondo le vostre specifiche',
        body: 'Un requisito di prodotto — non un prodotto da catalogo. Le vostre preferenze di forma, le vostre grafiche, il vostro livello di qualità, il vostro imballaggio. Progettiamo, realizziamo i campioni e produciamo su piattaforme collaudate, con flessibilità fin dal primo piccolo lotto.',
      },
      pairs: [
        {
          problem: 'I cataloghi di fabbrica offrono solo design standard che non potete modificare.',
          solution: 'Produciamo tavole personalizzate con le vostre forme, grafiche e specifiche — dal primo campione fino alla produzione in serie completa.',
        },
        {
          problem: 'Ordini minimi elevati vi vincolano allo stock prima che il mercato sia validato.',
          solution: 'La produzione personalizzata in volume parte da 90–100+ pz per design, mentre le produzioni pilota su piattaforme esistenti partono da 20–50 pz — i primi lotti restano piccoli e il prezzo unitario resta equo.',
        },
        {
          problem: 'Non avete un team di design o ingegneria al vostro fianco.',
          solution: "Il nostro team interno di design e ingegneria trasforma un’idea, un bozzetto o una tavola di riferimento in disegni pronti per la produzione.",
        },
        {
          problem: 'Qualità di fabbrica sconosciuta e comunicazione lenta.',
          solution: "Uno specialista del progetto segue campioni, tappe del controllo qualità e scadenze di consegna dall’inizio alla fine — un unico referente e aggiornamenti chiari.",
        },
      ],
      steps: [
        { title: 'Inviate il progetto', body: 'Comunicateci i vostri requisiti oppure inviate bozzetti e immagini di riferimento.' },
        { title: 'Design e campione', body: 'Sviluppiamo i disegni e spediamo un campione fisico entro 7–12 giorni.' },
        { title: 'Approvazione e produzione', body: 'Dopo la vostra approvazione, la produzione richiede 25–35 giorni con controllo qualità in più punti.' },
        { title: 'Consegna e riordino', body: 'Esportazione mondiale con imballaggio professionale, oltre a supporto per i riordini con qualità costante.' },
      ],
      caseStudy: {
        title: 'Estensione di gamma di un brand outdoor',
        body: "Un brand di attrezzatura outdoor è entrato nel mondo del paddling con una tavola touring brandizzata. Abbiamo sviluppato la tavola da un bozzetto approssimativo, ottenuto l’approvazione del campione in 15 giorni e prodotto la prima serie in 25–35 giorni.",
        tags: ['Sviluppo della tavola', 'Grafiche brandizzate', 'Prima produzione in serie'],
      },
      faqs: [
        {
          q: 'Potete sviluppare un prodotto SUP a partire dalla mia idea?',
          a: 'Sì. Vi aiutiamo a valutare i vostri requisiti e a sviluppare una soluzione pronta per la produzione — dal concept e dai disegni fino al campione fisico.',
        },
        {
          q: 'Posso personalizzare le grafiche e i colori del SUP?',
          a: 'Sì. Grafiche, colori ed elementi di branding personalizzati possono essere sviluppati in base ai requisiti del progetto.',
        },
        {
          q: "Qual è la quantità minima d’ordine per la produzione SUP personalizzata?",
          a: 'La produzione personalizzata in volume parte da 90–100+ pz per design, con produzioni pilota da 20–50 pz su piattaforme esistenti. Quantità maggiori garantiscono prezzi unitari migliori e i riordini mantengono i vostri stampi e design.',
        },
        {
          q: 'Cosa si può personalizzare su una tavola?',
          a: 'Forma e dimensioni, costruzione e materiali, grafiche e loghi, layout del pad EVA, accessori (pagaia, pompa, borsa) e imballaggio.',
        },
        {
          q: 'Fornite campioni prima della produzione?',
          a: 'Sì: prima di ogni serie viene realizzato e approvato un campione fisico. Il tempo di campionatura è in genere di 7–12 giorni.',
        },
        {
          q: 'Potete lavorare solo con i miei asset di marca, senza un team di design completo?',
          a: 'Sì. Il nostro team di design sviluppa grafiche pronte per la produzione dal vostro logo, dai colori del brand o da un concept approssimativo.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Parliamo del vostro progetto SUP personalizzato',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Paddle board private label',
      metaTitle: 'Produzione SUP private label | Produzione SUP personalizzata',
      metaDescription:
        'iSupfactory supporta la produzione SUP private label per brand esistenti, aiutando a sviluppare prodotti SUP personalizzati dalle specifiche fino alla produzione.',
      kicker: 'Paddle board private label',
      serviceType: 'Produzione SUP private label',
      answer:
        "Il private label mette il vostro brand su piattaforme SUP collaudate e pronte per la produzione, senza nuovi stampi. Scegliete un modello base, applicate logo, colori, imballaggio e accessori e ordinate da 90–100+ pz per rotolo da 150 m (volume). È il modo più rapido e a minor rischio per lanciarsi; i campioni richiedono 7–12 giorni e la produzione 25–35 giorni dopo l’ordine.",
      h1: 'Produzione SUP private label per il vostro brand',
      intro: [
        'La produzione private label vi permette di lanciare una linea di paddle board con il vostro marchio senza investire in stampi o in una fabbrica. Logo, colori e imballaggio vengono applicati su piattaforme certificate per la qualità, con quantità che crescono con la domanda.',
        'Ci occupiamo noi del lato prodotto, così voi potete concentrarvi sul brand: design, imballaggio e gestione dei riordini sono a nostro carico.',
      ],
      scenario: {
        title: 'Avete un brand — e vi serve un prodotto che lo rappresenti',
        body: "Un’identità di marca senza magazzino. Volete una linea di paddle board vendibile a vostro nome, in una quantità adatta alla vostra fase — dal primo lotto di validazione fino alle flotte ricorrenti.",
      },
      pairs: [
        {
          problem: 'Il branding solo su un adesivo — il prodotto continua a sembrare generico.',
          solution: 'Integrazione completa del brand: grafiche sulla tavola, logo, layout del pad EVA, pagaia brandizzata, pompa, borsa e imballaggio.',
        },
        {
          problem: 'I primi ordini vi costringono ad acquistare centinaia di unità che forse non venderete.',
          solution: 'Iniziate con un lotto pilota di 20–50 unità su una piattaforma standard, poi scalate verso una produzione standard in volume da 90–100+ pz — validate il mercato prima di ordini grandi.',
        },
        {
          problem: 'La creazione di design e imballaggio sembra fuori portata.',
          solution: 'I vostri asset di marca vengono trasformati dal nostro team di design in grafiche per tavola e imballaggio pronte per la produzione.',
        },
        {
          problem: 'I riordini variano in qualità o disponibilità.',
          solution: 'Stampi e design restano di vostra proprietà, e i riordini vengono prodotti sulle stesse piattaforme certificate con qualità costante.',
        },
      ],
      steps: [
        { title: 'Condividete il brand', body: 'Inviate il vostro logo, i colori e gli asset di marca esistenti.' },
        { title: 'Sviluppo delle grafiche', body: 'Progettiamo grafiche per la tavola, layout EVA e imballaggio intorno al vostro brand.' },
        { title: 'Approvazione del campione', body: 'Un campione fisico conferma colori, finitura e imballaggio.' },
        { title: 'Produzione e consegna', body: 'La produzione segue le vostre quantità, con controllo qualità ed esportazione gestiti completamente da noi.' },
      ],
      caseStudy: {
        title: 'Nuovo brand, primo ordine di produzione',
        body: "Un rivenditore sportivo ha lanciato la sua linea di paddle board partendo solo da un logo. Abbiamo sviluppato l’intera grafica di tavola e imballaggio, prodotto una prima partita di 50 pz per il test di mercato e scalato fino a un ordine di produzione completo entro una stagione.",
        tags: ["Sviluppo del brand", "Design dell’imballaggio", 'Produzione scalata'],
      },
      faqs: [
        {
          q: "Cos’è la produzione SUP private label?",
          a: 'La produzione SUP private label permette alle aziende di vendere prodotti SUP con il proprio marchio, con specifiche personalizzate e supporto alla produzione.',
        },
        {
          q: 'I brand esistenti possono sviluppare nuovi prodotti SUP?',
          a: 'Sì. iSupfactory supporta i brand che vogliono entrare nel segmento SUP — selezione del prodotto, adeguamento delle specifiche, grafiche personalizzate e produzione.',
        },
        {
          q: 'Cosa prevede un programma SUP private label?',
          a: 'Il vostro brand sulla tavola stessa — grafiche, logo, pad EVA — più pagaia, pompa, zaino e imballaggio brandizzati opzionali: un prodotto completo e vendibile a vostro nome.',
        },
        {
          q: 'Il design può essere modificato tra un ordine e l’altro?',
          a: 'Sì. Una volta che gli asset di marca sono pronti per la produzione, i riordini possono aggiornare grafiche, colori o imballaggio in qualsiasi momento.',
        },
        {
          q: 'Abbiamo solo un logo. Potete aiutarci comunque?',
          a: "Sì. Il nostro team di design sviluppa l’intera grafica di tavola e imballaggio a partire dal vostro logo e dai colori del brand.",
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Parliamo del vostro progetto private label',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Paddle board per resort',
      metaTitle: 'Attrezzatura SUP per resort | Tavole brandizzate',
      metaDescription:
        'Realizzate attrezzatura SUP personalizzata per resort e hotel con tavole brandizzate, accessori e supporto alla produzione di iSupfactory.',
      kicker: 'Paddle board per resort',
      serviceType: 'Attrezzatura SUP per resort e hotel',
      answer:
        "Forniamo SUP gonfiabili brandizzati per resort e hotel, progettati per l’uso quotidiano degli ospiti: costruzione drop-stitch ad alta pressione, cuciture rinforzate e MOQ scaglionati da 20–50 unità pilota fino a 90–100+ per il lancio delle flotte. Le tavole portano il vostro logo e i vostri colori, e vi consigliamo su stoccaggio, manutenzione e pianificazione dei riordini.",
      h1: 'Soluzioni SUP personalizzate per resort e hotel',
      intro: [
        "Le flotte di paddle board nei resort devono resistere all’uso quotidiano degli ospiti, essere facili da stoccare tra le stagioni e portare il vostro marchio. Costruiamo tavole robuste e adatte agli ospiti nei vostri colori e strutturiamo il programma flotta intorno alla vostra attività.",
        'Le quantità vengono definite in base ai modelli d’uso reali, non a stime — e i programmi di riordino mantengono la flotta aggiornata stagione dopo stagione.',
      ],
      scenario: {
        title: 'Gestite attività acquatiche per gli ospiti',
        body: "Gli ospiti si aspettano un’esperienza sull’acqua indimenticabile e l’attrezzatura rappresenta la vostra struttura. Vi servono tavole abbastanza robuste per il noleggio quotidiano, facili da stoccare e in linea con l’immagine del resort.",
      },
      pairs: [
        {
          problem: 'Le flotte per gli ospiti si usurano in fretta con il noleggio quotidiano.',
          solution: 'Costruzione adatta al noleggio, con rail rinforzati e materiali resistenti ai raggi UV, progettata per un uso ripetuto.',
        },
        {
          problem: 'Lo spazio di stoccaggio fuori stagione è limitato.',
          solution: 'Opzioni gonfiabili facili da stoccare, che a fine stagione stanno in un armadio.',
        },
        {
          problem: 'L’attrezzatura sembra generica, non rappresenta la vostra struttura.',
          solution: 'Grafiche a tutta coperta, loghi e branding EVA nei colori del vostro resort — inclusi accessori brandizzati.',
        },
        {
          problem: 'La sostituzione e il rinnovo della flotta avvengono senza coordinamento.',
          solution: 'Un programma di riordino della flotta con qualità costante, supporto per i ricambi e una consulenza onesta sulle quantità.',
        },
      ],
      steps: [
        { title: 'Descrivete la vostra attività', body: 'Volume di ospiti, zona costiera, stoccaggio e durata della stagione.' },
        { title: 'Ricevete un piano flotta', body: 'Vi consigliamo tipi di tavola e quantità in base ai modelli d’uso.' },
        { title: 'Approvazione del campione brandizzato', body: 'I vostri colori e il vostro logo confermati su una tavola fisica.' },
        { title: 'Ricezione e manutenzione', body: 'Consegna, ricambi e un programma di riordino per le stagioni future.' },
      ],
      caseStudy: {
        title: 'Flotta per ospiti di un resort costiero',
        body: 'Un resort costiero ha equipaggiato il suo programma da spiaggia con 40 tavole gonfiabili brandizzate nei colori del resort, inclusi pagaie e pompe brandizzate. Fuori stagione le tavole stanno in un unico armadio e la flotta è stata rinnovata dopo la seconda stagione con qualità costante.',
        tags: ['Flotta brandizzata per gli ospiti', 'Stoccaggio tavole gonfiabili', 'Rinnovo stagionale'],
      },
      faqs: [
        {
          q: 'I resort possono personalizzare l’attrezzatura SUP con il loro logo?',
          a: 'Sì. I resort possono personalizzare grafiche, colori e accessori in base ai requisiti del progetto — branding a tutta coperta nei colori della vostra struttura.',
        },
        {
          q: 'Potete fornire più unità SUP per l’attività di un resort?',
          a: 'Sì. Possiamo sviluppare soluzioni di produzione in base alle esigenze della flotta — dalla flotta iniziale ai programmi di rinnovo stagionale.',
        },
        {
          q: 'Quante tavole servono a un resort?',
          a: 'La maggior parte dei resort parte con 20–50 tavole e scala in base alla domanda. Consigliamo le quantità in base al volume di ospiti e alla zona costiera, non a sensazioni.',
        },
        {
          q: 'Le tavole gonfiabili sono adatte all’uso in un resort?',
          a: 'Sì. I moderni SUP gonfiabili sono estremamente durevoli e molto più facili da stoccare e trasportare: la scelta più diffusa per i resort con spazio di stoccaggio limitato.',
        },
        {
          q: 'La flotta può portare il nostro logo e i nostri colori?',
          a: 'Sì: grafiche a tutta coperta, stampa del logo, branding del pad EVA e accessori brandizzati fanno parte del programma resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Richiedete una soluzione SUP per il vostro resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Tavole da team personalizzate per club',
      metaTitle: 'Attrezzatura SUP per club e squadre',
      metaDescription:
        'iSupfactory offre soluzioni di attrezzatura SUP personalizzata per club, squadre ed eventi — inclusi grafiche, specifiche e supporto alla produzione.',
      kicker: 'Tavole da team personalizzate per club',
      serviceType: 'Attrezzatura SUP per club e squadre',
      answer:
        'Club e squadre ottengono flotte durevoli e coerenti nei loro colori: posizionamento del logo, lunghezze di pagaia personalizzate e pacchetti di accessori su una specifica di tavola standardizzata, così riparazioni e ricambi restano semplici anche nei riordini. Il MOQ parte da 90–100+ pz (volume); sono disponibili produzioni pilota da 20–50 unità per validare prima la specifica.',
      h1: 'Attrezzatura SUP personalizzata per club e squadre',
      intro: [
        "I club di paddling hanno bisogno di tavole che resistano all’allenamento quotidiano, abbiano l’aspetto della squadra e restino coerenti tra un riordino e l’altro. Produciamo tavole da team personalizzate con il nome e i colori del vostro club a condizioni vantaggiose per le flotte.",
        'I programmi per i club includono anche l’aspetto pratico: ricambi, indicazioni per le riparazioni e supporto per i riordini con la stessa qualità.',
      ],
      scenario: {
        title: 'Il vostro club organizza allenamenti e sessioni di squadra',
        body: 'Le tavole vengono usate ogni giorno dai soci e rappresentano il club in eventi e regate. Volete attrezzatura da team durevole con il branding del club, senza dover gestire personalmente il rapporto con la fabbrica.',
      },
      pairs: [
        {
          problem: 'Le tavole da allenamento vengono usate molto e ripetutamente.',
          solution: 'Costruzione rinforzata per l’uso professionale quotidiano, con indicazioni per le riparazioni e supporto per i ricambi.',
        },
        {
          problem: 'Le flotte sembrano disomogenee e senza branding.',
          solution: 'Nome del club, colori e logo su ogni tavola per una flotta da team uniforme.',
        },
        {
          problem: 'Ampliare la flotta significa cercare stock compatibili.',
          solution: 'I riordini vengono prodotti sulle stesse piattaforme certificate, così le nuove tavole corrispondono a quelle esistenti.',
        },
        {
          problem: 'I budget per le flotte sono limitati.',
          solution: 'Prezzi da flotta e un referente dedicato per riordini, ricambi e domande sulla manutenzione.',
        },
      ],
      steps: [
        { title: 'Parlateci del club', body: 'Numero di soci, tipi di sessioni e attrezzatura attuale.' },
        { title: 'Scegliete i tipi di tavola', body: 'Forme da allenamento, da principianti e da team in linea con il vostro programma.' },
        { title: 'Aggiungete il branding del club', body: 'Nome, colori e logo su tavole e accessori.' },
        { title: 'Ordinate e crescete', body: 'Fornitura della flotta, ricambi e riordini coerenti.' },
      ],
      caseStudy: {
        title: 'Rinnovo della flotta di un club',
        body: 'Un club di paddling ha rinnovato la sua immagine con 25 tavole da allenamento brandizzate e ricambi. I soci si allenano su attrezzatura uniforme e il club ha ampliato la flotta nella stagione successiva con un riordino identico.',
        tags: ['Branding del club', 'Rinnovo della flotta', 'Supporto ricambi'],
      },
      faqs: [
        {
          q: 'I club SUP possono personalizzare le tavole da team?',
          a: 'Sì. I club possono personalizzare grafiche, colori e configurazioni del prodotto — nome del club, colori e logo su ogni tavola.',
        },
        {
          q: 'Supportate la produzione SUP legata agli eventi?',
          a: 'Sì. La pianificazione della produzione può essere sviluppata in base alle esigenze dell’evento, incluse tavole in edizione evento e accessori.',
        },
        {
          q: 'Quali tavole sono più adatte all’allenamento di un club?',
          a: 'Tavole stabili e durevoli adatte al livello dei vostri soci — forme larghe da principianti per le lezioni e forme touring per l’allenamento di distanza.',
        },
        {
          q: 'Offrite prezzi da flotta per i club?',
          a: 'Sì: sconti sul volume per le flotte dei club, con un referente dedicato per riordini, ricambi e domande sulla manutenzione.',
        },
        {
          q: 'Le tavole danneggiate possono essere riparate o sostituite?',
          a: 'Forniamo ricambi, indicazioni per le riparazioni e supporto per i riordini, così la flotta resta coerente.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Parliamo del vostro progetto SUP per club',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programma SUP per scuole',
      metaTitle: "Attrezzatura SUP per scuole | Paddle board personalizzate per l’istruzione",
      metaDescription:
        'Soluzioni di attrezzatura SUP sicure e affidabili per scuole, campi e organizzazioni, con supporto alla produzione personalizzata da parte di iSupfactory.',
      kicker: 'Programma SUP per scuole',
      serviceType: 'Attrezzatura SUP per scuole e programmi',
      answer:
        'Per scuole e programmi educativi forniamo tavole stabili e adatte ai principianti, con indicazioni di sicurezza stampate, pagaie imbottite e accessori protettivi, calibrate sulle dimensioni delle vostre classi e sullo stoccaggio. La partita standard in volume è di 90–100+ pz per rotolo da 150 m, con produzioni pilota da 20–50 unità; i lead time seguono il ciclo di approvvigionamento delle scuole.',
      h1: 'Soluzioni SUP sicure e affidabili per scuole e programmi',
      intro: [
        "Le scuole affrontano il paddling in modo diverso: classi numerose, livelli di abilità misti, requisiti di sicurezza stringenti e budget dell’istruzione. Il nostro programma scuola offre tavole stabili e adatte ai principianti, opzioni di pacchetto in linea con la dimensione delle classi e consulenza con la prospettiva degli istruttori.",
        "La fornitura in volume e il supporto per i riordini mantengono l’attrezzatura disponibile anno dopo anno per le nuove classi di studenti.",
      ],
      scenario: {
        title: 'Insegnate il paddling agli studenti',
        body: 'Le classi sono numerose e i livelli di abilità variano. Vi servono tavole stabili e sicure per i principianti, quantità in linea con la dimensione delle classi e un programma di fornitura adatto al budget scolastico e al ciclo di approvvigionamento.',
      },
      pairs: [
        {
          problem: 'Gli studenti hanno bisogno della massima stabilità sull’acqua.',
          solution: 'Tavole da principianti larghe e voluminose e tavole multi-posto, progettate per essere tolleranti con i principianti.',
        },
        {
          problem: 'Le dimensioni delle classi richiedono attrezzatura coerente in grandi quantità.',
          solution: 'Prezzi da programma per le quantità di classe, con qualità identica su ogni tavola.',
        },
        {
          problem: 'Gli istruttori gestiscono la sicurezza con un supporto limitato.',
          solution: 'Le tavole sono fornite con chiare istruzioni d’uso e vi consigliamo su quantità e disposizione per la vostra area acquatica.',
        },
        {
          problem: 'L’attrezzatura deve resistere a più classi di studenti.',
          solution: 'Costruzione rinforzata, oltre a ricambi e supporto per i riordini, per una lunga durata del programma.',
        },
      ],
      steps: [
        { title: 'Condividete il programma', body: 'Dimensioni delle classi, area acquatica, organizzazione degli istruttori e ciclo di budget.' },
        { title: 'Costruite il pacchetto', body: 'Tipi di tavola e quantità scelti per l’insegnamento, non a stima.' },
        { title: 'Approvazione del campione', body: 'Verificare stabilità, costruzione e finitura su una tavola fisica.' },
        { title: 'Consegna e rinnovo', body: 'Fornitura in volume, ricambi e riordini per le nuove classi.' },
      ],
      caseStudy: {
        title: 'Programma di sport acquatici scolastico',
        body: "Una scuola ha avviato un corso opzionale di paddling con una flotta di 15 tavole per principianti e tavole multi-posto per le prime lezioni. Gli istruttori hanno segnalato progressi più rapidi già dalla prima sessione grazie alle piattaforme stabili, e il programma ha rinnovato l’attrezzatura l’anno successivo con un riordino identico.",
        tags: ['Flotta per principianti', 'Avvio del programma', 'Ordini di rinnovo'],
      },
      faqs: [
        {
          q: 'Quale attrezzatura SUP è adatta alle scuole?',
          a: "La scelta dipende dall’età degli utenti, dall’ambiente di utilizzo e dai requisiti del programma — le tavole larghe e stabili sono la scelta standard per l’insegnamento.",
        },
        {
          q: 'Le scuole possono personalizzare l’attrezzatura SUP?',
          a: 'Sì. Le scuole possono personalizzare grafiche, colori e pacchetti di attrezzatura in base al loro programma.',
        },
        {
          q: 'Quali tavole sono più adatte alle lezioni SUP scolastiche?',
          a: 'Le tavole da principianti larghe e stabili e le tavole multi-posto sono ideali: il loro volume le rende adatte ai principianti e stabili anche con più rider.',
        },
        {
          q: 'Le quantità possono essere adattate alle dimensioni delle nostre classi?',
          a: 'Sì: le condizioni del programma sono costruite sulle quantità di classe e consigliamo i numeri in base alla vostra area acquatica e alla rotazione.',
        },
        {
          q: 'Lavorate con i calendari di approvvigionamento delle scuole?',
          a: 'Sì. Pianifichiamo i tempi di campionatura e produzione intorno ai cicli di budget e di stagione delle scuole.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Parliamo del vostro programma SUP per la scuola',
    },
  ],
  pt: [
    {
      slug: 'custom-sup',
      navLabel: 'Produção SUP personalizada',
      metaTitle: 'Desenvolvimento SUP personalizado | Soluções para paddle boards personalizadas',
      metaDescription:
        'Desenvolva produtos SUP personalizados com a iSupfactory. Apoiamos requisitos de produto, personalização, protótipos e produção para empresas e organizações.',
      kicker: 'Fabricante de SUP personalizado',
      serviceType: 'Desenvolvimento de produtos SUP personalizados',
      answer:
        'Desenvolvemos SUP insufláveis, pranchas rígidas e acessórios de acordo com os teus requisitos — forma, gráficas, materiais e embalagem — desde o design até às amostras e à produção. Os projetos personalizados partem de 90–100+ peças por rolo de 150 m (volume); enviamos as amostras em 7–12 dias e a produção requer 25–35 dias após confirmação do pedido e do depósito.',
      h1: 'Produtos SUP personalizados de acordo com os teus requisitos',
      intro: [
        'Precisas de paddle boards construídas segundo as tuas especificações — forma, gráficas, materiais, embalagem — sem ter de gerir uma fábrica. Somos o parceiro de produção que recebe a tua necessidade e te entrega um produto pronto.',
        'Cada projeto é acompanhado por um especialista dedicado que gere o design, as amostras, a produção e a entrega, para saberes sempre em que ponto está o teu pedido.',
      ],
      scenario: {
        title: 'Precisas de pranchas segundo as tuas especificações',
        body: 'Um requisito de produto — não um produto de catálogo. As tuas preferências de forma, as tuas gráficas, o teu nível de qualidade, a tua embalagem. Projetamos, produzimos as amostras e fabricamos em plataformas comprovadas, com flexibilidade desde o primeiro lote pequeno.',
      },
      pairs: [
        {
          problem: 'Os catálogos das fábricas oferecem apenas designs padrão que não podes alterar.',
          solution: 'Produzimos pranchas personalizadas com as tuas formas, gráficas e especificações — desde a primeira amostra até à produção em série completa.',
        },
        {
          problem: 'Ordens mínimas altas obrigam-te a ter stock antes de o mercado estar validado.',
          solution: 'A produção personalizada em volume parte de 90–100+ peças por design, enquanto as produções piloto em plataformas existentes partem de 20–50 peças — os primeiros lotes continuam pequenos e o preço unitário continua justo.',
        },
        {
          problem: 'Não tens uma equipa de design ou engenharia ao teu lado.',
          solution: 'A nossa equipa interna de design e engenharia transforma uma ideia, um esboço ou uma prancha de referência em desenhos prontos para produção.',
        },
        {
          problem: 'Qualidade de fábrica desconhecida e comunicação lenta.',
          solution: 'Um especialista do projeto acompanha as amostras, as etapas de controlo de qualidade e os prazos de entrega do início ao fim — um único interlocutor e atualizações claras.',
        },
      ],
      steps: [
        { title: 'Envia o projeto', body: 'Comunica os teus requisitos ou envia esboços e imagens de referência.' },
        { title: 'Design e amostra', body: 'Desenvolvemos os desenhos e enviamos uma amostra física em 7–12 dias.' },
        { title: 'Aprovação e produção', body: 'Após a tua aprovação, a produção requer 25–35 dias com controlo de qualidade em vários pontos.' },
        { title: 'Entrega e reencomenda', body: 'Exportação mundial com embalagem profissional, além de apoio nas reencomendas com qualidade constante.' },
      ],
      caseStudy: {
        title: 'Extensão de gama de uma marca outdoor',
        body: 'Uma marca de equipamento outdoor entrou no mundo do paddling com uma prancha touring com a marca. Desenvolvemos a prancha a partir de um esboço aproximado, obtivemos a aprovação da amostra em 15 dias e produzimos a primeira série em 25–35 dias.',
        tags: ['Desenvolvimento da prancha', 'Gráficas com a marca', 'Primeira produção em série'],
      },
      faqs: [
        {
          q: 'Podem desenvolver um produto SUP a partir da minha ideia?',
          a: 'Sim. Ajudamos-te a avaliar os teus requisitos e a desenvolver uma solução pronta para produção — desde o conceito e os desenhos até à amostra física.',
        },
        {
          q: 'Posso personalizar as gráficas e as cores do SUP?',
          a: 'Sim. Gráficas, cores e elementos de branding personalizados podem ser desenvolvidos de acordo com os requisitos do projeto.',
        },
        {
          q: 'Qual é a quantidade mínima de encomenda para a produção SUP personalizada?',
          a: 'A produção personalizada em volume parte de 90–100+ peças por design, com produções piloto de 20–50 peças em plataformas existentes. Quantidades maiores garantem melhores preços unitários e as reencomendas mantêm os teus moldes e designs.',
        },
        {
          q: 'O que se pode personalizar numa prancha?',
          a: 'Forma e dimensões, construção e materiais, gráficas e logótipos, layout do pad EVA, acessórios (pá, bomba, bolsa) e embalagem.',
        },
        {
          q: 'Fornecem amostras antes da produção?',
          a: 'Sim: antes de cada série é produzida e aprovada uma amostra física. O tempo de amostragem é normalmente de 7–12 dias.',
        },
        {
          q: 'Podem trabalhar apenas com os meus ativos de marca, sem uma equipa de design completa?',
          a: 'Sim. A nossa equipa de design desenvolve gráficas prontas para produção a partir do teu logótipo, das cores da marca ou de um conceito aproximado.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Fala connosco do teu projeto SUP personalizado',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Paddle boards private label',
      metaTitle: 'Produção SUP private label | Produção SUP personalizada',
      metaDescription:
        'A iSupfactory apoia a produção SUP private label para marcas existentes, ajudando a desenvolver produtos SUP personalizados das especificações até à produção.',
      kicker: 'Paddle boards private label',
      serviceType: 'Produção SUP private label',
      answer:
        'O private label coloca a tua marca em plataformas SUP comprovadas e prontas para produção, sem novos moldes. Escolhe um modelo base, aplica o logótipo, as cores, a embalagem e os acessórios e encomenda a partir de 90–100+ peças por rolo de 150 m (volume). É a forma mais rápida e de menor risco para arrancar; as amostras requerem 7–12 dias e a produção 25–35 dias após o pedido.',
      h1: 'Produção SUP private label para a tua marca',
      intro: [
        'A produção private label permite-te lançar uma linha de paddle boards com a tua marca sem investir em moldes ou numa fábrica. Logótipo, cores e embalagem são aplicados em plataformas certificadas pela qualidade, com quantidades que crescem com a procura.',
        'Nós tratamos do lado do produto, para te focares na marca: design, embalagem e gestão das reencomendas ficam a nosso cargo.',
      ],
      scenario: {
        title: 'Tens uma marca — e precisas de um produto que a represente',
        body: 'Uma identidade de marca sem armazém. Queres uma linha de paddle boards vendável em teu nome, numa quantidade adequada à tua fase — do primeiro lote de validação até às frotas recorrentes.',
      },
      pairs: [
        {
          problem: 'O branding só num autocolante — o produto continua a parecer genérico.',
          solution: 'Integração completa da marca: gráficas na prancha, logótipo, layout do pad EVA, pá com a marca, bomba, bolsa e embalagem.',
        },
        {
          problem: 'As primeiras encomendas obrigam-te a comprar centenas de unidades que talvez não vendas.',
          solution: 'Começa com um lote piloto de 20–50 unidades numa plataforma padrão e depois escala para a produção padrão em volume a partir de 90–100+ peças — valida o mercado antes de encomendas grandes.',
        },
        {
          problem: 'A criação de design e embalagem parece fora do teu alcance.',
          solution: 'Os teus ativos de marca são transformados pela nossa equipa de design em gráficas para a prancha e embalagem prontas para produção.',
        },
        {
          problem: 'As reencomendas variam em qualidade ou disponibilidade.',
          solution: 'Os moldes e os designs continuam a ser teus, e as reencomendas são produzidas nas mesmas plataformas certificadas com qualidade constante.',
        },
      ],
      steps: [
        { title: 'Partilha a marca', body: 'Envia o teu logótipo, as cores e os ativos de marca existentes.' },
        { title: 'Desenvolvimento das gráficas', body: 'Projetamos as gráficas da prancha, o layout EVA e a embalagem em torno da tua marca.' },
        { title: 'Aprovação da amostra', body: 'Uma amostra física confirma as cores, o acabamento e a embalagem.' },
        { title: 'Produção e entrega', body: 'A produção segue as tuas quantidades, com controlo de qualidade e exportação totalmente geridos por nós.' },
      ],
      caseStudy: {
        title: 'Nova marca, primeira encomenda de produção',
        body: 'Um retalhista de desporto lançou a sua linha de paddle boards partindo apenas de um logótipo. Desenvolvemos todas as gráficas da prancha e da embalagem, produzimos uma primeira partida de 50 peças para o teste de mercado e escalámos até a uma encomenda de produção completa dentro de uma época.',
        tags: ['Desenvolvimento da marca', 'Design da embalagem', 'Produção escalada'],
      },
      faqs: [
        {
          q: 'O que é a produção SUP private label?',
          a: 'A produção SUP private label permite às empresas vender produtos SUP com a sua própria marca, com especificações personalizadas e apoio à produção.',
        },
        {
          q: 'As marcas existentes podem desenvolver novos produtos SUP?',
          a: 'Sim. A iSupfactory apoia marcas que querem entrar no segmento SUP — seleção do produto, adequação das especificações, gráficas personalizadas e produção.',
        },
        {
          q: 'O que inclui um programa SUP private label?',
          a: 'A tua marca na própria prancha — gráficas, logótipo, pad EVA — mais pá, bomba, mochila e embalagem com a marca, tudo opcional: um produto completo e vendável em teu nome.',
        },
        {
          q: 'O design pode ser alterado entre encomendas?',
          a: 'Sim. Assim que os ativos de marca estão prontos para produção, as reencomendas podem atualizar gráficas, cores ou embalagem em qualquer altura.',
        },
        {
          q: 'Temos apenas um logótipo. Podem ajudar-nos à mesma?',
          a: 'Sim. A nossa equipa de design desenvolve todas as gráficas da prancha e da embalagem a partir do teu logótipo e das cores da marca.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Fala connosco do teu projeto private label',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Paddle boards para resorts',
      metaTitle: 'Equipamento SUP para resorts | Pranchas com a marca',
      metaDescription:
        'Cria equipamento SUP personalizado para resorts e hotéis com pranchas com a marca, acessórios e apoio à produção da iSupfactory.',
      kicker: 'Paddle boards para resorts',
      serviceType: 'Equipamento SUP para resorts e hotéis',
      answer:
        'Fornecemos SUP insufláveis com a marca para resorts e hotéis, concebidos para o uso diário dos hóspedes: construção drop-stitch de alta pressão, costuras reforçadas e MOQ escalonados de 20–50 unidades piloto até 90–100+ para o lançamento das frotas. As pranchas levam o teu logótipo e as tuas cores, e aconselhamos sobre armazenamento, manutenção e planeamento das reencomendas.',
      h1: 'Soluções SUP personalizadas para resorts e hotéis',
      intro: [
        'As frotas de paddle boards num resort têm de aguentar o uso diário dos hóspedes, ser fáceis de armazenar entre épocas e levar a tua marca. Construímos pranchas robustas e adequadas aos hóspedes nas tuas cores e estruturamos o programa de frota em função da tua atividade.',
        'As quantidades são definidas com base nos padrões reais de utilização, não por estimativa — e os programas de reencomenda mantêm a frota atualizada época após época.',
      ],
      scenario: {
        title: 'Geris atividades aquáticas para os hóspedes',
        body: 'Os hóspedes esperam uma experiência inesquecível na água e o equipamento representa o teu espaço. Precisas de pranchas suficientemente robustas para o aluguer diário, fáceis de armazenar e em sintonia com a imagem do resort.',
      },
      pairs: [
        {
          problem: 'As frotas para os hóspedes desgastam-se depressa com o aluguer diário.',
          solution: 'Construção adequada ao aluguer, com rails reforçados e materiais resistentes aos raios UV, concebida para o uso repetido.',
        },
        {
          problem: 'O espaço de armazenamento fora de época é limitado.',
          solution: 'Opções insufláveis fáceis de guardar, que no fim da época cabem num armário.',
        },
        {
          problem: 'O equipamento parece genérico, não representa o teu espaço.',
          solution: 'Gráficas de toda a cobertura, logótipos e branding EVA nas cores do teu resort — incluindo acessórios com a marca.',
        },
        {
          problem: 'A substituição e a renovação da frota acontecem sem coordenação.',
          solution: 'Um programa de reencomenda da frota com qualidade constante, apoio nas peças sobresselentes e aconselhamento honesto sobre as quantidades.',
        },
      ],
      steps: [
        { title: 'Descreve a tua atividade', body: 'Volume de hóspedes, zona costeira, armazenamento e duração da época.' },
        { title: 'Recebe um plano de frota', body: 'Aconselhamos sobre tipos de prancha e quantidades com base nos padrões de utilização.' },
        { title: 'Aprovação da amostra com a marca', body: 'As tuas cores e o teu logótipo confirmados numa prancha física.' },
        { title: 'Receção e manutenção', body: 'Entrega, peças sobresselentes e um programa de reencomenda para as épocas futuras.' },
      ],
      caseStudy: {
        title: 'Frota para hóspedes de um resort costeiro',
        body: 'Um resort costeiro equipou o seu programa de praia com 40 pranchas insufláveis com a marca e as cores do resort, incluindo pás e bombas com a marca. Fora de época, as pranchas cabem num único armário e a frota foi renovada após a segunda época com qualidade constante.',
        tags: ['Frota com a marca para os hóspedes', 'Armazenamento de pranchas insufláveis', 'Renovação sazonal'],
      },
      faqs: [
        {
          q: 'Os resorts podem personalizar o equipamento SUP com o seu logótipo?',
          a: 'Sim. Os resorts podem personalizar gráficas, cores e acessórios de acordo com os requisitos do projeto — branding de toda a cobertura nas cores do teu espaço.',
        },
        {
          q: 'Podem fornecer várias unidades SUP para a atividade de um resort?',
          a: 'Sim. Podemos desenvolver soluções de produção de acordo com as necessidades da frota — desde a frota inicial até aos programas de renovação sazonal.',
        },
        {
          q: 'De quantas pranchas precisa um resort?',
          a: 'A maioria dos resorts começa com 20–50 pranchas e escala com base na procura. Aconselhamos as quantidades com base no volume de hóspedes e na zona costeira, não em sensações.',
        },
        {
          q: 'As pranchas insufláveis são adequadas ao uso num resort?',
          a: 'Sim. Os SUP insufláveis modernos são extremamente duráveis e muito mais fáceis de armazenar e transportar: a escolha mais comum para resorts com espaço de armazenamento limitado.',
        },
        {
          q: 'A frota pode levar o nosso logótipo e as nossas cores?',
          a: 'Sim: gráficas de toda a cobertura, impressão do logótipo, branding do pad EVA e acessórios com a marca fazem parte do programa de resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Pede uma solução SUP para o teu resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Pranchas de equipa personalizadas para clubes',
      metaTitle: 'Equipamento SUP para clubes e equipas',
      metaDescription:
        'A iSupfactory oferece soluções de equipamento SUP personalizado para clubes, equipas e eventos — incluindo gráficas, especificações e apoio à produção.',
      kicker: 'Pranchas de equipa personalizadas para clubes',
      serviceType: 'Equipamento SUP para clubes e equipas',
      answer:
        'Os clubes e as equipas obtêm frotas duradouras e coerentes nas suas cores: posicionamento do logótipo, comprimentos de pá personalizados e pacotes de acessórios sobre uma especificação de prancha padronizada, para que as reparações e as peças sobresselentes continuem simples também nas reencomendas. O MOQ parte de 90–100+ peças (volume); estão disponíveis produções piloto de 20–50 unidades para validar primeiro a especificação.',
      h1: 'Equipamento SUP personalizado para clubes e equipas',
      intro: [
        'Os clubes de paddling precisam de pranchas que aguentem o treino diário, tenham o aspeto da equipa e continuem coerentes entre reencomendas. Produzimos pranchas de equipa personalizadas com o nome e as cores do teu clube em condições vantajosas para as frotas.',
        'Os programas para clubes incluem também o lado prático: peças sobresselentes, indicações para as reparações e apoio nas reencomendas com a mesma qualidade.',
      ],
      scenario: {
        title: 'O teu clube organiza treinos e sessões de equipa',
        body: 'As pranchas são usadas todos os dias pelos sócios e representam o clube em eventos e regatas. Queres equipamento de equipa duradouro com o branding do clube, sem ter de gerir tu próprio a relação com a fábrica.',
      },
      pairs: [
        {
          problem: 'As pranchas de treino são usadas muito e repetidamente.',
          solution: 'Construção reforçada para o uso profissional diário, com indicações para as reparações e apoio nas peças sobresselentes.',
        },
        {
          problem: 'As frotas parecem díspares e sem branding.',
          solution: 'Nome do clube, cores e logótipo em cada prancha para uma frota de equipa uniforme.',
        },
        {
          problem: 'Expandir a frota significa procurar stock compatível.',
          solution: 'As reencomendas são produzidas nas mesmas plataformas certificadas, para que as novas pranchas correspondam às existentes.',
        },
        {
          problem: 'Os orçamentos para as frotas são limitados.',
          solution: 'Preços de frota e um interlocutor dedicado para reencomendas, peças sobresselentes e questões de manutenção.',
        },
      ],
      steps: [
        { title: 'Fala-nos do clube', body: 'Número de sócios, tipos de sessões e equipamento atual.' },
        { title: 'Escolhe os tipos de prancha', body: 'Formas de treino, para principiantes e de equipa, em sintonia com o teu programa.' },
        { title: 'Adiciona o branding do clube', body: 'Nome, cores e logótipo nas pranchas e nos acessórios.' },
        { title: 'Encomenda e cresce', body: 'Fornecimento da frota, peças sobresselentes e reencomendas coerentes.' },
      ],
      caseStudy: {
        title: 'Renovação da frota de um clube',
        body: 'Um clube de paddling renovou a sua imagem com 25 pranchas de treino com a marca e peças sobresselentes. Os sócios treinam em equipamento uniforme e o clube expandiu a frota na época seguinte com uma reencomenda idêntica.',
        tags: ['Branding do clube', 'Renovação da frota', 'Apoio em peças sobresselentes'],
      },
      faqs: [
        {
          q: 'Os clubes de SUP podem personalizar as pranchas de equipa?',
          a: 'Sim. Os clubes podem personalizar gráficas, cores e configurações do produto — nome do clube, cores e logótipo em cada prancha.',
        },
        {
          q: 'Apoiam a produção SUP ligada a eventos?',
          a: 'Sim. O planeamento da produção pode ser desenvolvido de acordo com as necessidades do evento, incluindo pranchas de edição do evento e acessórios.',
        },
        {
          q: 'Que pranchas são mais adequadas ao treino de um clube?',
          a: 'Pranchas estáveis e duradouras, adequadas ao nível dos teus sócios — formas largas para principiantes nas aulas e formas touring para o treino de distância.',
        },
        {
          q: 'Oferecem preços de frota para clubes?',
          a: 'Sim: descontos de volume para as frotas dos clubes, com um interlocutor dedicado para reencomendas, peças sobresselentes e questões de manutenção.',
        },
        {
          q: 'As pranchas danificadas podem ser reparadas ou substituídas?',
          a: 'Fornecemos peças sobresselentes, indicações para as reparações e apoio nas reencomendas, para que a frota se mantenha coerente.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Fala connosco do teu projeto SUP para clube',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programa SUP para escolas',
      metaTitle: 'Equipamento SUP para escolas | Paddle boards personalizadas para o ensino',
      metaDescription:
        'Soluções de equipamento SUP seguras e fiáveis para escolas, campos e organizações, com apoio à produção personalizada da iSupfactory.',
      kicker: 'Programa SUP para escolas',
      serviceType: 'Equipamento SUP para escolas e programas',
      answer:
        'Para escolas e programas educativos fornecemos pranchas estáveis e adequadas a principiantes, com indicações de segurança impressas, pás almofadadas e acessórios de proteção, calibradas para as dimensões das tuas turmas e para o armazenamento. A partida padrão em volume é de 90–100+ peças por rolo de 150 m, com produções piloto de 20–50 unidades; os prazos seguem o ciclo de aquisição das escolas.',
      h1: 'Soluções SUP seguras e fiáveis para escolas e programas',
      intro: [
        'As escolas abordam o paddling de forma diferente: turmas numerosas, níveis de aptidão mistos, requisitos de segurança rigorosos e orçamentos do ensino. O nosso programa escolar oferece pranchas estáveis e adequadas a principiantes, opções de pacote em linha com a dimensão das turmas e aconselhamento com a perspetiva dos instrutores.',
        'O fornecimento em volume e o apoio nas reencomendas mantêm o equipamento disponível ano após ano para as novas turmas de estudantes.',
      ],
      scenario: {
        title: 'Ensinas paddling aos estudantes',
        body: 'As turmas são numerosas e os níveis de aptidão variam. Precisas de pranchas estáveis e seguras para principiantes, quantidades em linha com a dimensão das turmas e um programa de fornecimento adequado ao orçamento escolar e ao ciclo de aquisição.',
      },
      pairs: [
        {
          problem: 'Os estudantes precisam do máximo de estabilidade na água.',
          solution: 'Pranchas de principiante largas e volumosas e pranchas multi-lugar, concebidas para serem tolerantes com os principiantes.',
        },
        {
          problem: 'A dimensão das turmas exige equipamento coerente em grandes quantidades.',
          solution: 'Preços de programa para as quantidades das turmas, com qualidade idêntica em cada prancha.',
        },
        {
          problem: 'Os instrutores gerem a segurança com apoio limitado.',
          solution: 'As pranchas são fornecidas com instruções de utilização claras e aconselhamos-te sobre quantidades e disposição para a tua zona aquática.',
        },
        {
          problem: 'O equipamento tem de aguentar várias turmas de estudantes.',
          solution: 'Construção reforçada, além de peças sobresselentes e apoio nas reencomendas, para uma longa duração do programa.',
        },
      ],
      steps: [
        { title: 'Partilha o programa', body: 'Dimensões das turmas, zona aquática, organização dos instrutores e ciclo de orçamento.' },
        { title: 'Constrói o pacote', body: 'Tipos de prancha e quantidades escolhidos para o ensino, não por estimativa.' },
        { title: 'Aprovação da amostra', body: 'Verifica a estabilidade, a construção e o acabamento numa prancha física.' },
        { title: 'Entrega e renovação', body: 'Fornecimento em volume, peças sobresselentes e reencomendas para as novas turmas.' },
      ],
      caseStudy: {
        title: 'Programa escolar de desportos aquáticos',
        body: 'Uma escola lançou um curso opcional de paddling com uma frota de 15 pranchas para principiantes e pranchas multi-lugar para as primeiras aulas. Os instrutores registaram progressos mais rápidos logo na primeira sessão graças às plataformas estáveis, e o programa renovou o equipamento no ano seguinte com uma reencomenda idêntica.',
        tags: ['Frota para principiantes', 'Arranque do programa', 'Encomendas de renovação'],
      },
      faqs: [
        {
          q: 'Qual é o equipamento SUP adequado às escolas?',
          a: 'A escolha depende da idade dos utilizadores, do ambiente de utilização e dos requisitos do programa — as pranchas largas e estáveis são a escolha padrão para o ensino.',
        },
        {
          q: 'As escolas podem personalizar o equipamento SUP?',
          a: 'Sim. As escolas podem personalizar gráficas, cores e pacotes de equipamento de acordo com o seu programa.',
        },
        {
          q: 'Que pranchas são mais adequadas às aulas de SUP escolares?',
          a: 'As pranchas largas e estáveis para principiantes e as pranchas multi-lugar são ideais: o volume torna-as adequadas aos principiantes e estáveis mesmo com vários riders.',
        },
        {
          q: 'As quantidades podem ser adaptadas às dimensões das nossas turmas?',
          a: 'Sim: as condições do programa são construídas sobre as quantidades das turmas e aconselhamos os números com base na tua zona aquática e na rotação.',
        },
        {
          q: 'Trabalham com os calendários de aquisição das escolas?',
          a: 'Sim. Planeamos os tempos de amostragem e de produção em torno dos ciclos de orçamento e de época das escolas.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Fala connosco do teu programa SUP para a escola',
    },
  ],
  nl: [
    {
      slug: 'custom-sup',
      navLabel: 'Aangepaste SUP-productie',
      metaTitle: 'Aangepaste SUP-ontwikkeling | Oplossingen voor gepersonaliseerde paddle boards',
      metaDescription:
        'Ontwikkel aangepaste SUP-producten met iSupfactory. Wij ondersteunen productvereisten, personalisatie, prototypen en productie voor bedrijven en organisaties.',
      kicker: 'Producent van aangepaste SUP-producten',
      serviceType: 'Aangepaste SUP-productontwikkeling',
      answer:
        'Wij ontwikkelen opblaasbare SUPs, hardboards en accessoires op basis van jouw eisen — vorm, opdruk, materialen en verpakking — van ontwerp via monstering tot productie. Aangepaste projecten starten bij 90–100+ stuks per rol van 150 m (volume); monsters worden binnen 7–12 dagen verzonden en de productie duurt 25–35 dagen na bevestiging van de PO en de aanbetaling.',
      h1: 'Aangepaste SUP-producten op basis van jouw eisen',
      intro: [
        'Je hebt paddle boards nodig die volgens jouw specificaties zijn gebouwd — vorm, opdruk, materialen, verpakking — zonder zelf een fabriek te runnen. Wij zijn de productiepartner die jouw eisen oppakt en een afgewerkt product oplevert.',
        'Elk project wordt begeleid door een toegewijde specialist die het ontwerp, de monsters, de productie en de levering beheert, zodat je altijd weet waar jouw bestelling staat.',
      ],
      scenario: {
        title: 'Je hebt planken nodig die volgens jouw specificaties zijn gebouwd',
        body: 'Een producteis — geen catalogusproduct. Jouw vormvoorkeuren, jouw opdruk, jouw kwaliteitsniveau, jouw verpakking. Wij ontwerpen, monsteren en produceren op bewezen platforms, met flexibiliteit vanaf de eerste kleine batch.',
      },
      pairs: [
        {
          problem: 'De catalogi van fabrieken bevatten alleen standaardontwerpen die je niet kunt wijzigen.',
          solution: 'Wij produceren aangepaste planken met jouw vormen, opdruk en specificaties — van het eerste monster tot de volledige serieproductie.',
        },
        {
          problem: 'Hoge minimale afnames dwingen je tot voorraad voordat de markt gevalideerd is.',
          solution: 'Productie op maat in volume start vanaf 90–100+ stuks per ontwerp, terwijl pilot series op bestaande platforms starten vanaf 20–50 stuks — zo blijven eerste series klein terwijl de stukprijs eerlijk blijft.',
        },
        {
          problem: 'Je hebt geen eigen ontwerp- of engineeringteam.',
          solution: 'Ons interne ontwerp- en engineeringteam maakt van een idee, schets of referentieplank productieklare tekeningen.',
        },
        {
          problem: 'Onbekende fabriekskwaliteit en trage communicatie.',
          solution: 'Een projectspecialist begeleidt monsters, kwaliteitscontroles en levertijden van begin tot eind — één aanspreekpunt en duidelijke updates.',
        },
      ],
      steps: [
        { title: 'Dien je project in', body: 'Vermeld je eisen of stuur schetsen en referentiebeelden.' },
        { title: 'Ontwerp en monster', body: 'Wij ontwikkelen de tekeningen en sturen binnen 7–12 dagen een fysiek monster.' },
        { title: 'Goedkeuring en productie', body: 'Na jouw goedkeuring duurt de productie 25–35 dagen met kwaliteitscontrole op meerdere punten.' },
        { title: 'Levering en nabestelling', body: 'Wereldwijde export met professionele verpakking, plus ondersteuning bij nabestellingen met constante kwaliteit.' },
      ],
      caseStudy: {
        title: 'Productuitbreiding van een outdoormerk',
        body: 'Een outdoormerk stapte met een touringplank onder de eigen naam de paddlewereld in. Wij ontwikkelden de plank op basis van een ruwe schets, bereikten in 15 dagen goedkeuring van het monster en produceerden de eerste serie in 25–35 dagen.',
        tags: ['Plankontwikkeling', 'Opdruk met jouw merk', 'Eerste serieproductie'],
      },
      faqs: [
        {
          q: 'Kunnen jullie een SUP-product ontwikkelen op basis van mijn idee?',
          a: 'Ja. Wij helpen je bij het beoordelen van je eisen en het ontwikkelen van een productieklaar resultaat — van concept en tekeningen tot een fysiek monster.',
        },
        {
          q: 'Kan ik de opdruk en kleuren van de SUP personaliseren?',
          a: 'Ja. Aangepaste opdruk, kleuren en branding-elementen kunnen worden ontwikkeld volgens de eisen van het project.',
        },
        {
          q: 'Wat is de minimale afname voor aangepaste SUP-productie?',
          a: 'Productie op maat in volume start vanaf 90–100+ stuks per ontwerp, met pilot series van 20–50 stuks op bestaande platforms. Grotere hoeveelheden leveren een betere stukprijs op, en nabestellingen behouden jouw matrijzen en ontwerpen.',
        },
        {
          q: 'Wat kan er aan een plank worden gepersonaliseerd?',
          a: 'Vorm en afmetingen, constructie en materialen, opdruk en logo\'s, de indeling van de EVA-pad, accessoires (peddel, pomp, tas) en verpakking.',
        },
        {
          q: 'Sturen jullie monsters voordat de productie begint?',
          a: 'Ja: vóór elke serie wordt een fysiek monster geproduceerd en goedgekeurd. De monstertijd is doorgaans 7–12 dagen.',
        },
        {
          q: 'Kunnen jullie alleen met mijn merkassets werken, zonder volledig designteam?',
          a: 'Ja. Ons designteam ontwikkelt productieklaar artwork op basis van je logo, je merkkeuren of een ruw concept.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Bespreek je aangepaste SUP-project',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Paddle boards onder privaat label',
      metaTitle: 'SUP-productie onder privaat label | Aangepaste SUP-productie',
      metaDescription:
        'iSupfactory ondersteunt SUP-productie onder privaat label voor bestaande merken en helpt bij het ontwikkelen van aangepaste SUP-producten, van specificatie tot productie.',
      kicker: 'Paddle boards onder privaat label',
      serviceType: 'SUP-productie onder privaat label',
      answer:
        'Private label plaatst jouw merk op bewezen, productieklaar SUP-platforms zonder nieuwe matrijzen. Kies een basismodel, breng je logo, kleuren, verpakking en accessoires aan en bestel vanaf 90–100+ stuks per rol van 150 m (volume). Dit is de snelste en minst risicovolle manier om te starten; monsters duren 7–12 dagen en productie 25–35 dagen na de PO.',
      h1: 'SUP-productie onder privaat label voor jouw merk',
      intro: [
        'Private-label productie stelt je in staat een lijn paddle boards onder je eigen merk te lanceren zonder te investeren in matrijzen of een fabriek. Logo, kleuren en verpakking worden toegepast op kwalitatief gecertificeerde platforms, met hoeveelheden die meegroeien met de vraag.',
        'Wij regelen de productkant, zodat jij je op het merk kunt richten: ontwerp, verpakking en het beheer van nabestellingen nemen wij voor onze rekening.',
      ],
      scenario: {
        title: 'Je hebt een merk — en je hebt een product nodig dat het vertegenwoordigt',
        body: 'Een merkidentiteit zonder voorraad. Je wilt een verkoopbare lijn paddle boards onder jouw naam, in een hoeveelheid die past bij jouw fase — van de eerste validatiebatch tot terugkerende vloten.',
      },
      pairs: [
        {
          problem: 'Branding alleen als sticker — het product blijft er generiek uitzien.',
          solution: 'Volledige merkintegratie: opdruk op de plank, logo, indeling van de EVA-pad, peddel met jouw merk, pomp, tas en verpakking.',
        },
        {
          problem: 'Eerste bestellingen dwingen je om honderden stuks te kopen die je misschien niet verkoopt.',
          solution: 'Start met een pilotbatch van 20–50 stuks op een standaard platform en schaal daarna op naar standaard productie in volume vanaf 90–100+ stuks — valideer de markt vóór grote bestellingen.',
        },
        {
          problem: 'Het opzetten van ontwerp en verpakking lijkt buiten je bereik.',
          solution: 'Ons designteam zet jouw merkassets om in productieklaar artwork voor de plank en de verpakking.',
        },
        {
          problem: 'Nabestellingen wisselen in kwaliteit of beschikbaarheid.',
          solution: 'De matrijzen en ontwerpen blijven van jou, en nabestellingen worden geproduceerd op dezelfde gecertificeerde platforms met constante kwaliteit.',
        },
      ],
      steps: [
        { title: 'Deel je merk', body: 'Stuur je logo, jouw kleuren en bestaande merkassets.' },
        { title: 'Ontwikkel de opdruk', body: 'Wij ontwerpen de opdruk van de plank, de EVA-indeling en de verpakking rondom jouw merk.' },
        { title: 'Goedkeuring van het monster', body: 'Een fysiek monster bevestigt kleuren, afwerking en verpakking.' },
        { title: 'Productie en levering', body: 'De productie volgt jouw hoeveelheden, met kwaliteitscontrole en export volledig door ons beheerd.' },
      ],
      caseStudy: {
        title: 'Nieuw merk, eerste productiebestelling',
        body: 'Een sportretailer lanceerde een lijn paddle boards onder eigen naam, uitgaande van alleen een logo. Wij ontwikkelden al het artwork voor plank en verpakking, produceerden een eerste serie van 50 stuks voor de markttest en schaalden binnen één seizoen op naar een volledige productiebestelling.',
        tags: ['Merkontwikkeling', 'Verpakkingsontwerp', 'Opschaling van productie'],
      },
      faqs: [
        {
          q: 'Wat is SUP-productie onder privaat label?',
          a: 'SUP-productie onder privaat label stelt bedrijven in staat SUP-producten onder hun eigen merk te verkopen, met aangepaste specificaties en productieondersteuning.',
        },
        {
          q: 'Kunnen bestaande merken nieuwe SUP-producten ontwikkelen?',
          a: 'Ja. iSupfactory ondersteunt merken die het SUP-segment willen betreden — productselectie, aanpassing van specificaties, aangepaste opdruk en productie.',
        },
        {
          q: 'Wat omvat een SUP-private-labelprogramma?',
          a: 'Jouw merk op de plank zelf — opdruk, logo, EVA-pad — plus optioneel peddel, pomp, rugtas en verpakking met jouw merk: een compleet verkoopbaar product onder jouw naam.',
        },
        {
          q: 'Kan het ontwerp tussen bestellingen worden gewijzigd?',
          a: 'Ja. Zodra de merkassets productieklaar zijn, kunnen nabestellingen op elk moment de opdruk, kleuren of verpakking bijwerken.',
        },
        {
          q: 'We hebben alleen een logo. Kunnen jullie ons toch helpen?',
          a: 'Ja. Ons designteam ontwikkelt al het artwork voor plank en verpakking op basis van je logo en je merkkeuren.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Bespreek je private-labelproject',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Paddle boards voor resorts',
      metaTitle: 'SUP-materiaal voor resorts | Planken met jouw merk',
      metaDescription:
        'Ontwerp aangepast SUP-materiaal voor resorts en hotels met planken onder jouw merk, accessoires en productieondersteuning van iSupfactory.',
      kicker: 'Paddle boards voor resorts',
      serviceType: 'SUP-materiaal voor resorts en hotels',
      answer:
        'Wij leveren opblaasbare SUPs met jouw merk voor resorts en hotels, ontworpen voor dagelijks gebruik door gasten: drop-stitch constructie onder hoge druk, versterkte naden en oplopende MOQ\'s van 20–50 pilotstuks tot 90–100+ voor de uitrol van vloten. De planken dragen jouw logo en kleuren, en wij adviseren over opslag, onderhoud en het plannen van nabestellingen.',
      h1: 'Aangepaste SUP-oplossingen voor resorts en hotels',
      intro: [
        'Paddle-boardvloten in een resort moeten dagelijks gastgebruik aankunnen, tussen de seizoenen eenvoudig op te slaan zijn en jouw merk dragen. Wij bouwen duurzame, gastvriendelijke planken in jouw kleuren en structureren het vlootprogramma rondom jouw activiteiten.',
        'Hoeveelheden worden bepaald op basis van daadwerkelijk gebruik, niet op basis van giswerk — en nabestelprogramma\'s houden de vloot seizoen na seizoen actueel.',
      ],
      scenario: {
        title: 'Je organiseert wateractiviteiten voor gasten',
        body: 'Gasten verwachten een onvergetelijke waterervaring en het materiaal vertegenwoordigt jouw vestiging. Je hebt planken nodig die robuust genoeg zijn voor dagelijkse verhuur, eenvoudig op te slaan en passend bij de uitstraling van het resort.',
      },
      pairs: [
        {
          problem: 'Gastenvloten slijten snel bij dagelijkse verhuur.',
          solution: 'Robuuste constructie voor verhuur met versterkte rails en uv-bestendige materialen, ontworpen voor herhaald gebruik.',
        },
        {
          problem: 'De opslagruimte buiten het seizoen is beperkt.',
          solution: 'Opslagvriendelijke opblaasbare opties die aan het einde van het seizoen in een kast passen.',
        },
        {
          problem: 'Het materiaal ziet er generiek uit en vertegenwoordigt jouw vestiging niet.',
          solution: 'Full-deck opdruk, logo\'s en EVA-branding in de kleuren van jouw resort — inclusief accessoires met jouw merk.',
        },
        {
          problem: 'Vervanging en vernieuwing van de vloot verlopen ongecoördineerd.',
          solution: 'Een nabestelprogramma voor de vloot met constante kwaliteit, ondersteuning voor reserveonderdelen en eerlijk advies over hoeveelheden.',
        },
      ],
      steps: [
        { title: 'Beschrijf je activiteiten', body: 'Gastenvolume, kuststrook, opslag en duur van het seizoen.' },
        { title: 'Ontvang een vlootplan', body: 'Wij adviseren over planktypen en hoeveelheden op basis van gebruikspatronen.' },
        { title: 'Goedkeuring van het brandmonster', body: 'Jouw kleuren en logo bevestigd op een fysieke plank.' },
        { title: 'Ontvangst en onderhoud', body: 'Levering, reserveonderdelen en een nabestelprogramma voor komende seizoenen.' },
      ],
      caseStudy: {
        title: 'Gastenvloot van een kustresort',
        body: 'Een kustresort voorzag zijn strandprogramma van 40 opblaasbare planken in resortkleuren, inclusief peddels en pompen met het resortmerk. Buiten het seizoen passen de planken in één kast en na het tweede seizoen werd de vloot vernieuwd met constante kwaliteit.',
        tags: ['Gastenvloot met jouw merk', 'Opslag van opblaasbare planken', 'Seizoensvernieuwing'],
      },
      faqs: [
        {
          q: 'Kunnen resorts het SUP-materiaal met hun logo personaliseren?',
          a: 'Ja. Resorts kunnen opdruk, kleuren en accessoires personaliseren volgens de eisen van het project — full-deck branding in de kleuren van jouw vestiging.',
        },
        {
          q: 'Kunnen jullie meerdere SUP\'s leveren voor de activiteiten van een resort?',
          a: 'Ja. Wij kunnen productieoplossingen ontwikkelen op basis van de vlootbehoeften — van een startvloot tot seizoensgebonden vernieuwingsprogramma\'s.',
        },
        {
          q: 'Hoeveel planken heeft een resort nodig?',
          a: 'De meeste resorts starten met 20–50 planken en schalen op naar behoefte. Wij adviseren over hoeveelheden op basis van je gastenvolume en kuststrook, niet op basis van giswerk.',
        },
        {
          q: 'Zijn opblaasbare planken geschikt voor gebruik in een resort?',
          a: 'Ja. Moderne opblaasbare SUP\'s zijn zeer duurzaam en veel eenvoudiger op te slaan en te vervoeren: de populaire keuze voor resorts met beperkte opslagruimte.',
        },
        {
          q: 'Kan de vloot ons logo en onze kleuren dragen?',
          a: 'Ja: full-deck opdruk, logoprint, branding van de EVA-pad en accessoires met jouw merk maken allemaal deel uit van het resortprogramma.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Vraag een SUP-oplossing voor je resort aan',
    },
    {
      slug: 'club-sup',
      navLabel: 'Aangepaste teamplanken voor clubs',
      metaTitle: 'SUP-materiaal voor clubs en teams',
      metaDescription:
        'iSupfactory biedt aangepaste SUP-materiaaloplossingen voor clubs, teams en evenementen — inclusief opdruk, specificaties en productieondersteuning.',
      kicker: 'Aangepaste teamplanken voor clubs',
      serviceType: 'SUP-materiaal voor clubs en teams',
      answer:
        'Clubs en teams krijgen duurzame, consistente vloten in hun kleuren: logoplaatsing, aangepaste peddellengtes en accessoirepakketten op één gestandaardiseerde plankspecificatie, zodat reparaties en reserveonderdelen ook bij nabestellingen eenvoudig blijven. De MOQ start bij 90–100+ stuks (volume); pilot series van 20–50 stuks zijn beschikbaar om de specificatie eerst te valideren.',
      h1: 'Aangepast SUP-materiaal voor clubs en teams',
      intro: [
        'Paddleclubs hebben planken nodig die dagelijkse training aankunnen, eruitzien als team en consistent blijven bij nabestellingen. Wij produceren aangepaste teamplanken met de naam en kleuren van jouw club tegen gunstige vlootvoorwaarden.',
        'Clubprogramma\'s omvatten ook de praktische kant: reserveonderdelen, reparatieadvies en ondersteuning bij nabestellingen met dezelfde kwaliteit.',
      ],
      scenario: {
        title: 'Jouw club organiseert trainingen en teamsessies',
        body: 'De planken worden dagelijks door leden gebruikt en vertegenwoordigen de club bij evenementen en regatta\'s. Je wilt duurzaam teammateriaal met de club branding, zonder zelf de relatie met een fabriek te beheren.',
      },
      pairs: [
        {
          problem: 'Trainingsplanken krijgen intensief en herhaald gebruik.',
          solution: 'Versterkte constructie voor dagelijks professioneel gebruik, met reparatieadvies en ondersteuning voor reserveonderdelen.',
        },
        {
          problem: 'Vloten zien er onsamenhangend uit en zonder branding.',
          solution: 'Naam, kleuren en logo van de club op elke plank, voor een uniforme teamvloot.',
        },
        {
          problem: 'Bij uitbreiding van de vloot moet je op zoek naar bijpassende voorraad.',
          solution: 'Nabestellingen worden geproduceerd op dezelfde gecertificeerde platforms, zodat nieuwe planken aansluiten op bestaande.',
        },
        {
          problem: 'De budgetten voor vloten zijn beperkt.',
          solution: 'Vlootprijzen en een vast aanspreekpunt voor nabestellingen, reserveonderdelen en onderhoudsvragen.',
        },
      ],
      steps: [
        { title: 'Vertel ons over de club', body: 'Aantal leden, soorten sessies en het huidige materiaal.' },
        { title: 'Kies de planktypen', body: 'Training-, beginner- en teamvormen die aansluiten bij jouw programma.' },
        { title: 'Voeg de club branding toe', body: 'Naam, kleuren en logo op planken en accessoires.' },
        { title: 'Bestel en groei', body: 'Vlootlevering, reserveonderdelen en consistente nabestellingen.' },
      ],
      caseStudy: {
        title: 'Vlootvernieuwing van een club',
        body: 'Een paddleclub vernieuwde haar uitstraling met 25 branded trainingsplanken en reserveonderdelen. Leden trainen op uniform materiaal en het volgende seizoen breidde de club de vloot uit met een identieke nabestelling.',
        tags: ['Club branding', 'Vlootvernieuwing', 'Ondersteuning voor reserveonderdelen'],
      },
      faqs: [
        {
          q: 'Kunnen SUP-clubs teamplanken personaliseren?',
          a: 'Ja. Clubs kunnen opdruk, kleuren en productconfiguraties personaliseren — naam, kleuren en logo van de club op elke plank.',
        },
        {
          q: 'Ondersteunen jullie SUP-productie rondom evenementen?',
          a: 'Ja. De productieplanning kan worden ontwikkeld volgens de eisen van het evenement, inclusief event-editieplanken en accessoires.',
        },
        {
          q: 'Welke planken zijn het meest geschikt voor training bij een club?',
          a: 'Stabiele, duurzame planken die passen bij het niveau van jouw leden — brede beginnervormen voor de lessen en touring-vormen voor duurtraining.',
        },
        {
          q: 'Bieden jullie vlootprijzen voor clubs?',
          a: 'Ja: volumekortingen voor clubvloten, met een vast aanspreekpunt voor nabestellingen, reserveonderdelen en onderhoudsvragen.',
        },
        {
          q: 'Kunnen beschadigde planken worden gerepareerd of vervangen?',
          a: 'Wij leveren reserveonderdelen, reparatieadvies en ondersteuning bij nabestellingen, zodat de vloot consistent blijft.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Bespreek je SUP-project voor je club',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP-programma voor scholen',
      metaTitle: 'SUP-materiaal voor scholen | Aangepaste paddle boards voor het onderwijs',
      metaDescription:
        'Veilige en betrouwbare SUP-materiaaloplossingen voor scholen, kampen en organisaties, met aangepaste productieondersteuning van iSupfactory.',
      kicker: 'SUP-programma voor scholen',
      serviceType: 'SUP-materiaal voor scholen en programma\'s',
      answer:
        'Voor scholen en onderwijsprogramma\'s leveren wij stabiele, beginnersvriendelijke planken met opgedrukte veiligheidsinstructies, gevoerde peddels en beschermende accessoires, afgestemd op jouw klassenomvang en opslagsituatie. De standaard volume batch is 90–100+ stuks per rol van 150 m, met pilot series van 20–50 stuks; levertijden volgen de inkoopcyclus van scholen.',
      h1: 'Veilige en betrouwbare SUP-oplossingen voor scholen en programma\'s',
      intro: [
        'Scholen pakken paddling anders aan: grote klassen, gemengde niveaus, strikte veiligheidseisen en onderwijsbudgetten. Ons schoolprogramma biedt stabiele, beginnersvriendelijke planken, pakketopties die aansluiten bij de klassenomvang en advies vanuit het perspectief van instructeurs.',
        'Levering in volume en ondersteuning bij nabestellingen houden het materiaal jaar na jaar beschikbaar voor nieuwe leerlingengroepen.',
      ],
      scenario: {
        title: 'Je geeft paddlingles aan studenten',
        body: 'De klassen zijn groot en de niveaus lopen uiteen. Je hebt stabiele, veilige planken nodig voor beginners, hoeveelheden die aansluiten bij de klassenomvang en een leveringsprogramma dat past bij het schoolbudget en de inkoopcyclus.',
      },
      pairs: [
        {
          problem: 'Studenten hebben maximale stabiliteit op het water nodig.',
          solution: 'Brede, volumineuze beginnersplanken en multi-persoonsplanken, ontworpen om beginners te vergeven.',
        },
        {
          problem: 'De klassenomvang vereist consistent materiaal op schaal.',
          solution: 'Programmaprijzen voor klasgrootte hoeveelheden, met identieke kwaliteit op elke plank.',
        },
        {
          problem: 'Instructeurs beheren de veiligheid met beperkte ondersteuning.',
          solution: 'De planken worden geleverd met duidelijke gebruiksaanwijzingen en wij adviseren je over hoeveelheden en opstelling voor jouw vaargebied.',
        },
        {
          problem: 'Het materiaal moet meerdere leerlingengroepen aankunnen.',
          solution: 'Versterkte constructie, plus reserveonderdelen en ondersteuning bij nabestellingen, voor een lange levensduur van het programma.',
        },
      ],
      steps: [
        { title: 'Deel je programma', body: 'Klassenomvang, vaargebied, instructeursorganisatie en begrotingscyclus.' },
        { title: 'Stel het pakket samen', body: 'Planktypen en hoeveelheden afgestemd op het onderwijs, niet op giswerk.' },
        { title: 'Goedkeuring van het monster', body: 'Controleer stabiliteit, constructie en afwerking op een fysieke plank.' },
        { title: 'Levering en vernieuwing', body: 'Levering in volume, reserveonderdelen en nabestellingen voor nieuwe groepen.' },
      ],
      caseStudy: {
        title: 'Schoolprogramma voor watersport',
        body: 'Een school lanceerde een keuzevak paddling met een vloot van 15 beginnersplanken en multi-persoonsplanken voor de eerste lessen. Instructeurs zagen al in de eerste sessie snellere vooruitgang dankzij de stabiele platforms, en het jaar daarop vernieuwde het programma het materiaal met een identieke nabestelling.',
        tags: ['Beginnervloot', 'Programmastart', 'Vernieuwingsbestellingen'],
      },
      faqs: [
        {
          q: 'Welk SUP-materiaal is geschikt voor scholen?',
          a: 'De keuze hangt af van de leeftijd van de gebruikers, de toepassingsomgeving en de programma-eisen — brede, stabiele planken zijn de standaardkeuze voor het onderwijs.',
        },
        {
          q: 'Kunnen scholen het SUP-materiaal personaliseren?',
          a: 'Ja. Scholen kunnen opdruk, kleuren en materiaalpakketten personaliseren volgens hun programma.',
        },
        {
          q: 'Welke planken zijn het meest geschikt voor SUP-lessen op school?',
          a: 'Brede, stabiele beginnersplanken en multi-persoonsplanken zijn ideaal: hun volume maakt ze vergevingsgezind voor beginners en stabiel met meerdere paddlers.',
        },
        {
          q: 'Kunnen de hoeveelheden worden afgestemd op onze klassenomvang?',
          a: 'Ja: de programmavoorwaarden zijn gebouwd op klasgrootte hoeveelheden en wij adviseren over aantallen op basis van je vaargebied en het rooster.',
        },
        {
          q: 'Werken jullie met de inkoopkalenders van scholen?',
          a: 'Ja. Wij plannen monstering- en productietermijnen rondom de begrotings- en seizoencycli van scholen.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Bespreek je SUP-programma voor je school',
    },
  ],
  sv: [
    {
      slug: 'custom-sup',
      navLabel: 'Skräddarsydd SUP-tillverkning',
      metaTitle: 'Utveckling av skräddarsydda SUP-produkter | Anpassade lösningar för SUP-brädor',
      metaDescription:
        'Utveckla skräddarsydda SUP-produkter med iSupfactory. Vi stödjer produktkrav, anpassning, prototyper och tillverkning för företag och organisationer.',
      kicker: 'Tillverkare av skräddarsydda SUP',
      serviceType: 'Utveckling av skräddarsydda SUP-produkter',
      answer:
        'Vi utvecklar skräddarsydda uppblåsbara SUPar, hårda brädor och tillbehör från dina krav — form, grafik, material och förpackning — genom konstruktion, prover och produktion. Skräddarsydda projekt startar vid 90–100+ st per 150 m rulle (volym); prover skickas inom 7–12 dagar och produktionen tar 25–35 dagar efter bekräftad order och deposition.',
      h1: 'Skräddarsydda SUP-produkter byggda kring dina krav',
      intro: [
        'Du behöver SUP-brädor byggda enligt din specifikation — form, grafik, material, förpackning — utan att själv driva en fabrik. Vi är tillverkningspartnern som tar dina krav och levererar en färdig produkt.',
        'Varje projekt hanteras av en dedikerad specialist som sköter design, prover, produktion och leverans, så att du alltid vet var din order står.',
      ],
      scenario: {
        title: 'Du behöver brädor byggda enligt din specifikation',
        body: 'Ett produktkrav — inte ett katalogval. Dina formpreferenser, din grafik, din kvalitetsnivå, din förpackning. Vi konstruerar, provar och producerar på beprövade plattformar, med flexibilitet från den första lilla serien.',
      },
      pairs: [
        {
          problem: 'Fabrikens kataloger erbjuder bara standarddesigns som du inte kan ändra.',
          solution: 'Vi producerar skräddarsydda brädor med dina former, din grafik och dina specifikationer — från första prov till full produktionsserie.',
        },
        {
          problem: 'Stora minimikvantiteter låser in dig i lager innan marknaden är validerad.',
          solution: 'Skräddarsydd volymproduktion startar från 90–100+ st per design, medan pilotserier på befintliga plattformar startar från 20–50 st — första serierna hålls små samtidigt som enhetspriset förblir rimligt.',
        },
        {
          problem: 'Du har inget design- eller konstruktionsteam på din sida.',
          solution: 'Vårt interna design- och konstruktionsteam förvandlar en idé, skiss eller referensbräda till produktionsfärdiga ritningar.',
        },
        {
          problem: 'Okänd fabrikskvalitet och långsam kommunikation.',
          solution: 'En projektspecialist ansvarar för prover, kvalitetskontrollmilstolpar och leveranstider från början till slut — en kontaktpunkt, tydliga uppdateringar.',
        },
      ],
      steps: [
        { title: 'Skicka in ditt projekt', body: 'Berätta om dina krav, eller dela skisser och referensbilder.' },
        { title: 'Design & prov', body: 'Vi tar fram ritningar och skickar ett fysiskt prov inom 7–12 dagar.' },
        { title: 'Godkänn & producera', body: 'Efter ditt godkännande tar produktionen 25–35 dagar med kvalitetskontroll på flera punkter.' },
        { title: 'Leverera & beställ om', body: 'Världsomspännande export med professionell packning, plus ombeställningsstöd med jämn kvalitet.' },
      ],
      caseStudy: {
        title: 'Varumärkesutvidgning för outdoor-varumärke',
        body: 'Ett outdoor-varumärke satsade på paddelsport med en märkt touringbräda. Vi utvecklade brädan från en grov skiss, nådde provgodkännande på 15 dagar och producerade den första serien på 25–35 dagar.',
        tags: ['Brädutveckling', 'Varumärkesgrafik', 'Första produktionsserien'],
      },
      faqs: [
        {
          q: 'Kan ni utveckla en SUP-produkt från min idé?',
          a: 'Ja. Vi hjälper dig utvärdera kraven och utveckla en produktionsfärdig lösning — från koncept och ritningar till ett fysiskt prov.',
        },
        {
          q: 'Kan jag anpassa SUP-grafik och färger?',
          a: 'Ja. Anpassad grafik, färger och varumärkeselement kan utvecklas enligt projektets krav.',
        },
        {
          q: 'Vad är minimikvantiteten för skräddarsydd SUP-tillverkning?',
          a: 'Skräddarsydd volymproduktion startar från 90–100+ st per design, med pilotserier från 20–50 st på befintliga plattformar. Större kvantiteter ger bättre enhetspris, och ombeställningar behåller dina verktyg och designer.',
        },
        {
          q: 'Vad kan anpassas på en bräda?',
          a: 'Form och mått, konstruktion och material, grafik och logotyper, EVA-padlayout, tillbehör (paddel, pump, väska) och förpackning.',
        },
        {
          q: 'Tillhandahåller ni prover före produktion?',
          a: 'Ja — ett fysiskt prov tas fram och godkänns före varje produktionsserie. Provtiden är vanligtvis 7–12 dagar.',
        },
        {
          q: 'Kan ni hantera bara mina varumärkestillgångar, utan ett komplett designteam?',
          a: 'Ja. Vårt designteam utvecklar produktionsfärdig grafik från din logotyp, dina varumärkesfärger eller en grov konceptidé.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Diskutera ditt skräddarsydda SUP-projekt',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Privatmärkta SUP-brädor',
      metaTitle: 'Private label-tillverkning av SUP | Skräddarsydd SUP-produktion',
      metaDescription:
        'iSupfactory erbjuder stöd för private label-tillverkning av SUP för befintliga varumärken och hjälper till att utveckla skräddarsydda SUP-produkter från specifikation till produktion.',
      kicker: 'Privatmärkta SUP-brädor',
      serviceType: 'Private label-tillverkning av SUP',
      answer:
        'Private label sätter ditt varumärke på beprövade, produktionsfärdiga SUP-plattformar utan nya verktyg. Välj en basmodell, lägg på din logotyp, dina färger, förpackning och tillbehör och beställ från 90–100+ st per 150 m rulle (volym). Det är det snabbaste och säkraste sättet att lansera; prover tar 7–12 dagar och produktionen 25–35 dagar efter order.',
      h1: 'Private label-tillverkningsstöd för SUP åt ditt varumärke',
      intro: [
        'Private label-produktion låter dig lansera en SUP-brädlinje under ditt eget varumärke utan att investera i verktyg eller en fabrik. Din logotyp, dina färger och din förpackning läggs på kvalitetskontrollerade plattformar, med kvantiteter som växer med efterfrågan.',
        'Vi sköter produktsidan så att du kan fokusera på varumärkessidan: design, förpackning och ombeställningshantering sköts av oss.',
      ],
      scenario: {
        title: 'Du har ett varumärke — och behöver en produkt under det',
        body: 'En varumärkesidentitet utan lager. Du vill ha en säljbar SUP-brädlinje med ditt namn, i en kvantitet som matchar din fas — från en första valideringssats till återkommande flottor.',
      },
      pairs: [
        {
          problem: 'Varumärket lever bara på en etikett — produkten ser fortfarande generisk ut.',
          solution: 'Full varumärkesintegrering: brädgrafik, logotyp, EVA-padlayout, märkt paddel, pump, väska och förpackning.',
        },
        {
          problem: 'Första ordern tvingar dig att köpa hundratals enheter du kanske inte säljer.',
          solution: 'Börja med en pilotsats på 20–50 enheter på en standardplattform och skala sedan upp till en standardvolymserie från 90–100+ st — validera marknaden före stora satser.',
        },
        {
          problem: 'Utveckling av design och förpackning känns ouppnåelig.',
          solution: 'Dina varumärkestillgångar förvandlas till produktionsfärdig bräd- och förpackningsgrafik av vårt designteam.',
        },
        {
          problem: 'Ombeställningar tappar i kvalitet eller tillgänglighet.',
          solution: 'Verktyg och designer förblir dina, och ombeställningar körs på samma verifierade plattformar med jämn kvalitet.',
        },
      ],
      steps: [
        { title: 'Dela ditt varumärke', body: 'Skicka din logotyp, dina färger och eventuella befintliga varumärkestillgångar.' },
        { title: 'Utveckla grafiken', body: 'Vi designar brädgrafik, EVA-layout och förpackning kring ditt varumärke.' },
        { title: 'Godkänn provet', body: 'Ett fysiskt prov bekräftar färger, finish och förpackning.' },
        { title: 'Producera & leverera', body: 'Produktionen körs i din kvantitet, med kvalitetskontroll och export skött från början till slut.' },
      ],
      caseStudy: {
        title: 'Nytt varumärke, första produktionsorder',
        body: 'En sportåterförsäljare lanserade sin egen SUP-brädlinje utifrån bara en logotyp. Vi utvecklade hela bräd- och förpackningsgrafiken, producerade en första serie på 50 st för marknadstest och skalerade sedan upp till en full produktionsorder inom en säsong.',
        tags: ['Varumärkesutveckling', 'Förpackningsdesign', 'Skalad produktion'],
      },
      faqs: [
        {
          q: 'Vad är private label-tillverkning av SUP?',
          a: 'Private label-tillverkning av SUP gör det möjligt för företag att sälja SUP-produkter under eget varumärke med anpassade specifikationer och produktionsstöd.',
        },
        {
          q: 'Kan befintliga varumärken utveckla nya SUP-produkter?',
          a: 'Ja. iSupfactory stödjer varumärken som vill expandera till SUP-produkter — produktval, specifikationsjustering, anpassad grafik och tillverkning.',
        },
        {
          q: 'Vad ingår i ett private label SUP-program?',
          a: 'Ditt varumärke på själva brädan — grafik, logotyp, EVA-pad — plus valfria märkta paddel, pump, ryggsäck och förpackning: en komplett säljbar produkt under ditt namn.',
        },
        {
          q: 'Kan designen ändras mellan beställningar?',
          a: 'Ja. När varumärkestillgångarna är produktionsfärdiga kan ombeställningar uppdatera grafik, färger eller förpackning när som helst.',
        },
        {
          q: 'Vi har bara en logotyp. Kan ni ändå hjälpa oss?',
          a: 'Ja. Vårt designteam utvecklar hela bräd- och förpackningsgrafiken utifrån din logotyp och dina varumärkesfärger.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Diskutera ditt private label-projekt',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Resort SUP-brädor',
      metaTitle: 'Anpassad SUP-utrustning för resorter | Märkta brädor',
      metaDescription:
        'Skapa anpassad SUP-utrustning för resorter och hotell med märkta brädor, tillbehör och produktionsstöd från iSupfactory.',
      kicker: 'Resort SUP-brädor',
      serviceType: 'SUP-utrustning för resorter och hotell',
      answer:
        'Vi levererar märkta uppblåsbara SUPar till resorter och hotell, byggda för daglig gästanvändning: högtryckskonstruktion i drop-stitch, förstärkta sömmar och stegade minimikvantiteter från 20–50 pilotenheter upp till 90–100+ för flottutrullning. Brädorna bär din logotyp och dina färger, och vi ger råd om förvaring, underhåll och ombeställningsplaner.',
      h1: 'Anpassade SUP-utrustningslösningar för resorter och hotell',
      intro: [
        'Resortflottor av SUP-brädor måste klara daglig gästanvändning, förvaras enkelt mellan säsongerna och bära ditt varumärke. Vi bygger hållbara, gästvänliga brädor i dina färger och utformar flottprogrammet kring din verksamhet.',
        'Kvantiteter rekommenderas utifrån användningsmönster, inte gissningar — och ombeställningsprogram håller flottan fräsch säsong efter säsong.',
      ],
      scenario: {
        title: 'Du driver vattenaktiviteter för gäster',
        body: 'Gäster förväntar sig en minnesvärd vattenupplevelse, och utrustningen representerar din anläggning. Du behöver brädor som är hållbara nog för daglig uthyrning, lätta att förvara och märkta så att de matchar resorten.',
      },
      pairs: [
        {
          problem: 'Gästflottor slits snabbt vid daglig uthyrning.',
          solution: 'Konstruktion i uthyrningsklass med förstärkta fat och UV-beständiga material byggda för upprepade pass.',
        },
        {
          problem: 'Förvaringsutrymmet är begränsat utanför säsongen.',
          solution: 'Uppblåsbara alternativ som är lätta att förvara och som packas i ett skåp när säsongen är slut.',
        },
        {
          problem: 'Utrustningen ser generisk ut, inte som din anläggning.',
          solution: 'Helbrädesgrafik, logotyper och EVA-märkning i dina resortfärger — inklusive märkta tillbehör.',
        },
        {
          problem: 'Att byta ut och fräscha upp flottan är okoordinerat.',
          solution: 'Ett ombeställningsprogram för flottan med jämn kvalitet, reservdelsstöd och ärlig kvantitetsvägledning.',
        },
      ],
      steps: [
        { title: 'Beskriv din verksamhet', body: 'Gästvolym, strandlinje, förvaring och säsongslängd.' },
        { title: 'Få en flottplan', body: 'Vi rekommenderar brädtyper och kvantiteter utifrån användningsmönster.' },
        { title: 'Godkänn märkt prov', body: 'Dina färger och din logotyp bekräftade på en fysisk bräda.' },
        { title: 'Ta emot och underhåll', body: 'Leverans, reservdelar och ett ombeställningsprogram för kommande säsonger.' },
      ],
      caseStudy: {
        title: 'Gästflotta på kustresort',
        body: 'En kustresort utrustade sitt strandprogram med 40 märkta uppblåsbara brädor i resortfärger, inklusive märkta paddlar och pumpar. Brädorna förvaras i ett enda skåp utanför säsongen, och flottan fräschades upp efter andra säsongen med jämn kvalitet.',
        tags: ['Märkt gästflotta', 'Uppblåsbar förvaring', 'Säsongsförnyelse'],
      },
      faqs: [
        {
          q: 'Kan resorter anpassa SUP-utrustning med sin logotyp?',
          a: 'Ja. Resorter kan anpassa grafik, färger och tillbehör enligt projektkraven — märkning på hela brädan i anläggningens färger.',
        },
        {
          q: 'Kan ni leverera flera SUP-enheter för resortverksamhet?',
          a: 'Ja. Produktionslösningar kan utvecklas utifrån flottbehov, från en startflotta till säsongsvisa förnyelseprogram.',
        },
        {
          q: 'Hur många brädor behöver en resort?',
          a: 'De flesta resorter börjar med 20–50 brädor och skalerar med efterfrågan. Vi rekommenderar kvantiteter utifrån din gästvolym och strandlinje, inte gissningar.',
        },
        {
          q: 'Är uppblåsbara brädor lämpliga för resortanvändning?',
          a: 'Ja. Moderna uppblåsbara SUP-brädor är extremt hållbara och mycket lättare att förvara och transportera — det populära valet för resorter med begränsat förvaringsutrymme.',
        },
        {
          q: 'Kan flottan bära vår logotyp och våra färger?',
          a: 'Ja — helbrädesgrafik, logotypstryck, EVA-padmärkning och märkta tillbehör ingår alla i resortprogrammet.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Begär en SUP-lösning för din resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Anpassade SUP-teambrädor',
      metaTitle: 'Anpassad SUP-utrustning för klubbar och lag',
      metaDescription:
        'iSupfactory erbjuder anpassade SUP-utrustningslösningar för klubbar, lag och evenemang, inklusive grafik, specifikationer och produktionsstöd.',
      kicker: 'Anpassade SUP-teambrädor',
      serviceType: 'SUP-utrustning för klubbar och lag',
      answer:
        'Klubbar och lag får hållbara, enhetliga flottor i sina färger: logoplacering, anpassade paddellängder och tillbehörspaket på en standardiserad brädspecifikation, så att reparationer och reservdelar förblir enkla över ombeställningar. Minimikvantiteten startar vid 90–100+ st (volym); pilotserier från 20–50 enheter finns för att först validera specifikationen.',
      h1: 'Anpassad SUP-utrustning för klubbar och lag',
      intro: [
        'Paddlingsklubbar behöver brädor som klarar daglig träning, ser ut som laget och håller jämn kvalitet över ombeställningar. Vi producerar anpassade lagbrädor med ditt klubbnamn och dina färger, till förmånliga flottpriser.',
        'Klubbprogrammen inkluderar också den praktiska sidan: reservdelar, reparationsvägledning och ombeställningsstöd med samma kvalitet.',
      ],
      scenario: {
        title: 'Din klubb driver träning och lagsessioner',
        body: 'Brädorna används av medlemmarna dagligen och representerar klubben vid evenemang och regattor. Du vill ha hållbar lagutrustning med klubbmärkning, utan att själv hantera fabriksrelationer.',
      },
      pairs: [
        {
          problem: 'Träningsbrädor utsätts för tungt, upprepat bruk.',
          solution: 'Förstärkt konstruktion byggd för daglig professionell användning, med reparationsvägledning och reservdelsstöd.',
        },
        {
          problem: 'Flottor ser oenhetliga ut och saknar märkning.',
          solution: 'Klubbnamn, färger och logotyp tryckta på varje bräda för en enhetlig lagflotta.',
        },
        {
          problem: 'Att växa flottan innebär att leta efter matchande lager.',
          solution: 'Ombeställningar körs på samma verifierade plattformar, så nya brädor matchar de befintliga.',
        },
        {
          problem: 'Flottbudgetarna är strama.',
          solution: 'Flottpriser och en dedikerad kontakt för ombeställningar, delar och underhållsfrågor.',
        },
      ],
      steps: [
        { title: 'Berätta om klubben', body: 'Antal medlemmar, sessionstyper och nuvarande utrustning.' },
        { title: 'Välj brädtyper', body: 'Tränings-, nybörjar- och lagformer matchade till ditt program.' },
        { title: 'Lägg till klubbmärkning', body: 'Ditt namn, dina färger och din logotyp på brädor och tillbehör.' },
        { title: 'Beställ & väx', body: 'Flottleverans, reservdelar och jämna ombeställningar.' },
      ],
      caseStudy: {
        title: 'Klubbflotta förnyad',
        body: 'En paddlingsklubb lanserade en ny profil och fräschade upp sin flotta med 25 märkta träningsbrädor och reservdelar. Medlemmarna tränar på matchande utrustning, och klubben utökade flottan nästa säsong med en identisk ombeställning.',
        tags: ['Klubbmärkning', 'Flottförnyelse', 'Reservdelsstöd'],
      },
      faqs: [
        {
          q: 'Kan SUP-klubbar anpassa lagbrädor?',
          a: 'Ja. Klubbar kan anpassa grafik, färger och produktkonfigurationer — klubbnamn, färger och logotyp på varje bräda.',
        },
        {
          q: 'Kan ni stödja evenemangsbaserad SUP-produktion?',
          a: 'Ja. Produktionsplanering kan utvecklas enligt evenemangets krav, inklusive evenemangsupplagor av brädor och tillbehör.',
        },
        {
          q: 'Vilka brädor är bäst för klubbträning?',
          a: 'Stabila, hållbara brädor anpassade till dina medlemmars nivå — breda nybörjarformer för lektioner, touringformer för distansträning.',
        },
        {
          q: 'Erbjuder ni flottpriser för klubbar?',
          a: 'Ja — volympriser gäller för klubbflottor, med en dedikerad kontakt för ombeställningar, delar och underhållsfrågor.',
        },
        {
          q: 'Kan skadade brädor repareras eller ersättas?',
          a: 'Vi tillhandahåller reservdelar, reparationsvägledning och ombeställningsstöd så att flottan håller sig enhetlig.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskutera ditt klubb-SUP-projekt',
    },
    {
      slug: 'school-sup',
      navLabel: 'Skolprogram för SUP-brädor',
      metaTitle: 'SUP-utrustning för skolor | Anpassade SUP-brädor för utbildning',
      metaDescription:
        'Tillhandahåll säkra och tillförlitliga SUP-utrustningslösningar för skolor, läger och organisationer med anpassat produktionsstöd från iSupfactory.',
      kicker: 'Skolprogram för SUP-brädor',
      serviceType: 'SUP-utrustning för skolor och program',
      answer:
        'För skolor och utbildningsprogram levererar vi stabila, nybörjarvänliga brädor med tryckt säkerhetsvägledning, vadderade paddlar och skyddande tillbehör, anpassade till ditt klassantal och din förvaringslösning. Standardvolymsats är 90–100+ st per 150 m rulle med pilotserier från 20–50 enheter; leveranstiderna stödjer skolans upphandlingscykel.',
      h1: 'Säkra och tillförlitliga SUP-lösningar för skolor och program',
      intro: [
        'Skolorna bedriver paddelsport på ett annat sätt: stora klasser, blandade nivåer, strikta säkerhetskrav och utbildningsbudgetar. Vårt skolprogram erbjuder stabila, nybörjarvänliga brädor, paketalternativ som passar klassstorlekarna och vägledning ur ett instruktörsperspektiv.',
        'Bulkleverans och ombeställningsstöd håller utrustningen tillgänglig år efter år för nya elevkullar.',
      ],
      scenario: {
        title: 'Du undervisar i paddelsport för studenter',
        body: 'Klasserna är stora och nivåerna varierar. Du behöver brädor som är stabila och säkra för nybörjare, kvantiteter som matchar klassstorlekarna och ett utrustningsprogram som passar en skolas budget och upphandlingscykel.',
      },
      pairs: [
        {
          problem: 'Eleverna behöver maximal stabilitet på vattnet.',
          solution: 'Breda, högvolymiga nybörjarbrädor och flerpersonsbrädor utformade för att vara förlåtande för nybörjare.',
        },
        {
          problem: 'Klassstorlekar kräver enhetlig utrustning i stor skala.',
          solution: 'Bulkprogramspriser för klasskvantiteter, med samma kvalitet på varje bräda.',
        },
        {
          problem: 'Instruktörer hanterar säkerhet med begränsad hjälp.',
          solution: 'Brädorna levereras med tydlig användarvägledning, och vi rådger om kvantiteter och upplägg för ditt vattenområde.',
        },
        {
          problem: 'Utrustningen måste klara många elevkullar.',
          solution: 'Förstärkt konstruktion plus reservdelar och ombeställningsstöd för lång programlivslängd.',
        },
      ],
      steps: [
        { title: 'Dela ditt program', body: 'Klassstorlekar, vattenområde, instruktörsupplägg och budgetcykel.' },
        { title: 'Bygg paketet', body: 'Brädtyper och kvantiteter matchade till undervisningen, inte gissningar.' },
        { title: 'Godkänn provet', body: 'Verifiera stabilitet, konstruktion och finish på en fysisk bräda.' },
        { title: 'Leverera & förnya', body: 'Bulkleverans, reservdelar och ombeställningar för nya kullar.' },
      ],
      caseStudy: {
        title: 'Skolidrottsprogram för vattensporter',
        body: 'En skola lanserade en paddelsportvalbar kurs med en nybörjarflotta på 15 brädor och flerpersonsbrädor för första lektionerna. Instruktörerna rapporterade snabbare framsteg under första passet på de stabila plattformarna, och programmet förnyade utrustningen med en matchande ombeställning året därpå.',
        tags: ['Nybörjarflotta', 'Programlansering', 'Förnyelseombeställningar'],
      },
      faqs: [
        {
          q: 'Vilken SUP-utrustning är lämplig för skolor?',
          a: 'Valet av SUP-utrustning beror på användarnas ålder, användningsmiljö och programkrav — breda, stabila brädor är standardvalet för undervisning.',
        },
        {
          q: 'Kan skolor anpassa SUP-utrustning?',
          a: 'Ja. Skolor kan anpassa grafik, färger och utrustningspaket enligt sitt program.',
        },
        {
          q: 'Vilka brädor är bäst för skolSUP-lektioner?',
          a: 'Breda, stabila nybörjarbrädor och flerpersonsbrädor är idealiska — deras volym gör dem förlåtande för nybörjare och stabila med flera paddlare.',
        },
        {
          q: 'Kan kvantiteterna matcha våra klassstorlekar?',
          a: 'Ja — programpriser byggs kring klasskvantiteter, och vi rekommenderar antal utifrån ditt vattenområde och rotationsschema.',
        },
        {
          q: 'Arbetar ni med skolors upphandlingstider?',
          a: 'Ja. Vi planerar prov- och produktionstider kring skolans budget- och säsongscykler.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskutera ditt skolSUP-program',
    },
  ],
  no: [
    {
      slug: 'custom-sup',
      navLabel: 'Skreddersydd SUP-produksjon',
      metaTitle: 'Utvikling av skreddersydde SUP-produkter | Tilpassede løsninger for SUP-brett',
      metaDescription:
        'Utvikle skreddersydde SUP-produkter med iSupfactory. Vi støtter produktkrav, tilpasning, prototyper og produksjon for bedrifter og organisasjoner.',
      kicker: 'Produsent av skreddersydde SUP-brett',
      serviceType: 'Utvikling av skreddersydde SUP-produkter',
      answer:
        'Vi utvikler skreddersydde oppblåsbare SUPar, harde brett og tilbehør ut fra kravspesifikasjonen din — form, grafikk, materialer og emballasje — gjennom konstruksjon, prøver og produksjon. Skreddersydde prosjekter starter på 90–100+ stk per 150 m rulle (volum); prøver sendes innen 7–12 dager, og produksjonen tar 25–35 dager etter bekreftet bestilling og depositum.',
      h1: 'Skreddersydde SUP-produkter bygget rundt kravspesifikasjonen din',
      intro: [
        'Du trenger SUP-brett bygget etter din spesifikasjon — form, grafikk, materialer, emballasje — uten selv å drive en fabrikk. Vi er produksjonspartneren som tar imot kravspesifikasjonen din og leverer et ferdig produkt.',
        'Hvert prosjekt håndteres av en dedikert spesialist som følger design, prøver, produksjon og levering, slik at du alltid vet hvor bestillingen din står.',
      ],
      scenario: {
        title: 'Du trenger brett bygget etter din spesifikasjon',
        body: 'En produktspesifikasjon — ikke et katalogvalg. Dine formpreferanser, din grafikk, ditt kvalitetsnivå, din emballasje. Vi konstruerer, prøver og produserer på utprøvde plattformer, med fleksibilitet fra den første lille serien.',
      },
      pairs: [
        {
          problem: 'Fabrikkens kataloger tilbyr bare standarddesign som du ikke kan endre.',
          solution: 'Vi produserer skreddersydde brett med formene, grafikken og spesifikasjonene dine — fra første prøve til full produksjonsserie.',
        },
        {
          problem: 'Store minimumskvantum låser deg til lager før markedet er validert.',
          solution: 'Skreddersydd volumproduksjon starter fra 90–100+ stk per design, mens pilotserier på eksisterende plattformer starter fra 20–50 stk — de første seriene holdes små samtidig som enhetsprisen forblir rimelig.',
        },
        {
          problem: 'Du har ikke et design- eller konstruksjonsteam på din side.',
          solution: 'Vårt interne design- og konstruksjonsteam gjør om en idé, skisse eller referansebrett til produksjonsklare tegninger.',
        },
        {
          problem: 'Ukjent fabrikkkvalitet og treg kommunikasjon.',
          solution: 'En prosjektspesialist har ansvar for prøver, kvalitetskontrollpunkter og leveringstider fra start til slutt — ett kontaktpunkt, tydelige oppdateringer.',
        },
      ],
      steps: [
        { title: 'Send inn prosjektet ditt', body: 'Fortell om kravspesifikasjonen din, eller del skisser og referansebilder.' },
        { title: 'Design og prøve', body: 'Vi lager tegninger og sender en fysisk prøve innen 7–12 dager.' },
        { title: 'Godkjenn og produser', body: 'Etter din godkjenning tar produksjonen 25–35 dager med kvalitetskontroll på flere punkter.' },
        { title: 'Lever og bestill igjen', body: 'Eksport til hele verden med profesjonell pakking, pluss gjenbestillingsstøtte med jevn kvalitet.' },
      ],
      caseStudy: {
        title: 'Merkeutvidelse for et friluftsmarke',
        body: 'Et friluftsmarke satte spon på padlesport med et touringbrett i eget design. Vi utviklet brettet fra en grov skisse, nådde prøvegodkjenning på 15 dager og produserte den første serien på 25–35 dager.',
        tags: ['Brettutvikling', 'Merkegrafikk', 'Første produksjonsserie'],
      },
      faqs: [
        {
          q: 'Kan dere utvikle et SUP-produkt ut fra min idé?',
          a: 'Ja. Vi hjelper deg med å vurdere kravene og utvikle en produksjonsklar løsning — fra konsept og tegninger til en fysisk prøve.',
        },
        {
          q: 'Kan jeg tilpasse SUP-grafikk og farger?',
          a: 'Ja. Tilpasset grafikk, farger og merkeelementer kan utvikles etter prosjektets krav.',
        },
        {
          q: 'Hva er minste bestillingskvantum for skreddersydd SUP-produksjon?',
          a: 'Skreddersydd volumproduksjon starter fra 90–100+ stk per design, med pilotserier fra 20–50 stk på eksisterende plattformer. Større kvantum gir bedre enhetspris, og gjenbestillinger beholder verktøyene og designene dine.',
        },
        {
          q: 'Hva kan tilpasses på et brett?',
          a: 'Form og mål, konstruksjon og materialer, grafikk og logoer, EVA-puteutforming, tilbehør (paddle, pumpe, sekk) og emballasje.',
        },
        {
          q: 'Leverer dere prøver før produksjon?',
          a: 'Ja — en fysisk prøve lages og godkjennes før hver produksjonsserie. Prøvetiden er vanligvis 7–12 dager.',
        },
        {
          q: 'Kan dere håndtere bare merkevarets mine ressurser, uten et komplett designteam?',
          a: 'Ja. Vårt designteam utvikler produksjonsklar grafikk ut fra logoen din, merkefargene dine eller en enkel konseptidé.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Diskuter prosjektet ditt for skreddersydde SUP-brett',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Private label SUP-brett',
      metaTitle: 'Private label-produksjon av SUP | Skreddersydd SUP-produksjon',
      metaDescription:
        'iSupfactory tilbyr støtte til private label-produksjon av SUP for eksisterende merker og hjelper til med å utvikle skreddersydde SUP-produkter fra spesifikasjon til produksjon.',
      kicker: 'Private label SUP-brett',
      serviceType: 'Private label-produksjon av SUP',
      answer:
        'Private label setter ditt merkenavn på utprøvde, produksjonsklare SUP-plattformer uten nye verktøy. Velg en basemodell, legg på logoen, fargene, emballasjen og tilbehøret dine, og bestill fra 90–100+ stk per 150 m rulle (volum). Det er den raskeste og tryggeste måten å lansere på; prøver tar 7–12 dager og produksjonen 25–35 dager etter bestilling.',
      h1: 'Private label-produksjonsstøtte for SUP under ditt merkenavn',
      intro: [
        'Private label-produksjon lar deg lansere en SUP-brettlinje under ditt eget merkenavn uten å investere i verktøy eller en fabrikk. Logoen, fargene og emballasjen din legges på kvalitetskontrollerte plattformer, med kvantum som vokser med etterspørselen.',
        'Vi håndterer produktsiden slik at du kan fokusere på merkesiden: design, emballasje og gjenbestillingshåndtering tar vi seg av.',
      ],
      scenario: {
        title: 'Du har et merke — og trenger et produkt under det',
        body: 'En merkeidentitet uten lager. Du vil ha en salgbar SUP-brettlinje med ditt navn, i et kvantum som passer fasen din — fra en første valideringsserie til gjentakende flåter.',
      },
      pairs: [
        {
          problem: 'Merket lever bare på en etikett — produktet ser fortsatt generisk ut.',
          solution: 'Full merkeintegrasjon: brettgrafikk, logo, EVA-uteutforming, merkede padler, pumper, sekker og emballasje.',
        },
        {
          problem: 'Den første bestillingen tvinger deg til å kjøpe hundrevis av enheter du kanskje ikke selger.',
          solution: 'Start med en pilotserie på 20–50 enheter på en standardplattform, og skaler deretter til en standardvolumserie fra 90–100+ stk — valider markedet før store partier.',
        },
        {
          problem: 'Utvikling av design og emballasje føles uoppnåelig.',
          solution: 'Merkevarets dine ressurser gjøres om til produksjonsklar brett- og emballasjegrafikk av vårt designteam.',
        },
        {
          problem: 'Gjenbestillinger taper kvalitet eller tilgjengelighet.',
          solution: 'Verktøy og design forblir dine, og gjenbestillinger kjøres på de samme verifiserte plattformene med jevn kvalitet.',
        },
      ],
      steps: [
        { title: 'Del merkevaret ditt', body: 'Send logoen, fargene og eventuelle eksisterende merkevareressurser.' },
        { title: 'Utvikle grafikken', body: 'Vi designer brettgrafikk, EVA-utforming og emballasje rundt merket ditt.' },
        { title: 'Godkjenn prøven', body: 'En fysisk prøve bekrefter farger, overflatebehandling og emballasje.' },
        { title: 'Produser og lever', body: 'Produksjonen kjøres i ditt kvantum, med kvalitetskontroll og eksport håndtert fra start til slutt.' },
      ],
      caseStudy: {
        title: 'Nytt merke, første produksjonsbestilling',
        body: 'En sportsforhandler lanserte sin egen SUP-brettlinje basert på bare en logo. Vi utviklet all brett- og emballasjegrafikken, produserte en første serie på 50 stk for marktesting, og skalerte deretter til en full produksjonsbestilling innen én sesong.',
        tags: ['Merkeutvikling', 'Emballasjedesign', 'Skalert produksjon'],
      },
      faqs: [
        {
          q: 'Hva er private label-produksjon av SUP?',
          a: 'Private label-produksjon av SUP gjør det mulig for bedrifter å selge SUP-produkter under eget merkenavn med tilpassede spesifikasjoner og produksjonsstøtte.',
        },
        {
          q: 'Kan eksisterende merker utvikle nye SUP-produkter?',
          a: 'Ja. iSupfactory støtter merker som vil utvide seg til SUP-produkter — produktutvalg, spesifikasjonstilpasning, tilpasset grafikk og produksjon.',
        },
        {
          q: 'Hva inngår i et private label-SUP-program?',
          a: 'Merket ditt på selve brettet — grafikk, logo, EVA-pute — pluss valgfrie merkede padler, pumper, ryggsekker og emballasje: en komplett salgbar produkt under ditt navn.',
        },
        {
          q: 'Kan designen endres mellom bestillinger?',
          a: 'Ja. Når merkevarets ressurser er produksjonsklare, kan gjenbestillinger oppdatere grafikk, farger eller emballasje når som helst.',
        },
        {
          q: 'Vi har bare en logo. Kan dere likevel hjelpe oss?',
          a: 'Ja. Vårt designteam utvikler all brett- og emballasjegrafikk ut fra logoen din og merkefargene dine.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Diskuter private label-prosjektet ditt',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Resort-SUP',
      metaTitle: 'Tilpasset SUP-utstyr for resorts | merkede brett',
      metaDescription:
        'Skap tilpasset SUP-utstyr for resorts og hoteller med merkede brett, tilbehør og produksjonsstøtte fra iSupfactory.',
      kicker: 'Resort-SUP',
      serviceType: 'SUP-utstyr for resorts og hoteller',
      answer:
        'Vi leverer merkede oppblåsbare SUPar til resorts og hoteller, bygget for daglig gjestebruk: høytrykkskonstruksjon i drop-stitch, forsterkede sømmer og trinnvise minimums fra 20–50 pilotenheter opp til 90–100+ for flåteutrulling. Brettet bærer logoen og fargene dine, og vi gir råd om oppbevaring, vedlikehold og gjenbestillingsplaner.',
      h1: 'Tilpassede SUP-utstyrsløsninger for resorts og hoteller',
      intro: [
        'Resortflåter med SUP-brett må tåle daglig gjestebruk, være enkle å oppbevare mellom sesongene og bære merkenavnet ditt. Vi bygger holdbare, gjestevennlige brett i fargene dine og utformer flåteprogrammet rundt driften din.',
        'Kvantum anbefales ut fra bruksmønster, ikke gjettings — og gjenbestillingsprogrammer holder flåten fersk sesong etter sesong.',
      ],
      scenario: {
        title: 'Du driver vannaktiviteter for gjester',
        body: 'Gjester forventer en minneverdig vannopplevelse, og utstyret representerer anlegget ditt. Du trenger brett som er holdbare nok for daglig utleie, enkle å oppbevare og merkede slik at de passer til resortet.',
      },
      pairs: [
        {
          problem: 'Gjesteflåter slites raskt ved daglig utleie.',
          solution: 'Konstruksjon i utleieklasse med forsterkede finner og UV-bestandige materialer bygget for gjentatte turer.',
        },
        {
          problem: 'Lagringsplassen er begrenset utenfor sesongen.',
          solution: 'Oppblåsbare alternativer som er enkle å oppbevare og som pakkes i ett skap når sesongen er over.',
        },
        {
          problem: 'Utstyret ser generisk ut, ikke som anlegget ditt.',
          solution: 'Heldekksgrafikk, logoer og EVA-merking i resortets farger — inkludert merkede tilbehør.',
        },
        {
          problem: 'Å bytte ut og fornye flåten er ukoordinert.',
          solution: 'Et gjenbestillingsprogram for flåten med jevn kvalitet, reservedelsstøtte og ærlig kvantumsveiledning.',
        },
      ],
      steps: [
        { title: 'Beskriv driften din', body: 'Gjestevolum, strandlinje, oppbevaring og sesonglengde.' },
        { title: 'Få en flåteplan', body: 'Vi anbefaler bretttyper og kvantum ut fra bruksmønsteret.' },
        { title: 'Godkjenn merkets prøve', body: 'Fargene og logoen din bekreftet på et fysisk brett.' },
        { title: 'Mott og vedlikehold', body: 'Levering, reservedeler og et gjenbestillingsprogram for kommende sesonger.' },
      ],
      caseStudy: {
        title: 'Gjesteflåte på kystresort',
        body: 'Et kystresort utstyrte strandprogrammet med 40 merkede oppblåsbare brett i resortets farger, inkludert merkede padler og pumper. Brettene oppbevares i ett skap utenfor sesongen, og flåten ble fornyet etter den andre sesongen med jevn kvalitet.',
        tags: ['Merket gjesteflåte', 'Oppblåsbar oppbevaring', 'Sesongfornyelse'],
      },
      faqs: [
        {
          q: 'Kan resorts tilpasse SUP-utstyr med logoen sin?',
          a: 'Ja. Resorts kan tilpasse grafikk, farger og tilbehør etter prosjektkravene — merking på hele brettet i anleggets farger.',
        },
        {
          q: 'Kan dere levere flere SUP-enheter til resortvirksomhet?',
          a: 'Ja. Produksjonsløsninger kan utvikles ut fra flåtebehov, fra en startflåte til sesongvise fornyingsprogrammer.',
        },
        {
          q: 'Hvor mange brett trenger et resort?',
          a: 'De fleste resorts starter med 20–50 brett og skalerer med etterspørselen. Vi anbefaler kvantum ut fra gjestedvolum og strandlinje, ikke gjettings.',
        },
        {
          q: 'Er oppblåsbare brett egnet for resortbruk?',
          a: 'Ja. Moderne oppblåsbare SUP-brett er svært holdbare og mye enklere å oppbevare og frakte — det populære valget for resorts med begrenset lagerplass.',
        },
        {
          q: 'Kan flåten bære logoen og fargene våre?',
          a: 'Ja — heldekksgrafikk, logotrykk, EVA-merking og merkede tilbehør inngår alle i resortprogrammet.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Be om en SUP-løsning for resortet ditt',
    },
    {
      slug: 'club-sup',
      navLabel: 'Tilpassede SUP-lagbrett',
      metaTitle: 'Tilpasset SUP-utstyr for klubber og lag',
      metaDescription:
        'iSupfactory tilbyr tilpassede SUP-utstyrsløsninger for klubber, lag og arrangementer, inkludert grafikk, spesifikasjoner og produksjonsstøtte.',
      kicker: 'Tilpassede SUP-lagbrett',
      serviceType: 'SUP-utstyr for klubber og lag',
      answer:
        'Klubber og lag får holdbare, ensartede flåter i egne farger: logoplassering, tilpassede paddellengder og tilbehørspakker på en standardisert brettspesifikasjon, slik at reparasjoner og reservedeler forblir enkle på tvers av gjenbestillinger. Minimumskvantumet starter på 90–100+ stk (volum); pilotserier fra 20–50 enheter finnes for å validere spesifikasjonen først.',
      h1: 'Tilpasset SUP-utstyr for klubber og lag',
      intro: [
        'Padleklubber trenger brett som tåler daglig trening, ser ut som laget og holder jevn kvalitet over gjenbestillinger. Vi produserer tilpassede lagbrett med klubbnavnet og fargene dine, til fordelaktige flåtepriser.',
        'Klubbprogrammene inkluderer også den praktiske siden: reservedeler, reparasjonsveiledning og gjenbestillingsstøtte med samme kvalitet.',
      ],
      scenario: {
        title: 'Klubben din driver trening og lagøkter',
        body: 'Brettet brukes av medlemmene daglig og representerer klubben på arrangementer og regattaer. Du vil ha holdbart lagutstyr med klubbmerking, uten selv å håndtere fabrikkrelasjoner.',
      },
      pairs: [
        {
          problem: 'Treningsbrett utsettes for tung, gjentatt bruk.',
          solution: 'Forsterket konstruksjon bygget for daglig profesjonell bruk, med reparasjonsveiledning og reservedelsstøtte.',
        },
        {
          problem: 'Flåtene ser uensartede ut og mangler merking.',
          solution: 'Klubbnavn, farger og logo trykt på hvert brett for en enhetlig lagflåte.',
        },
        {
          problem: 'Å vokse flåten betyr å lete etter matchende lager.',
          solution: 'Gjenbestillinger kjøres på de samme verifiserte plattformene, slik at nye brett matcher de eksisterende.',
        },
        {
          problem: 'Flåtebudsjettene er stramme.',
          solution: 'Flåtepriser og en dedikert kontakt for gjenbestillinger, deler og vedlikeholdsspørsmål.',
        },
      ],
      steps: [
        { title: 'Fortell om klubben', body: 'Antall medlemmer, øktetyper og eksisterende utstyr.' },
        { title: 'Velg bretttyper', body: 'Trenings-, nybegynner- og lagformer tilpasset programmet ditt.' },
        { title: 'Legg til klubbmerking', body: 'Navnet, fargene og logoen din på brett og tilbehør.' },
        { title: 'Bestill og voks', body: 'Flåtelevering, reservedeler og jevne gjenbestillinger.' },
      ],
      caseStudy: {
        title: 'Fornyet klubbflåte',
        body: 'En padleklubb lanserte en ny profil og fornyet flåten med 25 merkede treningsbrett og reservedeler. Medlemmene trener på matchende utstyr, og klubben utvidet flåten neste sesong med en identisk gjenbestilling.',
        tags: ['Klubbmerking', 'Flåtefornyelse', 'Reservedelsstøtte'],
      },
      faqs: [
        {
          q: 'Kan SUP-klubber tilpasse lagbrett?',
          a: 'Ja. Klubber kan tilpasse grafikk, farger og produktkonfigurasjoner — klubbnavn, farger og logo på hvert brett.',
        },
        {
          q: 'Kan dere støtte arrangementbasert SUP-produksjon?',
          a: 'Ja. Produksjonsplanlegging kan utvikles etter arrangementets krav, inkludert arrangementseksemplarer av brett og tilbehør.',
        },
        {
          q: 'Hvilke brett er best for klubbtrening?',
          a: 'Stabile, holdbare brett tilpasset medlemmenes nivå — brede nybegynnerformer for leksjoner, touringformer for distansetrening.',
        },
        {
          q: 'Tilbyr dere flåtepriser for klubber?',
          a: 'Ja — volumpriser gjelder for klubbflåter, med en dedikert kontakt for gjenbestillinger, deler og vedlikeholdsspørsmål.',
        },
        {
          q: 'Kan skadede brett repareres eller erstattes?',
          a: 'Vi leverer reservedeler, reparasjonsveiledning og gjenbestillingsstøtte slik at flåten forblir enhetlig.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskuter klubb-SUP-prosjektet ditt',
    },
    {
      slug: 'school-sup',
      navLabel: 'Skoleprogrammer for SUP',
      metaTitle: 'SUP-utstyr for skoler | Tilpassede SUP-brett for undervisning',
      metaDescription:
        'Lever trygge og pålitelige SUP-utstyrsløsninger for skoler, leire og organisasjoner med tilpasset produksjonsstøtte fra iSupfactory.',
      kicker: 'Skoleprogrammer for SUP',
      serviceType: 'SUP-utstyr for skoler og programmer',
      answer:
        'For skoler og undervisningsprogrammer leverer vi stabile, nybegynnervennlige brett med trykt sikkerhetsveiledning, polstrede padler og beskyttende tilbehør, tilpasset klassestørrelsen og løsningen din for oppbevaring. Standardvolumserie er 90–100+ stk per 150 m rulle med pilotserier fra 20–50 enheter; leveringstidene støtter skolens innkjøpssyklus.',
      h1: 'Trygge og pålitelige SUP-løsninger for skoler og programmer',
      intro: [
        'Skoler driver padlesport på en annen måte: store klasser, blandede nivåer, strenge sikkerhetskrav og undervisningsbudsjetter. Skoleprogrammet vårt tilbyr stabile, nybegynnervennlige brett, pakkealternativer som passer klassestørrelsene og veiledning fra et instruktørperspektiv.',
        'Bulklevering og gjenbestillingsstøtte holder utstyret tilgjengelig år etter år for nye elevkuller.',
      ],
      scenario: {
        title: 'Du underviser i padlesport for studenter',
        body: 'Klassene er store, og nivåene varierer. Du trenger brett som er stabile og trygge for nybegynnere, kvantum som matcher klassestørrelsene og et utstyrsprogram som passer en skoles budsjett og innkjøpssyklus.',
      },
      pairs: [
        {
          problem: 'Elevene trenger maksimal stabilitet på vannet.',
          solution: 'Brede nybegynnerbrett med høyt volum og flerpersonbrett utformet for å være tilgivende for nybegynnere.',
        },
        {
          problem: 'Klassestørrelser krever ensartet utstyr i stor skala.',
          solution: 'Bulkprogrampriser for klassekvantum, med samme kvalitet på hvert brett.',
        },
        {
          problem: 'Instruktører håndterer sikkerhet med begrenset hjelp.',
          solution: 'Brettet leveres med tydelig brukerveiledning, og vi rådgir om kvantum og oppsett for ditt vannområde.',
        },
        {
          problem: 'Utstyret må tåle mange elevkuller.',
          solution: 'Forsterket konstruksjon pluss reservedeler og gjenbestillingsstøtte for lang programlevetid.',
        },
      ],
      steps: [
        { title: 'Del programmet ditt', body: 'Klassestørrelser, vannområde, instruktøroppsett og budsjettsyklus.' },
        { title: 'Bygg pakken', body: 'Bretttyper og kvantum tilpasset undervisningen, ikke gjettings.' },
        { title: 'Godkjenn prøven', body: 'Verifiser stabilitet, konstruksjon og overflatebehandling på et fysisk brett.' },
        { title: 'Lever og forny', body: 'Bulklevering, reservedeler og gjenbestillinger for nye kuller.' },
      ],
      caseStudy: {
        title: 'Idrettsprogram for vannsport på skole',
        body: 'En skole lanserte et valgfag i padlesport med en nybegynnerflåte på 15 brett og flerpersonbrett for de første leksjonene. Instruktørene rapporterte raskere fremdrift i første time på de stabile plattformene, og programmet fornyet utstyret med en matchende gjenbestilling året etter.',
        tags: ['Nybegynnerflåte', 'Programlansering', 'Fornyelsesbestillinger'],
      },
      faqs: [
        {
          q: 'Hvilket SUP-utstyr passer for skoler?',
          a: 'Valg av SUP-utstyr avhenger av brukernes alder, bruksmiljø og programkrav — brede, stabile brett er standardvalget for undervisning.',
        },
        {
          q: 'Kan skoler tilpasse SUP-utstyr?',
          a: 'Ja. Skoler kan tilpasse grafikk, farger og utstyrspakker etter programmet sitt.',
        },
        {
          q: 'Hvilke brett er best for SUP-undervisning i skolen?',
          a: 'Brede, stabile nybegynnerbrett og flerpersonbrett er ideelle — volumet gjør dem tilgivende for nybegynnere og stabile med flere padlere.',
        },
        {
          q: 'Kan kvantumet matche klassestørrelsene våre?',
          a: 'Ja — programpriser bygges rundt klassekvantum, og vi anbefaler antall ut fra vannområdet ditt og rotasjonsplanen.',
        },
        {
          q: 'Jobber dere med skolenes innkjøpstider?',
          a: 'Ja. Vi planlegger prøve- og produksjonstider rundt skolens budsjett- og sesongssykluser.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskuter skole-SUP-programmet ditt',
    },
  ],
  pl: [
    {
      slug: 'custom-sup',
      navLabel: 'Produkcja desek SUP na zamówienie',
      metaTitle: 'Rozwój desek SUP na zamówienie | Indywidualne rozwiązania SUP',
      metaDescription:
        'Rozwijaj produkty SUP na zamówienie z iSupfactory. Wspieramy wymagania produktowe, personalizację, prototypy i produkcję dla firm i organizacji.',
      kicker: 'Producent desek SUP na zamówienie',
      serviceType: 'Rozwój produktów SUP na zamówienie',
      answer:
        'Tworzymy nadmuchiwane deski SUP, deski twarde i akcesoria na zamówienie zgodnie z Twoimi wymaganiami — kształt, grafika, materiały i opakowanie — na etapie projektowania, próbek i produkcji. Projekty na zamówienie zaczynają się od 90–100+ szt. na rolkę 150 m (wolumen); próbki wysyłamy w 7–12 dni, a produkcja trwa 25–35 dni od potwierdzonego zamówienia i zaliczki.',
      h1: 'Produkty SUP na zamówienie zbudowane wokół Twoich wymagań',
      intro: [
        'Potrzebujesz desek SUP zbudowanych zgodnie z Twoją specyfikacją — kształt, grafika, materiały, opakowanie — bez prowadzenia własnej fabryki. Jesteśmy partnerem produkcyjnym, który przyjmuje Twoje wymaganie i zwraca gotowy produkt.',
        'Każdy projekt prowadzi dedykowany specjalista, który zarządza projektem, próbkami, produkcją i dostawą, dzięki czemu zawsze wiesz, na jakim etapie jest Twoje zamówienie.',
      ],
      scenario: {
        title: 'Potrzebujesz desek zbudowanych według Twojej specyfikacji',
        body: 'To wymaganie produktowe, a nie wybór z katalogu. Twoje preferencje kształtu, Twoja grafika, Twój poziom jakości, Twoje opakowanie. Projektujemy, wykonujemy próbki i produkujemy na sprawdzonych platformach, z elastycznością już od pierwszej małej serii.',
      },
      pairs: [
        {
          problem: 'Katalogi fabryk oferują tylko gotowe projekty, których nie możesz zmienić.',
          solution: 'Produkujemy deski na zamówienie z Twoimi kształtami, grafiką i specyfikacją — od pierwszej próbki po pełne serie produkcyjne.',
        },
        {
          problem: 'Duże minimalne ilości zamówienia (MOQ) wiążą Cię z zapasami, zanim zweryfikujesz rynek.',
          solution: 'Produkcja seryjna projektów na zamówienie zaczyna się od 90–100+ szt. na projekt, a serie pilotażowe na istniejących platformach od 20–50 szt. — pierwsze partie pozostają małe, a cena jednostkowa uczciwa.',
        },
        {
          problem: 'Nie masz po swojej stronie zespołu projektowego ani konstrukcyjnego.',
          solution: 'Nasz wewnętrzny zespół projektowo-konstrukcyjny zamienia pomysł, szkic lub deskę wzorcową w rysunki gotowe do produkcji.',
        },
        {
          problem: 'Nieznana jakość fabryki i powolna komunikacja.',
          solution: 'Specjalista ds. projektu odpowiada za próbki, punkty kontroli jakości i terminy dostawy od początku do końca — jeden punkt kontaktu, jasne aktualizacje.',
        },
      ],
      steps: [
        { title: 'Prześlij swój projekt', body: 'Opowiedz o swoich wymaganiach lub udostępnij szkice i zdjęcia referencyjne.' },
        { title: 'Projekt i próbka', body: 'Opracowujemy rysunki i wysyłamy fizyczną próbkę w 7–12 dni.' },
        { title: 'Zatwierdź i produkuj', body: 'Po zatwierdzeniu produkcja trwa 25–35 dni z kontrolą jakości w wielu punktach.' },
        { title: 'Dostarcz i zamów ponownie', body: 'Eksport na cały świat z profesjonalnym pakowaniem oraz wsparcie przy zamówieniach powtórnych ze stałą jakością.' },
      ],
      caseStudy: {
        title: 'Rozszerzenie oferty marki outdoorowej',
        body: 'Marka sprzętu outdoorowego weszła w sporty wodne z markową deską touringową. Opracowaliśmy deskę na podstawie szkicu, uzyskaliśmy akceptację próbki w 15 dni i wyprodukowaliśmy pierwszą serię w 25–35 dni.',
        tags: ['Rozwój deski', 'Grafika marki', 'Pierwsza seria produkcyjna'],
      },
      faqs: [
        {
          q: 'Czy możecie opracować produkt SUP na podstawie mojego pomysłu?',
          a: 'Tak. Pomagamy ocenić wymagania i opracować rozwiązanie gotowe do produkcji — od koncepcji i rysunków po fizyczną próbkę.',
        },
        {
          q: 'Czy mogę spersonalizować grafikę i kolory SUP?',
          a: 'Tak. Grafika, kolory i elementy identyfikacji wizualnej mogą być opracowane zgodnie z wymaganiami projektu.',
        },
        {
          q: 'Jaka jest minimalna ilość zamówienia (MOQ) w produkcji desek SUP na zamówienie?',
          a: 'Produkcja seryjna projektów na zamówienie zaczyna się od 90–100+ szt. na projekt, a serie pilotażowe na istniejących platformach od 20–50 szt. Większe wolumeny dają lepszą cenę jednostkową, a przy zamówieniach powtórnych zostają zachowane Twoje narzędzia i projekty.',
        },
        {
          q: 'Co można dostosować na desce?',
          a: 'Kształt i wymiary, konstrukcję i materiały, grafikę i logotypy, kształt dywanu EVA, akcesoria (wiosło, pompka, torba) oraz opakowanie.',
        },
        {
          q: 'Czy dostarczacie próbki przed produkcją?',
          a: 'Tak — fizyczna próbka jest wykonana i zatwierdzana przed każdą serią produkcyjną. Wykonanie próbki zajmuje zwykle 7–12 dni.',
        },
        {
          q: 'Czy możecie poprowadzić projekt, mając tylko zasoby marki, bez pełnego zespołu projektowego?',
          a: 'Tak. Nasz zespół projektowy opracowuje gotową do produkcji grafikę na podstawie Twojego logo, kolorów marki lub prostego pomysłu koncepcyjnego.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Omów swój projekt desek SUP na zamówienie',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'SUP pod własną marką',
      metaTitle: 'Produkcja SUP pod własną marką | Deski SUP na zamówienie',
      metaDescription:
        'iSupfactory wspiera produkcję desek SUP pod własną marką i pomaga opracować produkty SUP na zamówienie — od specyfikacji po produkcję.',
      kicker: 'Deski SUP pod własną marką',
      serviceType: 'Produkcja SUP pod własną marką',
      answer:
        'Własna marka oznacza umieszczenie Twojej nazwy na sprawdzonych, gotowych do produkcji platformach SUP bez nowych narzędzi. Wybierz model bazowy, dodaj logo, kolory, opakowanie i akcesoria, a następnie zamów od 90–100+ szt. na rolkę 150 m (wolumen). To najszybszy i najbezpieczniejszy sposób wejścia na rynek; próbki zajmują 7–12 dni, a produkcja 25–35 dni od zamówienia.',
      h1: 'Wsparcie produkcji SUP pod własną marką',
      intro: [
        'Produkcja pod własną marką pozwala uruchomić linię desek SUP pod Twoją nazwą bez inwestowania w narzędzia ani fabrykę. Twoje logo, kolory i opakowanie trafiają na platformy poddane kontroli jakości, a wolumen rośnie wraz z popytem.',
        'Bierzemy na siebie część produktową, żebyś mógł skupić się na marce: projekt, opakowanie i obsługę zamówień powtórnych bierzemy na siebie.',
      ],
      scenario: {
        title: 'Masz markę — i potrzebujesz produktu pod jej szyldą',
        body: 'Identyfikacja marki bez produktu w magazynie. Chcesz sprzedawalną linię desek SUP z własną nazwą, w wolumenie dopasowanym do etapu rozwoju — od pierwszej serii walidacyjnej po powtarzalne floty.',
      },
      pairs: [
        {
          problem: 'Marka żyje tylko na etykiecie — produkt wciąż wygląda generycznie.',
          solution: 'Pełna integracja marki: grafika deski, logo, kształt EVA, markowane wiosła, pompki, torby i opakowanie.',
        },
        {
          problem: 'Pierwsze zamówienie zmusza Cię do kupienia setek sztuk, których może nie sprzedać.',
          solution: 'Zacznij od serii pilotażowej 20–50 sztuk na platformie standardowej, a następnie skaluj do serii standardowej od 90–100+ szt. — zwaliduj rynek przed dużymi wolumenami.',
        },
        {
          problem: 'Opracowanie projektu i opakowania wydaje się nieosiągalne.',
          solution: 'Twoje materiały marki nasz zespół projektowy zamienia w gotową do produkcji grafikę deski i opakowania.',
        },
        {
          problem: 'Zamówienia powtórne tracą jakość lub dostępność.',
          solution: 'Narzędzia i projekt pozostają Twoje, a zamówienia powtórne realizujemy na tych samych zweryfikowanych platformach ze stałą jakością.',
        },
      ],
      steps: [
        { title: 'Prześlij materiały marki', body: 'Wyślij logo, kolory i ewentualne istniejące zasoby marki.' },
        { title: 'Opracuj grafikę', body: 'Projektujemy grafikę deski, kształt EVA i opakowanie wokół Twojej marki.' },
        { title: 'Zatwierdź próbkę', body: 'Fizyczna próbka potwierdza kolory, wykończenie powierzchni i opakowanie.' },
        { title: 'Produkuj i dostarczaj', body: 'Produkcja w Twoim wolumenie, z kontrolą jakości i obsługą eksportu od początku do końca.' },
      ],
      caseStudy: {
        title: 'Nowa marka, pierwsze zamówienie produkcyjne',
        body: 'Sklep sportowy uruchomił własną linię desek SUP opartą tylko na logo. Opracowaliśmy całą grafikę deski i opakowania, wyprodukowaliśmy pierwszą serię 50 sztuk do testów rynkowych, a następnie w ciągu jednego sezonu skalowaliśmy do pełnego zamówienia produkcyjnego.',
        tags: ['Rozwój marki', 'Projekt opakowania', 'Skalowana produkcja'],
      },
      faqs: [
        {
          q: 'Czym jest produkcja SUP pod własną marką?',
          a: 'Produkcja SUP pod własną marką umożliwia firmom sprzedaż produktów SUP pod własną nazwą, z dostosowaną specyfikacją i wsparciem produkcyjnym.',
        },
        {
          q: 'Czy istniejące marki mogą opracować nowe produkty SUP?',
          a: 'Tak. iSupfactory wspiera marki, które chcą wejść w produkty SUP — asortyment, dostosowanie specyfikacji, spersonalizowaną grafikę i produkcję.',
        },
        {
          q: 'Co obejmuje program SUP pod własną marką?',
          a: 'Twoją markę na samej desce — grafikę, logo, dywan EVA — a opcjonalnie także markowane wiosła, pompki, plecaki i opakowanie: kompletny produkt gotowy do sprzedaży pod Twoją nazwą.',
        },
        {
          q: 'Czy projekt można zmieniać między zamówieniami?',
          a: 'Tak. Gdy zasoby marki są gotowe do produkcji, zamówienia powtórne mogą w dowolnym momencie zaktualizować grafikę, kolory lub opakowanie.',
        },
        {
          q: 'Mamy tylko logo. Czy mimo to pomożecie?',
          a: 'Tak. Nasz zespół projektowy opracowuje całą grafikę deski i opakowania na podstawie Twojego logo i kolorów marki.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Omów swój projekt SUP pod własną marką',
    },
    {
      slug: 'resort-sup',
      navLabel: 'SUP dla resortów',
      metaTitle: 'Dedykowane wyposażenie SUP dla resortów | Markowane deski',
      metaDescription:
        'Twórz dedykowane wyposażenie SUP dla resortów i hoteli: markowane deski, akcesoria i wsparcie produkcyjne od iSupfactory.',
      kicker: 'SUP dla resortów',
      serviceType: 'Wyposażenie SUP dla resortów i hoteli',
      answer:
        'Dostarczamy markowane nadmuchiwane deski SUP resortom i hotelom, zbudowane na codzienne użytkowanie przez gości: wysokociśnieniowa konstrukcja drop-stitch, wzmocnione szwy i stopniowe progi minimalne od 20–50 sztuk pilotażowo do 90–100+ sztuk przy wdrażaniu floty. Deska nosi Twoje logo i kolory, a my doradzamy w sprawie przechowywania, konserwacji i planów zamówień powtórnych.',
      h1: 'Rozwiązania w zakresie dedykowanego wyposażenia SUP dla resortów i hoteli',
      intro: [
        'Floty SUP w resortach muszą wytrzymać codzienne użytkowanie przez gości, być łatwe do przechowywania między sezonami i nieść nazwę Twojej marki. Budujemy trwałe, przyjazne gościom deski w Twoich kolorach i układamy program floty wokół Twojej działalności.',
        'Wolumeny zalecamy na podstawie wzorca użytkowania, a nie zgadywanka — a programy zamówień powtórnych utrzymują flotę świeżą sezon po sezonie.',
      ],
      scenario: {
        title: 'Prowadzisz aktywności na wodzie dla gości',
        body: 'Goście oczekują niezapomnianego doświadczenia na wodzie, a wyposażenie reprezentuje Twój obiekt. Potrzebujesz desek wystarczająco trwałych do codziennej wypożyczalni, łatwych w przechowywaniu i markowanych, żeby pasowały do resortu.',
      },
      pairs: [
        {
          problem: 'Floty dla gości zużywają się szybko przy codziennym wynajmie.',
          solution: 'Konstrukcja klasy wypożyczalni ze wzmocnionymi płetwami i materiałami odpornymi na UV, zbudowana na powtarzające się wyprawy.',
        },
        {
          problem: 'Poza sezonem miejsce do przechowywania jest ograniczone.',
          solution: 'Warianty nadmuchiwane, które łatwo przechowywać i które po sezonie mieszczą się w jednej szafie.',
        },
        {
          problem: 'Wyposażenie wygląda generycznie, a nie jak element Twojego obiektu.',
          solution: 'Grafika na całej desce, logotypy i oznaczenia EVA w kolorach resortu — wraz z markowanymi akcesoriami.',
        },
        {
          problem: 'Wymiana i odświeżanie floty jest nieskoordynowana.',
          solution: 'Program zamówień powtórnych dla floty ze stałą jakością, wsparciem częściami zamiennymi i uczciwymi rekomendacjami wolumenu.',
        },
      ],
      steps: [
        { title: 'Opisz swoją działalność', body: 'Liczba gości, linia brzegowa, przechowywanie i długość sezonu.' },
        { title: 'Otrzymaj plan floty', body: 'Zalecamy rodzaje desek i wolumeny na podstawie wzorca użytkowania.' },
        { title: 'Zatwierdź próbkę marki', body: 'Twoje kolory i logo potwierdzone na fizycznej desce.' },
        { title: 'Odbierz i utrzymuj', body: 'Dostawa, części zamienne i program zamówień powtórnych na kolejne sezony.' },
      ],
      caseStudy: {
        title: 'Flota dla gości w nadmorskim resorcie',
        body: 'Nadmorski resort wyposażył program plażowy w 40 markowanych nadmuchiwanych desek w kolorach obiektu, w tym markowane wiosła i pompki. Deski przechowuje się w jednej szafie poza sezonem, a po drugim sezonie flotę odświeżono powtórnym zamówieniem ze stałą jakością.',
        tags: ['Markowana flota dla gości', 'Przechowywanie nadmuchiwane', 'Odświeżenie sezonowe'],
      },
      faqs: [
        {
          q: 'Czy resorty mogą dostosować wyposażenie SUP z własnym logo?',
          a: 'Tak. Resorty mogą dostosować grafikę, kolory i akcesoria do wymagań projektu — oznaczenie na całej desce w kolorach obiektu.',
        },
        {
          q: 'Czy dostarczacie kolejne partie desek SUP dla resortów?',
          a: 'Tak. Rozwiązania produkcyjne można rozwijać zależnie od potrzeb floty — od pierwszej floty po sezonowe programy odświeżania.',
        },
        {
          q: 'Ile desek potrzebuje resort?',
          a: 'Większość resortów zaczyna od 20–50 desek i skaluje wraz z popytem. Wolumeny zalecamy na podstawie liczby gości i linii brzegowej, a nie zgadywanki.',
        },
        {
          q: 'Czy nadmuchiwane deski nadają się do użytku w resortach?',
          a: 'Tak. Nowoczesne nadmuchiwane deski SUP są bardzo trwałe i znacznie łatwiejsze w przechowywaniu i transporcie — to popularny wybór dla resortów z ograniczoną przestrzenią magazynową.',
        },
        {
          q: 'Czy flota może nieść nasze logo i kolory?',
          a: 'Tak — grafika na całej desce, nadruk logo, oznaczenia EVA i markowane akcesoria są częścią programu dla resortów.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Poproś o rozwiązanie SUP dla swojego resortu',
    },
    {
      slug: 'club-sup',
      navLabel: 'Dedykowane deski SUP dla drużyn',
      metaTitle: 'Dedykowane wyposażenie SUP dla klubów i drużyn',
      metaDescription:
        'iSupfactory oferuje dedykowane rozwiązania w zakresie wyposażenia SUP dla klubów, drużyn i wydarzeń, w tym grafikę, specyfikacje i wsparcie produkcyjne.',
      kicker: 'Dedykowane deski SUP dla drużyn',
      serviceType: 'Wyposażenie SUP dla klubów i drużyn',
      answer:
        'Kluby i drużyny otrzymują trwałe, jednolite floty we własnych kolorach: rozmieszczenie logotypu, dostosowane długości wiosła i zestawy akcesoriów na standaryzowanej specyfikacji deski, dzięki czemu naprawy i części zamienne pozostają proste przy kolejnych zamówieniach. Minimalna ilość zamówienia (MOQ) zaczyna się od 90–100+ szt. (wolumen); serie pilotażowe od 20–50 szt. pozwalają najpierw zweryfikować specyfikację.',
      h1: 'Dedykowane wyposażenie SUP dla klubów i drużyn',
      intro: [
        'Kluby pływackie potrzebują desek, które wytrzymają codzienne treningi, wyglądają jak drużyna i utrzymują stałą jakość przy zamówieniach powtórnych. Produkujemy dedykowane deski drużynowe z nazwą klubu i Twoimi kolorami, w korzystnych cenach flotowych.',
        'Programy klubowe obejmują także praktyczną stronę: części zamienne, instrukcje napraw i wsparcie przy zamówieniach powtórnych ze stałą jakością.',
      ],
      scenario: {
        title: 'Twój klub prowadzi treningi i zawody drużynowe',
        body: 'Deska jest używana codziennie przez członków i reprezentuje klub na wydarzeniach i regatach. Chcesz trwałego wyposażenia drużynowego z oznaczeniem klubu, bez samodzielnego zarządzania relacjami z fabryką.',
      },
      pairs: [
        {
          problem: 'Deski treningowe są narażone na intensywne, powtarzalne użytkowanie.',
          solution: 'Wzmocniona konstrukcja zbudowana do codziennego użytku profesjonalnego, wraz z instrukcjami napraw i wsparciem częściami zamiennymi.',
        },
        {
          problem: 'Floty wyglądają niejednorodnie i pozbawione są oznaczeń.',
          solution: 'Nazwa klubu, kolory i logotyp nadrukowane na każdej desce, tworzące jednolitą flotę drużynową.',
        },
        {
          problem: 'Rozbudowa floty oznacza szukanie pasujących zapasów.',
          solution: 'Zamówienia powtórne realizujemy na tych samych zweryfikowanych platformach, dzięki czemu nowe deski pasują do istniejących.',
        },
        {
          problem: 'Budżety flotowe są napięte.',
          solution: 'Ceny flotowe i dedykowany kontakt do spraw zamówień powtórnych, części oraz konserwacji.',
        },
      ],
      steps: [
        { title: 'Opisz swój klub', body: 'Liczba członków, rodzaje zajęć i istniejące wyposażenie.' },
        { title: 'Wybierz rodzaje desek', body: 'Kształty treningowe, dla początkujących i drużynowe dopasowane do Twojego programu.' },
        { title: 'Dodaj oznaczenia klubu', body: 'Nazwa, kolory i logotyp na deskach i akcesoriami.' },
        { title: 'Zamów i rozrastaj się', body: 'Dostawa floty, części zamienne i równe pod względem jakości zamówienia powtórne.' },
      ],
      caseStudy: {
        title: 'Odświeżona flota klubu',
        body: 'Klub pływacki wprowadził nową linię produktową i odświeżył flotę o 25 markowanych desek treningowych wraz z częściami zamiennymi. Członkowie trenują na jednolitym sprzęcie, a klub w kolejnym sezonie powiększył flotę o identyczne zamówienie powtórne.',
        tags: ['Oznaczenia klubu', 'Odświeżenie floty', 'Wsparcie częściami zamiennymi'],
      },
      faqs: [
        {
          q: 'Czy kluby SUP mogą dostosować deski drużynowe?',
          a: 'Tak. Kluby mogą dostosować grafikę, kolory i konfigurację produktu — nazwa klubu, kolory i logotyp na każdej desce.',
        },
        {
          q: 'Czy wspieracie produkcję SUP na potrzeby wydarzeń?',
          a: 'Tak. Planowanie produkcji można opracować zgodnie z wymaganiami wydarzenia, w tym egzemplarzami desek i akcesoriów dla uczestników.',
        },
        {
          q: 'Jakie deski są najlepsze do treningów klubowych?',
          a: 'Stabilne, trwałe deski dopasowane do poziomu członków — szerokie kształty dla początkujących na lekcje, kształty touring do treningu dystansowego.',
        },
        {
          q: 'Czy oferujecie ceny flotowe dla klubów?',
          a: 'Tak — ceny wolumenowe obowiązują dla flot klubowych, z dedykowanym kontaktem do spraw zamówień powtórnych, części i konserwacji.',
        },
        {
          q: 'Czy uszkodzone deski można naprawić lub wymienić?',
          a: 'Dostarczamy części zamienne, instrukcje napraw i wsparcie przy zamówieniach powtórnych, aby flota pozostała jednolita.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Omów swój projekt SUP dla klubu',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programy SUP dla szkół',
      metaTitle: 'Wyposażenie SUP dla szkół | Dedykowane deski SUP do nauki',
      metaDescription:
        'Bezpieczne i niezawodne rozwiązania w zakresie wyposażenia SUP dla szkół, obozów i organizacji, z dedykowanym wsparciem produkcyjnym od iSupfactory.',
      kicker: 'Programy SUP dla szkół',
      serviceType: 'Wyposażenie SUP dla szkół i programów',
      answer:
        'Szkołom i programom edukacyjnym dostarczamy stabilne deski przyjazne początkującym z nadrukowaną instrukcją bezpieczeństwa, wiosłami z miękkimi uchwytami i akcesoriami ochronnymi, dopasowanymi do wielkości klasy i wybranego rozwiązania do przechowywania. Standardowa seria to 90–100+ szt. na rolkę 150 m, a serie pilotażowe od 20–50 szt.; terminy dostawy wspierają cykl zakupowy szkoły.',
      h1: 'Bezpieczne i niezawodne rozwiązania SUP dla szkół i programów',
      intro: [
        'Szkoły uczą sportu wodnego inaczej: duże klasy, zróżnicowane poziomy, rygorystyczne wymagania bezpieczeństwa i budżety dydaktyczne. Nasz program dla szkół oferuje stabilne deski przyjazne początkującym, warianty zestawów dopasowane do wielkości klasy i doradztwo z perspektywy instruktora.',
        'Dostawy hurtowe i wsparcie przy zamówieniach powtórnych utrzymują wyposażenie dostępne rok po roku dla kolejnych roczników uczniów.',
      ],
      scenario: {
        title: 'Prowadzisz zajęcia ze sportu wodnego dla uczniów',
        body: 'Klasy są duże, a poziomy się różnią. Potrzebujesz desek stabilnych i bezpiecznych dla początkujących, wolumenu dopasowanego do wielkości klasy oraz programu wyposażenia mieszczącego się w budżecie i cyklu zakupowym szkoły.',
      },
      pairs: [
        {
          problem: 'Uczniowie potrzebują maksymalnej stabilności na wodzie.',
          solution: 'Szerokie deski dla początkujących o dużej objętości oraz deski wieloosobowe zaprojektowane tak, by wybaczały błędy początkujących.',
        },
        {
          problem: 'Wielkość klas wymaga jednolitego wyposażenia w dużej skali.',
          solution: 'Hurtowe ceny programowe dla wolumenów klasowych, z tą samą jakością na każdej desce.',
        },
        {
          problem: 'Instruktorzy zajmują się bezpieczeństwem z ograniczonym wsparciem.',
          solution: 'Deska jest dostarczana z jasną instrukcją użycia, a my doradzamy w sprawie wolumenu i ustawienia dla Twojego akwenu.',
        },
        {
          problem: 'Wyposażenie musi przetrwać wiele roczników uczniów.',
          solution: 'Wzmocniona konstrukcja plus części zamienne i wsparcie przy zamówieniach powtórnych zapewniają długą żywotność programu.',
        },
      ],
      steps: [
        { title: 'Przedstaw swój program', body: 'Wielkość klas, akwen, ustawienie instruktora i cykl budżetowy.' },
        { title: 'Zbuduj zestaw', body: 'Rodzaje desek i wolumeny dopasowane do nauczania, a nie zgadywanki.' },
        { title: 'Zatwierdź próbkę', body: 'Sprawdź stabilność, konstrukcję i wykończenie powierzchni na fizycznej desce.' },
        { title: 'Dostarcz i odśwież', body: 'Dostawy hurtowe, części zamienne i zamówienia powtórne dla kolejnych roczników.' },
      ],
      caseStudy: {
        title: 'Szkolny program sportów wodnych',
        body: 'Szkoła wprowadziła nieobowiązkowe zajęcia ze sportu wodnego z flotą 15 desek dla początkujących i deskami wieloosobowymi na pierwsze lekcje. Instruktorzy odnotowali szybszy postęp na pierwszej lekcji dzięki stabilnym platformom, a program odświeżył wyposażenie odpowiadającym zamówieniem powtórnym rok później.',
        tags: ['Flota dla początkujących', 'Uruchomienie programu', 'Zamówienia odświeżające'],
      },
      faqs: [
        {
          q: 'Jakie wyposażenie SUP sprawdza się w szkołach?',
          a: 'Wybór wyposażenia SUP zależy od wieku użytkowników, środowiska użytkowania i wymagań programu — szerokie, stabilne deski to standardowy wybór do nauczania.',
        },
        {
          q: 'Czy szkoły mogą dostosować wyposażenie SUP?',
          a: 'Tak. Szkoły mogą dostosować grafikę, kolory i zestawy wyposażenia do swojego programu.',
        },
        {
          q: 'Jakie deski są najlepsze do nauki SUP w szkole?',
          a: 'Szerokie, stabilne deski dla początkujących oraz deski wieloosobowe są idealne — objętość sprawia, że wybaczają błędy początkujących i pozostają stabilne przy kilku wiosłujących.',
        },
        {
          q: 'Czy wolumeny można dopasować do wielkości naszych klas?',
          a: 'Tak — ceny programowe budujemy wokół wolumenów klasowych, a liczbę zalecamy na podstawie Twojego akwenu i planu rotacji.',
        },
        {
          q: 'Czy współpracujecie z terminami zakupowymi szkół?',
          a: 'Tak. Planujemy terminy próbek i produkcji wokół budżetowych i sezonowych cykli szkoły.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Omów swój program SUP dla szkoły',
    },
  ],
  da: [
    {
      slug: 'custom-sup',
      navLabel: 'Specialfremstilling af SUP-bræt',
      metaTitle: 'Udvikling af specialfremstillede SUP-bræt | Tilpassede paddleboard-løsninger',
      metaDescription:
        'Udvikl specialfremstillede SUP-produkter med iSupfactory. Vi understøtter produktkrav, tilpasning, prototyper og produktion for virksomheder og organisationer.',
      kicker: 'Producent af specialfremstillede SUP-bræt',
      serviceType: 'Udvikling af specialfremstillede SUP-produkter',
      answer:
        'Vi udvikler specialfremstillede oppustelige SUP-bræt, hårde bræt og tilbehør ud fra dit krav — form, grafik, materialer og emballage — gennem konstruktion, prøve og produktion. Specialprojekter starter ved 90–100+ stk pr. 150 m rulle (volumen); prøver sendes på 7–12 dage, og produktionen kører 25–35 dage fra bekræftet ordre og depositum.',
      h1: 'Specialfremstillede SUP-produkter bygget omkring dine krav',
      intro: [
        'Du har brug for paddleboards bygget efter din specifikation — form, grafik, materialer, emballage — uden selv at drive en fabrik. Vi er den produktionspartner, der tager dit krav og leverer et færdigt produkt.',
        'Hvert projekt varetages af en dedikeret specialist, der styrer design, prøver, produktion og levering, så du altid ved, hvor din ordre står.',
      ],
      scenario: {
        title: 'Du har brug for bræt bygget efter din specifikation',
        body: 'Et produktkrav — ikke et katalogvalg. Dine formpræferencer, din grafik, dit kvalitetsniveau, din emballage. Vi konstruerer, fremstiller prøve og producerer på afprøvede platforme med fleksibilitet allerede fra den første lille batch.',
      },
      pairs: [
        {
          problem: 'Fabrikkernes kataloger tilbyder kun lagerdesign, du ikke kan ændre.',
          solution: 'Vi producerer bræt med dine forme, din grafik og dine specifikationer — fra den første prøve til fulde produktionsserier.',
        },
        {
          problem: 'Store minimumsordrer låser dig til lager, før markedet er valideret.',
          solution: 'Specialproduktion i volumen starter fra 90–100+ stk pr. design, mens pilotpartier på eksisterende platforme starter fra 20–50 stk — så de første runder forbliver små, mens enhedsprisen forbliver fair.',
        },
        {
          problem: 'Du har intet design- eller konstruktionsteam på din side.',
          solution: 'Vores interne design- og konstruktionsteam gør en ide, skitse eller referencebræt om til produktionsklare tegninger.',
        },
        {
          problem: 'Ukendt fabrikkvalitet og langsom kommunikation.',
          solution: 'En projektspecialist ejer prøver, QC-milestæpene og leveringstidslinjerne fra start til slut — et kontaktpunkt, klare opdateringer.',
        },
      ],
      steps: [
        { title: 'Indsend dit projekt', body: 'Fortæl os om dine krav, eller del skitser og referencebilleder.' },
        { title: 'Design og prøve', body: 'Vi udvikler tegninger og sender en fysisk prøve inden for 7–12 dage.' },
        { title: 'Godkend og producer', body: 'Efter din godkendelse kører produktionen i 25–35 dage med QC i flere punkter.' },
        { title: 'Lever og genbestil', body: 'Eksport til hele verden med professionel pakning samt genbestillingssupport i ensartet kvalitet.' },
      ],
      caseStudy: {
        title: 'Udvidelse af et outdoormærkes sortiment',
        body: 'Et outdoormærke gik ind i padlesport med et brandet touring-bræt. Vi udviklede brættet ud fra en grov skitse, opnåede prøvegodkendelse på 15 dage og producerede den første serie på 25–35 dage.',
        tags: ['Udvikling af bræt', 'Brandet grafik', 'Første produktionsserie'],
      },
      faqs: [
        {
          q: 'Kan I udvikle et SUP-produkt ud fra min ide?',
          a: 'Ja. Vi hjælper med at vurdere dine krav og udvikle en produktionsklar løsning — fra koncept og tegninger til en fysisk prøve.',
        },
        {
          q: 'Kan jeg tilpasse SUP-grafik og farver?',
          a: 'Ja. Specialgrafik, farver og brandelementer kan udvikles efter projektets krav.',
        },
        {
          q: 'Hvad er minimumsordren for specialfremstilling af SUP-bræt?',
          a: 'Specialproduktion i volumen starter fra 90–100+ stk pr. design, med pilotpartier fra 20–50 stk på eksisterende platforme. Større mængder giver bedre enhedspris, og ved genbestillinger bevares dit værktøj og dine designs.',
        },
        {
          q: 'Hvad kan tilpasses på et bræt?',
          a: 'Form og mål, konstruktion og materialer, grafik og logo, EVA-måttens udskæring, tilbehør (pagaj, pumpe, taske) og emballage.',
        },
        {
          q: 'Leverer I prøver før produktionen?',
          a: 'Ja — en fysisk prøve fremstilles og godkendes før enhver produktionsserie. Prøvetiden er normalt 7–12 dage.',
        },
        {
          q: 'Kan I klare det med kun mine brandmaterialer, uden et fuldt designteam?',
          a: 'Ja. Vores designteam udvikler produktionsklar grafik ud fra dit logo, dine brandfarver eller en grov ide.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Drøft dit projekt for specialfremstillede SUP-bræt',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'SUP under eget mærke',
      metaTitle: 'Produktion af SUP under eget mærke | Specialfremstillet SUP-produktion',
      metaDescription:
        'iSupfactory understøtter produktion af SUP under eget mærke for eksisterende mærker og hjælper med at udvikle tilpassede SUP-produkter fra specifikation til produktion.',
      kicker: 'SUP under eget mærke',
      serviceType: 'Produktion af SUP under eget mærke',
      answer:
        'Eget mærke sætter dit brand på afprøvede, produktionsklare SUP-platforme uden nyt værktøj. Vælg en basemodel, anvend dit logo, dine farver, din emballage og dit tilbehør, og bestil fra 90–100+ stk pr. 150 m rulle (volumen). Det er den hurtigste og mindst risikofyldte vej at lancere; prøver tager 7–12 dage og produktion 25–35 dage efter ordren.',
      h1: 'Produktionsstøtte til SUP under eget mærke',
      intro: [
        'Produktion under eget mærke lader dig lancere en paddleboard-linje under dit eget brand uden at investere i værktøj eller en fabrik. Dit logo, dine farver og din emballage placeres på kvalitetsverificerede platforme, med mængder der vokser med efterspørgslen.',
        'Vi varetager produktsiden, så du kan fokusere på brandsiden: design, emballage og genbestillingsstyring håndteres af os.',
      ],
      scenario: {
        title: 'Du har et brand — og skal bruge et produkt under det',
        body: 'En brandidentitet uden lager. Du vil have en salgbar paddleboard-linje med dit navn, i en mængde der passer til dit stadie — fra en første valideringsbatch til gentagne flåder.',
      },
      pairs: [
        {
          problem: 'Branding kun på en klister — produktet ligner stadig generisk.',
          solution: 'Fuld brandintegration: brætgrafik, logo, EVA-måttens udskæring, brandet pagaj, pumpe, taske og emballage.',
        },
        {
          problem: 'De første ordrer tvinger dig til at købe hundredvis af enheder, du måske ikke sælger.',
          solution: 'Start med et pilotparti på 20–50 stk på en standardplatform, og skaler derefter til et serieparti fra 90–100+ stk — valider markedet, før du bestiller store batche.',
        },
        {
          problem: 'Udvikling af design og emballage føles uopnåelig.',
          solution: 'Vores designteam gør dine brandmaterialer om til produktionsklare bræt- og emballagefiler.',
        },
        {
          problem: 'Genbestillinger driver i kvalitet eller tilgængelighed.',
          solution: 'Værktøj og designs forbliver dine, og genbestillinger kører på de samme verificerede platforme i ensartet kvalitet.',
        },
      ],
      steps: [
        { title: 'Del dit brand', body: 'Send dit logo, dine farver og eventuelt eksisterende brandmateriale.' },
        { title: 'Udvikl grafik', body: 'Vi designer brætgrafik, EVA-udskæring og emballage omkring dit brand.' },
        { title: 'Godkend prøve', body: 'En fysisk prøve bekræfter farver, finish og emballage.' },
        { title: 'Producer og lever', body: 'Produktionen kører i din mængde, med QC og eksport håndteret ende til ende.' },
      ],
      caseStudy: {
        title: 'Nyt mærke, første produktionsordre',
        body: 'En sportsforhandler lancerede sin egen paddleboard-linje ud fra blot et logo. Vi udviklede det komplette bræt og emballagemateriale, producerede et første parti på 50 stk til markedstest og skalerede derefter til en fuld produktionsordre inden for en sæson.',
        tags: ['Brandudvikling', 'Emballagedesign', 'Skaleret produktion'],
      },
      faqs: [
        {
          q: 'Hvad er produktion af SUP under eget mærke?',
          a: 'Produktion af SUP under eget mærke giver virksomheder mulighed for at sælge SUP-produkter under eget brand med tilpassede specifikationer og produktionsstøtte.',
        },
        {
          q: 'Kan eksisterende mærker udvikle nye SUP-produkter?',
          a: 'Ja. iSupfactory understøtter mærker, der vil udvide sortimentet med SUP-produkter — produktselection, justering af specifikationer, specialgrafik og produktion.',
        },
        {
          q: 'Hvad er indeholdt i et program for SUP under eget mærke?',
          a: 'Dit brand på selve brættet — grafik, logo, EVA-måtte — samt valgfrit brandet pagaj, pumpe, rygsæk og emballage: et komplet salgbart produkt under dit navn.',
        },
        {
          q: 'Kan designet ændres mellem ordrer?',
          a: 'Ja. Når brandmaterialet er produktionsklart, kan genbestillinger opdatere grafik, farver eller emballage når som helst.',
        },
        {
          q: 'Vi har kun et logo. Kan I stadig hjælpe?',
          a: 'Ja. Vores designteam udvikler det komplette bræt- og emballagemateriale ud fra dit logo og dine brandfarver.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Drøft dit projekt for SUP under eget mærke',
    },
    {
      slug: 'resort-sup',
      navLabel: 'SUP til resorter',
      metaTitle: 'Specialfremstillet SUP-udstyr til resorter | Brandede bræt',
      metaDescription:
        'Skab specialfremstillet SUP-udstyr til resorter og hoteller med brandede bræt, tilbehør og produktionsstøtte fra iSupfactory.',
      kicker: 'SUP til resorter',
      serviceType: 'SUP-udstyr til resorter og hoteller',
      answer:
        'Vi leverer brandede oppustelige SUP-bræt til resorter og hoteller, bygget til dagligt gæstebrug: drop-stitch-konstruktion i højt tryk, forstærkede sømme og trinstyrede minimumsordrer fra 20–50 pilotstk op til 90–100+ til flåderullet. Brættene bærer dit logo og dine farver, og vi rådgiver om opbevaring, vedligeholdelse og genbestillingsplaner.',
      h1: 'Løsninger med specialfremstillet SUP-udstyr til resorter og hoteller',
      intro: [
        'Resortflåder af paddleboards skal klare dagligt gæstebrug, være nemme at opbevare mellem sæsoner og bære dit brand. Vi bygger holdbare, gæstvenlige bræt i dine farver og strukturerer flådeprogrammet omkring din drift.',
        'Mængder anbefales ud fra brugsmønstre, ikke gæt — og genbestillingsprogrammer holder flåden frisk sæson efter sæson.',
      ],
      scenario: {
        title: 'Du driver vandaktiviteter for gæster',
        body: 'Gæster forventer en mindeværdig oplevelse på vandet, og udstyret repræsenterer din ejendom. Du har brug for bræt, der er holdbare nok til daglig udlejning, nemme at opbevare og brandede, så de passer til resortet.',
      },
      pairs: [
        {
          problem: 'Gæsteflåder slides hurtigt ved daglig udlejning.',
          solution: 'Udlejningskvalitet med forstærkede kantlister og UV-resistente materialer bygget til gentagne sessioner.',
        },
        {
          problem: 'Opbevaringspladsen er begrænset uden for sæsonen.',
          solution: 'Opbevaringsvenlige oppustelige løsninger, der pakkes sammen i et skab, når sæsonen er slut.',
        },
        {
          problem: 'Udstyret ser generisk ud og ikke som din ejendom.',
          solution: 'Grafik på hele brættet, logoer og EVA-branding i resortets farver — inklusive brandet tilbehør.',
        },
        {
          problem: 'Udskiftning og fornyelse af flåden er ukoordineret.',
          solution: 'Et flåde-genbestillingsprogram med ensartet kvalitet, reservedelssupport og ærlig mængderådgivning.',
        },
      ],
      steps: [
        { title: 'Beskriv din drift', body: 'Gæstevolumen, strandlinje, opbevaring og sæsonens længde.' },
        { title: 'Få en flådeplan', body: 'Vi anbefaler brætstyper og mængder ud fra brugsmønstre.' },
        { title: 'Godkend brandet prøve', body: 'Dine farver og dit logo bekræftet på et fysisk bræt.' },
        { title: 'Modtag og vedligehold', body: 'Levering, reservedele og et genbestillingsprogram til fremtidige sæsoner.' },
      ],
      caseStudy: {
        title: 'Brandet gæsteflåde i kystresort',
        body: 'Et kystresort udstyrede sit strandprogram med 40 brandede oppustelige bræt i resortets farver, inklusive brandede pagaj og pumper. Brættene opbevares i et skab uden for sæsonen, og flåden blev fornyet efter den anden sæson i ensartet kvalitet.',
        tags: ['Brandet gæsteflåde', 'Opbevaring af oppustelige', 'Sæsonfornyelse'],
      },
      faqs: [
        {
          q: 'Kan resorter tilpasse SUP-udstyr med eget logo?',
          a: 'Ja. Resorter kan tilpasse grafik, farver og tilbehør efter projektets krav — fuld branding i ejendommens farvepalette.',
        },
        {
          q: 'Kan I levere flere SUP-enheder til resortdrift?',
          a: 'Ja. Produktionsløsninger kan udvikles ud fra flådens krav, fra en startflåde til sæsonbaserede fornyelsesprogrammer.',
        },
        {
          q: 'Hvor mange bræt har et resort brug for?',
          a: 'De fleste resorter starter med 20–50 bræt og skalerer med efterspørgslen. Vi anbefaler mængder ud fra dit gæstevolumen og din strandlinje, ikke gæt.',
        },
        {
          q: 'Er oppustelige bræt egnede til resortbrug?',
          a: 'Ja. Moderne oppustelige SUP-bræt er utroligt holdbare og meget nemmere at opbevare og transportere — det populære valg for resorter med begrænset opbevaringsplads.',
        },
        {
          q: 'Kan flåden bære vores logo og farver?',
          a: 'Ja — grafik på hele brættet, logotryk, EVA-branding og brandet tilbehør er alle en del af resortprogrammet.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Anmod om en SUP-løsning til dit resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Specialfremstillede holdbræt',
      metaTitle: 'Specialfremstillet SUP-udstyr til klubber og hold',
      metaDescription:
        'iSupfactory leverer løsninger til specialfremstillet SUP-udstyr for klubber, hold og arrangementer, inklusive grafik, specifikationer og produktionsstøtte.',
      kicker: 'Specialfremstillede holdbræt',
      serviceType: 'SUP-udstyr til klubber og hold',
      answer:
        'Klubber og hold får holdbare, ensartede flåder i deres farver: logoplacering, specialpagajlængder og tilbehørspakker på en standardiseret brætspecifikation, så reparationer og reservedele forbliver enkle på tværs af genbestillinger. Minimumsordren starter ved 90–100+ stk (volumen); pilotpartier fra 20–50 stk er tilgængelige for først at validere specifikationen.',
      h1: 'Specialfremstillet SUP-udstyr til klubber og hold',
      intro: [
        'Padleklubber har brug for bræt, der overlever daglig træning, ligner holdet og er ensartede på tværs af genbestillinger. Vi producerer specialfremstillede holdbræt med din klubnavn og dine farver, til flådevenlige priser.',
        'Klubprogrammer omfatter også den praktiske side: reservedele, reparationsvejledning og genbestillingssupport i samme kvalitet.',
      ],
      scenario: {
        title: 'Din klub driver træning og holdsessioner',
        body: 'Brættene bruges dagligt af medlemmer og repræsenterer klubben ved arrangementer og regattaer. Du vil have holdbart udstyr med klubbranding uden selv at håndtere fabriksrelationer.',
      },
      pairs: [
        {
          problem: 'Træningsbræt slides hurtigt ved gentagen brug.',
          solution: 'Forstærket konstruktion bygget til daglig professionel brug, med reparationsvejledning og reservedelssupport.',
        },
        {
          problem: 'Flåder ser uensartede ud og mangler branding.',
          solution: 'Klubnavn, farver og logo trykt på hvert bræt for en samlet holdflåde.',
        },
        {
          problem: 'Vækst i flåden betyder jagt på matchende lager.',
          solution: 'Genbestillinger kører på de samme verificerede platforme, så nye bræt matcher de eksisterende.',
        },
        {
          problem: 'Flådens budget er stramt.',
          solution: 'Flådepriser og et dedikeret kontaktpunkt til genbestillinger, dele og vedligeholdelsesspørgsmål.',
        },
      ],
      steps: [
        { title: 'Fortæl os om klubben', body: 'Antal medlemmer, sessionstyper og nuværende udstyr.' },
        { title: 'Vælg brætstyper', body: 'Trænings-, begynder- og holdformer tilpasset dit program.' },
        { title: 'Tilføj klubbranding', body: 'Dit navn, dine farver og dit logo på bræt og tilbehør.' },
        { title: 'Bestil og voks', body: 'Flådeleverance, reservedele og ensartede genbestillinger.' },
      ],
      caseStudy: {
        title: 'Fornyelse af klubflåde',
        body: 'En padleklub genpositionerede sit brand og fornyede sin flåde med 25 brandede træningsbræt og reservedele. Medlemmerne træner på ensartet udstyr, og klubben udvidede flåden den følgende sæson med en identisk genbestilling.',
        tags: ['Klubbranding', 'Flådefornyelse', 'Delesupport'],
      },
      faqs: [
        {
          q: 'Kan SUP-klubber tilpasse holdbræt?',
          a: 'Ja. Klubber kan tilpasse grafik, farver og produktkonfigurationer — klubnavn, farver og logo på hvert bræt.',
        },
        {
          q: 'Kan I understøtte arrangementbaseret SUP-produktion?',
          a: 'Ja. Produktionsplanlægning kan udvikles efter arrangementets krav, herunder særskilte udgaver af bræt og tilbehør.',
        },
        {
          q: 'Hvilke bræt er bedst til klubtræning?',
          a: 'Stabile, holdbare bræt tilpasset medlemmernes niveau — brede begynderformer til undervisning, touringformer til distancetræning.',
        },
        {
          q: 'Tilbyder I flådepriser til klubber?',
          a: 'Ja — volumenpriser gælder for klubflåder, med et dedikeret kontaktpunkt til genbestillinger, dele og vedligeholdelsesspørgsmål.',
        },
        {
          q: 'Kan beskadigede bræt repareres eller udskiftes?',
          a: 'Vi leverer reservedele, reparationsvejledning og genbestillingssupport, så flåden forbliver ensartet.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Drøft dit klubprojekt for SUP',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP-program for skoler',
      metaTitle: 'SUP-udstyr til skoler | Specialfremstillede paddleboards til undervisning',
      metaDescription:
        'Sikr dig sikre og pålidelige løsninger til SUP-udstyr for skoler, lejre og organisationer med specialfremstillet produktionsstøtte fra iSupfactory.',
      kicker: 'SUP-program for skoler',
      serviceType: 'SUP-udstyr til skoler og programmer',
      answer:
        'Til skoler og undervisningsprogrammer leverer vi stabile, begyndervenlige bræt med trykt sikkerhedsvejledning, polstrede pagaj og beskyttende tilbehør, dimensioneret efter dit klassetal og din opbevaring. Standardbatchen er 90–100+ stk pr. 150 m rulle med pilotpartier fra 20–50 stk; leveringstiderne understøtter skolens indkøbscyklus.',
      h1: 'Sikre og pålidelige SUP-løsninger til skoler og programmer',
      intro: [
        'Skoler driver padlesport på en anden måde: store hold, blandede niveauer, strenge sikkerhedskrav og undervisningsbudgetter. Vores skoleprogram tilbyder stabile, begyndervenlige bræt, pakker der passer til holdstørrelserne og rådgivning set fra instruktørens synsvinkel.',
        'Bulkleverance og genbestillingssupport holder udstyret til rådighed år efter år for nye elevhold.',
      ],
      scenario: {
        title: 'Du underviser elever i padlesport',
        body: 'Holdene er store, og niveauerne varierer. Du har brug for bræt, der er stabile og sikre for førstgangsgængere, mængder der matcher holdstørrelserne, og et udstyrsprogram, der passer ind i et skolebudget og en indkøbscyklus.',
      },
      pairs: [
        {
          problem: 'Eleverne har brug for maksimal stabilitet på vandet.',
          solution: 'Brede begynderbræt med høj volumen og flerspersonsbræt, der er tilgivende for førstgangsgængere.',
        },
        {
          problem: 'Holdstørrelserne kræver ensartet udstyr i skala.',
          solution: 'Programpriser til holdenes antal, med samme kvalitet på hvert eneste bræt.',
        },
        {
          problem: 'Instruktører varetager sikkerheden med begrænset hjælp.',
          solution: 'Brættene kommer med tydelig brugervejledning, og vi rådgiver om mængder og opstilling til dit vandområde.',
        },
        {
          problem: 'Udstyret skal holde gennem flere elevhold.',
          solution: 'Forstærket konstruktion samt reservedele og genbestillingssupport for et langt programliv.',
        },
      ],
      steps: [
        { title: 'Del dit program', body: 'Holdstørrelser, vandområde, instruktøropstilling og budgetcyklus.' },
        { title: 'Sammensæt pakken', body: 'Brætstyper og mængder matcher undervisningen, ikke gæt.' },
        { title: 'Godkend prøve', body: 'Kontroller stabilitet, konstruktion og finish på et fysisk bræt.' },
        { title: 'Lever og fornyt', body: 'Bulkleverance, reservedele og genbestillinger til nye elevhold.' },
      ],
      caseStudy: {
        title: 'Skolens vandsportsprogram',
        body: 'En skole lancerede et valgfag i padlesport med en begynderflåde på 15 bræt og flerspersonsbræt til de første lektioner. Instruktørerne rapporterede hurtigere fremgang i den første session på de stabile platforme, og programmet fornyede udstyret med en matchende genbestilling året efter.',
        tags: ['Begynderflåde', 'Programlancering', 'Fornyelsesordrer'],
      },
      faqs: [
        {
          q: 'Hvilket SUP-udstyr er egnet til skoler?',
          a: 'Valget af SUP-udstyr afhænger af brugernes alder, anvendelsesmiljø og programmets krav — brede, stabile bræt er standardvalget til undervisning.',
        },
        {
          q: 'Kan skoler tilpasse SUP-udstyr?',
          a: 'Ja. Skoler kan tilpasse grafik, farver og udstyrspakker efter deres program.',
        },
        {
          q: 'Hvilke bræt er bedst til SUP-undervisning i skoler?',
          a: 'Brede, stabile begynderbræt og flerspersonsbræt er ideelle — deres volumen gør dem tilgivende for førstgangsgængere og stabile med flere ryttere.',
        },
        {
          q: 'Kan mængderne matche vores holdstørrelser?',
          a: 'Ja — programpriser er bygget op omkring holdenes antal, og vi anbefaler antal ud fra dit vandområde og din rotation.',
        },
        {
          q: 'Arbejder I med skolernes indkøbsplaner?',
          a: 'Ja. Vi planlægger prøve- og produktionsleveringstider omkring skolens budget- og sæsoncyklusser.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Drøft dit SUP-program for skolen',
    },
  ],
  fi: [
    {
      slug: 'custom-sup',
      navLabel: 'Räätälöidyt SUP-laudat',
      metaTitle: 'Räätälöityjen SUP-lautojen kehittely | Mukautetut melontalaudat',
      metaDescription:
        'Kehitä räätälöityjä SUP-tuotteita iSupfactoryn kanssa. Tuemme tuotevaatimuksia, räätälöintiä, prototyyppejä ja tuotantoa yrityksille ja järjestöille.',
      kicker: 'Räätälöityjen SUP-lautojen valmistaja',
      serviceType: 'Räätälöityjen SUP-tuotteiden kehittely',
      answer:
        'Kehitämme räätälöityjä puhallettavia SUP-lautoja, kovalautoja ja lisävarusteita vaatimustesi mukaan — muoto, grafiikka, materiaalit ja pakkaus — suunnittelun, näytteen ja tuotannon kautta. Räätälöidut projektit alkavat 90–100+ kpl:stä 150 m rullaa kohti (vakiomäärä); näytteet lähetetään 7–12 päivässä ja tuotanto kestää 25–35 päivää vahvistetusta tilauksesta ja käsirahasta.',
      h1: 'Räätälöidyt SUP-tuotteet rakennettu vaatimustesi ympärille',
      intro: [
        'Tarvitset melontalaudoja, jotka on rakennettu spesifikaatiosi mukaan — muoto, grafiikka, materiaalit, pakkaus — ilman että ylläpidät omaa tehdasta. Olemme tuotantokumppani, joka ottaa vaatimuksesi vastaan ja palauttaa valmiin tuotteen.',
        'Jokaisesta projektista vastaa oma asiantuntija, joka johtaa suunnittelua, näytteitä, tuotantoa ja toimitusta, joten tiedät aina tilauksesi tilan.',
      ],
      scenario: {
        title: 'Tarvitset vaatimustesi mukaan rakennettuja lautoja',
        body: 'Tuotevaatimus — ei luettelon tuote. Sinun muotosi, sinun grafiikkasi, sinun laatutasoni, sinun pakkauksesi. Suunnittelemme, valmistamme näytteen ja tuotemme vakiintuneilla alustoilla joustavasti jo ensimmäisestä pienestä erästä alkaen.',
      },
      pairs: [
        {
          problem: 'Tehtaiden luettelot tarjoavat vain varastosuunnitelmia, joita ei voi muuttaa.',
          solution: 'Valmistamme lautoja sinun muodoillasi, grafiikkasi ja spesifikaatioillasi — ensimmäisestä näytteestä täysiin tuotantoeriin.',
        },
        {
          problem: 'Suuret vähimmäistilausmäärät sitovat varastoon ennen kuin markkina on validoitu.',
          solution: 'Räätälöity tuotanto alkaa 90–100+ kpl:stä mallia kohti, kun taas pilottierät olemassa olevilla alustoilla alkavat 20–50 kpl:stä — ensimmäiset erät pysyvät pieninä ja yksikköhinta reiluna.',
        },
        {
          problem: 'Sinulla ei ole omaa suunnittelu- tai tuotekehitystiimiä.',
          solution: 'Sisäinen suunnittelu- ja tuotekehitystiimimme muuntaa idean, piirroksen tai referenssilaudan tuotantovalmiiksi piirustuksiksi.',
        },
        {
          problem: 'Tuntematon tehtaan laatu ja hidas viestintä.',
          solution: 'Projektiasiantuntija omistaa näytteet, laadunvalvontavaiheet ja toimitusaikataulut alusta loppuun — yksi yhteyspiste, selkeät päivitykset.',
        },
      ],
      steps: [
        { title: 'Lähetä projektisi', body: 'Kerro vaatimuksistasi tai jaa piirroksia ja referenssikuvia.' },
        { title: 'Suunnittelu ja näyte', body: 'Kehitämme piirustukset ja lähetämme fyysisen näytteen 7–12 päivässä.' },
        { title: 'Hyväksy ja tuota', body: 'Hyväksynnän jälkeen tuotanto kestää 25–35 päivää ja laadunvalvonta tehdään useissa vaiheissa.' },
        { title: 'Toimita ja uuda tilaukset', body: 'Vienti kaikkialle maailmalle ammatillisin pakkauksin sekä uudelleentilaustuki yhtenäisellä laadulla.' },
      ],
      caseStudy: {
        title: 'Ulkoilubrändin valikoiman laajentaminen',
        body: 'Ulkoilubrändi astui melontailumaailmaan brändätyllä touring-laudalla. Kehitimme laudan alustavasta piirroksesta, saimme näytteen hyväksynnän 15 päivässä ja valmistimme ensimmäisen tuotantoerän 25–35 päivässä.',
        tags: ['Laudan kehittely', 'Brändätty grafiikka', 'Ensimmäinen tuotantoerä'],
      },
      faqs: [
        {
          q: 'Voitteko kehittää SUP-tuotteen minun ideastani?',
          a: 'Kyllä. Autamme arvioimaan vaatimuksiasi ja kehittämään tuotantovalmiin ratkaisun — konseptista ja piirustuksista fyysiseen näytteeseen.',
        },
        {
          q: 'Voinko räätälöidä SUP-grafiikkaa ja värejä?',
          a: 'Kyllä. Räätälöityä grafiikkaa, värejä ja brändielementtejä voidaan kehittää projektin vaatimusten mukaan.',
        },
        {
          q: 'Mikä on räätälöityjen SUP-lautojen vähimmäistilaus (MOQ)?',
          a: 'Räätälöity tuotanto alkaa 90–100+ kpl:stä mallia kohti, ja pilottierät olemassa olevilla alustoilla 20–50 kpl:stä. Suuremmat määrät antavat paremman yksikköhinnan, ja uusissa tilauksissa työkalusi ja mallisi säilyvät.',
        },
        {
          q: 'Mitä laudassa voidaan räätälöidä?',
          a: 'Muoto ja mitat, rakenne ja materiaalit, grafiikka ja logo, EVA-maton leikkaus, lisävarusteet (mela, pumppu, laukku) ja pakkaus.',
        },
        {
          q: 'Toimitatteko näytteitä ennen tuotantoa?',
          a: 'Kyllä — fyysinen näyte valmistetaan ja hyväksytään ennen mitään tuotantoerää. Näyteaika on normaalisti 7–12 päivää.',
        },
        {
          q: 'Voitteko tehdä sen pelkillä brändimateriaaleillani ilman omaa suunnittelutiimiä?',
          a: 'Kyllä. Suunnittelutiimimme kehittää tuotantovalmiin grafiikan logostasi, brändiväreistäsi tai alustavasta ideasta.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Keskustele räätälöityjen SUP-lautojen projektistasi',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'SUP omalla brändillä',
      metaTitle: 'SUP-tuotanto omalla brändillä | Räätälöity SUP-valmistus',
      metaDescription:
        'iSupfactory tukee SUP-tuotantoa omalla brändillä nykyisille brändeille ja auttaa kehittämään räätälöidyt SUP-tuotteet spesifikaatiosta tuotantoon.',
      kicker: 'SUP omalla brändillä',
      serviceType: 'SUP-tuotanto omalla brändillä',
      answer:
        'Tuotanto omalla brändillä siirtää brändisi vakiintuneille, tuotantovalmiille SUP-alustoille ilman uusia työkaluja. Valitse perusmalli, sovella logosi, värisi, pakkaussi ja lisävarusteesi ja tilaa 90–100+ kpl:stä 150 m rullaa kohti (vakiomäärä). Nopein ja vähäriskisin tapa julkaista; näytteet 7–12 päivää ja tuotanto 25–35 päivää tilauksesta.',
      h1: 'Tuotantotuki SUP:lle omalla brändillä',
      intro: [
        'Tuotanto omalla brändillä antaa sinulle julkaista melontalaudasarjan omalla brändilläsi ilman investointia työkaluihin tai tehtaaseen. Logosi, värisi ja pakkauksesi sijoitetaan laadulla todennettuille alustoille, ja määrät kasvavat kysynnän mukaan.',
        'Hoidamme tuotepuolen, jotta voit keskittyä brändipuolelle: suunnittelun, pakkauksen ja uudelleentilausten hallinnan hoidamme me.',
      ],
      scenario: {
        title: 'Sinulla on brändi — ja tarvitset tuotteen sen alle',
        body: 'Brändi-identiteetti ilman valmista tuotevalikoimaa. Haluat myydä oman nimesi alla olevia melontalautoja määrässä, joka sopii vaiheeseesi — ensimmäisestä validointierästä toistuviin laivastoihin.',
      },
      pairs: [
        {
          problem: 'Brändäys on vain tarra — tuote näyttää yhä geneeriseltä.',
          solution: 'Täysi brändintegrointi: laudan grafiikka, logo, EVA-maton leikkaus, brändätty mela, pumppu, laukku ja pakkaus.',
        },
        {
          problem: 'Ensimmäiset tilaukset pakottavat ostamaan satoja yksiköitä, joita et välttämättä myy.',
          solution: 'Aloita 20–50 kpl:n pilottierällä vakiomallilla ja skaalaa sitten 90–100+ kpl:n tuotantoerään — validoi markkina ennen suuria eriä.',
        },
        {
          problem: 'Suunnittelun ja pakkauksen kehittäminen tuntuu saavuttamattomalta.',
          solution: 'Suunnittelutiimimme muuntaa brändimateriaalisi tuotantovalmiiksi lauta- ja pakkaustiedostoiksi.',
        },
        {
          problem: 'Uudelleentilaukset ajautuvat laadun tai saatavuuden suhteen.',
          solution: 'Työkalut ja mallit pysyvät sinulla, ja uudelleentilaukset ajetaan samoilla todennetuilla alustoilla yhtenäisellä laadulla.',
        },
      ],
      steps: [
        { title: 'Jaa brändisi', body: 'Lähetä logosi, värisi ja mahdolliset olemassa olevat brändimateriaalit.' },
        { title: 'Kehitä grafiikka', body: 'Suunnittelemme laudan grafiikan, EVA-leikkauksen ja pakkauksen brändisi ympärille.' },
        { title: 'Hyväksy näyte', body: 'Fyysinen näyte vahvistaa värit, viimeistelyn ja pakkauksen.' },
        { title: 'Tuota ja toimita', body: 'Tuotanto ajetaan määrääsi, ja laadunvalvonta sekä vienti hoidetaan alusta loppuun.' },
      ],
      caseStudy: {
        title: 'Uusi brändi, ensimmäinen tuotantotilaus',
        body: 'Urheilukauppa julkaisi oman melontalaudasarjansa ainoastaan logosta. Kehitimme koko laudan ja pakkausmateriaalin, valmistimme markkinatestiä varten 50 kpl:n ensimmäisen erän ja skaalasimme sitten täyteen tuotantotilaukseen yhden kauden aikana.',
        tags: ['Brändin kehittäminen', 'Pakkauksen suunnittelu', 'Skaalautunut tuotanto'],
      },
      faqs: [
        {
          q: 'Mitä on SUP-tuotanto omalla brändillä?',
          a: 'SUP-tuotanto omalla brändillä antaa yrityksille mahdollisuuden myydä SUP-tuotteita omalla brändillään räätälöityjin spesifikaatioin ja tuotantotukineen.',
        },
        {
          q: 'Voivat nykyiset brändit kehittää uusia SUP-tuotteita?',
          a: 'Kyllä. iSupfactory tukee brändejä, jotka haluavat laajentaa valikoimaansa SUP-tuotteilla — tuotevalikoima, spesifikaatioiden hienosäätö, räätälöity grafiikka ja tuotanto.',
        },
        {
          q: 'Mitä ohjelma omalla brändillä sisältää?',
          a: 'Brändisi itse laudassa — grafiikka, logo, EVA-matto — sekä valinnaisesti brändätty mela, pumppu, reppute ja pakkaus: valmis myytävä tuote nimelläsi.',
        },
        {
          q: 'Voiko suunnittelua muuttaa tilausten välillä?',
          a: 'Kyllä. Kun brändimateriaali on tuotantovalmis, uudelleentilauksissa voi päivittää grafiikkaa, värejä tai pakkausta milloin tahansa.',
        },
        {
          q: 'Meillä on vain logo. Voitteko silti auttaa?',
          a: 'Kyllä. Suunnittelutiimimme kehittää koko lauta- ja pakkausmateriaalin logostasi ja brändiväreistäsi.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Keskustele omalla brändillä tehtävästä SUP-projektistasi',
    },
    {
      slug: 'resort-sup',
      navLabel: 'SUP-resorteille',
      metaTitle: 'Räätälöity SUP-varusteet resorteille | Brändätyt laudat',
      metaDescription:
        'Luo räätälöityjä SUP-varusteita resorteille ja hotelleille iSupfactoryn brändätyillä laudoilla, lisävarusteilla ja tuotantotuella.',
      kicker: 'SUP-resorteille',
      serviceType: 'SUP-varusteet resorteille ja hotelleille',
      answer:
        'Toimitamme brändättyjä puhallettavia SUP-lautoja resorteille ja hotelleille päivittäiseen asiakaskäyttöön rakennettuina: korkean paineen drop-stitch-rakenne, vahvistetut saumat ja porrastetut vähimmäistilausmäärät 20–50 pilottikpl:stä 90–100+ kpl:een laivastorullaa kohti. Lautoissa on logosi ja värisi, ja neuvomme säilytyksestä, kunnossapidosta ja uudelleentilausohjelmista.',
      h1: 'Räätälöityjen SUP-varusteiden ratkaisut resorteille ja hotelleille',
      intro: [
        'Resorttien melontalaivastojen on kestettävä päivittäistä asiakaskäyttöä, oltava helppoja säilyttää kausien välillä ja kantaa brändisi. Rakennamme kestäviä, asiakaskuntaan sopivia lautoja väreissäsi ja järjestämme laivasto-ohjelman toimintasi ympärille.',
        'Määrät suositellaan käyttömallien perusteella, ei arvattelemalla — ja uudelleentilausohjelmat pitävät laivaston tuoreena kausi toisensa jälkeen.',
      ],
      scenario: {
        title: 'Tarjoat asiakkaille vesiliikuntaa',
        body: 'Asiakkaat odottavat muistettavaa kokemusta vedellä, ja varusteet edustavat kiinteistöäsi. Tarvitset lautoja, jotka kestävät päivittäistä vuokrausta, ovat helposti säilytettävissä ja brändättyjä, jotta ne sopivat resorttiin.',
      },
      pairs: [
        {
          problem: 'Asiakaslaivastot kuluvat nopeasti päivittäisessä vuokrauksessa.',
          solution: 'Vuokrauslaatuinen rakenne vahvistetuilla reunalistoilla ja UV-kestävillä materiaaleilla, jotka on suunniteltu toistuviin käyttökerroksiin.',
        },
        {
          problem: 'Säilytystila on rajallinen kausien ulkopuolella.',
          solution: 'Säilytysystävälliset puhallettavat ratkaisut, jotka pakataan kausikauteen loputtua yhteen kaappiin.',
        },
        {
          problem: 'Varusteet näyttävät geneerisiltä eivätkä edusta kiinteistöäsi.',
          solution: 'Grafiikka koko laudan pinnassa, logot ja EVA-brändäys resortin väreissä — brändätyt lisävarusteet mukaan lukien.',
        },
        {
          problem: 'Laivaston vaihto ja uudistus ovat koordinoimattomia.',
          solution: 'Laivaston uudelleentilausohjelma yhtenäisellä laadulla, varaosatuki ja rehellinen määräsuositus.',
        },
      ],
      steps: [
        { title: 'Kuvaile toimintasi', body: 'Asiakasmäärät, ranta, säilytys ja kauden pituus.' },
        { title: 'Hanki laivastosuunnitelma', body: 'Suosittelemme laudatyyppejä ja määriä käyttömallien perusteella.' },
        { title: 'Hyväksy brändätty näyte', body: 'Värit ja logosi vahvistettuna fyysisellä laudalla.' },
        { title: 'Vastaanota ja ylläpidä', body: 'Toimitus, varaosat ja uudelleentilausohjelma tulevia kausia varten.' },
      ],
      caseStudy: {
        title: 'Brändätty asiakaslaivasto rannikkoresortissa',
        body: 'Rannikkoresortti varusti rantaohjelmansa 40 brändätyllä puhallettavalla laudalla resortin väreissä, mukaan lukien brändätyt melat ja pumput. Laudat säilytetään kaapissa kausien ulkopuolella, ja laivasto uudistettiin toisen kauden jälkeen yhtenäisellä laadulla.',
        tags: ['Brändätty asiakaslaivasto', 'Puhallettavien säilytys', 'Kausiuudistus'],
      },
      faqs: [
        {
          q: 'Voivat resortit räätälöidä SUP-varusteita omalla logollaan?',
          a: 'Kyllä. Resortit voivat räätälöidä grafiikkaa, värejä ja lisävarusteita projektin vaatimusten mukaan — täysi brändäys kiinteistön värivalikoimassa.',
        },
        {
          q: 'Voitteko toimittaa useita SUP-yksiköitä resortin toimintaan?',
          a: 'Kyllä. Tuotantoratkaisut voidaan kehittää laivaston vaatimusten mukaan aina alkulaivastosta kausipohjaisiin uudistusohjelmiin.',
        },
        {
          q: 'Kuinka monta lautaa resortti tarvitsee?',
          a: 'Useimmat resortit aloittavat 20–50 laudalla ja skaalaavat kysynnän mukaan. Suosittelemme määriä asiakasmäärän ja rantan pituuden perusteella, emme arvattelemalla.',
        },
        {
          q: 'Sopivatko puhallettavat laudat resorttikäyttöön?',
          a: 'Kyllä. Modernit puhallettavat SUP-laudat ovat äärimmäisen kestäviä ja huomattavasti helpommin säilytettävissä ja kuljettavissa — suosittu valinta resorteille, joilla on rajallinen säilytystila.',
        },
        {
          q: 'Voiko laivasto kantaa logomme ja värimme?',
          a: 'Kyllä — koko laudan grafiikka, logopainatus, EVA-brändäys ja brändätyt lisävarusteet kuuluvat kaikki resorttiohjelmaan.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Pyydä resortillesi SUP-ratkaisu',
    },
    {
      slug: 'club-sup',
      navLabel: 'Räätälöidyt joukkuelaudat',
      metaTitle: 'Räätälöidyt SUP-varusteet seuroille ja joukkueille',
      metaDescription:
        'iSupfactory toimittaa räätälöityjä SUP-varusteratkaisuja seuroille, joukkueille ja tapahtumille, mukaan lukien grafiikka, spesifikaatiot ja tuotantotuen.',
      kicker: 'Räätälöidyt joukkuelaudat',
      serviceType: 'SUP-varusteet seuroille ja joukkueille',
      answer:
        'Seurat ja joukkueet saavat kestävät, yhtenäiset laivastot omissa väreissään: logon sijainti, räätälöidut melojen pituudet ja lisävarustepaketit vakiintuneella lautaspesifikaatiolla, joten korjaukset ja varaosat pysyvät yksinkertaisina myös uudelleentilauksissa. Vähimmäistilaus alkaa 90–100+ kpl:stä (vakiomäärä); erittelyä varten on saatavilla 20–50 kpl:n pilottierät.',
      h1: 'Räätälöidyt SUP-varusteet seuroille ja joukkueille',
      intro: [
        'Melontaseuroilla on laudat, jotka kestävät päivittäistä harjoittelua, näyttävät joukkueelta ja ovat yhtenäisiä uudelleentilausten yli. Valmistamme räätälöityjä joukkuelaudoja seurasi nimellä ja väreilläsi laivastoystävällisin hinnoin.',
        'Seuraohjelmat sisältävät myös käytännön puolen: varaosat, korjausohjeet ja uudelleentilaustuki yhtenäisellä laadulla.',
      ],
      scenario: {
        title: 'Seura järjestää harjoituksia ja joukkueita',
        body: 'Laudat ovat jäsenten päivittäisessä käytössä ja edustavat seuraa tapahtumissa ja regatassa. Haluat kestävää ja seurabrändättyä varustetta ilman että hoidat itse tehtassuhteita.',
      },
      pairs: [
        {
          problem: 'Harjoituslaudat kuluvat nopeasti toistuvassa käytössä.',
          solution: 'Vahvistettu rakenne päivittäiseen ammattikäyttöön sekä korjausohjeet ja varaosatuki.',
        },
        {
          problem: 'Laivastot näyttävät epäyhtenäisiltä ja vailla brändäystä.',
          solution: 'Seuran nimi, värit ja logo painetaan jokaiselle laudalle, jotta joukkueen laivasto näyttää yhtenäiseltä.',
        },
        {
          problem: 'Laivaston kasvu tarkoittaa sopivan varaston metsästystä.',
          solution: 'Uudelleentilaukset ajetaan samoilla todennetuilla alustoilla, joten uudet laudat vastaavat vanhoja.',
        },
        {
          problem: 'Laivaston budjetti on tiukka.',
          solution: 'Laivastohinnat sekä oma yhteyspiste uudelleentilauksia, osia ja ylläpitoa varten.',
        },
      ],
      steps: [
        { title: 'Kerro seurasta', body: 'Jäsenmäärä, harjoitustyypit ja nykyiset varusteet.' },
        { title: 'Valitse laudatyypit', body: 'Harjoitus-, aloittelijan ja joukkuelaudat ohjelmaasi mukaan.' },
        { title: 'Lisää seurabrändäys', body: 'Nimesi, värit ja logosi laudalla ja lisävarusteissa.' },
        { title: 'Tilaa ja kasva', body: 'Laivastotoimitus, varaosat ja yhtenäiset uudelleentilaukset.' },
      ],
      caseStudy: {
        title: 'Seuralaivaston uudistus',
        body: 'Melontaseura uudisti brändinsä ja vaihtoi laivastonsa 25 brändättyyn harjoituslautaan sekä varaosiin. Jäsenet harjoittelevat yhtenäisellä varusteella, ja seura laajensi laivastoaan seuraavana kautena identtisellä uudelleentilauksella.',
        tags: ['Seurabrändäys', 'Laivaston uudistus', 'Osatuki'],
      },
      faqs: [
        {
          q: 'Voivat SUP-seurat räätälöidä joukkuelaudoja?',
          a: 'Kyllä. Seurat voivat räätälöidä grafiikkaa, värejä ja tuotekokoonpanoja — seuran nimi, värit ja logo jokaiselle laudalle.',
        },
        {
          q: 'Voitteko tukea tapahtumakohtaista SUP-tuotantoa?',
          a: 'Kyllä. Tuotannon suunnittelua voidaan kehittää tapahtuman vaatimusten mukaan, mukaan lukien erilliset lauta- ja lisävarusteversiot.',
        },
        {
          q: 'Mitkä laudat sopivat parhaiten seuraharjoitteluun?',
          a: 'Vakaat, kestävät laudat jäsenten tason mukaan — leveät aloittelijamallit opetukseen ja touring-mallit matkatreeniin.',
        },
        {
          q: 'Tarjoatteko seuroille laivastohintoja?',
          a: 'Kyllä — volyymihinnat koskevat seuralaivastoja, ja tarjoamme oman yhteyspisteen uudelleentilauksia, osia ja ylläpitoa varten.',
        },
        {
          q: 'Voiko vahingoittuneita lautoja korjata tai vaihtaa?',
          a: 'Toimitamme varaosia, korjausohjeita ja uudelleentilaustukea, jotta laivasto pysyy yhtenäisenä.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Keskustele seuran SUP-projektistasi',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP-ohjelma kouluille',
      metaTitle: 'SUP-varusteet kouluille | Räätälöidyt opetusmelontalaudat',
      metaDescription:
        'Hanki turvallisia ja luotettavia SUP-varusteratkaisuja kouluille, leireille ja järjestöille iSupfactoryn räätälöidyllä tuotantotuella.',
      kicker: 'SUP-ohjelma kouluille',
      serviceType: 'SUP-varusteet kouluille ja ohjelmille',
      answer:
        'Kouluille ja opetusohjelmille toimitamme vakaat, aloittelijaystävälliset laudat painetulla turvaoppaalla, pehmustetuilla meloilla ja suojaavilla lisävarusteilla, mitoitettuina luokkakoon ja säilytyksesi mukaan. Vakiomääräerä on 90–100+ kpl 150 m rullaa kohti ja pilottierät 20–50 kpl:stä; toimitusajat tukevat koulun hankintasykliä.',
      h1: 'Turvalliset ja luotettavat SUP-ratkaisut kouluille ja ohjelmille',
      intro: [
        'Koulut harjoittelevat melontaa eri tavalla: suuret ryhmät, vaihtelevat tasot, tiukat turvallisuusvaatimukset ja opetusbudjetit. Kouluohjelmamme tarjoaa vakaat, aloittelijaystävälliset laudat, ryhmäkokoihin sopivat paketit ja neuvottelu ohjaajan näkökulmasta.',
        'Erätilaus ja uudelleentilaustuki pitävät varusteet käytettävissä vuosi toisensa jälkeen uusille oppilasryhmille.',
      ],
      scenario: {
        title: 'Opetat oppilaita melonnassa',
        body: 'Ryhmät ovat suuria ja tasot vaihtelevat. Tarvitset vakaita ja turvallisia lautoja ensimmäistä kertaa meloaville, määriä, jotka vastaavat ryhmien kokoa, ja varusteohjelman, joka mahtuu koulun budjettiin ja hankintasykliin.',
      },
      pairs: [
        {
          problem: 'Oppilaat tarvitsevat vedellä maksimaalista vakautta.',
          solution: 'Leveät, suuren tilavuuden aloittelijalaudat ja monihenkilölaudat, jotka ovat anteeksiantavia aloittelijalle.',
        },
        {
          problem: 'Ryhmäkoot vaativat yhtenäistä varustetta samassa mittakaavassa.',
          solution: 'Ohjelmahinnat ryhmien määrän mukaan, ja laatu sama jokaisella laudalla.',
        },
        {
          problem: 'Ohjaajat huolehtivat turvallisuudesta vähäisin keinoin.',
          solution: 'Lautoihin toimitetaan selkeä käyttöopas, ja neuvomme määristä ja järjestelyistä alueellesi.',
        },
        {
          problem: 'Varusteiden on kestettävä useiden oppilasryhmien läpi.',
          solution: 'Vahvistettu rakenne sekä varaosat ja uudelleentilaustuki pitkälle ohjelman eliniälle.',
        },
      ],
      steps: [
        { title: 'Kerro ohjelmastasi', body: 'Ryhmäkoot, vesialue, ohjaajien määrä ja budjettisykli.' },
        { title: 'Kokoa paketti', body: 'Laudatyypit ja määrät valitaan opetukseen, ei arvattelemalla.' },
        { title: 'Hyväksy näyte', body: 'Tarkista vakaus, rakenne ja viimeistely fyysisellä laudalla.' },
        { title: 'Toimita ja uuda', body: 'Erätilaus, varaosat ja uudelleentilaukset uusille oppilasryhmille.' },
      ],
      caseStudy: {
        title: 'Koulun vesiliikuntaohjelma',
        body: 'Koulu lanseerasi melontailun valinnaisena aineena 15 aloittelijalaudan ja ensimmäisiin oppitunteihin monihenkilölaudan avulla. Ohjaajat raportoivat nopeamman edistymisen ensimmäisellä oppitunnilla vakaiden alustojen ansiosta, ja ohjelma uudisti varusteensa sopivalla uudelleentilauksella seuraavana vuonna.',
        tags: ['Aloittelijalaivasto', 'Ohjelman lanseeraus', 'Uudelleentilaukset'],
      },
      faqs: [
        {
          q: 'Millainen SUP-varuste sopii kouluille?',
          a: 'SUP-varusteen valinta riippuu käyttäjien iästä, käyttöympäristöstä ja ohjelman vaatimuksista — leveät, vakaat laudat ovat opetukseen vakiintunut valinta.',
        },
        {
          q: 'Voivatko koulut räätälöidä SUP-varusteita?',
          a: 'Kyllä. Koulut voivat räätälöidä grafiikkaa, värejä ja varustepaketteja ohjelmansa mukaan.',
        },
        {
          q: 'Mitkä laudat sopivat parhaiten SUP-opetukseen kouluissa?',
          a: 'Leveät, vakaat aloittelijalaudat ja monihenkilölaudat ovat ihanteellisia — niiden tilavuus tekee niistä anteeksiantavia aloittelijalle ja vakaita useille melojille.',
        },
        {
          q: 'Voivatko määrät vastata ryhmiemme kokoa?',
          a: 'Kyllä — ohjelmahinnat rakentuvat ryhmien määrän ympärille, ja suosittelemme määrää alueesi ja vaihtosi mukaan.',
        },
        {
          q: 'Työskentelettekö koulujen hankintasuunnitelmien kanssa?',
          a: 'Kyllä. Suunnittelemme näyte- ja tuotantotoimituksen ajankohdat koulun budjetti- ja kausisykleihin.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Keskustele koulun SUP-ohjelmastasi',
    },
  ],
  ru: [
    {
      slug: 'custom-sup',
      navLabel: 'Индивидуальные SUP-доски',
      metaTitle: 'Разработка индивидуальных SUP-досок | Производство досок на заказ',
      metaDescription:
        'Разработайте индивидуальные SUP-продукты вместе с iSupfactory. Мы поддерживаем требования к продукту, кастомизацию, прототипы и производство для компаний и организаций.',
      kicker: 'Производитель индивидуальных SUP-досок',
      serviceType: 'Разработка индивидуальных SUP-продуктов',
      answer:
        'Мы производим индивидуальные надувные SUP-доски, жёсткие доски и аксессуары по вашим требованиям — форму, графику, материалы и упаковку, — от проектирования до образца и серийного производства. Индивидуальные проекты начинаются с 90–100+ шт на 150 м рулона (стандартный объём); образцы отправляются за 7–12 дней, а производство занимает 25–35 дней после подтверждения заказа и аванса.',
      h1: 'Индивидуальные SUP-продукты, построенные вокруг ваших требований',
      intro: [
        'Вам нужны гребные доски, построенные по вашей спецификации — форма, графика, материалы, упаковка, — без необходимости содержать собственный завод. Мы выступаем производственным партнёром, который принимает ваши требования и возвращает готовый продукт.',
        'За каждый проект отвечает собственный специалист, который ведёт проектирование, образцы, производство и отгрузку, поэтому вы всегда знаете статус вашего заказа.',
      ],
      scenario: {
        title: 'Вам нужны доски, построенные по вашим требованиям',
        body: 'Требование к продукту, а не позиция из каталога. Ваша форма, ваша графика, ваш уровень качества, ваша упаковка. Мы проектируем, изготавливаем образец и производим продукцию на устоявшихся платформах гибко, начиная уже с первой небольшой партии.',
      },
      pairs: [
        {
          problem: 'Заводские каталоги предлагают только складские конструкции, которые невозможно изменить.',
          solution: 'Мы производим доски по вашим форме, графике и спецификации — от первого образца до полной серии.',
        },
        {
          problem: 'Крупные минимальные заказы привязывают оборотные средства до того, как рынок подтверждён.',
          solution: 'Индивидуальное производство начинается с 90–100+ шт на форму, тогда как пилотные партии на существующих платформах — с 20–50 шт, — поэтому первые партии остаются небольшими, а цена за единицу разумной.',
        },
        {
          problem: 'У вас нет собственной команды проектирования или разработки продукта.',
          solution: 'Наша внутренняя команда проектирования и разработки превращает идею, эскиз или доску-референс в готовые к производству чертежи.',
        },
        {
          problem: 'Неизвестное качество завода и медленная коммуникация.',
          solution: 'Специалист по проекту отвечает за образцы, этапы контроля качества и сроки поставки от начала до конца — одна точка контакта и понятные обновления.',
        },
      ],
      steps: [
        { title: 'Пришлите ваш проект', body: 'Опишите требования или поделитесь чертежами и референсными изображениями.' },
        { title: 'Проектирование и образец', body: 'Мы разрабатываем чертежи и отправляем физический образец за 7–12 дней.' },
        { title: 'Утверждение и производство', body: 'После утверждения производство занимает 25–35 дней, а контроль качества проводится в несколько этапов.' },
        { title: 'Поставка и повторные заказы', body: 'Экспорт в любую страну с профессиональной упаковкой и поддержка повторных заказов при неизменном качестве.' },
      ],
      caseStudy: {
        title: 'Расширение ассортимента бренда активного отдыха',
        body: 'Бренд активного отдыха вышел на рынок гребного спорта с туринговой доской под своим брендом. Мы разработали доску по исходному эскизу, получили утверждение образца за 15 дней и изготовили первую серию за 25–35 дней.',
        tags: ['Разработка доски', 'Брендированная графика', 'Первая серия'],
      },
      faqs: [
        {
          q: 'Можете ли вы разработать SUP-продукт по моей идее?',
          a: 'Да. Мы поможем оценить ваши требования и разработать готовое к производству решение — от концепции и чертежей до физического образца.',
        },
        {
          q: 'Могу ли я кастомизировать графику и цвета SUP?',
          a: 'Да. Индивидуальную графику, цвета и элементы бренда можно разработать под требования вашего проекта.',
        },
        {
          q: 'Каков минимальный заказ (MOQ) индивидуальных SUP-досок?',
          a: 'Индивидуальное производство начинается с 90–100+ шт на форму, а пилотные партии на существующих платформах — с 20–50 шт. Большие объёмы дают лучшую цену за единицу, а при повторных заказах ваши инструменты и формы сохраняются.',
        },
        {
          q: 'Что можно кастомизировать в доске?',
          a: 'Форму и размеры, конструкцию и материалы, графику и логотип, раскрой настила EVA, аксессуары (весло, насос, сумка) и упаковку.',
        },
        {
          q: 'Поставляете ли вы образцы до производства?',
          a: 'Да — физический образец изготавливается и утверждается до любой серии. Срок изготовления образца обычно составляет 7–12 дней.',
        },
        {
          q: 'Можете ли вы сделать это только по моим бренд-материалам, без собственной команды дизайнеров?',
          a: 'Да. Наша команда дизайна разработает готовую к производству графику на основе вашего логотипа, фирменных цветов или предварительной идеи.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Обсудите проект индивидуальных SUP-досок',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'SUP под собственной маркой',
      metaTitle: 'Производство SUP под собственной маркой | Индивидуальное производство SUP',
      metaDescription:
        'iSupfactory поддерживает производство SUP под собственной маркой для действующих брендов и помогает разработать индивидуальные SUP-продукты — от спецификации до производства.',
      kicker: 'SUP под собственной маркой',
      serviceType: 'Производство SUP под собственной маркой',
      answer:
        'Производство под собственной маркой переносит ваш бренд на устоявшиеся, готовые к производству SUP-платформы без новых инструментов. Выберите базовую модель, адаптируйте логотип, цвета, упаковку и аксессуары и закажите от 90–100+ шт на 150 м рулона (стандартный объём). Это самый быстрый и наименее затратный способ выхода на рынок; образцы — 7–12 дней, производство — 25–35 дней с момента заказа.',
      h1: 'Производственная поддержка SUP под собственной маркой',
      intro: [
        'Производство под собственной маркой позволяет вам выпускать серию гребных досок под своим именем, не вкладываясь в инструменты и производство. Ваш логотип, цвета и упаковка наносятся на платформы с подтверждённым качеством, а объёмы растут вместе со спросом.',
        'Продуктовую часть берём на себя, чтобы вы могли сосредоточиться на бренде: проектирование, упаковку и управление повторными заказами ведём мы.',
      ],
      scenario: {
        title: 'У вас есть бренд — и вам нужен продукт под ним',
        body: 'Идентичность бренда без готового продуктового ассортимента. Вы хотите продавать гребные доски под собственным именем в объёме, подходящем вашему этапу, — от первой валидационной партии до повторяющихся поставок.',
      },
      pairs: [
        {
          problem: 'Брендинг — это только наклейка: продукт по-прежнему выглядит типовым.',
          solution: 'Полная интеграция бренда: графика на доске, логотип, раскрой настила EVA, брендированные весло, насос, сумка и упаковка.',
        },
        {
          problem: 'Первые заказы вынуждают покупать сотни единиц, которые вы можете не продать.',
          solution: 'Начните с пилотной партии 20–50 шт на стандартной модели, затем масштабируйтесь до серии 90–100+ шт, — подтвердите рынок до крупных партий.',
        },
        {
          problem: 'Разработка дизайна и упаковки кажется недостижимой задачей.',
          solution: 'Наша команда дизайна превращает бренд-материалы в готовые к производству файлы доски и упаковки.',
        },
        {
          problem: 'Повторные заказы расходятся по качеству или доступности.',
          solution: 'Инструменты и формы остаются у вас, а повторные заказы идут на тех же подтверждённых платформах с неизменным качеством.',
        },
      ],
      steps: [
        { title: 'Передайте свой бренд', body: 'Пришлите логотип, цвета и имеющиеся бренд-материалы.' },
        { title: 'Разработайте графику', body: 'Мы разрабатываем графику доски, раскрой EVA и упаковку вокруг вашего бренда.' },
        { title: 'Утвердите образец', body: 'Физический образец подтверждает цвета, отделку и упаковку.' },
        { title: 'Произведите и отгрузите', body: 'Производство идёт в вашем объёме, а контроль качества и экспорт ведутся от начала до конца.' },
      ],
      caseStudy: {
        title: 'Новый бренд, первый производственный заказ',
        body: 'Магазин спортивных товаров выпустил собственную серию гребных досок на основе одного только логотипа. Мы разработали всю доску и упаковку, изготовили первую партию 50 шт для теста рынка и затем за один сезон масштабировались до полного производственного заказа.',
        tags: ['Разработка бренда', 'Дизайн упаковки', 'Масштабирование производства'],
      },
      faqs: [
        {
          q: 'Что такое производство SUP под собственной маркой?',
          a: 'Производство SUP под собственной маркой позволяет компаниям продавать SUP-продукцию под своим брендом с индивидуальными спецификациями и производственной поддержкой.',
        },
        {
          q: 'Могут ли действующие бренды выпускать новые SUP-продукты?',
          a: 'Да. iSupfactory поддерживает бренды, которые хотят расширить ассортимент продуктами SUP: продуктовую линейку, точную подгонку спецификаций, индивидуальную графику и производство.',
        },
        {
          q: 'Что входит в программу под собственной маркой?',
          a: 'Ваш бренд на самой доске — графика, логотип, настил EVA, — а также опционально брендированные весло, насос, сумка и упаковка: готовый к продаже продукт под вашим именем.',
        },
        {
          q: 'Можно ли менять дизайн между заказами?',
          a: 'Да. Когда бренд-материалы готовы к производству, при повторных заказах графику, цвета или упаковку можно обновлять в любой момент.',
        },
        {
          q: 'У нас есть только логотип. Вы всё равно сможете помочь?',
          a: 'Да. Наша команда дизайна разработает весь комплект материалов доски и упаковки на основе вашего логотипа и фирменных цветов.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Обсудите проект SUP под собственной маркой',
    },
    {
      slug: 'resort-sup',
      navLabel: 'SUP для курортов',
      metaTitle: 'Индивидуальное SUP-оснащение для курортов | Брендированные доски',
      metaDescription:
        'Создайте индивидуальное SUP-оснащение для курортов и отелей с брендированными досками, аксессуарами и производственной поддержкой iSupfactory.',
      kicker: 'SUP для курортов',
      serviceType: 'SUP-оснащение для курортов и отелей',
      answer:
        'Мы поставляем брендированные надувные SUP-доски курортам и отелям для ежедневной эксплуатации гостями: высокодавленные конструкции drop-stitch, усиленные швы и ступенчатые минимальные заказы от 20–50 пилотных шт до 90–100+ шт на парковую партию. На досках размещаются ваш логотип и ваши цвета, а мы консультируем по хранению, обслуживанию и программам повторных заказов.',
      h1: 'Решения по индивидуальному SUP-оснащению для курортов и отелей',
      intro: [
        'Гребные парки курортов должны выдерживать ежедневную эксплуатацию гостями, легко храниться между сезонами и нести ваш бренд. Мы производим прочные доски, подходящие гостям, в ваших цветах и выстраиваем программу поставки парка вокруг вашей работы.',
        'Объёмы рекомендуются на основе модели использования, а не на глаз, — а программы повторных заказов сохраняют парк свежим сезон за сезоном.',
      ],
      scenario: {
        title: 'Вы предлагаете гостям активный отдых на воде',
        body: 'Гости ждут запоминающегося впечатления на воде, а оснащение представляет ваш объект. Вам нужны доски, выдерживающие ежедневную аренду, удобные в хранении и брендированные, чтобы соответствовать стилю курорта.',
      },
      pairs: [
        {
          problem: 'Гостевые парки быстро изнашиваются при ежедневной аренде.',
          solution: 'Прокатная конструкция с усиленной кромкой и УФ-стойкими материалами, рассчитанная на многократные циклы эксплуатации.',
        },
        {
          problem: 'Место для хранения между сезонами ограничено.',
          solution: 'Надувные решения, удобные для хранения: после завершения сезона парк складывается в один шкаф.',
        },
        {
          problem: 'Оснащение выглядит типовым и не представляет ваш объект.',
          solution: 'Графика по всей поверхности доски, логотипы и брендирование EVA в цветах курорта, включая брендированные аксессуары.',
        },
        {
          problem: 'Замена и обновление парка никак не координируются.',
          solution: 'Программа повторных заказов парка с неизменным качеством, поддержка запасных частей и честная рекомендация по объёмам.',
        },
      ],
      steps: [
        { title: 'Опишите свою работу', body: 'Количество гостей, пляж, хранение и длительность сезона.' },
        { title: 'Получите план парка', body: 'Мы рекомендуем типы досок и объёмы на основе модели использования.' },
        { title: 'Утвердите брендированный образец', body: 'Цвета и логотип подтверждаются на физической доске.' },
        { title: 'Примите и поддерживайте', body: 'Поставка, запасные части и программа повторных заказов для будущих сезонов.' },
      ],
      caseStudy: {
        title: 'Брендированный гостевой парк в приморском курорте',
        body: 'Приморский курорт оснастил пляжную программу 40 брендированными надувными досками в цветах курорта, включая брендированные весла и насосы. Доски хранятся в шкафу между сезонами, а парк был обновлён после второго сезона с неизменным качеством.',
        tags: ['Брендированный гостевой парк', 'Хранение надувных досок', 'Сезонное обновление'],
      },
      faqs: [
        {
          q: 'Могут ли курорты кастомизировать SUP-оснащение своим логотипом?',
          a: 'Да. Курорты могут кастомизировать графику, цвета и аксессуары по требованиям проекта — вплоть до полного брендирования в цветовой палитре объекта.',
        },
        {
          q: 'Можете ли вы поставить несколько единиц для работы курорта?',
          a: 'Да. Производственные решения можно разрабатывать под потребности парка — от стартовой партии до сезонных программ обновления.',
        },
        {
          q: 'Сколько досок нужно курорту?',
          a: 'Большинство курортов начинают с 20–50 досок и масштабируются по спросу. Мы рекомендуем объёмы на основе количества гостей и длины пляжа, а не на глаз.',
        },
        {
          q: 'Подходят ли надувные доски для работы в курорте?',
          a: 'Да. Современные надувные SUP-доски исключительно долговечны и заметно удобнее в хранении и перевозке, — популярный выбор для курортов с ограниченным местом.',
        },
        {
          q: 'Может ли парк нести наш логотип и наши цвета?',
          a: 'Да — графика по всей доске, печать логотипа, брендирование EVA и брендированные аксессуары полностью входят в программу курорта.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Запросите SUP-решение для вашего курорта',
    },
    {
      slug: 'club-sup',
      navLabel: 'Индивидуальные командные доски',
      metaTitle: 'Индивидуальное SUP-оснащение для клубов и команд',
      metaDescription:
        'iSupfactory поставляет индивидуальные SUP-решения для клубов, команд и мероприятий, включая графику, спецификации и производственную поддержку.',
      kicker: 'Индивидуальные командные доски',
      serviceType: 'SUP-оснащение для клубов и команд',
      answer:
        'Клубы и команды получают прочные единообразные парки в своих цветах: расположение логотипа, индивидуальные длины весел и комплекты аксессуаров на устоявшейся спецификации доски, поэтому ремонт и запасные части остаются простыми и при повторных заказах. Минимальный заказ начинается с 90–100+ шт (стандартный объём); для тестовых запусков доступны пилотные партии 20–50 шт.',
      h1: 'Индивидуальное SUP-оснащение для клубов и команд',
      intro: [
        'У гребных клубов есть доски, которые выдерживают ежедневные тренировки, выглядят как команда и остаются единообразными от заказа к заказу. Мы производим индивидуальные командные доски с названием вашего клуба и вашими цветами по парковым ценам.',
        'Клубные программы включают и практическую часть: запасные части, инструкции по ремонту и поддержку повторных заказов с неизменным качеством.',
      ],
      scenario: {
        title: 'Клуб проводит тренировки и формирует команды',
        body: 'Доски находятся в ежедневном использовании членов клуба и представляют клуб на мероприятиях и регатах. Вам нужно прочное оснащение с брендом клуба, не ввязываясь в собственные отношения с заводами.',
      },
      pairs: [
        {
          problem: 'Тренировочные доски быстро изнашиваются при интенсивном использовании.',
          solution: 'Усиленная конструкция для ежедневного профессионального использования, а также инструкции по ремонту и поддержка запасных частей.',
        },
        {
          problem: 'Парки выглядят неоднородно и без брендирования.',
          solution: 'Название клуба, цвета и логотип печатаются на каждой доске, поэтому парк команды выглядит единообразным.',
        },
        {
          problem: 'Рост парка означает поиск подходящего склада.',
          solution: 'Повторные заказы идут на тех же подтверждённых платформах, поэтому новые доски соответствуют старым.',
        },
        {
          problem: 'Бюджет парка ограничен.',
          solution: 'Парковые цены, а также единая точка контакта по повторным заказам, запчастям и обслуживанию.',
        },
      ],
      steps: [
        { title: 'Расскажите о клубе', body: 'Число членов, типы тренировок и текущее оснащение.' },
        { title: 'Выберите типы досок', body: 'Тренировочные, начальные и командные доски в соответствии с вашей программой.' },
        { title: 'Добавьте брендирование клуба', body: 'Название, цвета и логотип на доске и аксессуарах.' },
        { title: 'Закажите и развивайте парк', body: 'Поставка парка, запасные части и единообразные повторные заказы.' },
      ],
      caseStudy: {
        title: 'Обновление парка клуба',
        body: 'Гребный клуб обновил бренд и заменил парк на 25 брендированных тренировочных досок вместе с запасными частями. Члены тренируются на единообразном оснащении, а в следующем сезоне клуб расширил парок идентичным повторным заказом.',
        tags: ['Брендирование клуба', 'Обновление парка', 'Поддержка запчастями'],
      },
      faqs: [
        {
          q: 'Могут ли гребные клубы кастомизировать командные доски?',
          a: 'Да. Клубы могут кастомизировать графику, цвета и комплектацию: название клуба, цвета и логотип на каждой доске.',
        },
        {
          q: 'Можете ли вы поддержать производство для конкретного мероприятия?',
          a: 'Да. Планирование производства можно разработать под требования мероприятия, включая отдельные версии досок и аксессуаров.',
        },
        {
          q: 'Какие доски лучше всего подходят для тренировок клуба?',
          a: 'Стабильные, долговечные доски с учётом уровня членов: широкие начальные модели для обучения и туринговые модели для подготовки в походах.',
        },
        {
          q: 'Предоставляете ли вы клубам парковые цены?',
          a: 'Да — объёмные цены действуют для парков клубов, а также мы предоставляем единую точку контакта по повторным заказам, запчастям и обслуживанию.',
        },
        {
          q: 'Можно ли отремонтировать или заменить повреждённые доски?',
          a: 'Мы поставляем запасные части, инструкции по ремонту и поддержку повторных заказов, чтобы парк оставался единообразным.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Обсудите SUP-проект вашего клуба',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP-программа для школ',
      metaTitle: 'SUP-оснащение для школ | Индивидуальные учебные гребные доски',
      metaDescription:
        'Получите безопасные и надёжные SUP-решения для школ, лагерей и организаций с индивидуальной производственной поддержкой iSupfactory.',
      kicker: 'SUP-программа для школ',
      serviceType: 'SUP-оснащение для школ и программ',
      answer:
        'Школам и учебным программам мы поставляем стабильные, дружелюбные к начинающим доски с печатным руководством по безопасности, мягкими веслами и защитными аксессуарами, рассчитанные на размер класса и ваши условия хранения. Стандартная партия — 90–100+ шт на 150 м рулона, пилотные партии — от 20–50 шт; сроки поставки учитывают цикл закупок школы.',
      h1: 'Безопасные и надёжные SUP-решения для школ и программ',
      intro: [
        'Школы занимаются гребным спортом по-разному: большие группы, разный уровень, строгие требования безопасности и учебные бюджеты. Наша школьная программа предлагает стабильные, подходящие новичкам доски, комплекты под размер группы и консультации с точки зрения инструктора.',
        'Партийные заказы и поддержка повторных заказов сохраняют оснащение пригодным год за годом для новых ученических групп.',
      ],
      scenario: {
        title: 'Вы обучаете учеников гребному спорту',
        body: 'Группы большие, а уровень разный. Вам нужны стабильные и безопасные доски для первого выхода на воду, объёмы, соответствующие размеру групп, и программа оснащения, укладывающаяся в бюджет и цикл закупок школы.',
      },
      pairs: [
        {
          problem: 'Ученикам нужна максимальная стабильность на воде.',
          solution: 'Широкие начальные доски большого объёма и доски на несколько человек, прощающие новичку ошибки.',
        },
        {
          problem: 'Размер групп требует единообразного оснащения в одном масштабе.',
          solution: 'Программные цены в зависимости от количества групп, при этом качество одинаково на каждой доске.',
        },
        {
          problem: 'Инструкторы отвечают за безопасность минимальными средствами.',
          solution: 'Доски поставляются с понятным руководством по эксплуатации, а мы консультируем по объёмам и организации занятий в вашем регионе.',
        },
        {
          problem: 'Оснащение должно выдержать несколько ученических групп.',
          solution: 'Усиленная конструкция, а также запасные части и поддержка повторных заказов на весь срок программы.',
        },
      ],
      steps: [
        { title: 'Расскажите о программе', body: 'Размер групп, водная зона, количество инструкторов и бюджетный цикл.' },
        { title: 'Соберите комплект', body: 'Типы досок и объёмы выбираются под задачи обучения, а не на глаз.' },
        { title: 'Утвердите образец', body: 'Проверьте стабильность, конструкцию и отделку на физической доске.' },
        { title: 'Поставьте и обновляйте', body: 'Партийные заказы, запасные части и повторные заказы для новых ученических групп.' },
      ],
      caseStudy: {
        title: 'Школьная программа активного отдыха на воде',
        body: 'Школа ввела гребный спорт как факультативный предмет с 15 начальными досками и досками на несколько человек для первых занятий. Инструкторы отметили более быстрый прогресс на первом уроке благодаря стабильным платформам, а на следующий год программа обновила оснащение подходящим повторным заказом.',
        tags: ['Начальный парк', 'Запуск программы', 'Повторные заказы'],
      },
      faqs: [
        {
          q: 'Какое SUP-оснащение подходит для школ?',
          a: 'Выбор SUP-оснащения зависит от возраста пользователей, условий эксплуатации и требований программы: широкие стабильные доски — устоявшийся выбор для обучения.',
        },
        {
          q: 'Могут ли школы кастомизировать SUP-оснащение?',
          a: 'Да. Школы могут кастомизировать графику, цвета и комплекты оснащения в соответствии со своей программой.',
        },
        {
          q: 'Какие доски лучше всего подходят для обучения гребному спорту в школе?',
          a: 'Широкие стабильные начальные доски и доски на несколько человек: их объём делает их прощающими к новичку и стабильными для нескольких гребцов.',
        },
        {
          q: 'Могут ли объёмы соответствовать размеру наших групп?',
          a: 'Да — программные цены строятся исходя из количества групп, а объём мы рекомендуем с учётом вашего региона и сезона.',
        },
        {
          q: 'Работаете ли вы с планами закупок школ?',
          a: 'Да. Мы планируем сроки поставки образцов и серии под бюджетный и сезонный цикл школы.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Обсудите SUP-программу вашей школы',
    },
  ],
  cs: [
    {
      slug: 'custom-sup',
      navLabel: 'Individuální SUP desky',
      metaTitle: 'Vývoj individuálních SUP desek | Výroba desek na zakázku',
      metaDescription:
        'Vyvinuite individuální SUP produkty s iSupfactory. Podporujeme požadavky na produkt, úpravy, prototypy a výrobu pro firmy i organizace.',
      kicker: 'Výrobce individuálních SUP desek',
      serviceType: 'Vývoj individuálních SUP produktů',
      answer:
        'Vyrábíme individuální nafukovací SUP desky, pevné desky i příslušenství podle vašich požadavků — tvaru, grafiky, materiálů a balení — od návrhu přes vzorek až po sériovou výrobu. Individuální projekty začínají na 90–100+ ks na 150 m roli (standardní objem); vzorky odesíláme za 7–12 dní a výroba trvá 25–35 dní po potvrzení objednávky a zálohy.',
      h1: 'Individuální SUP produkty postavené kolem vašich požadavků',
      intro: [
        'Potřebujete paddle desky postavené podle vaší specifikace — tvar, grafika, materiály, balení — bez toho, abyste museli udržovat vlastní továrnu. Jsme výrobním partnerem, který přijme vaše požadavky a vrátí hotový produkt.',
        'Každý projekt vede vlastní specialista, který vede návrh, vzorky, výrobu a expedici, takže vždy víte, v jakém stavu je vaše objednávka.',
      ],
      scenario: {
        title: 'Potřebujete desky postavené podle svých požadavků',
        body: 'Požadavek na produkt, ne položka z katalogu. Váš tvar, vaše grafika, vaše úroveň kvality, vaše balení. Navrhujeme, vyrobíme vzorek a vyrobíme produkt na osvědčených platformách flexibilně, a to už od první malé dávky.',
      },
      pairs: [
        {
          problem: 'Tovární katalogy nabízejí jen skladové konstrukce, které nelze změnit.',
          solution: 'Vyrábíme desky podle vašeho tvaru, grafiky a specifikace — od prvního vzorku až po celou sérii.',
        },
        {
          problem: 'Velké minimální objednávky svazují oběžný kapitál dřív, než se potvrdí trh.',
          solution: 'Individuální výroba začíná na 90–100+ ks na jednu formu, zatímco pilotní dávky na stávajících platformách na 20–50 ks — první dávky tedy zůstávají malé a cena za kus rozumná.',
        },
        {
          problem: 'Nemáte vlastní projektový ani produktový tým.',
          solution: 'Náš interní projektový a vývojový tým přemění nápad, náčrt nebo referenční desku na výkresy připravené k výrobě.',
        },
        {
          problem: 'Neznámá kvalita továrny a pomalá komunikace.',
          solution: 'Specialista na projekt zodpovídá za vzorky, etapy kontroly kvality a dodací lhůty od začátku do konce — jedno kontaktní místo a přehledné aktualizace.',
        },
      ],
      steps: [
        { title: 'Pošlete nám svůj projekt', body: 'Popište požadavky nebo sdílejte výkresy a referenční obrázky.' },
        { title: 'Návrh a vzorek', body: 'Vypracujeme výkresy a odešleme fyzický vzorek za 7–12 dní.' },
        { title: 'Schválení a výroba', body: 'Po schválení trvá výroba 25–35 dní a kontrola kvality probíhá v několika etapách.' },
        { title: 'Dodání a opakované objednávky', body: 'Export do jakékoli země s profesionálním balením a podpora opakovaných objednávek při neměnné kvalitě.' },
      ],
      caseStudy: {
        title: 'Rozšíření sortimentu značky outdoorových aktivit',
        body: 'Značka outdoorových aktivit vstoupila na trh paddle sportu touringovou deskou pod vlastní značkou. Vyvinuli jsme desku podle původního náčrtu, schválení vzorku trvalo 15 dní a první sérii jsme vyrobili za 25–35 dní.',
        tags: ['Vývoj desky', 'Značková grafika', 'První série'],
      },
      faqs: [
        {
          q: 'Můžete vyvinout SUP produkt podle mého nápadu?',
          a: 'Ano. Pomůžeme vám posoudit požadavky a vyvinout řešení připravené k výrobě — od konceptu a výkresů až po fyzický vzorek.',
        },
        {
          q: 'Mohu si přizpůsobit grafiku a barvy SUP?',
          a: 'Ano. Individuální grafiku, barvy a prvky značky lze navrhnout podle požadavků vašeho projektu.',
        },
        {
          q: 'Jaké je minimální množství objednávky (MOQ) individuálních SUP desek?',
          a: 'Individuální výroba začíná na 90–100+ ks na jednu formu a pilotní dávky na stávajících platformách na 20–50 ks. Větší objemy dávají lepší cenu za kus a při opakovaných objednávkách se vaše nástroje a formy zachovávají.',
        },
        {
          q: 'Co lze na desce přizpůsobit?',
          a: 'Tvar a rozměry, konstrukci a materiály, grafiku a logo, rozřez podložky EVA, příslušenství (veslo, pumpička, taška) a balení.',
        },
        {
          q: 'Dodáváte vzorky před sériovou výrobou?',
          a: 'Ano — fyzický vzorek se vyrobí a schválí před jakoukoli sérií. Doba výroby vzorku bývá 7–12 dní.',
        },
        {
          q: 'Můžete to udělat jen z mých značkových materiálů, bez vlastního týmu designérů?',
          a: 'Ano. Náš designérský tým vypracuje grafiku připravenou k výrobě na základě vašeho loga, firemních barev nebo předběžného nápadu.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Proberte projekt individuálních SUP desek',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'SUP pod vlastní značkou',
      metaTitle: 'Výroba SUP pod vlastní značkou | Individuální výroba SUP',
      metaDescription:
        'iSupfactory podporuje výrobu SUP pod vlastní značkou pro zavedené značky a pomáhá vyvinout individuální SUP produkty — od specifikace po výrobu.',
      kicker: 'SUP pod vlastní značkou',
      serviceType: 'Výroba SUP pod vlastní značkou',
      answer:
        'Výroba pod vlastní značkou přenese vaši značku na osvědčené SUP platformy připravené k výrobě bez nových nástrojů. Vyberte základní model, upravte logo, barvy, balení a příslušenství a objednejte 90–100+ ks na 150 m roli (standardní objem). Je to nejrychlejší a nejnáročnější způsob, jak vstoupit na trh; vzorky 7–12 dní, výroba 25–35 dní od objednávky.',
      h1: 'Výrobní podpora pro SUP pod vlastní značkou',
      intro: [
        'Výroba pod vlastní značkou vám umožní prodávat sérii paddle desek pod vlastním jménem, aniž byste investovali do nástrojů a výroby. Vaše logo, barvy a balení se nanesou na platformy s potvrzenou kvalitou a objemy rostou spolu s poptávkou.',
        'Produktovou část přebíráme my, abyste se mohli soustředit na značku: návrh, balení a řízení opakovaných objednávek vedeme my.',
      ],
      scenario: {
        title: 'Máte značku — a potřebujete pod ní produkt',
        body: 'Identita značky bez hotového produktového sortimentu. Chcete prodávat paddle desky pod vlastním jménem v objemu odpovídajícím vaší fázi — od první ověřovací dávky po opakované dodávky.',
      },
      pairs: [
        {
          problem: 'Branding je jen nálepka: produkt stále vypadá jako generický.',
          solution: 'Úplná integrace značky: grafika na desce, logo, rozřez podložky EVA, značkové veslo, pumpička, taška a balení.',
        },
        {
          problem: 'První objednávky vás nutí nakoupit stovky kusů, které nemusíte prodat.',
          solution: 'Začněte pilotní dávkou 20–50 ks na standardním modelu a poté se rozšiřujte na sérii 90–100+ ks — trh potvrďte před velkými dávkami.',
        },
        {
          problem: 'Vývoj designu a balení se jeví jako nedosažitelný úkol.',
          solution: 'Náš designérský tým přemění značkové materiály na soubory desky a balení připravené k výrobě.',
        },
        {
          problem: 'Opakované objednávky se liší kvalitou nebo dostupností.',
          solution: 'Nástroje a formy zůstávají u vás a opakované objednávky jdou na stejných potvrzených platformách s neměnnou kvalitou.',
        },
      ],
      steps: [
        { title: 'Předejte svou značku', body: 'Pošlete nám logo, barvy a existující značkové materiály.' },
        { title: 'Vyvineme grafiku', body: 'Navrhneme grafiku desky, rozřez EVA a balení kolem vaší značky.' },
        { title: 'Schválte vzorek', body: 'Fyzický vzorek potvrdí barvy, povrch a balení.' },
        { title: 'Vyrobte a odešlete', body: 'Výroba běží ve vašem objemu a kontrola kvality i export probíhají od začátku do konce.' },
      ],
      caseStudy: {
        title: 'Nová značka, první výrobní objednávka',
        body: 'Obchod se sportovním zbožím vydal vlastní sérii paddle desek na základě samotného loga. Vyvinuli jsme celou desku i balení, vyrobili první dávku 50 ks k testu trhu a během jedné sezóny jsme se rozšířili na plnou výrobní objednávku.',
        tags: ['Vývoj značky', 'Design balení', 'Škálování výroby'],
      },
      faqs: [
        {
          q: 'Co je výroba SUP pod vlastní značkou?',
          a: 'Výroba SUP pod vlastní značkou umožňuje firmám prodávat SUP produkty pod svou značkou s individuálními specifikacemi a výrobní podporou.',
        },
        {
          q: 'Můžou zavedené značky uvádět nové SUP produkty?',
          a: 'Ano. iSupfactory podporuje značky, které chtějí rozšířit sortiment o SUP produkty: produktovou řadu, přesné přizpůsobení specifikací, individuální grafiku a výrobu.',
        },
        {
          q: 'Co zahrnuje program pod vlastní značkou?',
          a: 'Vaši značku přímo na desce — grafika, logo, podložka EVA — a volitelně značkové veslo, pumpička, taška a balení: produkt připravený k prodeji pod vaším jménem.',
        },
        {
          q: 'Lze design měnit mezi objednávkami?',
          a: 'Ano. Jakmile jsou značkové materiály připravené k výrobě, lze při opakovaných objednávkách grafiku, barvy nebo balení kdykoli aktualizovat.',
        },
        {
          q: 'Máme jen logo. Stejně pomůžete?',
          a: 'Ano. Náš designérský tým vypracuje kompletní sadu materiálů desky a balení na základě vašeho loga a firemních barev.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Proberte projekt SUP pod vlastní značkou',
    },
    {
      slug: 'resort-sup',
      navLabel: 'SUP pro resorty',
      metaTitle: 'Individuální SUP vybavení pro resorty | Značkové desky',
      metaDescription:
        'Vytvořte individuální SUP vybavení pro resorty a hotely se značkovými deskami, příslušenstvím a výrobní podporou iSupfactory.',
      kicker: 'SUP pro resorty',
      serviceType: 'SUP vybavení pro resorty a hotely',
      answer:
        'Dodáváme značkové nafukovací SUP desky resortům a hotelům pro každodenní provoz hosty: vysokotlakové drop-stitch konstrukce, zesílené švy a postupné minimální objednávky od 20–50 pilotních kusů po 90–100+ ks na dávku pro flotu. Na deskách bude vaše logo a vaše barvy a poradíme vám s uskladněním, údržbou a programy opakovaných objednávek.',
      h1: 'Řešení individuálního SUP vybavení pro resorty a hotely',
      intro: [
        'Paddle floty resortů musí zvládnout každodenní provoz hosty, snadno se skladují mezi sezónami a nesou vaši značku. Vyrábíme odolné desky vhodné pro hosty v vašich barvách a dodávací program floty přizpůsobíme vašemu provozu.',
        'Objemy doporučujeme na základě modelu použití, ne od boku — a programy opakovaných objednávek udržují flotu čerstvou sezónu za sezónou.',
      ],
      scenario: {
        title: 'Nabízíte hostům outdoorové aktivity na vodě',
        body: 'Hosté čekají nezapomenutelný zážitek na vodě a vybavení reprezentuje váš objekt. Potřebujete desky, které vydrží každodenní pronájem, snadno se skladují a jsou značkové, aby ladily se stylem resortu.',
      },
      pairs: [
        {
          problem: 'Floty pro hosty se rychle opotřebovávají při každodenním pronájmu.',
          solution: 'Pronajímací konstrukce se zesílenou hranou a UV odolnými materiály, dimenzovaná na opakované cykly provozu.',
        },
        {
          problem: 'Místo pro uskladnění mezi sezónami je omezené.',
          solution: 'Nafukovací řešení snadno skladovatelná: po skončení sezóny se celá flota složí do jedné skříňě.',
        },
        {
          problem: 'Vybavení vypadá genericky a nereprezentuje váš objekt.',
          solution: 'Grafika po celé desce, loga a značkové EVA podložky v barvách resortu včetně značkového příslušenství.',
        },
        {
          problem: 'Výměna a obnova floty se nijak nesoznačují.',
          solution: 'Program opakovaných objednávek floty s neměnnou kvalitou, podpora náhradních dílů a upřímné doporučení ohledně objemů.',
        },
      ],
      steps: [
        { title: 'Popište svůj provoz', body: 'Počet hostů, pláž, skladování a délka sezóny.' },
        { title: 'Získejte plán floty', body: 'Doporučíme typy desek a objemy na základě modelu použití.' },
        { title: 'Schválte značkový vzorek', body: 'Barvy a logo se potvrzují na fyzické desce.' },
        { title: 'Přijměte a podporujte', body: 'Dodání, náhradní díly a program opakovaných objednávek pro budoucí sezóny.' },
      ],
      caseStudy: {
        title: 'Značková flota pro hosty v přímořském resortu',
        body: 'Přímořský resort vybavil plážový program 40 značkovými nafukovacími deskami v barvách resortu včetně značkových vesel a pumpiček. Desky se mezi sezónami skladují v jedné skříňce a flota byla po druhé sezóně obnovena s neměnnou kvalitou.',
        tags: ['Značková flota pro hosty', 'Uskladnění nafukovacích desek', 'Sezónní obnova'],
      },
      faqs: [
        {
          q: 'Mohou resorty přizpůsobit SUP vybavení svým logem?',
          a: 'Ano. Resorty mohou přizpůsobit grafiku, barvy a příslušenství podle požadavků projektu — až po úplné značkové provedení v barevné paletě objektu.',
        },
        {
          q: 'Dodáte několik kusů pro provoz resortu?',
          a: 'Ano. Výrobní řešení lze vyvinout podle potřeb floty — od úvodní dávky po sezónní programy obnovy.',
        },
        {
          q: 'Kolik desek resort potřebuje?',
          a: 'Většina resortů začíná s 20–50 deskami a podle poptávky se rozšiřuje. Objem doporučujeme na základě počtu hostů a délky pláže, ne od boku.',
        },
        {
          q: 'Jsou nafukovací desky pro provoz v resortu vhodné?',
          a: 'Ano. Současné nafukovací SUP desky jsou mimořádně trvanlivé a výrazně pohodlnější pro skladování a převoz — populární volba pro resorty s omezeným místem.',
        },
        {
          q: 'Může flota nést naše logo a naše barvy?',
          a: 'Ano — grafika po celé desce, tisk loga, značkové EVA a značkové příslušenství jsou plně součástí programu pro resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Vyžádejte si SUP řešení pro váš resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Individuální týmové desky',
      metaTitle: 'Individuální SUP vybavení pro kluby a týmy',
      metaDescription:
        'iSupfactory dodává individuální SUP řešení pro kluby, týmy a akce včetně grafiky, specifikací a výrobní podpory.',
      kicker: 'Individuální týmové desky',
      serviceType: 'SUP vybavení pro kluby a týmy',
      answer:
        'Kluby a týmy dostávají odolné jednotné floty ve svých barvách: umístění loga, individuální délky vesel a sady příslušenství na osvědčené specifikaci desky, takže opravy a náhradní díly zůstávají jednoduché i při opakovaných objednávkách. Minimální objednávka začíná na 90–100+ ks (standardní objem); pro testovací spuštění jsou dostupné pilotní dávky 20–50 ks.',
      h1: 'Individuální SUP vybavení pro kluby a týmy',
      intro: [
        'Paddle kluby potřebují desky, které vydrží každodenní trénink, vypadají jako tým a zůstávají jednotné od objednávky k objednávce. Vyrábíme individuální týmové desky s názvem vašeho klubu a vašimi barvami za flotové ceny.',
        'Klubové programy zahrnují i praktickou část: náhradní díly, návody k opravám a podporu opakovaných objednávek s neměnnou kvalitou.',
      ],
      scenario: {
        title: 'Klub trénuje a skládá týmy',
        body: 'Desky jsou v každodenním používání členů klubu a reprezentují klub na akcích a závodech. Potřebujete odolné značkové vybavení, aniž byste se dostali do vlastních vztahů s továrnami.',
      },
      pairs: [
        {
          problem: 'Tréninkové desky se rychle opotřebovávají při intenzivním používání.',
          solution: 'Zesílená konstrukce pro každodenní profesionální použití plus návody k opravám a podpora náhradních dílů.',
        },
        {
          problem: 'Floty působí nejednotně a bez značkového provedení.',
          solution: 'Název klubu, barvy a logo se tisknou na každou desku, takže týmová flota vypadá jednotně.',
        },
        {
          problem: 'Růst floty znamená hledat vhodné skladiště.',
          solution: 'Opakované objednávky jdou na stejných potvrzených platformách, takže nové desky odpovídají starým.',
        },
        {
          problem: 'Rozpočet floty je omezený.',
          solution: 'Flotové ceny a jediné kontaktní místo pro opakované objednávky, náhradní díly a údržbu.',
        },
      ],
      steps: [
        { title: 'Představte klub', body: 'Počet členů, typy tréninku a současné vybavení.' },
        { title: 'Vyberte typy desek', body: 'Tréninkové, začátečnické a týmové desky podle vašeho programu.' },
        { title: 'Přidejte značku klubu', body: 'Název, barvy a logo na desce a příslušenství.' },
        { title: 'Objednejte a flotu rozšiřujte', body: 'Dodání floty, náhradní díly a jednotné opakované objednávky.' },
      ],
      caseStudy: {
        title: 'Obnova klubové floty',
        body: 'Paddle klub obnovil značku a nahradil flotu 25 značkovými tréninkovými deskami včetně náhradních dílů. Členové trénují na jednotném vybavení a v další sezóně klub flotu rozšířil identickou opakovanou objednávkou.',
        tags: ['Značkování klubu', 'Obnova floty', 'Podpora náhradními díly'],
      },
      faqs: [
        {
          q: 'Mohou paddle kluby přizpůsobit týmové desky?',
          a: 'Ano. Kluby mohou přizpůsobit grafiku, barvy a výbavu: název klubu, barvy a logo na každé desce.',
        },
        {
          q: 'Můžete podpořit výrobu pro konkrétní akci?',
          a: 'Ano. Výrobní plán lze přizpůsobit požadavkům akce včetně samostatných verzí desek a příslušenství.',
        },
        {
          q: 'Jaké desky se nejlépe hodí pro klubový trénink?',
          a: 'Stabilní a odolné desky odpovídající úrovni členů: široké začátečnické modely pro výuku a touringové modely pro přípravu na výlety.',
        },
        {
          q: 'Poskytujete klubům flotové ceny?',
          a: 'Ano — objemové ceny platí pro klubové floty a zároveň poskytujeme jedno kontaktní místo pro opakované objednávky, náhradní díly a údržbu.',
        },
        {
          q: 'Dají se poškozené desky opravit nebo vyměnit?',
          a: 'Dodáváme náhradní díly, návody k opravám a podporu opakovaných objednávek, aby flota zůstala jednotná.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Proberte SUP projekt vašeho klubu',
    },
    {
      slug: 'school-sup',
      navLabel: 'SUP program pro školy',
      metaTitle: 'SUP vybavení pro školy | Individuální výcvikové paddle desky',
      metaDescription:
        'Získejte bezpečná a spolehlivá SUP řešení pro školy, tábory a organizace s individuální výrobní podporou iSupfactory.',
      kicker: 'SUP program pro školy',
      serviceType: 'SUP vybavení pro školy a programy',
      answer:
        'Školám a výcvikovým programům dodáváme stabilní, začátečníkům přátelské desky s vytištěným bezpečnostním návodem, měkkými vesly a ochranným příslušenstvím, dimenzované na velikost třídy a vaše podmínky skladování. Standardní dávka je 90–100+ ks na 150 m roli, pilotní dávky od 20–50 ks; dodací lhůty zohledňují nákupní cyklus školy.',
      h1: 'Bezpečná a spolehlivá SUP řešení pro školy a programy',
      intro: [
        'Školy se paddle sportu věnují různě: velké skupiny, různá úroveň, přísné bezpečnostní požadavky a omezené vzdělávací rozpočty. Náš školní program nabízí stabilní desky vhodné pro začátečníky, sady pro velikost skupiny a konzultace z pohledu instruktora.',
        'Dávkové objednávky a podpora opakovaných objednávek udržují vybavení použitelné rok za rokem pro nové žákovské skupiny.',
      ],
      scenario: {
        title: 'Učíte žáky paddle sportu',
        body: 'Skupiny jsou velké a úroveň je různá. Potřebujete stabilní a bezpečné desky pro první výjezd na vodu, objemy odpovídající velikosti skupin a vybavení, které se vejde do rozpočtu a nákupního cyklu školy.',
      },
      pairs: [
        {
          problem: 'Žáci potřebují maximální stabilitu na vodě.',
          solution: 'Široké začátečnické desky s velkým objemem a víceosobové desky, které začátečníkovi odpouštějí chyby.',
        },
        {
          problem: 'Velikost skupin vyžaduje jednotné vybavení v jednom měřítku.',
          solution: 'Programové ceny podle počtu skupin při stejné kvalitě každé desky.',
        },
        {
          problem: 'Instruktoři odpovídají za bezpečnost s minimálními prostředky.',
          solution: 'Desky dodáváme s přehledným návodem k použití a poradíme vám s objemy a organizací výcviku ve vašem regionu.',
        },
        {
          problem: 'Vybavení musí vydržet několik žákovských skupin.',
          solution: 'Zesílená konstrukce plus náhradní díly a podpora opakovaných objednávek po celou dobu programu.',
        },
      ],
      steps: [
        { title: 'Představte program', body: 'Velikost skupin, vodní plocha, počet instruktorů a rozpočtový cyklus.' },
        { title: 'Sestavte sadu', body: 'Typy desek a objemy se volí podle výcvikových úkolů, ne od boku.' },
        { title: 'Schválte vzorek', body: 'Na fyzické desce ověřte stabilitu, konstrukci a povrch.' },
        { title: 'Dodávejte a obnovujte', body: 'Dávkové objednávky, náhradní díly a opakované objednávky pro nové žákovské skupiny.' },
      ],
      caseStudy: {
        title: 'Školní program outdoorových aktivit na vodě',
        body: 'Škola zavedla paddle sport jako volitelný předmět s 15 začátečnickými deskami a víceosobovými deskami pro první hodiny. Instruktoři si všimli rychlejšího posunu už na první lekci díky stabilním platformám a následující rok program vybavení obnovil vhodnou opakovanou objednávkou.',
        tags: ['Začátečnická flota', 'Spuštění programu', 'Opakované objednávky'],
      },
      faqs: [
        {
          q: 'Jaké SUP vybavení je vhodné pro školy?',
          a: 'Volba SUP vybavení závisí na věku uživatelů, podmínkách použití a požadavcích programu: široké stabilní desky jsou osvědčenou volbou pro výuku.',
        },
        {
          q: 'Mohou školy přizpůsobit SUP vybavení?',
          a: 'Ano. Školy mohou přizpůsobit grafiku, barvy a sady vybavení podle svého programu.',
        },
        {
          q: 'Jaké desky se nejlépe hodí pro výuku paddle sportu ve škole?',
          a: 'Široké stabilní začátečnické desky a víceosobové desky: jejich objem je odpouští začátečníkovi chyby a stabilní pro více paddleářů.',
        },
        {
          q: 'Mohou objemy odpovídat velikosti našich skupin?',
          a: 'Ano — programové ceny se stanoví podle počtu skupin a objem doporučujeme s ohledem na váš region a sezónu.',
        },
        {
          q: 'Pracujete s nákupními plány škol?',
          a: 'Ano. Termíny dodání vzorků i série plánujeme podle rozpočtového a sezónního cyklu školy.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Proberte SUP program vaší školy',
    },
  ],
  tr: [
    {
      slug: 'custom-sup',
      navLabel: 'Özel SUP Üretimi',
      metaTitle: 'Özel SUP Geliştirme | Özelleştirilmiş Kürek Tahtası Çözümleri',
      metaDescription:
        'iSupfactory ile özel SUP ürünlerinizi geliştirin. İşletmeler ve kurumlar için ürün gereksinimlerini, özelleştirmeyi, prototipleri ve üretimi destekliyoruz.',
      kicker: 'Özel SUP Üreticisi',
      serviceType: 'Özel SUP Ürün Geliştirme',
      answer:
        'Özel şişirilebilir SUP tahtalarını, sert tahtaları ve aksesuarları gereksiniminize göre geliştiriyoruz — şekil, grafik, malzeme ve ambalajdan tasarıma, numune üretimine ve seri üretime kadar. Özel projeler 150 m rulo başına 90–100+ adetten (hacim) başlar; numuneler 7–12 günde gönderilir ve üretim, sipariş ile depozitonun onaylanmasından sonra 25–35 gün sürer.',
      h1: 'Gereksiniminize Göre Üretilmiş Özel SUP Ürünleri',
      intro: [
        'Kendi şartnameinize göre üretilmiş kürek tahtalarına ihtiyacınız var — şekil, grafik, malzeme, ambalaj — ve bunun için kendi fabrikanızı işletmek istemiyorsunuz. Gereksiniminizi alıp teslim edilebilir bir ürünle geri dönen üretim ortağıyız.',
        'Her proje, tasarımı, numuneleri, üretimi ve sevkiyatı yöneten ayrı bir uzman tarafından yürütülür; böylece siparişinizin hangi aşamada olduğunu her zaman bilirsiniz.',
      ],
      scenario: {
        title: 'Tahtaların kendi şartnamenize göre üretilmesini istiyorsunuz',
        body: 'Katalogdan seçilen bir ürün değil, bir ürün gereksinimi. Sizin şekil tercihiniz, sizin grafikleriniz, sizin kalite seviyeniz, sizin ambalajınız. Kanıtlanmış platformlar üzerinde esnek bir şekilde tasarlar, numune üretir ve ürünü üretiriz; bu esneklik ilk küçük seriden itibaren geçerlidir.',
      },
      pairs: [
        {
          problem: 'Fabrika katalogları yalnızca değiştirilemeyen standart tasarımlar sunar.',
          solution: 'Şeklinizi, grafiklerinizi ve şartnamenizi uygulayarak özel tahtalar üretiyoruz — ilk numuneden tam seri üretime kadar.',
        },
        {
          problem: 'Büyük minimum siparişler, pazar doğrulanmadan stok yatırımına zorlar.',
          solution: 'Özel hacimli üretim tasarım başına 90–100+ adetten başlar; mevcut platformlarda pilot seriler ise 20–50 adetten başlar — böylece ilk seriler küçük kalırken birim fiyatlar adil seviyede korunur.',
        },
        {
          problem: 'Yanınızda tasarım veya mühendislik ekibi yok.',
          solution: 'Kendi tasarım ve mühendislik ekibimiz bir fikri, çizimi ya da referans tahtayı üretime hazır teknik çizimlere dönüştürür.',
        },
        {
          problem: 'Fabrika kalitesi bilinmiyor ve iletişim yavaş.',
          solution: 'Bir proje uzmanı numuneleri, kalite kontrol aşamalarını ve teslim tarihlerini baştan sona üstlenir — tek temas noktası ve şeffaf güncellemeler.',
        },
      ],
      steps: [
        { title: 'Projenizi iletin', body: 'Gereksinimlerinizi anlatın ya da çizim ve referans görseller paylaşın.' },
        { title: 'Tasarım ve numune', body: 'Çizimleri geliştirir ve 7–12 gün içinde fiziksel bir numune göndeririz.' },
        { title: 'Onay ve üretim', body: 'Onayınızdan sonra üretim 25–35 gün sürer ve kalite kontrolü çok noktalıdır.' },
        { title: 'Teslim ve tekrar sipariş', body: 'Profesyonel ambalajla dünya çapına ihracat ve tutarlı kaliteyle tekrar sipariş desteği.' },
      ],
      caseStudy: {
        title: 'Outdoor markasında ürün hattı genişletme',
        body: 'Bir outdoor ekipman markası, kendi markasıyla bir touring tahtasıyla kürek sporlarına adım attı. Tahtayı kaba bir çizimden geliştirdik, numune onayını 15 günde tamamladık ve ilk seri üretimi 25–35 günde gerçekleştirdik.',
        tags: ['Tahta geliştirme', 'Markalı grafik', 'İlk seri üretim'],
      },
      faqs: [
        {
          q: 'Fikrimden bir SUP ürünü geliştirebilir misiniz?',
          a: 'Evet. Gereksinimlerinizi değerlendirmenize ve üretime hazır bir çözüm geliştirmenize yardımcı oluruz — konsept ve çizimlerden fiziksel numuneye kadar.',
        },
        {
          q: 'SUP grafiklerini ve renklerini özelleştirebilir miyim?',
          a: 'Evet. Özel grafikler, renkler ve marka öğeleri proje gereksinimlerine göre geliştirilebilir.',
        },
        {
          q: 'Özel SUP üretiminde minimum sipariş miktarı nedir?',
          a: 'Özel hacimli üretim tasarım başına 90–100+ adetten başlar, mevcut platformlarda pilot seriler ise 20–50 adetten başlar. Daha yüksek miktarlar daha iyi birim fiyat sağlar ve tekrar siparişlerde kalıplarınız ile tasarımlarınız korunur.',
        },
        {
          q: 'Bir tahtada hangi unsurlar özelleştirilebilir?',
          a: 'Şekil ve ölçüler, yapı ve malzemeler, grafikler ve logo, EVA ped düzeni, aksesuarlar (kürek, pompa, çanta) ve ambalaj.',
        },
        {
          q: 'Üretimden önce numune sağlıyor musunuz?',
          a: 'Evet — herhangi bir seri üretimden önce fiziksel bir numune üretilir ve onaylanır. Numune süresi genellikle 7–12 gündür.',
        },
        {
          q: 'Kendi tasarım ekibim olmadan yalnızca marka varlıklarımı kullanabilir miyim?',
          a: 'Evet. Tasarım ekibimiz logo, marka renkleri veya kaba bir konseptten yola çıkarak üretime hazır çizimleri geliştirir.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Özel SUP Projenizi Görüşelim',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Özel Markalı Kürek Tahtaları',
      metaTitle: 'Özel Markalı SUP Üretimi | Özel Markalı SUP Üretimi',
      metaDescription:
        'iSupfactory, mevcut markalar için özel markalı SUP üretim desteği sağlar ve özelleştirilmiş SUP ürünlerinin şartnameden üretime kadar geliştirilmesine yardımcı olur.',
      kicker: 'Özel Markalı Kürek Tahtaları',
      serviceType: 'Özel Markalı SUP Üretimi',
      answer:
        'Özel marka üretim, yeni kalıp yatırımı olmadan markanızı kanıtlanmış, üretime hazır SUP platformlarına taşır. Bir temel model seçin, logonuzu, renklerinizi, ambalajınızı ve aksesuarlarınızı uygulayın ve 150 m rulo başına 90–100+ adetten (hacim) sipariş verin. Bu, pazara girmenin en hızlı ve en düşük riskli yoludur; numuneler 7–12 gün, üretim ise siparişten sonra 25–35 gün sürer.',
      h1: 'Markanız İçin Özel Markalı SUP Üretim Desteği',
      intro: [
        'Özel marka üretim, kalıplara veya bir fabrikaya yatırım yapmadan kendi markanız altında bir kürek tahtası hattı piyasaya sürmenizi sağlar. Logonuz, renkleriniz ve ambalajınız kalitesi doğrulanmış platformlara uygulanır; miktarlar taleple birlikte büyür.',
        'Ürün tarafını biz üstleniyoruz ki siz marka tarafına odaklanabilsiniz: tasarım, ambalaj ve tekrar sipariş yönetimi tarafımızca yürütülür.',
      ],
      scenario: {
        title: 'Markanız var — ve altında ürün gerekiyor',
        body: 'Stok ürün olmadan bir marka kimliği. Kendi adınızı taşıyan, satılabilir bir kürek tahtası hattı istiyorsunuz ve miktar aşamanıza uygun olmalı — ilk doğrulama partisinden tekrarlanan filolara kadar.',
      },
      pairs: [
        {
          problem: 'Marka yalnızca etikette kalıyor; ürün hala jenerik görünüyor.',
          solution: 'Eksiksiz marka entegrasyonu: tahta grafikleri, logo, EVA ped düzeni, markalı kürek, pompa, çanta ve ambalaj.',
        },
        {
          problem: 'İlk siparişler, satamayacağınız yüzlerce adet almaya zorluyor.',
          solution: 'Standart bir platformda 20–50 adetlik pilot partiyle başlayın, ardından 90–100+ adetlik standart hacimli seriye ölçekleyin — büyük partilerden önce pazarı doğrulayın.',
        },
        {
          problem: 'Tasarım ve ambalaj geliştirmek ulaşılmaz görünüyor.',
          solution: 'Marka varlıklarınız, tasarım ekibimiz tarafından üretime hazır tahta ve ambalaj çizimlerine dönüştürülür.',
        },
        {
          problem: 'Tekrar siparişlerde kalite veya bulunabilirlik kayıyor.',
          solution: 'Kalıplar ve tasarımlar sizin kalır, tekrar siparişler aynı doğrulanmış platformlarda tutarlı kaliteyle karşılanır.',
        },
      ],
      steps: [
        { title: 'Markanızı paylaşın', body: 'Logonuzu, renklerinizi ve mevcut marka varlıklarınızı gönderin.' },
        { title: 'Çizimleri geliştirin', body: 'Tahta grafiklerini, EVA düzenini ve ambalajı markanıza göre tasarlarız.' },
        { title: 'Numuneyi onaylayın', body: 'Fiziksel numune renkleri, yüzeyi ve ambalajı doğrular.' },
        { title: 'Üretin ve teslim edin', body: 'Üretim sizin miktarınıza göre yapılır, kalite kontrolü ve ihracat baştan sona yürütülür.' },
      ],
      caseStudy: {
        title: 'Yeni marka, ilk üretim siparişi',
        body: 'Bir spor perakendecisi yalnızca bir logoyla kendi kürek tahtası hattını piyasaya sürdü. Tahtanın ve ambalajın tamamını geliştirdik, pazar testi için ilk 50 adetlik partiyi ürettik ve bir sezon içinde tam üretim siparişine ölçekledik.',
        tags: ['Marka geliştirme', 'Ambalaj tasarımı', 'Ölçeklenen üretim'],
      },
      faqs: [
        {
          q: 'Özel markalı SUP üretimi nedir?',
          a: 'Özel markalı SUP üretimi, işletmelerin özelleştirilmiş şartnameler ve üretim desteğiyle kendi markaları altında SUP ürünleri satmasına imkan verir.',
        },
        {
          q: 'Mevcut markalar yeni SUP ürünleri geliştirebilir mi?',
          a: 'Evet. iSupfactory, ürün gamını SUP ürünleriyle genişletmek isteyen markaları destekler — ürün seçimi, şartname uyarlaması, özel grafikler ve üretim.',
        },
        {
          q: 'Özel markalı SUP programına neler dahildir?',
          a: 'Markanız doğrudan tahtanın üzerinde — grafikler, logo, EVA ped — artı isteğe bağlı markalı kürek, pompa, sırt çantası ve ambalaj: kendi adınızla satılabilir eksiksiz bir ürün.',
        },
        {
          q: 'Tasarım siparişler arasında değiştirilebilir mi?',
          a: 'Evet. Marka varlıkları üretime hazır hale geldikten sonra tekrar siparişlerde grafikler, renkler veya ambalaj istendiği zaman yenilenebilir.',
        },
        {
          q: 'Elimizde yalnızca bir logo var. Yine de yardımcı olur musunuz?',
          a: 'Evet. Tasarım ekibimiz, logonuz ve marka renklerinizden yola çıkarak tahtanın ve ambalajın eksiksiz çizimlerini geliştirir.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Özel Marka Projenizi Görüşelim',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Resort Kürek Tahtaları',
      metaTitle: 'Resortlar İçin Özel SUP Ekipmanı | Markalı Tahtalar',
      metaDescription:
        'iSupfactory desteğiyle markalı tahtalar, aksesuarlar ve üretim desteğiyle resortlar ve oteller için özelleştirilmiş SUP ekipmanı oluşturun.',
      kicker: 'Resort Kürek Tahtaları',
      serviceType: 'Resort ve Otel SUP Ekipmanı',
      answer:
        'Resortlar ve oteller için markalı, günlük misafir kullanımına uygun şişirilebilir SUP tahtaları tedarik ediyoruz: yüksek basınçlı drop-stitch yapı, takviyeli dikişler ve 20–50 pilot adetten 90–100+ adede kadar uzanan kademeli minimum sipariş miktarları. Tahtalarda logonuz ve renkleriniz yer alır; depolama, bakım ve tekrar sipariş programları konusunda yönlendirme sağlar.',
      h1: 'Resortlar ve Oteller İçin Özel SUP Ekipmanı Çözümleri',
      intro: [
        'Resort kürek tahtası filoları günlük misafir kullanımına dayanmalı, sezonlar arasında kolay saklanmalı ve markanızı taşımalıdır. Dayanıklı, misafir dostu tahtaları renklerinizde üretir ve filo programını işletmenize göre kurarız.',
        'Miktarları tahmine değil, kullanım modeline göre öneririz — tekrar sipariş programları ise filoyu sezon sezon taze tutar.',
      ],
      scenario: {
        title: 'Misafirleriniz için su etkinlikleri düzenliyorsunuz',
        body: 'Misafirler hatırlanacak bir su deneyimi bekler ve ekipman tesisinizi temsil eder. Günlük kiralamaya dayanacak kadar dayanıklı, kolayca saklanabilen ve resortun tarzıyla uyumlu markalı tahtalara ihtiyacınız var.',
      },
      pairs: [
        {
          problem: 'Misafir filoları günlük kiralamada hızla yıpranıyor.',
          solution: 'Takviyeli kenarlar ve UV dayanımlı malzemelerle, tekrarlanan seanslara dayanacak kiralama sınıfı yapı.',
        },
        {
          problem: 'Sezon dışında depolama alanı sınırlı.',
          solution: 'Sezon sonunda tüm filoyu tek bir dolaba sığdıran, kolayca saklanabilen şişirilebilir seçenekler.',
        },
        {
          problem: 'Ekipman jenerik görünüyor, tesisinizi yansıtmıyor.',
          solution: 'Resort renklerinizde tüm tahta grafikleri, logolar ve EVA uygulaması — markalı aksesuarlar dahil.',
        },
        {
          problem: 'Filo değişimi ve yenilemesi koordine edilmiyor.',
          solution: 'Tutarlı kalite, yedek parça desteği ve dürüst miktar yönlendirmesi sunan filo tekrar sipariş programı.',
        },
      ],
      steps: [
        { title: 'İşletmenizi anlatın', body: 'Misafir sayısı, kıyı yapısı, depolama ve sezon uzunluğu.' },
        { title: 'Filo planı alın', body: 'Kullanım modeline göre tahta tiplerini ve miktarları öneririz.' },
        { title: 'Markalı numuneyi onaylayın', body: 'Renkleriniz ve logonuz fiziksel bir tahtada doğrulanır.' },
        { title: 'Teslim alın ve bakım yapın', body: 'Teslimat, yedek parçalar ve gelecek sezonlar için tekrar sipariş programı.' },
      ],
      caseStudy: {
        title: 'Kıyı resortunda misafir filosu',
        body: 'Bir kıyı resortu, plaj programını resort renklerinde 40 markalı şişirilebilir tahta ile donattı; buna markalı kürekler ve pompalar da dahildi. Tahtalar sezon dışında tek dolapta saklanıyor ve filo ikinci sezonun ardından tutarlı kaliteyle yenilendi.',
        tags: ['Markalı misafir filosu', 'Şişirilebilir depolama', 'Sezonluk yenileme'],
      },
      faqs: [
        {
          q: 'Resortlar SUP ekipmanını logolarıyla özelleştirebilir mi?',
          a: 'Evet. Resortlar proje gereksinimlerine göre grafikleri, renkleri ve aksesuarları özelleştirebilir — tesis renklerinde eksiksiz marka uygulaması dahil.',
        },
        {
          q: 'Resort operasyonları için birden fazla SUP adedi sağlayabilir misiniz?',
          a: 'Evet. Üretim çözümleri filo gereksinimlerine göre geliştirilebilir; başlangıç filosundan sezonluk yenileme programlarına kadar.',
        },
        {
          q: 'Bir resortun kaç tahtaya ihtiyacı var?',
          a: 'Çoğu resort 20–50 tahtayla başlar ve talebe göre büyür. Miktarları tahmin etmek yerine misafir sayınıza ve kıyı yapınıza göre öneririz.',
        },
        {
          q: 'Şişirilebilir tahtalar resort kullanımı için uygun mu?',
          a: 'Evet. Modern şişirilebilir SUP tahtaları son derece dayanıklıdır ve saklamak ile taşımak çok daha kolaydır — depolama alanı sınırlı resortlar için popüler tercihtir.',
        },
        {
          q: 'Filo logomuzu ve renklerimizi taşıyabilir mi?',
          a: 'Evet — tüm tahta grafikleri, logo baskısı, EVA uygulaması ve markalı aksesuarlar resort programının tamamıdır.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Resortunuz İçin SUP Çözümü Talep Edin',
    },
    {
      slug: 'club-sup',
      navLabel: 'Özel SUP Takım Tahtaları',
      metaTitle: 'Kulüpler ve Takımlar İçin Özel SUP Ekipmanı',
      metaDescription:
        'iSupfactory, kulüpler, takımlar ve etkinlikler için grafikler, şartnameler ve üretim desteği dahil özelleştirilmiş SUP ekipmanı çözümleri sağlar.',
      kicker: 'Özel SUP Takım Tahtaları',
      serviceType: 'Kulüp ve Takım SUP Ekipmanı',
      answer:
        'Kulüpler ve takımlar kendi renklerinde dayanıklı, tutarlı filolar elde eder: logo yerleşimi, özel kürek boyları ve tek bir standart tahta şartnamesi üzerinde aksesuar setleri. Böylece onarımlar ve yedek parçalar, tekrar siparişler boyunca basit kalır. Minimum sipariş 90–100+ adetten (hacim) başlar; şartnameyi önce doğrulamak için 20–50 adetlik pilot seriler de sunulur.',
      h1: 'Kulüpler ve Takımlar İçin Özel SUP Ekipmanı',
      intro: [
        'Kürek kulüpleri, günlük antrenmana dayanan, takımı yansıtan ve tekrar siparişlerde tutarlı kalan tahtalara ihtiyaç duyar. Kulüp adınızı ve renklerinizi taşıyan özel takım tahtalarını filo dostu fiyatlarla üretiyoruz.',
        'Kulüp programları pratik tarafı da kapsar: yedek parçalar, onarım rehberliği ve aynı kaliteyle tekrar sipariş desteği.',
      ],
      scenario: {
        title: 'Kulübünüz antrenman ve takım seansları düzenliyor',
        body: 'Tahtalar kulüp üyeleri tarafından günlük olarak kullanılır ve etkinliklerde kulübü temsil eder. Fabrika ilişkilerini kendiniz yönetmeden, kulüp kimliği taşıyan dayanıklı takım ekipmanı istiyorsunuz.',
      },
      pairs: [
        {
          problem: 'Antrenman tahtaları yoğun kullanımda ağırlaşıyor.',
          solution: 'Günlük profesyonel kullanıma yönelik takviyeli yapı, onarım rehberliği ve yedek parça desteği.',
        },
        {
          problem: 'Filo birbirinden farklı ve markasız görünüyor.',
          solution: 'Birim bir takım filosu için kulüp adı, renkler ve logo her tahtaya basılır.',
        },
        {
          problem: 'Filoyu büyütmek eşleşen stok aramak demek.',
          solution: 'Tekrar siparişler aynı doğrulanmış platformlarda yapılır, böylece yeni tahtalar mevcut olanlarla eşleşir.',
        },
        {
          problem: 'Filo bütçesi sınırlı.',
          solution: 'Filo fiyatları ve tekrar siparişler, parçalar ile bakım soruları için ayrı bir temas noktası.',
        },
      ],
      steps: [
        { title: 'Kulübünüzü anlatın', body: 'Üye sayısı, seans türleri ve mevcut ekipman.' },
        { title: 'Tahta tiplerini seçin', body: 'Programınıza uygun antrenman, başlangıç ve takım şekilleri.' },
        { title: 'Kulüp kimliğini ekleyin', body: 'Tahtalar ve aksesuarlarda adınız, renkleriniz ve logonuz.' },
        { title: 'Sipariş verin ve büyütün', body: 'Filo tedariki, yedek parçalar ve tutarlı tekrar siparişler.' },
      ],
      caseStudy: {
        title: 'Kulüp filosunun yenilenmesi',
        body: 'Bir kürek kulübü kimliğini yenileyip filosunu 25 markalı antrenman tahtası ve yedek parçalarla değiştirdi. Üyeler eşleşen ekipmanla antrenman yapıyor ve kulüp, sonraki sezonda aynı siparişi tekrarlayarak filoyu genişletti.',
        tags: ['Kulüp kimliği', 'Filo yenileme', 'Parça desteği'],
      },
      faqs: [
        {
          q: 'SUP kulüpleri takım tahtalarını özelleştirebilir mi?',
          a: 'Evet. Kulüpler grafikleri, renkleri ve ürün yapılandırmasını özelleştirebilir — her tahtada kulüp adı, renkler ve logo.',
        },
        {
          q: 'Etkinlik bazlı SUP üretimini destekleyebilir misiniz?',
          a: 'Evet. Üretim planı, etkinlik versiyonu tahtalar ve aksesuarlar dahil etkinlik gereksinimlerine göre hazırlanabilir.',
        },
        {
          q: 'Kulüp antrenmanı için hangi tahtalar en uygundur?',
          a: 'Üyelerinizin seviyesine uygun kararlı ve dayanıklı tahtalar — dersler için geniş başlangıç şekilleri, mesafe antrenmanı için touring şekilleri.',
        },
        {
          q: 'Kulüplere filo fiyatı veriyor musunuz?',
          a: 'Evet — kulüp filoları için hacim fiyatları geçerlidir ve tekrar siparişler, parçalar ile bakım soruları için ayrı bir temas noktası sunulur.',
        },
        {
          q: 'Hasarlı tahtalar onarılabilir veya değiştirilebilir mi?',
          a: 'Yedek parça, onarım rehberliği ve tekrar sipariş desteği sağlıyoruz; böylece filo tutarlı kalır.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Kulüp SUP Projenizi Görüşelim',
    },
    {
      slug: 'school-sup',
      navLabel: 'Okul Kürek Tahtası Programı',
      metaTitle: 'Okul SUP Ekipmanı | Eğitim İçin Özel Kürek Tahtaları',
      metaDescription:
        'iSupfactory özelleştirilmiş üretim desteğiyle okullar, kamplar ve kurumlar için güvenli ve güvenilir SUP ekipmanı çözümleri sağlayın.',
      kicker: 'Okul Kürek Tahtası Programı',
      serviceType: 'Okul ve Program SUP Ekipmanı',
      answer:
        'Okullar ve eğitim programları için, basılı güvenlik rehberi, kaplamalı kürekler ve koruyucu aksesuarlarla birlikte kararlı, başlangıç dostu tahtalar tedarik ediyoruz; ölçüler sınıf mevcudunuza ve depolama düzeninize göre belirlenir. Standart hacimli parti 150 m rulo başına 90–100+ adettir ve pilot seriler 20–50 adetten başlar; teslim süreleri okulun satın alma döngüsüne uyacak şekilde planlanır.',
      h1: 'Okullar ve Programlar İçin Güvenli ve Güvenilir SUP Çözümleri',
      intro: [
        'Okullar kürek sporlarını farklı yürütür: büyük sınıflar, farklı yetenek düzeyleri, katı güvenlik ihtiyaçları ve eğitim bütçeleri. Okul programımız, kararlı ve başlangıç dostu tahtaları, sınıf mevcutlarına uyan paket seçeneklerini ve eğitmen perspektifinden rehberliği sunar.',
        'Toplu tedarik ve tekrar sipariş desteği, ekipmanın yeni öğrenci grupları için yıllar boyunca hazır kalmasını sağlar.',
      ],
      scenario: {
        title: 'Öğrencilere kürek sporları öğretiyorsunuz',
        body: 'Sınıflar büyük ve yetenek düzeyleri değişkendir. İlk kez suda çıkacaklar için kararlı ve güvenli tahtalara, sınıf mevcutlarına uygun miktarlara ve okul bütçesine ve satın alma döngüsüne sığan bir ekipman programına ihtiyacınız var.',
      },
      pairs: [
        {
          problem: 'Öğrenciler suda en yüksek kararlılığa ihtiyaç duyuyor.',
          solution: 'Geniş, yüksek hacimli başlangıç tahtaları ve ilk kez deneyenlere hata affeden çok kişilik tahtalar.',
        },
        {
          problem: 'Sınıf mevcutları ölçekte tutarlı ekipman gerektiriyor.',
          solution: 'Sınıf miktarları için toplu program fiyatları ve her tahtada aynı kalite.',
        },
        {
          problem: 'Eğitmenler sınırlı destekle güvenliği yönetiyor.',
          solution: 'Tahtalar açık kullanım rehberiyle gelir ve su alanınıza göre miktar ile yerleşim konusunda yönlendirme sağlarız.',
        },
        {
          problem: 'Ekipman birden fazla öğrenci grubuna dayanmalı.',
          solution: 'Takviyeli yapı ve program ömrü boyunca yedek parça ile tekrar sipariş desteği.',
        },
      ],
      steps: [
        { title: 'Programınızı paylaşın', body: 'Sınıf mevcudu, su alanı, eğitmen düzeni ve bütçe döngüsü.' },
        { title: 'Paketi oluşturun', body: 'Tahminle değil, öğretimle eşleşen tahta tipleri ve miktarlar.' },
        { title: 'Numuneyi onaylayın', body: 'Kararlılığı, yapıyı ve yüzeyi fiziksel bir tahtada doğrulayın.' },
        { title: 'Teslim edin ve yenileyin', body: 'Toplu tedarik, yedek parçalar ve yeni gruplar için tekrar siparişler.' },
      ],
      caseStudy: {
        title: 'Okul su sporları programı',
        body: 'Bir okul, 15 tahtalık başlangıç filosu ve ilk dersler için çok kişilik tahtalarla kürek sporunu seçmeli ders olarak başlattı. Eğitmenler, kararlı platformlar sayesinde ilk seansta daha hızlı ilerleme bildirdi ve program ertesi yıl uygun bir tekrar siparişle ekipmanını yeniledi.',
        tags: ['Başlangıç filosu', 'Program başlangıcı', 'Yenileme siparişleri'],
      },
      faqs: [
        {
          q: 'Okullar için hangi SUP ekipmanı uygundur?',
          a: 'SUP ekipmanı seçimi kullanıcı yaşına, uygulama ortamına ve program gereksinimlerine bağlıdır — geniş ve kararlı tahtalar öğretim için standart tercihtir.',
        },
        {
          q: 'Okullar SUP ekipmanını özelleştirebilir mi?',
          a: 'Evet. Okullar programlarına göre grafikleri, renkleri ve ekipman paketlerini özelleştirebilir.',
        },
        {
          q: 'Okul SUP dersleri için hangi tahtalar en iyidir?',
          a: 'Geniş ve kararlı başlangıç tahtaları ile çok kişilik tahtalar idealdir — hacimleri ilk kez deneyenlere hata affeder ve birkaç kullanıcı altında kararlıdır.',
        },
        {
          q: 'Miktarlar sınıf mevcudumuza uygun olabilir mi?',
          a: 'Evet — program fiyatları sınıf miktarları üzerine kurulur ve sayıları su alanınıza ve kullanım sırasına göre öneririz.',
        },
        {
          q: 'Okul satın alma takvimleriyle çalışıyor musunuz?',
          a: 'Evet. Numune ve seri üretim teslim sürelerini okul bütçe ve sezon döngülerine göre planlarız.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Okulunuzun SUP Programını Görüşelim',
    },
  ],
  ro: [
    {
      slug: 'custom-sup',
      navLabel: 'Fabricare SUP personalizate',
      metaTitle: 'Dezvoltare SUP personalizate | Soluții dedicate pentru plăci de vâslit',
      metaDescription:
        'Dezvoltați produse SUP personalizate cu iSupfactory. Sprijinim companiile și organizațiile cu cerințe de produs, personalizare, mostre și producție.',
      kicker: 'Producător de SUP personalizate',
      serviceType: 'Dezvoltare de produse SUP personalizate',
      answer:
        'Dezvoltăm SUP-uri umflabile, plăci rigide și accesorii personalizate conform cerinței dumneavoastră — formă, grafică, materiale și ambalaj — de la inginerie și mostre până la producție. Proiectele personalizate pornesc de la 90–100+ buc. per rolă de 150 m (volum); mostrele se expediază în 7–12 zile, iar producția durează 25–35 de zile după confirmarea comenzii și a avansului.',
      h1: 'Produse SUP personalizate, construite conform cerințelor dumneavoastră',
      intro: [
        'Aveți nevoie de plăci de vâslit construite conform specificațiilor proprii — formă, grafică, materiale, ambalaj — fără să operați o fabrică proprie. Suntem partenerul de producție care preia cerința dumneavoastră și livrează un produs gata de predare.',
        'Fiecare proiect este coordonat de un specialist dedicat care gestionează designul, mostrele, producția și livrările, astfel încât să știți întotdeauna în ce stadiu se află comanda.',
      ],
      scenario: {
        title: 'Doriți plăci construite conform specificațiilor proprii',
        body: 'Nu o alegere din catalog, ci o cerință de produs. Forma preferată, grafica, nivelul de calitate, ambalajul. Proiectăm, realizăm mostre și producem pe platforme dovedite, cu flexibilitate încă de la prima serie mică.',
      },
      pairs: [
        {
          problem: 'Catalogele fabricilor oferă doar modele standard, pe care nu le puteți modifica.',
          solution: 'Producem plăci personalizate cu formele, graficele și specificațiile dumneavoastră — de la prima mostră până la seriile complete de producție.',
        },
        {
          problem: 'Cantitățile minime mari vă blochează în stoc înainte de validarea pieței.',
          solution: 'Producția personalizată în volum pornește de la 90–100+ buc. pe model, iar seriile pilot pe platforme existente pornesc de la 20–50 buc. — astfel, primele serii rămân mici, iar prețul unitar rămâne corect.',
        },
        {
          problem: 'Nu aveți în echipă un departament de design sau de inginerie.',
          solution: 'Echipa noastră proprie de design și inginerie transformă o idee, o schiță sau o placă de referință în desene tehnice gata de producție.',
        },
        {
          problem: 'Calitatea fabricii este necunoscută, iar comunicarea este lentă.',
          solution: 'Un specialist de proiect preia de la început până la sfârșit mostrele, etapele de control al calității și termenele de livrare — un singur punct de contact și actualizări clare.',
        },
      ],
      steps: [
        { title: 'Trimiteți proiectul', body: 'Descrieți-ne cerințele sau trimiteți schițe și imagini de referință.' },
        { title: 'Design și mostră', body: 'Dezvoltăm desenele tehnice și expediem o mostră fizică în 7–12 zile.' },
        { title: 'Aprobare și producție', body: 'După aprobarea dumneavoastră, producția durează 25–35 de zile, cu control al calității în mai multe puncte.' },
        { title: 'Livrare și recomandări', body: 'Export global cu ambalaj profesional și suport pentru comenzile repetate, la o calitate constantă.' },
      ],
      caseStudy: {
        title: 'Extinderea gamei de produse a unei mărci outdoor',
        body: 'O marcă de echipament outdoor a intrat în sporturile de vâslit cu o placă de crocieră proprie. Am dezvoltat placa pornind de la o schiță preliminară, am obținut aprobarea mostrei în 15 zile și am realizat prima serie de producție în 25–35 de zile.',
        tags: ['Dezvoltare placă', 'Grafică de marcă', 'Prima serie de producție'],
      },
      faqs: [
        {
          q: 'Puteți dezvolta un produs SUP pornind de la ideea mea?',
          a: 'Da. Vă ajutăm să evaluăm cerințele și să dezvoltăm o soluție gata de producție — de la concept și desene tehnice până la o mostră fizică.',
        },
        {
          q: 'Pot personaliza grafica și culorile SUP?',
          a: 'Da. Graficele, culorile și elementele de marcă pot fi dezvoltate conform cerințelor proiectului.',
        },
        {
          q: 'Care este comanda minimă pentru fabricarea SUP personalizate?',
          a: 'Producția personalizată în volum pornește de la 90–100+ buc. pe model, iar seriile pilot pe platforme existente pornesc de la 20–50 buc. Cantitățile mai mari permit un preț unitar mai bun, iar comenzile repetate păstrează matrițele și desenele.',
        },
        {
          q: 'Ce elemente ale unei plăci pot fi personalizate?',
          a: 'Forma și dimensiunile, construcția și materialele, grafica și logo-ul, dispunerea suprafeței EVA, accesoriile (vâslă, pompă, husă) și ambalajul.',
        },
        {
          q: 'Oferiți mostre înainte de producție?',
          a: 'Da — o mostră fizică este produsă și aprobată înainte de orice serie de producție. Termenul pentru realizarea mostrei este, de regulă, de 7–12 zile.',
        },
        {
          q: 'Pot folosi doar materialele de marcă, fără o echipă de design proprie?',
          a: 'Da. Echipa noastră de design dezvoltă grafică gata de producție pornind de la logo-ul, culorile de marcă sau un concept preliminar.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Discutați proiectul dumneavoastră de SUP personalizate',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Plăci SUP cu marcă proprie',
      metaTitle: 'Producție SUP cu marcă proprie | Fabricare personalizată',
      metaDescription:
        'iSupfactory oferă suport pentru producția SUP cu marcă proprie către brandurile existente, ajutând la dezvoltarea produselor SUP personalizate de la specificații până la producție.',
      kicker: 'Plăci SUP cu marcă proprie',
      serviceType: 'Producție SUP cu marcă proprie',
      answer:
        'Producția cu marcă proprie așază marca dumneavoastră pe platforme SUP dovedite și gata de producție, fără matrițe noi. Alegeți un model de bază, aplicați logo-ul, culorile, ambalajul și accesoriile și comandați de la 90–100+ buc. per rolă de 150 m (volum). Este cea mai rapidă și cea mai puțin riscantă cale de lansare; mostrele durează 7–12 zile, iar producția 25–35 de zile după comandă.',
      h1: 'Suport pentru producția SUP cu marcă proprie, pentru marca dumneavoastră',
      intro: [
        'Producția cu marcă proprie vă permite să lansați o gamă de plăci de vâslit sub marca dumneavoastră, fără investiții în matrițe sau într-o fabrică. Logo-ul, culorile și ambalajul sunt aplicate pe platforme verificate calitativ, iar cantitățile cresc odată cu cererea.',
        'Ne asumăm partea de produs pentru ca dumneavoastră să vă concentrați pe partea de marcă: designul, ambalajul și gestionarea comenzilor repetate sunt în sarcina noastră.',
      ],
      scenario: {
        title: 'Aveți o marcă și aveți nevoie de un produs sub ea',
        body: 'O identitate de marcă fără stoc. Doriți o gamă de plăci de vâslit vândabilă, care să poarte numele dumneavoastră, în cantități care corespund etapei afacerii — de la primul lot de validare până la flotele reordonate.',
      },
      pairs: [
        {
          problem: 'Marca apare doar pe etichetă, iar produsul pare în continuare generic.',
          solution: 'Integrare completă de marcă: grafică pe placă, logo, dispunerea suprafeței EVA, vâslă, pompă, husă și ambalaj de marcă.',
        },
        {
          problem: 'Primele comenzi vă obligă să achiziționați sute de bucăți pe care s-ar putea să nu le vindeți.',
          solution: 'Începeți cu un lot pilot de 20–50 bucăți pe o platformă standard, apoi scalați la seria standard de volum de la 90–100+ bucăți — validați piața înaintea loturilor mari.',
        },
        {
          problem: 'Dezvoltarea designului și a ambalajului pare inaccesibilă.',
          solution: 'Materialele dumneavoastră de marcă sunt transformate de echipa noastră de design în grafică de placă și ambalaj gata de producție.',
        },
        {
          problem: 'Comenziile repetate oscilează din punct de vedere al calității sau al disponibilității.',
          solution: 'Matrițele și desenele rămân ale dumneavoastră, iar comenzile repetate se realizează pe aceleași platforme verificate, la o calitate constantă.',
        },
      ],
      steps: [
        { title: 'Prezentați-ne marca', body: 'Trimiteți logo-ul, culorile și orice material de marcă existent.' },
        { title: 'Dezvoltăm grafica', body: 'Proiectăm grafica plăcii, dispunerea EVA și ambalajul în jurul mărcii dumneavoastră.' },
        { title: 'Aprobați mostra', body: 'O mostră fizică confirmă culorile, finisajele și ambalajul.' },
        { title: 'Producere și livrare', body: 'Producția se realizează în cantitatea cerută, iar controlul calității și exportul sunt gestionate de la un capăt la altul.' },
      ],
      caseStudy: {
        title: 'Marcă nouă, prima comandă de producție',
        body: 'Un retailer de articole sportive a lansat propria gamă de plăci de vâslit pornind doar de la un logo. Am dezvoltat grafica completă a plăcii și a ambalajului, am produs un prim lot de 50 bucăți pentru testarea pieței, apoi am scalat către o comandă completă de producție într-un singur sezon.',
        tags: ['Dezvoltare de marcă', 'Design de ambalaj', 'Producție scalată'],
      },
      faqs: [
        {
          q: 'Ce este producția SUP cu marcă proprie?',
          a: 'Producția SUP cu marcă proprie permite companiilor să vândă produse SUP sub propria marcă, cu specificații personalizate și suport de producție.',
        },
        {
          q: 'Pot brandurile existente să dezvolte produse SUP noi?',
          a: 'Da. iSupfactory sprijină brandurile care vor să se extindă către produsele SUP — selecția produselor, ajustarea specificațiilor, grafică personalizată și producție.',
        },
        {
          q: 'Ce include un program SUP cu marcă proprie?',
          a: 'Marca dumneavoastră pe placa propriu-zisă — grafică, logo, suprafață EVA — plus, opțional, vâslă, pompă, rucsac și ambalaj de marcă: un produs complet, vândabil sub numele dumneavoastră.',
        },
        {
          q: 'Se poate modifica designul între comenzi?',
          a: 'Da. După ce materialele de marcă sunt gata de producție, comenzile repetate pot reînnoi grafica, culorile sau ambalajul în orice moment.',
        },
        {
          q: 'Avem doar un logo. Ne puteți ajuta totuși?',
          a: 'Da. Echipa noastră de design dezvoltă grafica completă a plăcii și a ambalajului pornind de la logo-ul și culorile mărcii dumneavoastră.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Discutați proiectul cu marcă proprie',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Plăci de vâslit pentru resorturi',
      metaTitle: 'Echipament SUP personalizat pentru resorturi | Plăci cu marcă',
      metaDescription:
        'Creați echipament SUP personalizat pentru resorturi și hoteluri cu plăci cu marcă, accesorii și suport de producție de la iSupfactory.',
      kicker: 'Plăci de vâslit pentru resorturi',
      serviceType: 'Echipament SUP pentru resorturi și hoteluri',
      answer:
        'Furnizăm SUP-uri umflabile cu marcă pentru resorturi și hoteluri, construite pentru utilizare zilnică de către oaspeți: construcție drop-stitch de înaltă presiune, suduri sudate RF întărite și cantități minime eșalonate de la 20–50 bucăți pilot până la 90–100+ pentru lansarea flotelor. Plăcile poartă logo-ul și culorile dumneavoastră, iar vă sfătuim privind depozitarea, întreținerea și programele de comenzi repetate.',
      h1: 'Soluții de echipament SUP personalizat pentru resorturi și hoteluri',
      intro: [
        'Flotele de plăci de vâslit pentru resorturi trebuie să reziste utilizării zilnice de către oaspeți, să fie ușor de depozitat între sezone și să poarte marca dumneavoastră. Construim plăci rezistente și prietenoase pentru oaspeți, în culorile dumneavoastră, și structurăm programul de flotă în funcție de operațiunile dumneavoastră.',
        'Cantitățile sunt recomandate pe baza tiparelor de utilizare, nu a presupunerilor — iar programele de comenzi repetate mențin flota proaspătă de la un sezon la altul.',
      ],
      scenario: {
        title: 'Organizați activități pe apă pentru oaspeți',
        body: 'Oaspeții așteaptă o experiență memorabilă pe apă, iar echipamentul reprezintă proprietatea dumneavoastră. Aveți nevoie de plăci suficient de rezistente pentru închirierea zilnică, ușor de depozitat și marcate pentru a se potrivi resortului.',
      },
      pairs: [
        {
          problem: 'Flotele pentru oaspeți se uzează rapid la închirierea zilnică.',
          solution: 'Construcție pentru grad de închiriere, cu marginile întărite și materiale rezistente la radiațiile UV, concepută pentru sesiuni repetate.',
        },
        {
          problem: 'Spațiul de depozitare este limitat în afara sezonului.',
          solution: 'Variante umflabile ușor de depozitat, care încap într-un dulap la finalul sezonului.',
        },
        {
          problem: 'Echipamentul pare generic și nu reflectă proprietatea dumneavoastră.',
          solution: 'Grafică pe întreaga placă, logo și marcaj EVA în culorile resortului — inclusiv accesorii cu marcă.',
        },
        {
          problem: 'Înlocuirea și reînnoirea flotei nu sunt coordonate.',
          solution: 'Un program de comenzi repetate pentru flotă, cu calitate constantă, suport pentru piese de schimb și recomandări realiste privind cantitățile.',
        },
      ],
      steps: [
        { title: 'Descrieți operațiunile', body: 'Numărul de oaspeți, linia de țărm, condițiile de depozitare și durata sezonului.' },
        { title: 'Obțineți un plan de flotă', body: 'Recomandăm tipurile de plăci și cantitățile pe baza tiparelor de utilizare.' },
        { title: 'Aprobați mostra cu marcă', body: 'Culorile și logo-ul dumneavoastră sunt confirmate pe o placă fizică.' },
        { title: 'Primiți și întrețineți', body: 'Livrare, piese de schimb și un program de comenzi repetate pentru sezoanele viitoare.' },
      ],
      caseStudy: {
        title: 'Flotă pentru oaspeți la un resort de coastă',
        body: 'Un resort de coastă a dotat programul său de plajă cu 40 de plăci umflabile cu marcă, în culorile resortului, inclusiv vâsle și pompe cu marcă. Plăcile se depozitează într-un singur dulap în afara sezonului, iar flota a fost reînnoită după al doilea sezon, la aceeași calitate.',
        tags: ['Flotă cu marcă pentru oaspeți', 'Depozitare umflabilă', 'Reînnoire sezonieră'],
      },
      faqs: [
        {
          q: 'Pot resorturile personaliza echipamentul SUP cu logo-ul lor?',
          a: 'Da. Resorturile pot personaliza grafica, culorile și accesoriile conform cerințelor proiectului — aplicarea identității de marcă pe întreaga placă, în culorile proprietății.',
        },
        {
          q: 'Puteți furniza mai multe unități SUP pentru operațiunile unui resort?',
          a: 'Da. Soluțiile de producție pot fi dezvoltate în funcție de cerințele flotei, de la flotă inițială până la programe de reînnoire sezonieră.',
        },
        {
          q: 'De câte plăci are nevoie un resort?',
          a: 'Majoritatea resorturilor încep cu 20–50 de plăci și cresc odată cu cererea. Recomandăm cantități pe baza numărului de oaspeți și a liniei de țărm, nu a presupunerilor.',
        },
        {
          q: 'Sunt plăcile umflabile potrivite pentru utilizare în resorturi?',
          a: 'Da. Plăcile SUP umflabile moderne sunt extrem de rezistente și mult mai ușor de depozitat și transportat — alegerea preferată pentru resorturile cu spațiu de depozitare redus.',
        },
        {
          q: 'Poate flota să poarte logo-ul și culorile noastre?',
          a: 'Da — grafica pe întreaga placă, imprimarea logo-ului, marcajul suprafeței EVA și accesoriile cu marcă fac parte din programul pentru resorturi.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Solicitați o soluție SUP pentru resortul dumneavoastră',
    },
    {
      slug: 'club-sup',
      navLabel: 'Plăci de echipă personalizate pentru cluburi',
      metaTitle: 'Echipament SUP personalizat pentru cluburi și echipe',
      metaDescription:
        'iSupfactory oferă soluții de echipament SUP personalizat pentru cluburi, echipe și evenimente, inclusiv grafică, specificații și suport de producție.',
      kicker: 'Plăci de echipă personalizate pentru cluburi',
      serviceType: 'Echipament SUP pentru cluburi și echipe',
      answer:
        'Cluburile și echipele primesc flotă rezistente și constante, în culorile lor: poziționarea logo-ului, lungimi personalizate ale vâsli și seturi de accesorii pe o singură specificație standardizată a plăcii, astfel încât reparațiile și piesele de schimb să rămână simple la comenzile repetate. Cantitatea minimă pornește de la 90–100+ buc. (volum); sunt disponibile și serii pilot de la 20–50 bucăți pentru validarea inițială a specificației.',
      h1: 'Echipament SUP personalizat pentru cluburi și echipe',
      intro: [
        'Cluburile de vâslit au nevoie de plăci care rezistă antrenamentului zilnic, care arată ca echipa și care rămân constante la comenzile repetate. Producem plăci de echipă personalizate cu denumirea și culorile clubului dumneavoastră, la prețuri potrivite pentru flote.',
        'Programele pentru cluburi includ și partea practică: piese de schimb, îndrumări privind reparațiile și suport pentru comenzile repetate, la aceeași calitate.',
      ],
      scenario: {
        title: 'Clubul dumneavoastră organizează antrenamente și sesiuni de echipă',
        body: 'Plăcile sunt folosite zilnic de membri și reprezintă clubul la evenimente și regate. Doriți echipament de echipă durabil, cu identitatea clubului, fără să gestionați singuri relația cu fabrica.',
      },
      pairs: [
        {
          problem: 'Plăcile de antrenament se degradează sub utilizare intensă și repetată.',
          solution: 'Construcție întărită, concepută pentru utilizare profesională zilnică, cu îndrumări privind reparațiile și suport pentru piese de schimb.',
        },
        {
          problem: 'Flota arată neuniformă și fără marcă.',
          solution: 'Denumirea, culorile și logo-ul clubului sunt imprimate pe fiecare placă, pentru o flotă de echipă unitară.',
        },
        {
          problem: 'Extinderea flotei presupune căutarea unor stocuri potrivite.',
          solution: 'Comenziile repetate se realizează pe aceleași platforme verificate, astfel încât plăcile noi să corespundă celor existente.',
        },
        {
          problem: 'Bugetul flotei este limitat.',
          solution: 'Prețuri de flotă și un punct de contact dedicat pentru comenzile repetate, piesele de schimb și întrebările de întreținere.',
        },
      ],
      steps: [
        { title: 'Prezentați clubul', body: 'Numărul de membri, tipurile de sesiuni și echipamentul actual.' },
        { title: 'Alegeți tipurile de plăci', body: 'Forme de antrenament, pentru începători și de echipă, adaptate programului dumneavoastră.' },
        { title: 'Adăugați identitatea clubului', body: 'Denumirea, culorile și logo-ul pe plăci și accesorii.' },
        { title: 'Comandați și extindeți', body: 'Aprovizionarea flotei, piese de schimb și comenzi repetate constante.' },
      ],
      caseStudy: {
        title: 'Reînnoirea flotei unui club',
        body: 'Un club de vâslit și-a reîmprospătat identitatea și și-a înlocuit flota cu 25 de plăci de antrenament cu marcă și piese de schimb. Membrii se antrenează pe echipament identic, iar clubul a extins flota în sezonul următor printr-o comandă repetată identică.',
        tags: ['Identitatea clubului', 'Reînnoirea flotei', 'Suport piese de schimb'],
      },
      faqs: [
        {
          q: 'Pot cluburile de SUP personaliza plăcile de echipă?',
          a: 'Da. Cluburile pot personaliza grafica, culorile și configurația produsului — denumirea, culorile și logo-ul clubului pe fiecare placă.',
        },
        {
          q: 'Puteți susține producția SUP pentru evenimente?',
          a: 'Da. Planul de producție poate fi elaborat conform cerințelor evenimentului, inclusiv plăci și accesorii în ediția evenimentului.',
        },
        {
          q: 'Ce plăci sunt cele mai potrivite pentru antrenamentul de club?',
          a: 'Plăci stabile și rezistente, adaptate nivelului membrilor — forme late pentru începători, folosite la lecții, și forme de crocieră pentru antrenamentul de rezistență.',
        },
        {
          q: 'Oferiți prețuri de flotă pentru cluburi?',
          a: 'Da — prețurile de volum se aplică flotelor de club, cu un punct de contact dedicat pentru comenzile repetate, piesele de schimb și întrebările de întreținere.',
        },
        {
          q: 'Pot fi reparate sau înlocuite plăcile deteriorate?',
          a: 'Furnizăm piese de schimb, îndrumări privind reparațiile și suport pentru comenzile repetate, astfel încât flota să rămână constantă.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Discutați proiectul SUP al clubului',
    },
    {
      slug: 'school-sup',
      navLabel: 'Program de plăci de vâslit pentru școli',
      metaTitle: 'Echipament SUP pentru școli | Plăci de vâslit personalizate pentru învățământ',
      metaDescription:
        'Oferiți soluții sigure și fiabile de echipament SUP pentru școli, tabere și organizații, cu suport de producție personalizat de la iSupfactory.',
      kicker: 'Program de plăci de vâslit pentru școli',
      serviceType: 'Echipament SUP pentru școli și programe',
      answer:
        'Pentru școli și programe educaționale furnizăm plăci stabile, prietenoase pentru începători, cu indicații de siguranță tipărite, vâsle cu mânere căptușite și accesorii de protecție, dimensionate în funcție de numărul de elevi și de sistemul de depozitare. Lotul de volum standard este de 90–100+ buc. pe rolă de 150 m, cu serii pilot de la 20–50 bucăți; termenele de livrare susțin ciclul de achiziții al școlii.',
      h1: 'Soluții SUP sigure și fiabile pentru școli și programe',
      intro: [
        'Școlile desfășoară sporturile de apă altfel: clase mari, niveluri mixte, cerințe stricte de siguranță și bugete educaționale. Programul nostru pentru școli oferă plăci stabile, prietenoase pentru începători, opțiuni de pachet adaptate dimensiunii claselor și consultanță din perspectiva instructorului.',
        'Aprovizionarea în vrac și suportul pentru comenzile repetate mențin echipamentul disponibil de la un an la altul pentru noile promoții de elevi.',
      ],
      scenario: {
        title: 'Predați sporturi de apă elevilor',
        body: 'Clasele sunt mari, iar nivelurile de pregătire diferă. Aveți nevoie de plăci stabile și sigure pentru cei care practică pentru prima dată, de cantități care corespund dimensiunii claselor și de un program de echipament care să se încadreze în bugetul școlii și în ciclul de achiziții.',
      },
      pairs: [
        {
          problem: 'Elevii au nevoie de stabilitate maximă pe apă.',
          solution: 'Plăci late, cu volum mare, pentru începători și plăci multipersoane, concepute să fie iertătoare pentru cei care practică pentru prima dată.',
        },
        {
          problem: 'Dimensiunile claselor cer echipament constant la scară largă.',
          solution: 'Prețuri de program în vrac pentru cantitățile necesare claselor, cu aceeași calitate pe fiecare placă.',
        },
        {
          problem: 'Instructorii gestionează siguranța cu ajutor limitat.',
          solution: 'Plăcile vin cu instrucțiuni clare de utilizare, iar vă recomandăm cantități și amplasarea în funcție de zona de apă.',
        },
        {
          problem: 'Echipamentul trebuie să reziste mai multor promoții de elevi.',
          solution: 'Construcție întărită, plus piese de schimb și suport pentru comenzile repetate pe durata vieții programului.',
        },
      ],
      steps: [
        { title: 'Prezentați programul', body: 'Dimensiunile claselor, zona de apă, organizarea instructorilor și ciclul bugetar.' },
        { title: 'Construiți pachetul', body: 'Tipuri și cantități de plăci alese pe baza predării, nu a presupunerilor.' },
        { title: 'Aprobați mostra', body: 'Verificați stabilitatea, construcția și finisajele pe o placă fizică.' },
        { title: 'Livrați și reînnoiți', body: 'Aprovizionare în vrac, piese de schimb și comenzi repetate pentru noile promoții.' },
      ],
      caseStudy: {
        title: 'Program școlar de sporturi de apă',
        body: 'O școală a lansat o disciplină opțională de sporturi de apă cu o flotă de 15 plăci pentru începători și plăci multipersoane pentru primele lecții. Instructorii au raportat un progres mai rapid în prima ședință datorită platformelor stabile, iar programul a reînnoit echipamentul în anul următor printr-o comandă repetată identică.',
        tags: ['Flotă pentru începători', 'Lansarea programului', 'Comenzi de reînnoire'],
      },
      faqs: [
        {
          q: 'Ce echipament SUP este potrivit pentru școli?',
          a: 'Alegerea echipamentului SUP depinde de vârsta utilizatorilor, de mediul de utilizare și de cerințele programului — plăcile late și stabile reprezintă alegerea standard pentru predare.',
        },
        {
          q: 'Pot școlile personaliza echipamentul SUP?',
          a: 'Da. Școlile pot personaliza grafica, culorile și pachetele de echipament conform programului propriu.',
        },
        {
          q: 'Ce plăci sunt cele mai bune pentru lecțiile de SUP în școli?',
          a: 'Plăcile late și stabile pentru începători și plăcile multipersoane sunt ideale — volumul lor le face iertătoare pentru cei care practică pentru prima dată și stabile cu mai mulți vâslași.',
        },
        {
          q: 'Pot cantitățile să corespundă dimensiunii claselor noastre?',
          a: 'Da — prețurile de program se construiesc în jurul cantităților necesare claselor, iar numerele sunt recomandate în funcție de zona de apă și de rotația elevilor.',
        },
        {
          q: 'Lucrați conform termenelor de achiziție din învățământ?',
          a: 'Da. Planificăm termenele pentru mostre și producție în jurul ciclurilor bugetare și sezoniere din învățământ.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Discutați programul SUP al școlii',
    },
  ],
  hu: [
    {
      slug: 'custom-sup',
      navLabel: 'Egyedi SUP gyártás',
      metaTitle: 'Egyedi SUP fejlesztés | Dedikált megoldások eződeszkákhoz',
      metaDescription:
        'Fejlesztsön egyedi SUP termékeket az iSupfactoryval. Támogatjuk a vállalatokat és szervezeteket a termékigény, a testreszabás, a minták és a gyártás terén.',
      kicker: 'Egyedi SUP gyártó',
      serviceType: 'Egyedi SUP termékfejlesztés',
      answer:
        'Egyedi felfújható SUP-ket, merev deszkákat és tartozékokat fejlesztünk az Ön igénye szerint — alak, grafika, anyagok és csomagolás — a mérnöki tervezéstől és a mintáktól a gyártásig. Az egyedi projektek 150 m-es tekercsenként 90–100+ darabbal (volumen) indulnak; a mintákat 7–12 napon belül szállítjuk ki, a gyártás pedig a rendelés és az előleg megerősítése után 25–35 napot vesz igénybe.',
      h1: 'Egyedi SUP termékek, az Ön igényei szerinti kialakításban',
      intro: [
        'Olyan eződeszkákra van szüksége, amelyeket a saját specifikációi szerint építünk meg — alak, grafika, anyagok, csomagolás — saját gyár üzemeltetése nélkül. Mi vagyunk az a gyártási partner, aki átveszi az Ön igényét, és átadásra kész terméket szállít.',
        'Minden projektet egy dedikált szakember irányít, aki a dizájnt, a mintákat, a gyártást és a szállításokat kezeli, így Ön mindig tudja, hol tart a rendelés.',
      ],
      scenario: {
        title: 'Saját specifikáció szerint épített deszkákra van szüksége',
        body: 'Nem egy katalógusból választott opcióról van szó, hanem egy termékigényről. A kívánt alak, a grafika, a minőségi szint, a csomagolás. Megtervezünk, mintát készítünk, és bevált platformokon gyártunk, rugalmasságot biztosítva már az első kis sorozattól kezdve.',
      },
      pairs: [
        {
          problem: 'A gyári katalógusok csak standard modelleket kínálnak, amelyeket nem módosíthat.',
          solution: 'Egyedi deszkákat gyártunk az Ön formáival, grafikáival és specifikációival — az első mintától a teljes gyártási sorozatokig.',
        },
        {
          problem: 'A nagy minimális mennyiségek a piac validálása előtt készletbe kényszerítik.',
          solution: 'A volumenű egyedi gyártás modellenként 90–100+ darabbal indul, a meglévő platformokon futó pilot sorok pedig 20–50 darabbal — így az első sorozatok kicsik maradnak, az egységár pedig helyes.',
        },
        {
          problem: 'Nincs csapatában design- vagy mérnöki osztály.',
          solution: 'Saját design- és mérnöki csapatunk egy ötletből, egy vázlatból vagy egy referencia deszkából gyártásra kész műszaki rajzot készít.',
        },
        {
          problem: 'A gyár minősége ismeretlen, a kommunikáció pedig lassú.',
          solution: 'Egy projektspecialista a kezdetektől a végéig átvállalja a mintákat, a minőség-ellenőrzési lépéseket és a szállítási határidőket — egyetlen kapcsolattartási ponttal és egyértelmű tájékoztatással.',
        },
      ],
      steps: [
        { title: 'Küldje el a projektet', body: 'Írja le az igényeit, vagy küldjön vázlatokat és referenciaképeket.' },
        { title: 'Tervezés és minta', body: 'Elkészítjük a műszaki rajzokat, és 7–12 napon belül fizikai mintát küldünk.' },
        { title: 'Jóváhagyás és gyártás', body: 'Az Ön jóváhagyása után a gyártás 25–35 napot vesz igénybe, több ponton végzett minőség-ellenőrzéssel.' },
        { title: 'Szállítás és ajánlások', body: 'Globális export professzionális csomagolással, és ismételt rendelések támogatásával, állandó minőség mellett.' },
      ],
      caseStudy: {
        title: 'Egy szabadidőmárka termékkínálatának bővítése',
        body: 'Egy szabadidő-felszerelést gyártó márka a kajakos sportokkal együtt saját kajakdeszkával lépett piacra. Egy előzetes vázlatból fejlesztettük ki a deszkát, a minta jóváhagyását 15 nap alatt kaptuk meg, az első gyártási sorozatot pedig 25–35 nap alatt valósítottuk meg.',
        tags: ['Deszkafejlesztés', 'Márkagrafika', 'Első gyártási sorozat'],
      },
      faqs: [
        {
          q: 'Az Ötletem alapján fejleszthetnek egy SUP terméket?',
          a: 'Igen. Segítünk értékelni az igényeket és kifejleszteni egy gyártásra kész megoldást — a koncepttől és a műszaki rajzoktól a fizikai mintáig.',
        },
        {
          q: 'Testreszabható a SUP grafikája és a színe?',
          a: 'Igen. A grafikák, a színek és a márkaelemek a projekt igényei szerint fejleszthetők.',
        },
        {
          q: 'Mi az egyedi SUP gyártás minimális rendelési mennyisége?',
          a: 'A volumenű egyedi gyártás modellenként 90–100+ darabbal indul, a meglévő platformokon futó pilot sorok pedig 20–50 darabbal. A nagyobb mennyiségek jobb egységárat tesznek lehetővé, az ismételt rendelések pedig megőrzik a formákat és a rajzokat.',
        },
        {
          q: 'A deszka mely elemei testreszabhatók?',
          a: 'Az alak és a méretek, a kialakítás és az anyagok, a grafika és a logó, az EVA felület elrendezése, a tartozékok (lapát, szivattyú, hüvely) és a csomagolás.',
        },
        {
          q: 'Kínálnak mintát a gyártás előtt?',
          a: 'Igen — bármely gyártási sorozat előtt fizikai mintát készítünk és hagyunk jóvá. A minta elkészítésének határideje általában 7–12 nap.',
        },
        {
          q: 'Használhatom csak a márkaanyagokat, saját designcsapat nélkül?',
          a: 'Igen. Designcsapatunk a logóból, a márkaszínekből vagy egy előzetes konceptből gyártásra kész grafikát fejleszt.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Megbeszéljük az Ön egyedi SUP projektjét',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Saját márkás SUP deszkák',
      metaTitle: 'Saját márkás SUP gyártás | Egyedi gyártás',
      metaDescription:
        'Az iSupfactory támogatja a saját márkás SUP gyártását a meglévő márkák számára, a specifikációktól a gyártásig segítve az egyedi SUP termékek fejlesztését.',
      kicker: 'Saját márkás SUP deszkák',
      serviceType: 'Saját márkás SUP gyártás',
      answer:
        'A saját márkás gyártás az Ön márkáját bevált, gyártásra kész SUP platformokra helyezi, új formák nélkül. Válasszon alapmodellt, alkalmazza a logót, a színeket, a csomagolást és a tartozékokat, és rendeljen 150 m-es tekercsenként 90–100+ darabtól (volumen). Ez a leggyorsabb és a legkisebb kockázatú bevezetési út; a minták 7–12 napot, a gyártás a rendelés után 25–35 napot vesz igénybe.',
      h1: 'Saját márkás SUP gyártás támogatása az Ön márkájához',
      intro: [
        'A saját márkás gyártás lehetővé teszi, hogy saját márkájával induljon eződeszka-kínálat, formákba vagy gyárba való befektetés nélkül. A logó, a színek és a csomagolás minőségileg ellenőrzött platformokra kerülnek, a mennyiségek pedig a kereslettel együtt nőnek.',
        'A termékoldalt mi vállaljuk, hogy Ön a márkaoldalra koncentrálhasson: a dizájn, a csomagolás és az ismételt rendelések kezelése nálunk van.',
      ],
      scenario: {
        title: 'Van márkája, és szüksége van egy rá épülő termékre',
        body: 'Márkaidentitás készlet nélkül. Olyan értékesíthető eződeszka-kínálatot szeretne, amely az Ön nevét viseli, az üzlet szakaszának megfelelő mennyiségekben — az első validáló tételtől az újratáborított flottákig.',
      },
      pairs: [
        {
          problem: 'A márka csak a címkén jelenik meg, a termék viszont továbbra is általánosnak tűnik.',
          solution: 'Teljes márkaintegráció: deszkagra és logó, EVA felület, lapát, szivattyú, hüvely és márkás csomagolás.',
        },
        {
          problem: 'Az első rendelések arra kényszerítik, hogy száz darabot vásároljanak, amelyeket esetleg nem adnak el.',
          solution: 'Kezdjen 20–50 darabos pilot tétellel egy standard platformon, majd lépjen át a 90–100+ darabos szabványos volumenű sorozatra — a nagy tételek előtt validálja a piacot.',
        },
        {
          problem: 'A design és a csomagolás fejlesztése elérhetetlennek tűnik.',
          solution: 'Az Ön márkaanyagait designcsapatunk deszkagra való grafikává és gyártásra kész csomagolássá alakítja.',
        },
        {
          problem: 'Az ismételt rendelések minőség vagy rendelkezésre állás tekintetében ingadoznak.',
          solution: 'A formák és a rajzok az Öné maradnak, az ismételt rendelések pedig ugyanazon ellenőrzött platformokon, állandó minőséggel készülnek.',
        },
      ],
      steps: [
        { title: 'Mutassa be a márkát', body: 'Küldje el a logót, a színeket és a meglévő márkaanyagokat.' },
        { title: 'Fejlesztjük a grafikát', body: 'Megtervezzük a deszka grafikáját, az EVA elrendezését és a csomagolást az Ön márkájához igazítva.' },
        { title: 'Hagyja jóvá a mintát', body: 'Egy fizikai minta erősíti meg a színeket, a felületeket és a csomagolást.' },
        { title: 'Gyártás és szállítás', body: 'A gyártás a kívánt mennyiségben történik, a minőség-ellenőrzést és az exportot végig kezeljük.' },
      ],
      caseStudy: {
        title: 'Új márka, első gyártási rendelés',
        body: 'Egy sportáru-kereskedő saját eződeszka-kínálatot indított, kizárólag egy logóból kiindulva. Elkészítettük a deszka és a csomagolás teljes grafikáját, legyártottunk egy 50 darabos első tételt a piaci teszteléshez, majd egyetlen szezonon belül teljes gyártási rendelésre scale-eltünk.',
        tags: ['Márkafejlesztés', 'Csomagolásdizajn', 'Felfuttatott gyártás'],
      },
      faqs: [
        {
          q: 'Mi a saját márkás SUP gyártás?',
          a: 'A saját márkás SUP gyártás lehetővé teszi a vállalatok számára, hogy saját márkájuk alatt adjanak el SUP termékeket, egyedi specifikációkkal és gyártási támogatással.',
        },
        {
          q: 'A meglévő márkák fejleszthetnek új SUP termékeket?',
          a: 'Igen. Az iSupfactory támogatja azokat a márkákat, amelyek az SUP termékek felé szeretnének bővülni — a termékkiválasztás, a specifikációk igazítása, az egyedi grafika és a gyártás terén.',
        },
        {
          q: 'Mit tartalmaz a saját márkás SUP program?',
          a: 'Az Ön márkája magán a deszkán — grafika, logó, EVA felület — plusz opcionálisan lapát, szivattyú, hátizsák és márkás csomagolás: egy teljes termék, amely az Ön nevével értékesíthető.',
        },
        {
          q: 'Módosítható a design a rendelések között?',
          a: 'Igen. Miután a márkaanyagok gyártásra készen állnak, az ismételt rendelések bármikor megújíthatják a grafikát, a színeket vagy a csomagolást.',
        },
        {
          q: 'Csak egy logónk van. Ebben mégis tud segíteni?',
          a: 'Igen. Designcsapatunk a logóból és a márka színeiből kiindulva elkészíti a deszka és a csomagolás teljes grafikáját.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Megbeszéljük a saját márkás projektet',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Eződeszkák resortokhoz',
      metaTitle: 'Egyedi SUP felszerelés resortokhoz | Saját márkás deszkák',
      metaDescription:
        'Hozzon létre egyedi SUP felszerelést resortokhoz és szállodákhoz saját márkás deszkákkal, tartozékokkal és gyártási támogatással az iSupfactorytól.',
      kicker: 'Eződeszkák resortokhoz',
      serviceType: 'SUP felszerelés resortokhoz és szállodákhoz',
      answer:
        'Saját márkás felfújható SUP-ket szállítunk resortokhoz és szállodákhoz, a vendégek napi használatára tervezve: nagy nyomású drop-stitch kialakítás, megerősített RF hegesztések, lépcsőzetes mennyiségek a 20–50 darabos pilot sortól a 90–100+ darabos flottaindításig. A deszkák az Ön logóját és színeit viselik, és tanácsot adunk a tárolásról, a karbantartásról és az ismételt rendelések ütemezéséről.',
      h1: 'Egyedi SUP felszerelési megoldások resortokhoz és szállodákhoz',
      intro: [
        'A resortok eződeszka flottáinak ki kell bírniuk a vendégek napi használatát, könnyen tárolhatónak kell lenniük a szezonok között, és viselniük kell az Ön márkáját. Tartós, vendégbarát deszkákat építünk az Ön színeiben, a flottatervet pedig az Ön működéséhez igazítjuk.',
        'A mennyiségeket a használati minták alapján ajánljuk, nem feltételezésekből — az ismételt rendelések programja pedig szezonról szezonra frissen tartja a flottát.',
      ],
      scenario: {
        title: 'Vízi programot szervez a vendégeknek',
        body: 'A vendégek emlékezetesebb vízi élményt várnak, a felszerelés pedig az Ön tulajdona. Önnél tartós, napi kölcsönzésre alkalmas, könnyen tárolható és a resort arculatához igazított deszkákra van szükség.',
      },
      pairs: [
        {
          problem: 'A vendégflották gyorsan elhasználódnak a napi kölcsönzésben.',
          solution: 'Kölcsönzési igénybevételre tervezett kialakítás, megerősített szélekkel és UV-álló anyagokkal, ismételt ülésekhez.',
        },
        {
          problem: 'A szezonon kívül korlátozott a tárolási tér.',
          solution: 'Könnyen tárolható felfújható változatok, amelyek a szezon végén egy szekrénybe elférnek.',
        },
        {
          problem: 'A felszerelés általánosnak tűnik, és nem tükrözi az Ön tulajdonjogát.',
          solution: 'Teljes deszkára kiterjedő grafika, logó és EVA jelölés a resort színeiben — a saját márkás tartozékokkal együtt.',
        },
        {
          problem: 'A flotta cseréje és megújítása nincs összehangolva.',
          solution: 'Flottára vonatkozó ismételt rendelési program, állandó minőséggel, alkatrésztámogatással és a mennyiségekre vonatkozó reális ajánlásokkal.',
        },
      ],
      steps: [
        { title: 'Írja le a működést', body: 'A vendégek száma, a partszakasz hossza, a tárolási körülmények és a szezon hossza.' },
        { title: 'Kapjon flotta-tervet', body: 'A használati minták alapján ajánljuk a deszkatípusokat és a mennyiségeket.' },
        { title: 'Hagyja jóvá a mintát', body: 'Az Ön színei és logója egy fizikai deszkán erősülnek meg.' },
        { title: 'Fogadja el és tartsa karban', body: 'Szállítás, alkatrészek és ismételt rendelési program a jövőbeli szezonokra.' },
      ],
      caseStudy: {
        title: 'Vendégflotta egy tengerparti resortban',
        body: 'Egy tengerparti resort 40 saját márkás felfújható deszkával bővítette a strandprogramját, a resort színeiben, saját márkás lapátokkal és szivattyúkkal. A deszkákat a szezonon kívül egyetlen szekrényben tárolják, a flottát pedig a második szezon után azonos minőséggel újították meg.',
        tags: ['Saját márkás vendégflotta', 'Felfújható tárolás', 'Szezonális megújítás'],
      },
      faqs: [
        {
          q: 'Testreszabhatják a resortok a SUP felszerelést a saját logójukkal?',
          a: 'Igen. A resortok a projekt igényei szerint testreszabhatják a grafikát, a színeket és a tartozékokat — a teljes deszkára kiterjedő márkaidentitással, az üzemeltető saját színeiben.',
        },
        {
          q: 'Tudnak több SUP eszközt szállítani egy resort működéséhez?',
          a: 'Igen. A gyártási megoldások a flotta igényeihez igazíthatók, az induló flottától a szezonális megújítási programokig.',
        },
        {
          q: 'Hány deszkára van szüksége egy resortnak?',
          a: 'A legtöbb resort 20–50 deszkával indul, és a kereslettel együtt növekszik. A mennyiségeket a vendégek száma és a partszakasz hossza alapján ajánljuk, nem feltételezésekből.',
        },
        {
          q: 'Alkalmasak-e a felfújható deszkák resortokban való használatra?',
          a: 'Igen. A modern felfújható SUP deszkák rendkívül tartósak, és sokkal könnyebben tárolhatók és szállíthatók — az ezzel járó előnyök különösen a korlátozott tárolási térrel rendelkező resortok számára érvényesek.',
        },
        {
          q: 'Hordozhatja a flotta a logónkat és a színeinket?',
          a: 'Igen — a teljes deszkára kiterjedő grafika, a logó nyomtatása, az EVA felület jelölése és a saját márkás tartozékok a resort programjának részei.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Kérjen SUP megoldást az Ön resortjához',
    },
    {
      slug: 'club-sup',
      navLabel: 'Egyedi csapatdeszkák klubokhoz',
      metaTitle: 'Egyedi SUP felszerelés klubokhoz és csapatokhoz',
      metaDescription:
        'Az iSupfactory egyedi SUP felszerelési megoldásokat kínál kluboknak, csapatoknak és rendezvényeknek, beleértve a grafikát, a specifikációkat és a gyártási támogatást.',
      kicker: 'Egyedi csapatdeszkák klubokhoz',
      serviceType: 'SUP felszerelés klubokhoz és csapatokhoz',
      answer:
        'A klubok és a csapatok tartós, egységes flottát kapnak a saját színeikben: a logó elhelyezését, a lapátok egyedi hosszát és a tartozékkészleteket egyetlen szabványosított deszkaspecifikációba foglaljuk, hogy az ismételt rendelések mellett a javítások és az alkatrészek egyszerűek maradjanak. A minimális mennyiség 90–100+ darabtól (volumen) indul; a specifikáció kezdeti validálásához 20–50 darabos pilot sorok is rendelkezésre állnak.',
      h1: 'Egyedi SUP felszerelés klubokhoz és csapatokhoz',
      intro: [
        'A kajakos kluboknak olyan deszkákra van szükségük, amelyek bírják a napi edzést, a csapatot reprezentálják, és az ismételt rendelések mellett is egységesek maradnak. Egyedi csapatdeszkákat gyártunk a klub nevével és színeivel, flottaárakhoz igazított árakon.',
        'A klubprogramok része a gyakorlati oldal is: alkatrészek, javítási útmutatók és támogatás az ismételt rendelésekhez, azonos minőséggel.',
      ],
      scenario: {
        title: 'A klub edzéseket és csapatfoglalkozásokat szervez',
        body: 'A deszkákat a tagok naponta használják, és a klubot képviselik rendezvényeken és versenyeken. Tartós, a klub identitását viselő csapatfelszerelést szeretnének, anélkül, hogy a gyárral való kapcsolatot egyedül kellene kezelniük.',
      },
      pairs: [
        {
          problem: 'Az edződeszkák intenzív, ismételt használat mellett romlanak.',
          solution: 'Megerősített kialakítás, napi professzionális használatra tervezve, javítási útmutatókkal és alkatrésztámogatással.',
        },
        {
          problem: 'A flotta egyenletlennek és márkátlannak tűnik.',
          solution: 'A klub neve, színei és logója minden deszkára kerül, így egységes csapatflottát kap.',
        },
        {
          problem: 'A flotta bővítése megfelelő készlet keresését jelenti.',
          solution: 'Az ismételt rendelések ugyanazon ellenőrzött platformokon készülnek, hogy az új deszkák illeszkedjenek a meglévőkhöz.',
        },
        {
          problem: 'Korlátozott a flotta költségvetése.',
          solution: 'Flottaárak és egy dedikált kapcsolattartási pont az ismételt rendelésekhez, az alkatrészekhez és a karbantartási kérdésekhez.',
        },
      ],
      steps: [
        { title: 'Mutassa be a klubot', body: 'A tagok száma, a foglalkozások típusai és a jelenlegi felszerelés.' },
        { title: 'Válassza ki a deszkatípusokat', body: 'Edző-, kezdő- és csapatformák, amelyek az Ön programjához igazodnak.' },
        { title: 'Adja hozzá a klub identitását', body: 'A klub neve, színei és logója a deszkákon és a tartozékokon.' },
        { title: 'Rendeljen és bővítse', body: 'A flotta ellátása, az alkatrészek és az állandó ismételt rendelések.' },
      ],
      caseStudy: {
        title: 'Egy klub flottájának megújítása',
        body: 'Egy kajakos klub megújította az identitását, és 25 saját márkás edződeszkával, valamint alkatrészekkel cserélte le a flottáját. A tagok azonos felszerelésen edzenek, a klub pedig a következő szezonban azonos ismételt rendeléssel bővítette a flottát.',
        tags: ['A klub identitása', 'Flotta-megújítás', 'Alkatrésztámogatás'],
      },
      faqs: [
        {
          q: 'Testreszabhatják a SUP klubok a csapatdeszkákat?',
          a: 'Igen. A klubok testreszabhatják a grafikát, a színeket és a termék konfigurációját — a klub neve, színei és logója minden deszkán.',
        },
        {
          q: 'Támogatják-e az eseményekhez szükséges SUP gyártását?',
          a: 'Igen. A gyártási terv az esemény igényei szerint készíthető el, beleértve az eseménykiadásban deszkákat és tartozékokat.',
        },
        {
          q: 'Mely deszkák a legalkalmasabbak a klub edzéséhez?',
          a: 'Stabil, tartós deszkák, amelyek a tagok szintjéhez igazodnak — széles formák a kezdők és az órák részére, valamint kajakformák a kitartásedzéshez.',
        },
        {
          q: 'Kínálnak flottaárat a kluboknak?',
          a: 'Igen — a volumenárak a klubflottákra vonatkoznak, egy dedikált kapcsolattartási ponttal az ismételt rendelésekhez, az alkatrészekhez és a karbantartási kérdésekhez.',
        },
        {
          q: 'Javíthatók vagy cserélhetők-e a sérült deszkák?',
          a: 'Alkatrészeket, javítási útmutatókat és támogatást nyújtunk az ismételt rendelésekhez, hogy a flotta egységes maradjon.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Megbeszéljük a klub SUP projektjét',
    },
    {
      slug: 'school-sup',
      navLabel: 'Eződeszka program iskoláknak',
      metaTitle: 'SUP felszerelés iskoláknak | Testreszabott eződeszkák oktatáshoz',
      metaDescription:
        'Kínáljon biztonságos és megbízható SUP felszerelési megoldásokat iskoláknak, táboroknak és szervezeteknek, egyedi gyártási támogatással az iSupfactorytól.',
      kicker: 'Eződeszka program iskoláknak',
      serviceType: 'SUP felszerelés iskolákhoz és programokhoz',
      answer:
        'Iskoláknak és oktatási programoknak stabil, kezdőbarát deszkákat szállítunk, kinyomtatott biztonsági útmutatókkal, bélésett fogantyús lapátokkal és védő tartozékokkal, a tanulók számához és a tárolási rendszerhez igazítva. A szabványos volumenű tétel 150 m-es tekercsenként 90–100+ darab, 20–50 darabos pilot sorokkal; a szállítási határidők támogatják az iskola beszerzési ciklusát.',
      h1: 'Biztonságos és megbízható SUP megoldások iskolákhoz és programokhoz',
      intro: [
        'Az iskolák másképp működtetik a vizes sportokat: nagyobb osztályok, vegyes szintek, szigorú biztonsági elvárások és oktatási költségvetések. Iskolai programunk stabil, kezdőbarát deszkákat, az osztálylétszámhoz igazított csomaglehetőségeket és oktatói szemléletű tanácsadást kínál.',
        'A tömeges beszerelés és az ismételt rendelések támogatása évről évre biztosítja a felszerelés elérhetőségét az új évfolyamok számára.',
      ],
      scenario: {
        title: 'Vizes sportot tanít a tanulóknak',
        body: 'Az osztályok nagyok, az előképzettség szintjei eltérnek. Stabil és biztonságos deszkákra van szükségük azoknak, akik először próbálkoznak, mennyiségekre, amelyek megfelelnek az osztálylétszámnak, és egy felszerelési programra, amely belefér az iskola költségvetésébe és beszerzési ciklusába.',
      },
      pairs: [
        {
          problem: 'A tanulóknak maximális stabilitásra van szükségük a vízen.',
          solution: 'Széles, nagy térfogatú deszkák a kezdőknek, valamint többfős deszkák, amelyek megkímélik azokat, akik először próbálkoznak.',
        },
        {
          problem: 'Az osztálylétszám nagy mennyiségben, egységes felszerelést igényel.',
          solution: 'Programonkénti tömeges árak az osztályoknak szükséges mennyiségekre, minden deszkán azonos minőséggel.',
        },
        {
          problem: 'Az oktatók korlátozott eszközökkel kezelik a biztonságot.',
          solution: 'A deszkákhoz egyértelmű használati útmutató jár, és a vízterület alapján ajánlunk mennyiségeket és elhelyezést.',
        },
        {
          problem: 'A felszerelésnek több tanévet kell kibírnia.',
          solution: 'Megerősített kialakítás, valamint alkatrészek és ismételt rendelések támogatása a program teljes élettartama alatt.',
        },
      ],
      steps: [
        { title: 'Mutassa be a programot', body: 'Az osztálylétszám, a vízterület, az oktatók szervezete és a költségvetési ciklus.' },
        { title: 'Építse fel a csomagot', body: 'A deszkák típusai és mennyiségei az oktatás, nem pedig a feltételezések alapján.' },
        { title: 'Hagyja jóvá a mintát', body: 'Ellenőrizze a stabilitást, a kialakítást és a felületeket egy fizikai deszkán.' },
        { title: 'Szállíttasson és újíttasson', body: 'Tömeges beszerelés, alkatrészek és ismételt rendelések az új évfolyamokhoz.' },
      ],
      caseStudy: {
        title: 'Iskolai vizes sport program',
        body: 'Egy iskola választható vizes sport szakot indított 15 kezdődeszkából álló flottával, valamint az első órákhoz többfős deszkákkal. Az oktatók a stabilabb platformok miatt az első alkalmas gyorsabb haladást jelentettek, a program pedig a következő évben azonos ismételt rendeléssel újította a felszerelést.',
        tags: ['Kezdőflotta', 'Programindítás', 'Megújítási rendelések'],
      },
      faqs: [
        {
          q: 'Milyen SUP felszerelés alkalmas iskolákhoz?',
          a: 'A SUP felszerelés kiválasztása függ a felhasználók életkorától, a használati környezettől és a program elvárásaitól — a széles, stabil deszkák az oktatás szokásos választásai.',
        },
        {
          q: 'Testreszabhatják az iskolák a SUP felszerelést?',
          a: 'Igen. Az iskolák a saját programjuknak megfelelően testreszabhatják a grafikát, a színeket és a felszerelési csomagokat.',
        },
        {
          q: 'Mely deszkák a legjobbak az iskolai SUP órákhoz?',
          a: 'A széles, stabil kezdődeszkák és a többfős deszkák ideálisak — térfogatuk miatt megkímélik azokat, akik először próbálkoznak, és stabilak több evezővel.',
        },
        {
          q: 'Igazíthatók-e a mennyiségek az osztálylétszámunkhoz?',
          a: 'Igen — a programárak az osztályoknak szükséges mennyiségekre épülnek, a számokat pedig a vízterület és a tanulók rotációja alapján ajánljuk.',
        },
        {
          q: 'Az oktatási beszerzési határidők szerint dolgoznak?',
          a: 'Igen. A minták és a gyártás határidejét az oktatási költségvetési és szezonális ciklusokhoz igazítjuk.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Megbeszéljük az iskola SUP programját',
    },
  ],
  ja: [
    {
      slug: 'custom-sup',
      navLabel: 'カスタムSUP製造',
      metaTitle: 'カスタムSUP開発 | カスタマイズされたパドルボードソリューション',
      metaDescription:
        'iSupfactoryでカスタムSUP製品を開発しましょう。企業・団体の製品要件、カスタマイズ、試作、製造をサポートします。',
      kicker: 'カスタムSUPメーカー',
      serviceType: 'カスタムSUP製品開発',
      answer:
        '当社は、お客様のご要件 — シェイプ、グラフィック、材料、包装 — に基づき、エンジニアリング、サンプリング、生産を経て、カスタムインフレータブルSUP、ハードボード、アクセサリーを開発します。カスタムプロジェクトは150 mロールあたり90〜100+台（ボリューム）から開始します。サンプルは7〜12日で出荷され、生産は確定PO・デポジット後25〜35日で行われます。',
      h1: 'お客様のご要件に合わせたカスタムSUP製品',
      intro: [
        'お客様には、自社工場を運営することなく、仕様どおりに製造されたパドルボード — シェイプ、グラフィック、材料、包装 — が必要です。当社は、ご要件を受け取り、納品可能な製品としてお返しする製造パートナーです。',
        'すべてのプロジェクトは、デザイン、サンプル、生産、納品を管理する専任スペシャリストが担当するため、注文の状況を常に把握していただけます。',
      ],
      scenario: {
        title: '仕様どおりに製造されたボードが必要です',
        body: 'カタログからの選択ではなく、製品のご要件です。お客様のシェイプのご希望、グラフィック、品質レベル、包装。当社が実績あるプラットフォーム上でエンジニアリング、サンプリング、生産を行い、最初の小ロットから柔軟に対応します。',
      },
      pairs: [
        {
          problem: '工場のカタログは、変更できない既成デザインしか提供しない。',
          solution: '最初のサンプルから本格的な量産まで、お客様のシェイプ、グラフィック、仕様に合わせたカスタムボードを製造します。',
        },
        {
          problem: '大きな最小注文数は、市場が検証される前に在庫を抱えさせてしまう。',
          solution: 'カスタムボリューム生産はデザインあたり90〜100+台から、既存プラットフォームでのパイロットロットは20〜50台から — 最初のロットは小さく抑えながら、単価は適正に保ちます。',
        },
        {
          problem: 'お客様側にデザインやエンジニアリングのチームがない。',
          solution: '当社社内のデザイン・エンジニアリングチームが、アイデア、スケッチ、参考ボードを量産可能な図面に変換します。',
        },
        {
          problem: '工場の品質が不明で、コミュニケーションも遅い。',
          solution: 'プロジェクトスペシャリストが、サンプル、QCマイルストーン、納期を最初から最後まで一元管理します — 単一の窓口で、明確な報告を提供します。',
        },
      ],
      steps: [
        { title: 'プロジェクトをご送信', body: 'ご要件をお聞かせいただくか、スケッチや参考画像をお送りください。' },
        { title: 'デザインとサンプル', body: '図面を開発し、7〜12日以内に実物サンプルを発送します。' },
        { title: '承認と生産', body: 'ご承認後、生産は多段階のQCを実施しながら25〜35日で行われます。' },
        { title: '納品と再発注', body: 'プロフェッショナルな梱包による世界規模の輸出と、一貫した品質での再発注サポート。' },
      ],
      caseStudy: {
        title: 'アウトドアブランドの製品ライン拡張',
        body: 'アウトドアギアブランドが、ブランド名義のツーリングボードでパドルスポーツに参入しました。当社は大まかなスケッチからボードを開発し、15日でサンプル承認に到達、最初の生産ロットを25〜35日で製造しました。',
        tags: ['ボード開発', 'ブランドグラフィック', '初回生産ロット'],
      },
      faqs: [
        {
          q: 'アイデアからSUP製品を開発してもらえますか？',
          a: 'はい。ご要件の評価をサポートし、コンセプトや図面から実物サンプルまで、量産可能なソリューションを開発します。',
        },
        {
          q: 'SUPのグラフィックやカラーはカスタマイズできますか？',
          a: 'はい。カスタムグラフィック、カラー、ブランド要素はプロジェクト要件に応じて開発できます。',
        },
        {
          q: 'カスタムSUP製造の最小注文数はいくつですか？',
          a: 'カスタムボリューム生産はデザインあたり90〜100+台から、既存プラットフォームでのパイロットロットは20〜50台からです。数量が増えるほど単価は改善され、再発注ではお客様の金型とデザインを維持します。',
        },
        {
          q: 'ボードのどの部分をカスタマイズできますか？',
          a: 'シェイプと寸法、構造と材料、グラフィックとロゴ、EVAパッドレイアウト、アクセサリー（パドル、ポンプ、バッグ）、包装。',
        },
        {
          q: '生産前にサンプルは提供されますか？',
          a: 'はい — すべての生産ロットの前に実物サンプルを制作し、承認を得ます。サンプルの期間は通常7〜12日です。',
        },
        {
          q: 'フルデザインチームがなくても、ブランドアセットだけを扱ってもらえますか？',
          a: 'はい。当社のデザインチームが、お客様のロゴ、ブランドカラー、または大まかなコンセプトから量産可能なアートワークを開発します。',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'カスタムSUPプロジェクトについて相談する',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'プライベートラベルパドルボード',
      metaTitle: 'プライベートラベルSUP製造 | カスタムSUP生産',
      metaDescription:
        'iSupfactoryは、既存ブランドに向けてプライベートラベルSUP製造をサポートし、仕様策定から生産までカスタマイズされたSUP製品の開発を支援します。',
      kicker: 'プライベートラベルパドルボード',
      serviceType: 'プライベートラベルSUP製造',
      answer:
        'プライベートラベルは、新規金型なしで、実績があり即生産可能なSUPプラットフォームに貴社ブランドを掲載します。ベースモデルを選び、ロゴ、カラー、包装、アクセサリーを適用し、150 mロールあたり90〜100+台（ボリューム）からご注文いただけます。最も早くリスクの低い立ち上げ方法です — サンプルは7〜12日、生産はPO後25〜35日です。',
      h1: '貴社ブランドのためのプライベートラベルSUP製造サポート',
      intro: [
        'プライベートラベル生産により、金型や工場への投資なしに、自社ブランドのパドルボードラインを立ち上げられます。お客様のロゴ、カラー、包装が品質検証済みのプラットフォームに施され、数量は需要に合わせて拡大できます。',
        '当社が製品側をサポートするため、お客様はブランド側に集中できます: デザイン、包装、再発注管理は当社が対応します。',
      ],
      scenario: {
        title: 'ブランドは持っている — その下に置く製品が必要です',
        body: '在庫のないブランドアイデンティティ。お客様の名前を冠した販売可能なパドルボードラインを、段階に合った数量で — 最初の検証バッチから繰り返しのフリートまで。',
      },
      pairs: [
        {
          problem: 'ステッカーだけのブランディング — 製品は既成品のままに見える。',
          solution: 'ボードグラフィック、ロゴ、EVAパッドレイアウト、ブランドパドル、ポンプ、バッグ、包装までのフルブランド統合。',
        },
        {
          problem: '最初の注文で、売れるかどうか不明な数百台の購入を強いられる。',
          solution: '標準プラットフォームで20〜50台のパイロットバッチから開始し、その後90〜100+台の標準ボリュームロットへ拡大 — 大量発注の前に市場を検証できます。',
        },
        {
          problem: 'デザインや包装の開発は手が届かないと感じられる。',
          solution: 'お客様のブランドアセットを、当社のデザインチームが量産可能なボード・包装アートワークに変換します。',
        },
        {
          problem: '再発注で品質や供給がばらつく。',
          solution: '金型とデザインはお客様のものとして維持され、再発注は同じ検証済みプラットフォームで一貫した品質により実施されます。',
        },
      ],
      steps: [
        { title: 'ブランドを共有', body: 'ロゴ、カラー、既存のブランドアセットをお送りください。' },
        { title: 'アートワークを開発', body: 'ブランドに合わせてボードグラフィック、EVAレイアウト、包装をデザインします。' },
        { title: 'サンプルを承認', body: '実物サンプルでカラー、仕上げ、包装を確認します。' },
        { title: '生産と納品', body: 'ご指定数量で生産し、QCと輸出まで一貫して対応します。' },
      ],
      caseStudy: {
        title: '新規ブランドの初回生産注文',
        body: 'スポーツリテーラーが、ロゴだけで自社パドルボードラインを立ち上げました。当社がボードと包装のフルアートワークを開発し、市場テスト用に50台の初回ロットを製造、その後1シーズン以内に本格的な生産注文へ拡大しました。',
        tags: ['ブランド開発', '包装デザイン', 'スケール生産'],
      },
      faqs: [
        {
          q: 'プライベートラベルSUP製造とは何ですか？',
          a: 'プライベートラベルSUP製造は、企業がカスタマイズされた仕様と生産サポートのもと、自社ブランドでSUP製品を販売できるようにするものです。',
        },
        {
          q: '既存ブランドも新しいSUP製品を開発できますか？',
          a: 'はい。iSupfactoryは、SUP製品への拡大を検討するブランドをサポートします — 製品選定、仕様調整、カスタムグラフィック、製造まで。',
        },
        {
          q: 'プライベートラベルSUPプログラムには何が含まれますか？',
          a: 'ボード自体への貴社ブランド — グラフィック、ロゴ、EVAパッド — に加え、オプションでブランドパドル、ポンプ、バックパック、包装: お客様の名前で販売できる完全な製品です。',
        },
        {
          q: '注文のたびにデザインを変更できますか？',
          a: 'はい。ブランドアセットが量産可能な状態になれば、再発注時にいつでもグラフィック、カラー、包装をリフレッシュできます。',
        },
        {
          q: 'ロゴしかありません。それでもサポートしてもらえますか？',
          a: 'はい。当社のデザインチームが、お客様のロゴとブランドカラーからボードと包装のフルアートワークを開発します。',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'プライベートラベルプロジェクトについて相談する',
    },
    {
      slug: 'resort-sup',
      navLabel: 'リゾートパドルボード',
      metaTitle: 'リゾート向けカスタムSUP設備 | ブランドボード',
      metaDescription:
        'iSupfactoryのブランドボード、アクセサリー、生産サポートにより、リゾートやホテル向けにカスタマイズされたSUP設備を整えられます。',
      kicker: 'リゾートパドルボード',
      serviceType: 'リゾート・ホテルSUP設備',
      answer:
        '当社はリゾートやホテル向けに、日常のゲスト利用のために製造されたブランドインフレータブルSUPを供給します: 高圧ドロップステッチ構造、補強シーム、20〜50台のパイロットからフリート展開時の90〜100+台までの段階的MOQ。ボードには貴社のロゴとカラーが施され、保管、メンテナンス、再発注スケジュールについても助言します。',
      h1: 'リゾート・ホテル向けカスタムSUP設備ソリューション',
      intro: [
        'リゾートのパドルボードフリートは、日常のゲスト利用に耐え、シーズンオフにはコンパクトに保管でき、貴社ブランドを運ぶ必要があります。当社は貴社のカラーで頑丈でゲストに優しいボードを製造し、運営形態に合わせたフリートプログラムを構築します。',
        '数量のご提案は推測ではなく利用パターンに基づき、再発注プログラムによりフリートをシーズンごとに新鮮に保ちます。',
      ],
      scenario: {
        title: 'ゲスト向けウォーターアクティビティを運営しています',
        body: 'ゲストは思い出に残る水上体験を期待し、設備は施設の顔です。日常のレンタルに耐える耐久性、収納のしやすさ、リゾートに合わせたブランディングを備えたボードが必要です。',
      },
      pairs: [
        {
          problem: 'ゲストフリートは日常のレンタル利用ですぐに傷む。',
          solution: '補強レールと耐UV材料を備えたレンタルグレードの構造で、繰り返しの利用に耐えるように製造。',
        },
        {
          problem: 'シーズンオフの保管スペースが限られている。',
          solution: 'シーズン終了時にはクローゼットに収まる、保管しやすいインフレータブルオプション。',
        },
        {
          problem: '設備が既成品に見えて、施設らしさがない。',
          solution: 'リゾートカラーでの全面グラフィック、ロゴ、EVAブランディング — ブランドアクセサリーも含めて。',
        },
        {
          problem: 'フリートの交換・リフレッシュが非効率に行われている。',
          solution: '一貫した品質、交換部品サポート、正直な数量ガイダンス付きのフリート再発注プログラム。',
        },
      ],
      steps: [
        { title: '運営内容をお聞かせください', body: 'ゲスト数、水辺の環境、保管状況、シーズンの長さ。' },
        { title: 'フリートプランを受け取る', body: '利用パターンに基づいてボードタイプと数量をご提案します。' },
        { title: 'ブランドサンプルを承認', body: '実物ボードで貴社のカラーとロゴを確認します。' },
        { title: '受け取りとメンテナンス', body: '納品、交換部品、将来のシーズンに向けた再発注プログラム。' },
      ],
      caseStudy: {
        title: '海辺のリゾートのゲストフリート',
        body: '海辺のリゾートが、リゾートカラーの40台のブランドインフレータブルボード — ブランドパドルとポンプを含む — でビーチプログラムを整備しました。ボードはシーズンオフに1つのクローゼットに収まり、2シーズン目の後に一貫した品質でフリートがリフレッシュされました。',
        tags: ['ブランドゲストフリート', 'インフレータブル保管', 'シーズンリフレッシュ'],
      },
      faqs: [
        {
          q: 'リゾートはロゴ入りのSUP設備をカスタマイズできますか？',
          a: 'はい。リゾートはプロジェクト要件に応じてグラフィック、カラー、アクセサリーをカスタマイズできます — 施設カラーでの全面ブランディングです。',
        },
        {
          q: 'リゾート運営向けに複数台のSUPを供給できますか？',
          a: 'はい。スターターフリートからシーズン更新プログラムまで、フリート要件に応じた生産ソリューションを開発できます。',
        },
        {
          q: 'リゾートには何台のボードが必要ですか？',
          a: '多くのリゾートは20〜50台から始め、需要に合わせて拡大します。数量は推測ではなく、ゲスト数と水辺の環境に基づいてご提案します。',
        },
        {
          q: 'インフレータブルボードはリゾート利用に適していますか？',
          a: 'はい。最新のインフレータブルSUPボードは非常に耐久性が高く、保管や輸送がはるかに容易です — 保管スペースが限られたリゾートに人気の選択肢です。',
        },
        {
          q: 'フリートに当社のロゴとカラーを入れることはできますか？',
          a: 'はい — 全面グラフィック、ロゴ印刷、EVAパッドブランディング、ブランドアクセサリーはすべてリゾートプログラムに含まれます。',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'リゾートSUPソリューションを依頼する',
    },
    {
      slug: 'club-sup',
      navLabel: 'カスタムSUPチームボード',
      metaTitle: 'クラブ・チーム向けカスタムSUP設備',
      metaDescription:
        'iSupfactoryは、グラフィック、仕様、生産サポートを含む、クラブ、チーム、イベント向けのカスタマイズされたSUP設備ソリューションを提供します。',
      kicker: 'カスタムSUPチームボード',
      serviceType: 'クラブ・チームSUP設備',
      answer:
        'クラブやチームには、チームカラーの頑丈で一貫したフリートを提供します: ロゴ配置、カスタムパドル長、アクセサリーバンドルを1つの標準化されたボード仕様に統合するため、再発注でも修理や予備部品がシンプルです。MOQは90〜100+台（ボリューム）から。仕様を先に検証するための20〜50台のパイロットロットもご利用いただけます。',
      h1: 'クラブ・チーム向けカスタムSUP設備',
      intro: [
        'パドリングクラブには、日常のトレーニングに耐え、チームらしく見え、再発注でも一貫したボードが必要です。当社はクラブ名とカラーを施したカスタムチームボードを、フリートに優しい価格で製造します。',
        'クラブプログラムには実務面も含まれます: 交換部品、修理ガイダンス、同じ品質での再発注サポート。',
      ],
      scenario: {
        title: 'クラブがトレーニングやチームセッションを運営しています',
        body: 'ボードは会員により毎日使用され、イベントやレガッタでクラブを代表します。工場との関係を自ら管理することなく、クラブブランディング付きの頑丈なチーム設備をお求めです。',
      },
      pairs: [
        {
          problem: 'トレーニングボードは過酷な繰り返し利用にさらされる。',
          solution: '日常のプロ利用のために製造された補強構造で、修理ガイダンスと交換部品サポート付き。',
        },
        {
          problem: 'フリートが不揃いで、ブランド感がない。',
          solution: 'すべてのボードにクラブ名、カラー、ロゴを印刷し、統一されたチームフリートを実現。',
        },
        {
          problem: 'フリートの拡大には、同じ仕様の在庫探しが必要になる。',
          solution: '再発注は同じ検証済みプラットフォームで行われるため、新しいボードは既存のボードと一致します。',
        },
        {
          problem: 'フリート予算が限られている。',
          solution: 'フリート価格と、再発注・部品・メンテナンスのご質問に対応する専任窓口。',
        },
      ],
      steps: [
        { title: 'クラブについてお聞かせください', body: '会員数、セッションの種類、現在の設備。' },
        { title: 'ボードタイプを選択', body: 'プログラムに合わせたトレーニング、初級、チームシェイプ。' },
        { title: 'クラブブランディングを追加', body: 'ボードとアクセサリーにクラブ名、カラー、ロゴを施します。' },
        { title: '注文と拡大', body: 'フリート供給、交換部品、一貫した再発注。' },
      ],
      caseStudy: {
        title: 'クラブフリートのリフレッシュ',
        body: 'パドリングクラブがブランドをリニューアルし、25台のブランドトレーニングボードと交換部品でフリートをリフレッシュしました。会員は揃った設備でトレーニングし、翌シーズンに同一の再発注でフリートを拡大しました。',
        tags: ['クラブブランディング', 'フリートリフレッシュ', '部品サポート'],
      },
      faqs: [
        {
          q: 'SUPクラブはチームボードをカスタマイズできますか？',
          a: 'はい。クラブはグラフィック、カラー、製品構成をカスタマイズできます — すべてのボードにクラブ名、カラー、ロゴを施します。',
        },
        {
          q: 'イベントベースのSUP生産にも対応していますか？',
          a: 'はい。イベントエディションボードやアクセサリーを含め、イベント要件に応じた生産計画を策定できます。',
        },
        {
          q: 'クラブのトレーニングに最適なボードはどれですか？',
          a: '会員のレベルに合った、安定した頑丈なボードです — レッスン用には幅広の初級シェイプ、距離トレーニング用にはツーリングシェイプ。',
        },
        {
          q: 'クラブ向けのフリート価格はありますか？',
          a: 'はい — クラブフリートにはボリューム価格が適用され、再発注・部品・メンテナンスのご質問に対応する専任窓口をご用意します。',
        },
        {
          q: '破損したボードは修理または交換できますか？',
          a: '交換部品、修理ガイダンス、再発注サポートを提供し、フリートの一貫性を維持します。',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'クラブSUPプロジェクトについて相談する',
    },
    {
      slug: 'school-sup',
      navLabel: 'スクールパドルボードプログラム',
      metaTitle: 'スクールSUP設備 | 教育向けカスタムパドルボード',
      metaDescription:
        'iSupfactoryのカスタマイズされた生産サポートにより、学校、キャンプ、団体向けに安全で信頼できるSUP設備ソリューションを提供します。',
      kicker: 'スクールパドルボードプログラム',
      serviceType: 'スクール・プログラムSUP設備',
      answer:
        '学校・教育プログラム向けに、印刷された安全ガイダンス、パッド入りパドル、保護アクセサリー付きの安定した初心者向けボードを、クラス人数と保管状況に合わせて供給します。標準ボリュームロットは150 mロールあたり90〜100+台、パイロットロットは20〜50台からです。リードタイムは学校の調達サイクルに対応します。',
      h1: '学校・プログラム向けの安全で信頼できるSUPソリューション',
      intro: [
        '学校のパドルスポーツは運営方法が異なります: 大人数クラス、幅広いスキルレベル、厳格な安全要件、教育予算。当社のスクールプログラムは、安定した初心者向けボード、クラス規模に合うパッケージオプション、インストラクター視点からのガイダンスを提供します。',
        '大量供給と再発注サポートにより、新しい学生世代に向けて設備を毎年確保し続けられます。',
      ],
      scenario: {
        title: '学生にパドルスポーツを教えています',
        body: 'クラスは大人数で、能力レベルはさまざまです。初回体験者に安定と安全を提供するボード、クラス規模に合う数量、学校予算と調達サイクルに合う設備プログラムが必要です。',
      },
      pairs: [
        {
          problem: '学生には水上での最大限の安定性が必要です。',
          solution: '初回体験者に寛容に設計された、幅広で高ボリュームの初級ボードと複数人乗りボード。',
        },
        {
          problem: 'クラス規模には、スケールに対応した一貫した設備が必要です。',
          solution: 'クラス数量向けの大量プログラム価格 — すべてのボードで同じ品質を維持します。',
        },
        {
          problem: 'インストラクターは少ない人手で安全を管理している。',
          solution: 'ボードには明確な使用ガイダンスが付属し、水域に合わせた数量とレイアウトについても助言します。',
        },
        {
          problem: '設備は複数の学生世代に耐える必要があります。',
          solution: '補強構造に加え、長期のプログラム寿命を実現する交換部品と再発注サポート。',
        },
      ],
      steps: [
        { title: 'プログラムを共有', body: 'クラス人数、水域、インストラクター体制、予算サイクル。' },
        { title: 'パッケージを構築', body: '推測ではなく指導内容に合わせたボードタイプと数量。' },
        { title: 'サンプルを承認', body: '実物ボードで安定性、構造、仕上げを検証します。' },
        { title: '納品と更新', body: '大量供給、交換部品、新しい学生世代向けの再発注。' },
      ],
      caseStudy: {
        title: '学校のウォータースポーツプログラム',
        body: '学校が、15台の初級フリートと初回レッスン用の複数人乗りボードでパドルスポーツの選択科目を開始しました。インストラクターは安定したプラットフォームで初回セッションの進行が速いと報告し、プログラムは翌年に一致する再発注で設備を更新しました。',
        tags: ['初級フリート', 'プログラム立ち上げ', '更新注文'],
      },
      faqs: [
        {
          q: '学校に適したSUP設備は何ですか？',
          a: 'SUP設備の選定は、利用者の年齢、使用環境、プログラム要件によって異なります — 幅広で安定したボードが指導用の標準的な選択です。',
        },
        {
          q: '学校はSUP設備をカスタマイズできますか？',
          a: 'はい。学校はプログラムに応じてグラフィック、カラー、設備パッケージをカスタマイズできます。',
        },
        {
          q: '学校のSUPレッスンに最適なボードはどれですか？',
          a: '幅広で安定した初級ボードと複数人乗りボードが理想的です — そのボリュームにより初回体験者に寛容で、複数人のライダーの下でも安定しています。',
        },
        {
          q: '数量をクラス人数に合わせることはできますか？',
          a: 'はい — プログラム価格はクラス数量を基に構築され、水域とローテーションに基づいて台数をご提案します。',
        },
        {
          q: '学校の調達スケジュールにも対応していますか？',
          a: 'はい。学校の予算・シーズンサイクルに合わせて、サンプルと生産のリードタイムを計画します。',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'スクールSUPプログラムについて相談する',
    },
  ],
  ko: [
    {
      slug: 'custom-sup',
      navLabel: '커스텀 SUP 제조',
      metaTitle: '커스텀 SUP 개발 | 커스터마이징된 패들보드 솔루션',
      metaDescription:
        'iSupfactory에서 커스텀 SUP 제품을 개발하세요. 기업 및 기관의 제품 요구사항, 커스터마이징, 프로토타입, 제조를 지원합니다.',
      kicker: '커스텀 SUP 제조업체',
      serviceType: '커스텀 SUP 제품 개발',
      answer:
        '당사는 고객의 요구사항 — 셰이프, 그래픽, 재료, 포장 — 에 맞춰 엔지니어링, 샘플링, 생산을 거쳐 커스텀 인플래터블 SUP, 하드 보드, 액세서리를 개발합니다. 커스텀 프로젝트는 150 m 롤당 90–100+대(볼륨)부터 시작합니다. 샘플은 7–12일 이내에 출하되며, 생산은 확정 PO 및 계약금 후 25–35일 진행됩니다.',
      h1: '고객의 요구사항에 맞춘 커스텀 SUP 제품',
      intro: [
        '고객께서는 직접 공장을 운영하지 않으면서도 사양대로 제작된 패들보드 — 셰이프, 그래픽, 재료, 포장 — 가 필요합니다. 당사는 고객의 요구사항을 받아 납품 가능한 제품으로 되돌려드리는 제조 파트너입니다.',
        '모든 프로젝트는 디자인, 샘플, 생산, 납품을 관리하는 전담 전문가가 배정되어 주문 상황을 항상 파악하실 수 있습니다.',
      ],
      scenario: {
        title: '사양대로 제작된 보드가 필요합니다',
        body: '카탈로그에서 고르는 것이 아니라 제품 요구사항입니다. 고객의 셰이프 선호, 그래픽, 품질 수준, 포장. 당사가 검증된 플랫폼 위에서 엔지니어링, 샘플링, 생산을 수행하며, 첫 소량 생산부터 유연하게 대응합니다.',
      },
      pairs: [
        {
          problem: '공장 카탈로그는 변경할 수 없는 기존 디자인만 제공합니다.',
          solution: '첫 샘플부터 본격 양산까지, 고객의 셰이프, 그래픽, 사양에 맞춘 커스텀 보드를 제작합니다.',
        },
        {
          problem: '큰 최소 주문 수량은 시장이 검증되기 전에 재고를 떠안게 합니다.',
          solution: '커스텀 볼륨 생산은 디자인당 90–100+대부터, 기존 플랫폼의 파일럿 생산은 20–50대부터 시작합니다 — 첫 물량은 작게 유지하면서 단가는 합리적으로 유지됩니다.',
        },
        {
          problem: '고객 측에 디자인이나 엔지니어링 팀이 없습니다.',
          solution: '당사의 사내 디자인·엔지니어링 팀이 아이디어, 스케치, 참고 보드를 양산 가능한 도면으로 전환합니다.',
        },
        {
          problem: '공장의 품질을 알 수 없고 커뮤니케이션이 느립니다.',
          solution: '프로젝트 전문가가 샘플, QC 마일스톤, 납기를 처음부터 끝까지 책임집니다 — 단일 창구, 명확한 진행 공유.',
        },
      ],
      steps: [
        { title: '프로젝트 제출', body: '요구사항을 알려주시거나 스케치와 참고 이미지를 보내주세요.' },
        { title: '디자인 및 샘플', body: '도면을 개발하고 7–12일 이내에 실물 샘플을 발송합니다.' },
        { title: '승인 및 생산', body: '승인 후 다단계 QC와 함께 25–35일간 생산이 진행됩니다.' },
        { title: '납품 및 재주문', body: '전문 포장을 갖춘 전 세계 수출과 일관된 품질의 재주문 지원.' },
      ],
      caseStudy: {
        title: '아웃도어 브랜드의 제품 라인 확장',
        body: '한 아웃도어 기어 브랜드가 브랜드 명의 투어링 보드로 패들 스포츠에 진출했습니다. 당사는 대략적인 스케치에서부터 보드를 개발하여 15일 만에 샘플 승인에 도달했고, 첫 생산 로트를 25–35일 만에 제작했습니다.',
        tags: ['보드 개발', '브랜드 그래픽', '첫 생산 로트'],
      },
      faqs: [
        {
          q: '아이디어에서 SUP 제품을 개발해 주실 수 있나요?',
          a: '예. 요구사항을 평가하고 콘셉트와 도면에서 실물 샘플까지, 양산 가능한 솔루션을 개발하도록 지원합니다.',
        },
        {
          q: 'SUP 그래픽과 색상은 커스터마이징할 수 있나요?',
          a: '예. 커스텀 그래픽, 색상, 브랜드 요소는 프로젝트 요구사항에 따라 개발할 수 있습니다.',
        },
        {
          q: '커스텀 SUP 제조의 최소 주문 수량은 얼마인가요?',
          a: '커스텀 볼륨 생산은 디자인당 90–100+대부터, 기존 플랫폼의 파일럿 생산은 20–50대부터입니다. 수량이 늘수록 단가가 개선되며, 재주문 시 고객의 금형과 디자인은 유지됩니다.',
        },
        {
          q: '보드의 어떤 부분을 커스터마이징할 수 있나요?',
          a: '셰이프와 크기, 구조와 재료, 그래픽과 로고, EVA 패드 레이아웃, 액세서리(패들, 펌프, 백), 포장.',
        },
        {
          q: '생산 전에 샘플을 제공하나요?',
          a: '예 — 모든 생산 로트 전에 실물 샘플을 제작하여 승인받습니다. 샘플 기간은 일반적으로 7–12일입니다.',
        },
        {
          q: '디자인 팀이 없어도 브랜드 자산만으로 작업해 주실 수 있나요?',
          a: '예. 당사의 디자인 팀이 고객의 로고, 브랜드 색상 또는 대략적인 콘셉트에서 양산 가능한 아트워크를 개발합니다.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: '커스텀 SUP 프로젝트 상담하기',
    },
    {
      slug: 'private-label-sup',
      navLabel: '프라이빗 레이블 패들보드',
      metaTitle: '프라이빗 레이블 SUP 제조 | 커스텀 SUP 생산',
      metaDescription:
        'iSupfactory는 기존 브랜드를 위한 프라이빗 레이블 SUP 제조를 지원하며, 사양 수립부터 생산까지 커스터마이징된 SUP 제품 개발을 지원합니다.',
      kicker: '프라이빗 레이블 패들보드',
      serviceType: '프라이빗 레이블 SUP 제조',
      answer:
        '프라이빗 레이블은 신규 금형 없이 검증되어 즉시 생산 가능한 SUP 플랫폼에 고객의 브랜드를 올립니다. 베이스 모델을 선택하고 로고, 색상, 포장, 액세서리를 적용하여 150 m 롤당 90–100+대(볼륨)부터 주문할 수 있습니다. 가장 빠르고 리스크가 낮은 론칭 방법입니다 — 샘플은 7–12일, 생산은 PO 후 25–35일입니다.',
      h1: '고객 브랜드를 위한 프라이빗 레이블 SUP 제조 지원',
      intro: [
        '프라이빗 레이블 생산을 통해 금형이나 공장에 투자하지 않고도 자체 브랜드의 패들보드 라인을 론칭할 수 있습니다. 고객의 로고, 색상, 포장이 품질 검증된 플랫폼에 적용되며, 수량은 수요에 맞춰 확장됩니다.',
        '당사가 제품 측면을 지원하므로 고객은 브랜드 측면에 집중할 수 있습니다: 디자인, 포장, 재주문 관리는 당사가 처리합니다.',
      ],
      scenario: {
        title: '브랜드는 있습니다 — 그 아래에 놓을 제품이 필요합니다',
        body: '재고 없는 브랜드 아이덴티티. 고객의 이름을 담은 판매 가능한 패들보드 라인을, 단계에 맞는 수량으로 — 첫 검증 배치부터 반복되는 함대 운영까지.',
      },
      pairs: [
        {
          problem: '스티커뿐인 브랜딩 — 제품은 여전히 일반 제품처럼 보입니다.',
          solution: '보드 그래픽, 로고, EVA 패드 레이아웃, 브랜드 패들, 펌프, 백, 포장까지의 완전한 브랜드 통합.',
        },
        {
          problem: '첫 주문에서 판매되지 않을 수도 있는 수백 대를 구매해야 합니다.',
          solution: '표준 플랫폼에서 20–50대의 파일럿 배치로 시작한 뒤 90–100+대의 표준 볼륨 생산으로 확장하세요 — 대량 발주 전에 시장을 검증할 수 있습니다.',
        },
        {
          problem: '디자인과 포장 개발이 손이 닿지 않는 일처럼 느껴집니다.',
          solution: '고객의 브랜드 자산을 당사의 디자인 팀이 양산 가능한 보드 및 포장 아트워크로 전환합니다.',
        },
        {
          problem: '재주문에서 품질이나 공급이 들쭉날쭉합니다.',
          solution: '금형과 디자인은 고객의 것으로 유지되며, 재주문은 동일한 검증된 플랫폼에서 일관된 품질로 진행됩니다.',
        },
      ],
      steps: [
        { title: '브랜드 공유', body: '로고, 색상, 기존 브랜드 자료를 보내주세요.' },
        { title: '아트워크 개발', body: '브랜드에 맞춰 보드 그래픽, EVA 레이아웃, 포장을 디자인합니다.' },
        { title: '샘플 승인', body: '실물 샘플로 색상, 마감, 포장을 확인합니다.' },
        { title: '생산 및 납품', body: '지정 수량으로 생산하며 QC와 수출까지 처음부터 끝까지 처리합니다.' },
      ],
      caseStudy: {
        title: '신규 브랜드의 첫 생산 주문',
        body: '한 스포츠 리테일러가 로고만으로 자체 패들보드 라인을 론칭했습니다. 당사가 보드와 포장의 전체 아트워크를 개발하고 시장 테스트를 위해 50대의 첫 로트를 생산했으며, 한 시즌 안에 본격적인 생산 주문으로 확장했습니다.',
        tags: ['브랜드 개발', '포장 디자인', '확장 생산'],
      },
      faqs: [
        {
          q: '프라이빗 레이블 SUP 제조란 무엇인가요?',
          a: '프라이빗 레이블 SUP 제조는 기업이 커스터마이징된 사양과 생산 지원을 바탕으로 자체 브랜드로 SUP 제품을 판매할 수 있게 하는 방식입니다.',
        },
        {
          q: '기존 브랜드도 새로운 SUP 제품을 개발할 수 있나요?',
          a: '예. iSupfactory는 SUP 제품으로 확장하려는 브랜드를 지원합니다 — 제품 선정, 사양 조정, 커스텀 그래픽, 제조까지.',
        },
        {
          q: '프라이빗 레이블 SUP 프로그램에는 무엇이 포함되나요?',
          a: '보드 자체에 담기는 고객의 브랜드 — 그래픽, 로고, EVA 패드 — 에 더해 선택적 브랜드 패들, 펌프, 백팩, 포장: 고객의 이름으로 판매할 수 있는 완전한 제품입니다.',
        },
        {
          q: '주문 사이마다 디자인을 바꿀 수 있나요?',
          a: '예. 브랜드 자산이 양산 가능한 상태가 되면, 재주문 시 언제든 그래픽, 색상, 포장을 새롭게 할 수 있습니다.',
        },
        {
          q: '로고밖에 없습니다. 그래도 도와주실 수 있나요?',
          a: '예. 당사의 디자인 팀이 고객의 로고와 브랜드 색상만으로 보드와 포장의 전체 아트워크를 개발합니다.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: '프라이빗 레이블 프로젝트 상담하기',
    },
    {
      slug: 'resort-sup',
      navLabel: '리조트 패들보드',
      metaTitle: '리조트를 위한 커스텀 SUP 장비 | 브랜드 보드',
      metaDescription:
        'iSupfactory의 브랜드 보드, 액세서리, 생산 지원으로 리조트와 호텔을 위한 커스터마이징된 SUP 장비를 갖추세요.',
      kicker: '리조트 패들보드',
      serviceType: '리조트·호텔 SUP 장비',
      answer:
        '당사는 일일 투숙객 사용에 맞춰 제작된 브랜드 인플래터블 SUP를 리조트와 호텔에 공급합니다: 고압 드롭스티치 구조, 보강 심 가공, 20–50대 파일럿부터 함대 전개 시 90–100+대까지의 단계별 MOQ. 보드에는 고객의 로고와 색상이 적용되며, 보관, 유지관리, 재주문 일정에 대해서도 자문합니다.',
      h1: '리조트·호텔을 위한 커스텀 SUP 장비 솔루션',
      intro: [
        '리조트 패들보드 함대는 일일 투숙객 사용을 견디고, 시즌 사이에 쉽게 보관되며, 고객의 브랜드를 담아야 합니다. 당사는 고객의 색상으로 내구성 있고 투숙객에게 편한 보드를 제작하고, 운영 방식에 맞춘 함대 프로그램을 구축합니다.',
        '수량은 추측이 아니라 사용 패턴에 기반해 제안되며, 재주문 프로그램으로 함대를 시즌마다 새롭게 유지합니다.',
      ],
      scenario: {
        title: '투숙객을 위한 워터 액티비티를 운영하고 계십니다',
        body: '투숙객은 기억에 남을 수상 경험을 기대하고, 장비는 시설의 얼굴입니다. 일일 렌탈을 견딜 내구성, 수납의 용이함, 리조트에 어울리는 브랜딩을 갖춘 보드가 필요합니다.',
      },
      pairs: [
        {
          problem: '투숙객 함대는 일일 렌탈 사용으로 금방 낡아집니다.',
          solution: '반복 사용에 견디도록 보강 레일과 내자외선 재료를 갖춘 렌탈 등급 구조.',
        },
        {
          problem: '시즌 외 보관 공간이 부족합니다.',
          solution: '시즌이 끝나면 수납장 하나에 들어가는 보관하기 쉬운 인플래터블 옵션.',
        },
        {
          problem: '장비가 일반 제품처럼 보여 시설의 개성이 없습니다.',
          solution: '리조트 색상의 보드 전체 그래픽, 로고, EVA 브랜딩 — 브랜드 액세서리를 포함하여.',
        },
        {
          problem: '함대의 교체와 리프레시가 체계적으로 이루어지지 않습니다.',
          solution: '일관된 품질, 예비 부품 지원, 정직한 수량 가이드를 갖춘 함대 재주문 프로그램.',
        },
      ],
      steps: [
        { title: '운영에 대해 알려주세요', body: '투숙객 수, 수변 환경, 보관 상황, 시즌 길이.' },
        { title: '함대 계획 받기', body: '사용 패턴을 기반으로 보드 유형과 수량을 제안합니다.' },
        { title: '브랜드 샘플 승인', body: '실물 보드로 고객의 색상과 로고를 확인합니다.' },
        { title: '수령 및 유지관리', body: '납품, 예비 부품, 향후 시즌을 위한 재주문 프로그램.' },
      ],
      caseStudy: {
        title: '해안 리조트의 투숙객 함대',
        body: '한 해안 리조트가 리조트 색상의 브랜드 인플래터블 보드 40대 — 브랜드 패들과 펌프 포함 — 로 비치 프로그램을 갖췄습니다. 보드는 시즌 외에 수납장 하나에 들어가며, 두 번째 시즌 후 일관된 품질로 함대가 리프레시되었습니다.',
        tags: ['브랜드 투숙객 함대', '인플래터블 보관', '시즌 리프레시'],
      },
      faqs: [
        {
          q: '리조트는 로고가 들어간 SUP 장비를 커스터마이징할 수 있나요?',
          a: '예. 리조트는 프로젝트 요구사항에 따라 그래픽, 색상, 액세서리를 커스터마이징할 수 있습니다 — 시설 색상으로 된 보드 전체 브랜딩입니다.',
        },
        {
          q: '리조트 운영을 위해 여러 대의 SUP를 공급할 수 있나요?',
          a: '예. 스타터 함대부터 시즌 리프레시 프로그램까지, 함대 요구사항에 맞춘 생산 솔루션을 개발할 수 있습니다.',
        },
        {
          q: '리조트에는 보드가 몇 대 필요한가요?',
          a: '대부분의 리조트는 20–50대로 시작하여 수요에 따라 확장합니다. 수량은 추측이 아니라 투숙객 수와 수변 환경을 기반으로 제안합니다.',
        },
        {
          q: '인플래터블 보드는 리조트 사용에 적합한가요?',
          a: '예. 최신 인플래터블 SUP 보드는 매우 내구성이 뛰어나고 보관과 운반이 훨씬 쉽습니다 — 보관 공간이 제한된 리조트에 인기 있는 선택입니다.',
        },
        {
          q: '함대에 당사의 로고와 색상을 넣을 수 있나요?',
          a: '예 — 보드 전체 그래픽, 로고 인쇄, EVA 패드 브랜딩, 브랜드 액세서리는 모두 리조트 프로그램에 포함됩니다.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: '리조트 SUP 솔루션 요청하기',
    },
    {
      slug: 'club-sup',
      navLabel: '커스텀 SUP 팀 보드',
      metaTitle: '클럽·팀을 위한 커스텀 SUP 장비',
      metaDescription:
        'iSupfactory는 그래픽, 사양, 생산 지원을 포함하여 클럽, 팀, 이벤트를 위한 커스터마이징된 SUP 장비 솔루션을 제공합니다.',
      kicker: '커스텀 SUP 팀 보드',
      serviceType: '클럽·팀 SUP 장비',
      answer:
        '클럽과 팀은 팀 색상의 내구성 있고 일관된 함대를 받습니다: 하나의 표준화된 보드 사양에 로고 배치, 커스텀 패들 길이, 액세서리 번들을 통합하여 재주문에서도 수리와 예비 부품이 간단합니다. MOQ는 90–100+대(볼륨)부터이며, 사양을 먼저 검증할 수 있는 20–50대의 파일럿 생산도 이용할 수 있습니다.',
      h1: '클럽과 팀을 위한 커스텀 SUP 장비',
      intro: [
        '패들링 클럽에는 일일 훈련을 견디고, 팀다워 보이며, 재주문에서도 일관된 보드가 필요합니다. 당사는 클럽명과 색상을 담은 커스텀 팀 보드를 함대에 유리한 가격으로 제작합니다.',
        '클럽 프로그램에는 실무적인 부분도 포함됩니다: 예비 부품, 수리 가이드, 동일한 품질의 재주문 지원.',
      ],
      scenario: {
        title: '클럽이 훈련과 팀 세션을 운영하고 있습니다',
        body: '보드는 회원들이 매일 사용하며 이벤트와 레가타에서 클럽을 대표합니다. 공장과의 관계를 직접 관리하지 않고도 클럽 브랜딩이 들어간 내구성 있는 팀 장비를 원하십니다.',
      },
      pairs: [
        {
          problem: '훈련 보드는 과도한 반복 사용을 견뎌야 합니다.',
          solution: '일일 전문 사용에 맞춰 제작된 보강 구조로, 수리 가이드와 예비 부품 지원을 갖추고 있습니다.',
        },
        {
          problem: '함대가 들쭉날쭉하고 브랜드 느낌이 없습니다.',
          solution: '모든 보드에 클럽명, 색상, 로고를 인쇄하여 통일된 팀 함대를 만듭니다.',
        },
        {
          problem: '함대를 확장하려면 동일한 사양의 재고를 찾아야 합니다.',
          solution: '재주문은 동일한 검증된 플랫폼에서 진행되므로 새 보드는 기존 보드와 일치합니다.',
        },
        {
          problem: '함대 예산이 빠듯합니다.',
          solution: '함대 가격과 재주문, 부품, 유지관리 문의를 담당하는 전담 창구.',
        },
      ],
      steps: [
        { title: '클럽에 대해 알려주세요', body: '회원 수, 세션 유형, 현재 보유 장비.' },
        { title: '보드 유형 선택', body: '프로그램에 맞는 훈련, 입문, 팀 셰이프.' },
        { title: '클럽 브랜딩 추가', body: '보드와 액세서리에 클럽명, 색상, 로고를 적용합니다.' },
        { title: '주문 및 확장', body: '함대 공급, 예비 부품, 일관된 재주문.' },
      ],
      caseStudy: {
        title: '클럽 함대 리프레시',
        body: '한 패들링 클럽이 브랜드를 리뉴얼하며 브랜드 훈련 보드 25대와 교체 부품으로 함대를 리프레시했습니다. 회원들은 통일된 장비로 훈련했고, 클럽은 다음 시즌 동일한 재주문으로 함대를 확장했습니다.',
        tags: ['클럽 브랜딩', '함대 리프레시', '부품 지원'],
      },
      faqs: [
        {
          q: 'SUP 클럽은 팀 보드를 커스터마이징할 수 있나요?',
          a: '예. 클럽은 그래픽, 색상, 제품 구성을 커스터마이징할 수 있습니다 — 모든 보드에 클럽명, 색상, 로고를 적용합니다.',
        },
        {
          q: '이벤트 기반 SUP 생산도 지원하나요?',
          a: '예. 이벤트 에디션 보드와 액세서리를 포함하여 이벤트 요구사항에 맞춘 생산 계획을 수립할 수 있습니다.',
        },
        {
          q: '클럽 훈련에 가장 적합한 보드는 무엇인가요?',
          a: '회원 수준에 맞는 안정적이고 내구성 있는 보드입니다 — 레슨에는 넓은 입문 셰이프, 거리 훈련에는 투어링 셰이프.',
        },
        {
          q: '클럽을 위한 함대 가격이 있나요?',
          a: '예 — 클럽 함대에는 볼륨 가격이 적용되며, 재주문, 부품, 유지관리 문의를 담당하는 전담 창구를 제공합니다.',
        },
        {
          q: '파손된 보드는 수리하거나 교체할 수 있나요?',
          a: '교체 부품, 수리 가이드, 재주문 지원을 제공하여 함대의 일관성을 유지합니다.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: '클럽 SUP 프로젝트 상담하기',
    },
    {
      slug: 'school-sup',
      navLabel: '학교 패들보드 프로그램',
      metaTitle: '학교 SUP 장비 | 교육용 커스텀 패들보드',
      metaDescription:
        'iSupfactory의 커스터마이징된 생산 지원으로 학교, 캠프, 기관을 위한 안전하고 신뢰할 수 있는 SUP 장비 솔루션을 제공하세요.',
      kicker: '학교 패들보드 프로그램',
      serviceType: '학교·프로그램 SUP 장비',
      answer:
        '학교와 교육 프로그램을 위해 인쇄된 안전 가이드, 패딩 패들, 보호 액세서리를 갖춘 안정적인 입문자용 보드를 학급 인원과 보관 환경에 맞춰 공급합니다. 표준 볼륨 배치는 150 m 롤당 90–100+대이며 파일럿 생산은 20–50대부터입니다. 리드타임은 학교 조달 주기에 맞춥니다.',
      h1: '학교와 프로그램을 위한 안전하고 신뢰할 수 있는 SUP 솔루션',
      intro: [
        '학교의 패들 스포츠는 운영 방식이 다릅니다: 대규모 학급, 다양한 실력, 엄격한 안전 요건, 교육 예산. 당사의 학교 프로그램은 안정적인 입문자용 보드, 학급 규모에 맞는 패키지 옵션, 강사 관점의 가이드를 제공합니다.',
        '대량 공급과 재주문 지원으로 새로운 학생 세대를 위해 매년 장비를 확보할 수 있습니다.',
      ],
      scenario: {
        title: '학생들에게 패들 스포츠를 가르치고 계십니다',
        body: '학급은 크고 실력 수준은 다양합니다. 처음 접하는 학생에게 안정과 안전을 주는 보드, 학급 규모에 맞는 수량, 학교 예산과 조달 주기에 맞는 장비 프로그램이 필요합니다.',
      },
      pairs: [
        {
          problem: '학생들에게는 수상에서의 최대한의 안정성이 필요합니다.',
          solution: '처음 접하는 사람에게 관대하도록 설계된 넓고 볼륨이 큰 입문 보드와 다인승 보드.',
        },
        {
          problem: '학급 규모가 커서 일정 규모 이상의 일관된 장비가 필요합니다.',
          solution: '학급 수량에 맞춘 대량 프로그램 가격 — 모든 보드에서 동일한 품질을 유지합니다.',
        },
        {
          problem: '강사들은 적은 인원으로 안전을 관리합니다.',
          solution: '보드에는 명확한 사용 가이드가 함께 제공되며, 수역에 맞는 수량과 배치에 대해서도 자문합니다.',
        },
        {
          problem: '장비는 여러 학생 세대를 견뎌야 합니다.',
          solution: '보강 구조에 더해 프로그램을 오래 운영할 수 있는 예비 부품과 재주문 지원.',
        },
      ],
      steps: [
        { title: '프로그램 공유', body: '학급 인원, 수역, 강사 구성, 예산 주기.' },
        { title: '패키지 구성', body: '추측이 아닌 수업 내용에 맞춘 보드 유형과 수량.' },
        { title: '샘플 승인', body: '실물 보드로 안정성, 구조, 마감을 검증합니다.' },
        { title: '납품 및 갱신', body: '대량 공급, 예비 부품, 새로운 학생 세대를 위한 재주문.' },
      ],
      caseStudy: {
        title: '학교 워터 스포츠 프로그램',
        body: '한 학교가 입문용 보드 15대와 첫 수업용 다인승 보드로 패들 스포츠 선택 과목을 시작했습니다. 강사들은 안정적인 플랫폼 덕분에 첫 세션에서 진도가 빨랐다고 보고했고, 프로그램은 다음 해 동일한 재주문으로 장비를 갱신했습니다.',
        tags: ['입문 함대', '프로그램 론칭', '갱신 주문'],
      },
      faqs: [
        {
          q: '학교에 적합한 SUP 장비는 무엇인가요?',
          a: 'SUP 장비 선정은 사용자 연령, 사용 환경, 프로그램 요구사항에 따라 다릅니다 — 넓고 안정적인 보드가 교육용 표준 선택입니다.',
        },
        {
          q: '학교도 SUP 장비를 커스터마이징할 수 있나요?',
          a: '예. 학교는 프로그램에 따라 그래픽, 색상, 장비 패키지를 커스터마이징할 수 있습니다.',
        },
        {
          q: '학교 SUP 수업에 가장 적합한 보드는 무엇인가요?',
          a: '넓고 안정적인 입문 보드와 다인승 보드가 이상적입니다 — 그 볼륨 덕분에 처음 접하는 사람에게 관대하고 여러 명이 타도 안정적입니다.',
        },
        {
          q: '수량을 학급 인원에 맞출 수 있나요?',
          a: '예 — 프로그램 가격은 학급 수량을 기준으로 구성되며, 수역과 로테이션에 따라 대수를 제안합니다.',
        },
        {
          q: '학교 조달 일정에도 맞춰 주시나요?',
          a: '예. 학교의 예산 및 시즌 주기에 맞춰 샘플과 생산 리드타임을 계획합니다.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: '학교 SUP 프로그램 상담하기',
    },
  ],
  id: [
    {
      slug: 'custom-sup',
      navLabel: 'Manufaktur SUP Kustom',
      metaTitle: 'Pengembangan SUP Kustom | Solusi Papan Paddle yang Dikustomisasi',
      metaDescription:
        'Kembangkan produk SUP kustom dengan iSupfactory. Kami mendukung kebutuhan produk, kustomisasi, prototipe, dan manufaktur untuk bisnis dan organisasi.',
      kicker: 'Produsen SUP Kustom',
      serviceType: 'Pengembangan Produk SUP Kustom',
      answer:
        'Kami mengembangkan SUP tiup, papan keras, dan aksesori kustom dari kebutuhan Anda — bentuk, grafis, material, dan pengemasan — melalui rekayasa, sampling, dan produksi. Proyek kustom mulai 90–100+ pcs per roll 150 m (volume); sampel dikirim dalam 7–12 hari, dan produksi berjalan 25–35 hari setelah PO dan deposit dikonfirmasi.',
      h1: 'Produk SUP Kustom yang Dibangun di Sekitar Kebutuhan Anda',
      intro: [
        'Anda membutuhkan papan paddle yang dibangun sesuai spesifikasi Anda — bentuk, grafis, material, pengemasan — tanpa harus mengoperasikan pabrik sendiri. Kami adalah mitra manufaktur yang menerima kebutuhan Anda dan mengembalikannya sebagai produk siap kirim.',
        'Setiap proyek ditangani oleh spesialis khusus yang mengelola desain, sampel, produksi, dan pengiriman, sehingga Anda selalu tahu posisi pesanan Anda.',
      ],
      scenario: {
        title: 'Anda membutuhkan papan yang dibangun sesuai spesifikasi Anda',
        body: 'Ini kebutuhan produk — bukan pilihan katalog. Preferensi bentuk Anda, grafis Anda, tingkat kualitas Anda, pengemasan Anda. Kami melakukan rekayasa, sampling, dan produksinya di platform yang teruji, dengan fleksibilitas sejak batch kecil pertama.',
      },
      pairs: [
        {
          problem: 'Katalog pabrik hanya menawarkan desain stok yang tidak bisa Anda ubah.',
          solution: 'Kami memproduksi papan kustom dengan bentuk, grafis, dan spesifikasi Anda — dari sampel pertama hingga produksi penuh.',
        },
        {
          problem: 'Minimum yang besar mengunci Anda pada inventori sebelum pasar tervalidasi.',
          solution: 'Produksi volume kustom mulai 90–100+ pcs per desain, sementara batch pilot pada platform yang sudah ada mulai 20–50 pcs — sehingga batch pertama tetap kecil sementara harga per unit tetap wajar.',
        },
        {
          problem: 'Anda tidak memiliki tim desain atau rekayasa di pihak Anda.',
          solution: 'Tim desain dan rekayasa internal kami mengubah ide, sketsa, atau papan referensi menjadi gambar siap produksi.',
        },
        {
          problem: 'Kualitas pabrik tidak diketahui dan komunikasi lambat.',
          solution: 'Spesialis proyek memegang sampel, milestone QC, dan linimasa pengiriman dari awal hingga akhir — satu titik kontak, pembaruan yang jelas.',
        },
      ],
      steps: [
        { title: 'Kirim proyek Anda', body: 'Sampaikan kebutuhan Anda, atau bagikan sketsa dan gambar referensi.' },
        { title: 'Desain & sampel', body: 'Kami mengembangkan gambar dan mengirim sampel fisik dalam 7–12 hari.' },
        { title: 'Setujui & produksi', body: 'Setelah persetujuan Anda, produksi berjalan 25–35 hari dengan QC multipoin.' },
        { title: 'Kirim & pesan ulang', body: 'Ekspor ke seluruh dunia dengan pengemasan profesional, plus dukungan pemesanan ulang dengan kualitas yang konsisten.' },
      ],
      caseStudy: {
        title: 'Ekstensi produk merek outdoor',
        body: 'Sebuah merek perlengkapan outdoor memasuki olahraga paddle dengan papan touring bermerek. Kami mengembangkan papan dari sketsa kasar, mencapai persetujuan sampel dalam 15 hari, dan memproduksi batch produksi pertama dalam 25–35 hari.',
        tags: ['Pengembangan papan', 'Grafis bermerek', 'Batch produksi pertama'],
      },
      faqs: [
        {
          q: 'Bisakah Anda mengembangkan produk SUP dari ide saya?',
          a: 'Bisa. Kami membantu mengevaluasi kebutuhan Anda dan mengembangkan solusi siap produksi — dari konsep dan gambar hingga sampel fisik.',
        },
        {
          q: 'Bisakah saya mengkustomisasi grafis dan warna SUP?',
          a: 'Bisa. Grafis, warna, dan elemen branding kustom dapat dikembangkan sesuai kebutuhan proyek.',
        },
        {
          q: 'Berapa pesanan minimum untuk manufaktur SUP kustom?',
          a: 'Produksi volume kustom mulai 90–100+ pcs per desain, dengan batch pilot mulai 20–50 pcs pada platform yang sudah ada. Kuantitas yang lebih besar membuka harga per unit yang lebih baik, dan pemesanan ulang mempertahankan tooling dan desain Anda.',
        },
        {
          q: 'Apa saja yang bisa dikustomisasi pada sebuah papan?',
          a: 'Bentuk dan dimensi, konstruksi dan material, grafis dan logo, tata letak pad EVA, aksesori (dayung, pompa, tas), dan pengemasan.',
        },
        {
          q: 'Apakah Anda menyediakan sampel sebelum produksi?',
          a: 'Ya — sampel fisik diproduksi dan disetujui sebelum setiap produksi. Waktu sampel umumnya 7–12 hari.',
        },
        {
          q: 'Bisakah Anda menangani hanya aset merek saya, tanpa tim desain lengkap?',
          a: 'Bisa. Tim desain kami mengembangkan artwork siap produksi dari logo, warna merek, atau konsep kasar Anda.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Diskusikan Proyek SUP Kustom Anda',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Papan Paddle Private Label',
      metaTitle: 'Manufaktur SUP Private Label | Produksi SUP Kustom',
      metaDescription:
        'iSupfactory menyediakan dukungan manufaktur SUP private label untuk merek yang sudah ada, membantu mengembangkan produk SUP yang dikustomisasi dari spesifikasi hingga produksi.',
      kicker: 'Papan Paddle Private Label',
      serviceType: 'Manufaktur SUP Private Label',
      answer:
        'Private label menempatkan merek Anda pada platform SUP yang teruji dan siap produksi tanpa tooling baru. Pilih model dasar, terapkan logo, warna, pengemasan, dan aksesori Anda, lalu pesan mulai 90–100+ pcs per roll 150 m (volume). Ini cara peluncuran tercepat dengan risiko paling rendah; sampel membutuhkan 7–12 hari dan produksi 25–35 hari setelah PO.',
      h1: 'Dukungan Manufaktur SUP Private Label Untuk Merek Anda',
      intro: [
        'Produksi private label memungkinkan Anda meluncurkan lini papan paddle di bawah merek Anda sendiri tanpa berinvestasi pada tooling atau pabrik. Logo, warna, dan pengemasan Anda diterapkan pada platform yang kualitasnya terverifikasi, dengan kuantitas yang tumbuh mengikuti permintaan.',
        'Kami menangani sisi produk sehingga Anda bisa fokus pada sisi merek: desain, pengemasan, dan pengelolaan pemesanan ulang ditangani oleh kami.',
      ],
      scenario: {
        title: 'Anda punya merek — dan membutuhkan produk di bawahnya',
        body: 'Identitas merek tanpa inventori. Anda menginginkan lini papan paddle yang layak jual dengan nama Anda, pada kuantitas yang sesuai tahapan Anda — dari batch validasi pertama hingga armada berulang.',
      },
      pairs: [
        {
          problem: 'Branding hanya pada stiker — produknya masih terlihat generik.',
          solution: 'Integrasi merek penuh: grafis papan, logo, tata letak pad EVA, dayung bermerek, pompa, tas, dan pengemasan.',
        },
        {
          problem: 'Pesanan pertama memaksa Anda membeli ratusan unit yang mungkin tidak terjual.',
          solution: 'Mulailah dengan batch pilot 20–50 unit pada platform standar, lalu skala ke produksi volume standar mulai 90–100+ pcs — validasi pasar sebelum batch besar.',
        },
        {
          problem: 'Pengembangan desain dan pengemasan terasa di luar jangkauan.',
          solution: 'Aset merek Anda diubah menjadi artwork papan dan pengemasan siap produksi oleh tim desain kami.',
        },
        {
          problem: 'Pemesanan ulang bergeser dalam kualitas atau ketersediaan.',
          solution: 'Tooling dan desain tetap milik Anda, dan pemesanan ulang berjalan di platform terverifikasi yang sama dengan kualitas konsisten.',
        },
      ],
      steps: [
        { title: 'Bagikan merek Anda', body: 'Kirim logo, warna, dan aset merek yang sudah ada.' },
        { title: 'Kembangkan artwork', body: 'Kami mendesain grafis papan, tata letak EVA, dan pengemasan di sekitar merek Anda.' },
        { title: 'Setujui sampel', body: 'Sampel fisik mengonfirmasi warna, finishing, dan pengemasan.' },
        { title: 'Produksi & kirim', body: 'Produksi berjalan sesuai kuantitas Anda, dengan QC dan ekspor ditangani dari ujung ke ujung.' },
      ],
      caseStudy: {
        title: 'Merek baru, pesanan produksi pertama',
        body: 'Sebuah pengecer olahraga meluncurkan lini papan paddle sendiri hanya dari sebuah logo. Kami mengembangkan artwork papan dan pengemasan lengkap, memproduksi batch pertama 50 pcs untuk pengujian pasar, lalu menskalakan ke pesanan produksi penuh dalam satu musim.',
        tags: ['Pengembangan merek', 'Desain pengemasan', 'Produksi terskala'],
      },
      faqs: [
        {
          q: 'Apa itu manufaktur SUP private label?',
          a: 'Manufaktur SUP private label memungkinkan bisnis menjual produk SUP di bawah merek mereka sendiri dengan spesifikasi yang dikustomisasi dan dukungan produksi.',
        },
        {
          q: 'Apakah merek yang sudah ada bisa mengembangkan produk SUP baru?',
          a: 'Bisa. iSupfactory mendukung merek yang ingin memperluas ke produk SUP — pemilihan produk, penyesuaian spesifikasi, grafis kustom, dan manufaktur.',
        },
        {
          q: 'Apa yang termasuk dalam program SUP private label?',
          a: 'Merek Anda pada papan itu sendiri — grafis, logo, pad EVA — ditambah dayung, pompa, ransel, dan pengemasan bermerek opsional: produk lengkap yang layak jual dengan nama Anda.',
        },
        {
          q: 'Apakah desainnya bisa berubah di antara pesanan?',
          a: 'Bisa. Setelah aset merek siap produksi, pemesanan ulang dapat menyegarkan grafis, warna, atau pengemasan kapan saja.',
        },
        {
          q: 'Kami hanya punya logo. Bisakah Anda tetap membantu?',
          a: 'Bisa. Tim desain kami mengembangkan artwork papan dan pengemasan lengkap dari logo dan warna merek Anda.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Diskusikan Proyek Private Label Anda',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Papan Paddle Resor',
      metaTitle: 'Peralatan SUP Kustom untuk Resor | Papan Bermerek',
      metaDescription:
        'Ciptakan peralatan SUP yang dikustomisasi untuk resor dan hotel dengan papan, aksesori, dan dukungan produksi bermerek dari iSupfactory.',
      kicker: 'Papan Paddle Resor',
      serviceType: 'Peralatan SUP Resor & Hotel',
      answer:
        'Kami memasok SUP tiup bermerek untuk resor dan hotel, dibangun untuk penggunaan tamu harian: konstruksi drop-stitch tekanan tinggi, sambungan yang diperkuat, dan MOQ bertingkat dari 20–50 unit pilot hingga 90–100+ untuk peluncuran armada. Papan membawa logo dan warna Anda, dan kami memberi saran tentang penyimpanan, perawatan, dan jadwal pemesanan ulang.',
      h1: 'Solusi Peralatan SUP Kustom Untuk Resor & Hotel',
      intro: [
        'Armada papan paddle resor harus tahan terhadap penggunaan tamu harian, mudah disimpan antar musim, dan membawa merek Anda. Kami membangun papan yang tahan lama dan ramah tamu dalam warna Anda, serta menyusun program armada di sekitar operasional Anda.',
        'Kuantitas direkomendasikan dari pola penggunaan, bukan perkiraan — dan program pemesanan ulang menjaga armada tetap segar musim demi musim.',
      ],
      scenario: {
        title: 'Anda menjalankan aktivitas air untuk tamu',
        body: 'Tamu mengharapkan pengalaman air yang berkesan, dan peralatan mewakili properti Anda. Anda membutuhkan papan yang cukup tahan lama untuk sewa harian, mudah disimpan, dan bermerek sesuai resor Anda.',
      },
      pairs: [
        {
          problem: 'Armada tamu cepat aus oleh penggunaan sewa harian.',
          solution: 'Konstruksi kelas sewa dengan rail yang diperkuat dan material tahan UV yang dibangun untuk sesi berulang.',
        },
        {
          problem: 'Ruang penyimpanan terbatas di luar musim.',
          solution: 'Opsi tiup yang ramah penyimpanan dan bisa dimasukkan ke lemari saat musim berakhir.',
        },
        {
          problem: 'Peralatan terlihat generik, tidak seperti properti Anda.',
          solution: 'Grafis seluruh papan, logo, dan branding EVA dalam warna resor Anda — termasuk aksesori bermerek.',
        },
        {
          problem: 'Penggantian dan penyegaran armada tidak terkoordinasi.',
          solution: 'Program pemesanan ulang armada dengan kualitas konsisten, dukungan suku cadang, dan panduan kuantitas yang jujur.',
        },
      ],
      steps: [
        { title: 'Jelaskan operasional Anda', body: 'Volume tamu, garis pantai, penyimpanan, dan panjang musim.' },
        { title: 'Dapatkan rencana armada', body: 'Kami merekomendasikan jenis dan kuantitas papan berdasarkan pola penggunaan.' },
        { title: 'Setujui sampel bermerek', body: 'Warna dan logo Anda dikonfirmasi pada papan fisik.' },
        { title: 'Terima dan rawat', body: 'Pengiriman, suku cadang, dan program pemesanan ulang untuk musim mendatang.' },
      ],
      caseStudy: {
        title: 'Armada tamu resor pesisir',
        body: 'Sebuah resor pesisir melengkapi program pantainya dengan 40 papan tiup bermerek dalam warna resor, termasuk dayung dan pompa bermerek. Papan tersimpan dalam satu lemari di luar musim, dan armada disegarkan setelah musim kedua dengan kualitas konsisten.',
        tags: ['Armada tamu bermerek', 'Penyimpanan tiup', 'Penyegaran musiman'],
      },
      faqs: [
        {
          q: 'Bisakah resor mengkustomisasi peralatan SUP dengan logonya?',
          a: 'Bisa. Resor dapat mengkustomisasi grafis, warna, dan aksesori sesuai kebutuhan proyek — branding seluruh papan dalam warna properti Anda.',
        },
        {
          q: 'Bisakah Anda memasok beberapa unit SUP untuk operasional resor?',
          a: 'Bisa. Solusi produksi dapat dikembangkan berdasarkan kebutuhan armada, dari armada pemula hingga program penyegaran musiman.',
        },
        {
          q: 'Berapa banyak papan yang dibutuhkan sebuah resor?',
          a: 'Sebagian besar resor memulai dengan 20–50 papan dan menskalakan sesuai permintaan. Kami merekomendasikan kuantitas berdasarkan volume tamu dan garis pantai Anda, bukan perkiraan.',
        },
        {
          q: 'Apakah papan tiup cocok untuk penggunaan resor?',
          a: 'Ya. Papan SUP tiup modern sangat tahan lama dan jauh lebih mudah disimpan dan diangkut — pilihan populer untuk resor dengan penyimpanan terbatas.',
        },
        {
          q: 'Bisakah armada membawa logo dan warna kami?',
          a: 'Ya — grafis seluruh papan, pencetakan logo, branding pad EVA, dan aksesori bermerek semuanya bagian dari program resor.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Minta Solusi SUP Resor',
    },
    {
      slug: 'club-sup',
      navLabel: 'Papan Tim SUP Kustom',
      metaTitle: 'Peralatan SUP Kustom untuk Klub & Tim',
      metaDescription:
        'iSupfactory menyediakan solusi peralatan SUP yang dikustomisasi untuk klub, tim, dan acara termasuk grafis, spesifikasi, dan dukungan produksi.',
      kicker: 'Papan Tim SUP Kustom',
      serviceType: 'Peralatan SUP Klub & Tim',
      answer:
        'Klub dan tim mendapatkan armada yang tahan lama dan konsisten dalam warna mereka: penempatan logo, panjang dayung kustom, dan bundel aksesori pada satu spesifikasi papan terstandarisasi, sehingga perbaikan dan suku cadang tetap sederhana di seluruh pemesanan ulang. MOQ mulai 90–100+ pcs (volume); batch pilot dari 20–50 unit tersedia untuk memvalidasi spesifikasi terlebih dahulu.',
      h1: 'Peralatan SUP Kustom Untuk Klub dan Tim',
      intro: [
        'Klub paddle membutuhkan papan yang tahan pelatihan harian, terlihat seperti tim, dan tetap konsisten di seluruh pemesanan ulang. Kami memproduksi papan tim kustom dengan nama dan warna klub Anda, dengan harga yang ramah armada.',
        'Program klub juga mencakup sisi praktis: suku cadang, panduan perbaikan, dan dukungan pemesanan ulang dengan kualitas yang sama.',
      ],
      scenario: {
        title: 'Klub Anda menjalankan pelatihan dan sesi tim',
        body: 'Papan digunakan anggota setiap hari dan mewakili klub di acara dan regatta. Anda menginginkan peralatan tim yang tahan lama dengan branding klub, tanpa harus mengelola hubungan dengan pabrik sendiri.',
      },
      pairs: [
        {
          problem: 'Papan latihan mendapatkan penggunaan berulang yang berat.',
          solution: 'Konstruksi diperkuat yang dibangun untuk penggunaan profesional harian, dengan panduan perbaikan dan dukungan suku cadang.',
        },
        {
          problem: 'Armada terlihat tidak serasi dan tanpa branding.',
          solution: 'Nama klub, warna, dan logo dicetak pada setiap papan untuk armada tim yang menyatu.',
        },
        {
          problem: 'Menumbuhkan armada berarti memburu stok yang cocok.',
          solution: 'Pemesanan ulang berjalan di platform terverifikasi yang sama, sehingga papan baru cocok dengan yang sudah ada.',
        },
        {
          problem: 'Anggaran armada terbatas.',
          solution: 'Harga armada dan kontak khusus untuk pertanyaan pemesanan ulang, suku cadang, dan perawatan.',
        },
      ],
      steps: [
        { title: 'Ceritakan tentang klub Anda', body: 'Jumlah anggota, jenis sesi, dan peralatan saat ini.' },
        { title: 'Pilih jenis papan', body: 'Bentuk latihan, pemula, dan tim yang disesuaikan dengan program Anda.' },
        { title: 'Tambahkan branding klub', body: 'Nama, warna, dan logo Anda pada papan dan aksesori.' },
        { title: 'Pesan & kembangkan', body: 'Pasokan armada, suku cadang, dan pemesanan ulang yang konsisten.' },
      ],
      caseStudy: {
        title: 'Penyegaran armada klub',
        body: 'Sebuah klub paddle melakukan rebranding dan menyegarkan armadanya dengan 25 papan latihan bermerek dan suku cadang pengganti. Anggota berlatih dengan peralatan yang serasi, dan klub memperluas armada musim berikutnya dengan pemesanan ulang yang identik.',
        tags: ['Branding klub', 'Penyegaran armada', 'Dukungan suku cadang'],
      },
      faqs: [
        {
          q: 'Bisakah klub SUP mengkustomisasi papan tim?',
          a: 'Bisa. Klub dapat mengkustomisasi grafis, warna, dan konfigurasi produk — nama klub, warna, dan logo pada setiap papan.',
        },
        {
          q: 'Bisakah Anda mendukung produksi SUP berbasis acara?',
          a: 'Bisa. Perencanaan produksi dapat dikembangkan sesuai kebutuhan acara, termasuk papan dan aksesori edisi acara.',
        },
        {
          q: 'Papan apa yang terbaik untuk latihan klub?',
          a: 'Papan yang stabil dan tahan lama sesuai level anggota Anda — bentuk pemula lebar untuk pelajaran, bentuk touring untuk latihan jarak.',
        },
        {
          q: 'Apakah Anda menawarkan harga armada untuk klub?',
          a: 'Ya — harga volume berlaku untuk armada klub, dengan kontak khusus untuk pertanyaan pemesanan ulang, suku cadang, dan perawatan.',
        },
        {
          q: 'Bisakah papan yang rusak diperbaiki atau diganti?',
          a: 'Kami menyediakan suku cadang pengganti, panduan perbaikan, dan dukungan pemesanan ulang agar armada tetap konsisten.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskusikan Proyek SUP Klub Anda',
    },
    {
      slug: 'school-sup',
      navLabel: 'Program Papan Paddle Sekolah',
      metaTitle: 'Peralatan SUP Sekolah | Papan Paddle Kustom untuk Pendidikan',
      metaDescription:
        'Sediakan solusi peralatan SUP yang aman dan andal untuk sekolah, kamp, dan organisasi dengan dukungan produksi yang dikustomisasi dari iSupfactory.',
      kicker: 'Program Papan Paddle Sekolah',
      serviceType: 'Peralatan SUP Sekolah & Program',
      answer:
        'Untuk sekolah dan program pendidikan kami memasok papan yang stabil dan ramah pemula dengan panduan keselamatan tercetak, dayung berbantalan, dan aksesori pelindung, disesuaikan dengan jumlah kelas dan kondisi penyimpanan Anda. Batch volume standar adalah 90–100+ pcs per roll 150 m dengan batch pilot mulai 20–50 unit; lead time mendukung siklus pengadaan sekolah.',
      h1: 'Solusi SUP yang Aman dan Andal Untuk Sekolah dan Program',
      intro: [
        'Sekolah menjalankan olahraga paddle dengan cara berbeda: kelas besar, kemampuan campuran, kebutuhan keselamatan yang ketat, dan anggaran pendidikan. Program sekolah kami menyediakan papan yang stabil dan ramah pemula, opsi paket yang sesuai ukuran kelas, dan panduan dari sudut pandang instruktur.',
        'Pasokan massal dan dukungan pemesanan ulang menjaga peralatan tetap tersedia tahun demi tahun untuk kohort siswa baru.',
      ],
      scenario: {
        title: 'Anda mengajarkan olahraga paddle kepada siswa',
        body: 'Kelasnya besar dan level kemampuannya bervariasi. Anda membutuhkan papan yang stabil dan aman bagi pemula, kuantitas yang sesuai ukuran kelas, dan program peralatan yang sesuai anggaran dan siklus pengadaan sekolah.',
      },
      pairs: [
        {
          problem: 'Siswa membutuhkan stabilitas maksimal di atas air.',
          solution: 'Papan pemula lebar dan bervolume tinggi serta papan multiperson yang dirancang memaafkan bagi pemula.',
        },
        {
          problem: 'Ukuran kelas menuntut peralatan yang konsisten dalam skala besar.',
          solution: 'Harga program massal untuk kuantitas kelas, dengan kualitas yang sama di setiap papan.',
        },
        {
          problem: 'Instruktur mengelola keselamatan dengan bantuan terbatas.',
          solution: 'Papan hadir dengan panduan penggunaan yang jelas, dan kami memberi saran tentang kuantitas dan tata letak untuk area air Anda.',
        },
        {
          problem: 'Peralatan harus bertahan dari beberapa kohort siswa.',
          solution: 'Konstruksi diperkuat ditambah suku cadang dan dukungan pemesanan ulang untuk umur program yang panjang.',
        },
      ],
      steps: [
        { title: 'Bagikan program Anda', body: 'Ukuran kelas, area air, susunan instruktur, dan siklus anggaran.' },
        { title: 'Susun paketnya', body: 'Jenis dan kuantitas papan yang disesuaikan dengan pengajaran, bukan perkiraan.' },
        { title: 'Setujui sampel', body: 'Verifikasi stabilitas, konstruksi, dan finishing pada papan fisik.' },
        { title: 'Kirim & perbarui', body: 'Pasokan massal, suku cadang, dan pemesanan ulang untuk kohort baru.' },
      ],
      caseStudy: {
        title: 'Program olahraga air sekolah',
        body: 'Sebuah sekolah meluncurkan mata pelajaran pilihan olahraga paddle dengan armada pemula 15 papan dan papan multiperson untuk pelajaran pertama. Instruktur melaporkan kemajuan sesi pertama yang lebih cepat di platform yang stabil, dan program memperbarui peralatan dengan pemesanan ulang yang sama tahun berikutnya.',
        tags: ['Armada pemula', 'Peluncuran program', 'Pesanan pembaruan'],
      },
      faqs: [
        {
          q: 'Peralatan SUP apa yang cocok untuk sekolah?',
          a: 'Pemilihan peralatan SUP bergantung pada usia pengguna, lingkungan penggunaan, dan kebutuhan program — papan yang lebar dan stabil adalah pilihan standar untuk pengajaran.',
        },
        {
          q: 'Bisakah sekolah mengkustomisasi peralatan SUP?',
          a: 'Bisa. Sekolah dapat mengkustomisasi grafis, warna, dan paket peralatan sesuai program mereka.',
        },
        {
          q: 'Papan apa yang terbaik untuk pelajaran SUP sekolah?',
          a: 'Papan pemula yang lebar dan stabil serta papan multiperson adalah pilihan ideal — volumenya membuat papan memaafkan bagi pemula dan stabil di bawah beberapa rider.',
        },
        {
          q: 'Bisakah kuantitas disesuaikan dengan ukuran kelas kami?',
          a: 'Ya — harga program disusun berdasarkan kuantitas kelas, dan kami merekomendasikan jumlah berdasarkan area air dan rotasi Anda.',
        },
        {
          q: 'Apakah Anda bekerja dengan linimasa pengadaan sekolah?',
          a: 'Ya. Kami merencanakan lead time sampel dan produksi mengikuti siklus anggaran dan musim sekolah.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Diskusikan Program SUP Sekolah Anda',
    },
  ],
  th: [
    {
      slug: 'custom-sup',
      navLabel: 'การผลิต SUP ปรับแต่ง',
      metaTitle: 'การพัฒนา SUP ปรับแต่ง | โซลูชันบอร์ดพาเดิลที่กำหนดเอง',
      metaDescription:
        'พัฒนาผลิตภัณฑ์ SUP ปรับแต่งกับ iSupfactory เรารองรับความต้องการผลิตภัณฑ์ การปรับแต่ง ต้นแบบ และการผลิตสำหรับธุรกิจและองค์กร',
      kicker: 'ผู้ผลิต SUP ปรับแต่ง',
      serviceType: 'การพัฒนาผลิตภัณฑ์ SUP ปรับแต่ง',
      answer:
        'เราพัฒนา SUP ยางพื้น บอร์ดแข็ง และอุปกรณ์เสริมแบบปรับแต่งจากความต้องการของคุณ — รูปทรง กราฟิก วัสดุ และบรรจุภัณฑ์ — ครอบคลุมตั้งแต่วิศวกรรม การทำตัวอย่าง จนถึงการผลิต โปรเจกต์ปรับแต่งเริ่มต้นที่ 90–100+ ลำต่อม้วนวัสดุ 150 ม. (ปริมาณ); ตัวอย่างส่งมอบภายใน 7–12 วัน และการผลิตใช้เวลา 25–35 วันหลังยืนยัน PO และวางเงินมัดจำ',
      h1: 'ผลิตภัณฑ์ SUP ปรับแต่งที่สร้างจากความต้องการของคุณ',
      intro: [
        'คุณต้องการบอร์ดพาเดิลที่ผลิตตามสเปกของคุณ — รูปทรง กราฟิก วัสดุ บรรจุภัณฑ์ — โดยไม่ต้องบริหารโรงงานเอง เราคือพันธมิตรการผลิตที่รับความต้องการของคุณแล้วส่งมอบผลิตภัณฑ์สำเร็จรูปกลับมา',
        'ทุกโปรเจกต์ดูแลโดยผู้เชี่ยวชาญประจำโปรเจกต์ที่ควบคุมดูแลการออกแบบ ตัวอย่าง การผลิต และการส่งมอบ เพื่อให้คุณทราบสถานะคำสั่งซื้อของคุณเสมอ',
      ],
      scenario: {
        title: 'คุณต้องการบอร์ดที่ผลิตตามสเปกของคุณ',
        body: 'ความต้องการผลิตภัณฑ์ — ไม่ใช่การเลือกจากแคตตาล็อก รูปทรงที่คุณต้องการ กราฟิกของคุณ ระดับคุณภาพของคุณ บรรจุภัณฑ์ของคุณ เราออกแบบวิศวกรรม ทำตัวอย่าง และผลิตบนแพลตฟอร์มที่พิสูจน์แล้ว พร้อมความยืดหยุ่นตั้งแต่ล็อตแรกที่เล็กที่สุด',
      },
      pairs: [
        {
          problem: 'แคตตาล็อกโรงงานมีเพียงดีไซเนอร์สำเร็จรูปที่เปลี่ยนแปลงไม่ได้',
          solution: 'เราผลิตบอร์ดปรับแต่งด้วยรูปทรง กราฟิก และสเปกของคุณ — ตั้งแต่ตัวอย่างแรกจนถึงการผลิตเต็มรูปแบบ',
        },
        {
          problem: 'จำนวนสั่งซื้อขั้นต่ำที่สูงทำให้คุณต้องแบกสต็อกก่อนที่ตลาดจะได้รับการตรวจสอบ',
          solution: 'การผลิตปริมาณมากแบบปรับแต่งเริ่มต้นจาก 90–100+ ลำต่อดีไซเนอร์ ขณะที่ล็อตทดลองบนแพลตฟอร์มที่มีอยู่เริ่มต้นจาก 20–50 ลำ — ล็อตแรกจึงเล็กแต่ราคาต่อหน่วยยังเป็นธรรม',
        },
        {
          problem: 'คุณไม่มีทีมออกแบบหรือวิศวกรรมฝั่งคุณ',
          solution: 'ทีมออกแบบและวิศวกรรมในเครือของเราเปลี่ยนไอเดีย ภาพร่าง หรือบอร์ดตัวอย่างให้เป็นแบบแปลนที่พร้อมผลิต',
        },
        {
          problem: 'คุณภาพโรงงานที่ไม่รู้จักและการสื่อสารที่ช้า',
          solution: 'ผู้เชี่ยวชาญโปรเจกต์ดูแลตัวอย่าง หมุดหมาย QC และกำหนดการส่งมอบตั้งแต่ต้นจนจบ — จุดติดต่อเดียว อัปเดตที่ชัดเจน',
        },
      ],
      steps: [
        { title: 'ส่งโปรเจกต์ของคุณ', body: 'บอกความต้องการของคุณ หรือแชร์ภาพร่างและภาพอ้างอิง' },
        { title: 'ออกแบบและทำตัวอย่าง', body: 'เราพัฒนาแบบแปลนและส่งตัวอย่างจริงภายใน 7–12 วัน' },
        { title: 'อนุมัติและผลิต', body: 'หลังการอนุมัติของคุณ การผลิตใช้เวลา 25–35 วันพร้อม QC หลายจุด' },
        { title: 'ส่งมอบและสั่งซ้ำ', body: 'ส่งออกทั่วโลกพร้อมบรรจุภัณฑ์มืออาชีพ และรองรับการสั่งซ้ำด้วยคุณภาพที่สม่ำเสมอ' },
      ],
      caseStudy: {
        title: 'การขยายผลิตภัณฑ์ของแบรนด์กิจกรรมกลางแจ้ง',
        body: 'แบรนด์อุปกรณ์กลางแจ้งรายหนึ่งขยายเข้าสู่กีฬาพาเดิลด้วยบอร์ดทัวริ่งที่มีแบรนด์ของตัวเอง เราพัฒนาบอร์ดจากภาพร่างคร่าว ๆ ได้รับการอนุมัติตัวอย่างภายใน 15 วัน และผลิตล็อตแรกภายใน 25–35 วัน',
        tags: ['พัฒนาบอร์ด', 'กราฟิกแบรนด์', 'ล็อตผลิตแรก'],
      },
      faqs: [
        {
          q: 'คุณพัฒนาผลิตภัณฑ์ SUP จากไอเดียของฉันได้ไหม?',
          a: 'ได้ เราช่วยประเมินความต้องการของคุณและพัฒนาโซลูชันที่พร้อมผลิต — ตั้งแต่แนวคิดและแบบแปลนจนถึงตัวอย่างจริง',
        },
        {
          q: 'ฉันปรับแต่งกราฟิกและสีของ SUP ได้ไหม?',
          a: 'ได้ กราฟิก สี และองค์ประกอบแบรนด์แบบปรับแต่งพัฒนาได้ตามความต้องการของโปรเจกต์',
        },
        {
          q: 'จำนวนสั่งซื้อขั้นต่ำสำหรับการผลิต SUP ปรับแต่งคือเท่าไร?',
          a: 'การผลิตปริมาณมากแบบปรับแต่งเริ่มต้นจาก 90–100+ ลำต่อดีไซเนอร์ โดยล็อตทดลองเริ่มต้นจาก 20–50 ลำบนแพลตฟอร์มที่มีอยู่ จำนวนที่มากขึ้นได้ราคาต่อหน่วยที่ดีกว่า และการสั่งซ้ำยังคงเก็บแม่พิมพ์และดีไซเนอร์ของคุณไว้',
        },
        {
          q: 'จะปรับแต่งอะไรบนบอร์ดได้บ้าง?',
          a: 'รูปทรงและขนาด โครงสร้างและวัสดุ กราฟิกและโลโก้ การวางผังแผ่นรอง EVA อุปกรณ์เสริม (ใบพาย ปั๊ม ถุง) และบรรจุภัณฑ์',
        },
        {
          q: 'คุณส่งตัวอย่างก่อนการผลิตไหม?',
          a: 'ใช่ — ตัวอย่างจริงจะถูกผลิตและอนุมัติก่อนการผลิตทุกครั้ง การทำตัวอย่างโดยทั่วไปใช้เวลา 7–12 วัน',
        },
        {
          q: 'คุณรับเพียงไฟล์แบรนด์ของฉัน โดยไม่มีทีมออกแบบเต็มรูปแบบได้ไหม?',
          a: 'ได้ ทีมออกแบบของเราพัฒนาอาร์ตเวิร์กที่พร้อมผลิตจากโลโก้ สีแบรนด์ หรือแนวคิดคร่าว ๆ ของคุณ',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'พูดคุยเรื่องโปรเจกต์ SUP ปรับแต่งของคุณ',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'บอร์ดพาเดิลไพรเวตเลเบล',
      metaTitle: 'การผลิต SUP ไพรเวตเลเบล | การผลิต SUP ปรับแต่ง',
      metaDescription:
        'iSupfactory ให้การสนับสนุนการผลิต SUP ไพรเวตเลเบลสำหรับแบรนด์ที่มีอยู่ ช่วยพัฒนาผลิตภัณฑ์ SUP ปรับแต่งตั้งแต่สเปกจนถึงการผลิต',
      kicker: 'บอร์ดพาเดิลไพรเวตเลเบล',
      serviceType: 'การผลิต SUP ไพรเวตเลเบล',
      answer:
        'ไพรเวตเลเบลวางแบรนด์ของคุณบนแพลตฟอร์ม SUP ที่พิสูจน์แล้วและพร้อมผลิต โดยไม่ต้องทำแม่พิมพ์ใหม่ เลือกรุ่นฐาน ใส่โลโก้ สี บรรจุภัณฑ์และอุปกรณ์เสริมของคุณ และสั่งผลิตตั้งแต่ 90–100+ ลำต่อม้วน 150 ม. (ปริมาณ) นี่คือวิธีเปิดตัวที่เร็วที่สุดและมีความเสี่ยงต่ำที่สุด ตัวอย่างใช้เวลา 7–12 วัน และการผลิต 25–35 วันหลัง PO',
      h1: 'การสนับสนุนการผลิต SUP ไพรเวตเลเบลสำหรับแบรนด์ของคุณ',
      intro: [
        'การผลิตไพรเวตเลเบลให้คุณเปิดตัวไลน์บอร์ดพาเดิลภายใต้แบรนด์ของคุณเองโดยไม่ต้องลงทุนแม่พิมพ์หรือโรงงาน โลโก้ สี และบรรจุภัณฑ์ของคุณจะอยู่บนแพลตฟอร์มที่ผ่านการตรวจสอบคุณภาพ พร้อมจำนวนที่ขยายตามความต้องการ',
        'เราดูแลฝั่งผลิตภัณฑ์เพื่อให้คุณโฟกัสฝั่งแบรนด์: การออกแบบ บรรจุภัณฑ์ และการบริหารการสั่งซ้ำดูแลโดยเรา',
      ],
      scenario: {
        title: 'คุณมีแบรนด์ — และต้องการผลิตภัณฑ์ภายใต้แบรนด์นั้น',
        body: 'เอกลักษณ์แบรนด์โดยไม่มีสต็อก คุณต้องการไลน์บอร์ดพาเดิลที่ขายได้ในชื่อของคุณ ในจำนวนที่เหมาะกับขั้นตอนของคุณ — ตั้งแต่ล็อตตรวจสอบตลาดแรกจนถึงกองเรือสั่งซ้ำ',
      },
      pairs: [
        {
          problem: 'แบรนด์อยู่แค่บนสติกเกอร์ — ผลิตภัณฑ์ยังดูเป็นสินค้าทั่วไป',
          solution: 'การผนวกแบรนด์เต็มรูปแบบ: กราฟิกบอร์ด โลโก้ ผังแผ่นรอง EVA ใบพาย ปั๊ม ถุง และบรรจุภัณฑ์ที่มีแบรนด์',
        },
        {
          problem: 'คำสั่งซื้อแรกบังคับให้คุณซื้อหลายร้อยชิ้นที่อาจขายไม่ได้',
          solution: 'เริ่มด้วยล็อตทดลอง 20–50 ลำบนแพลตฟอร์มมาตรฐาน แล้วขยายสู่การผลิตปริมาณมาตรฐานตั้งแต่ 90–100+ ลำ — ตรวจสอบตลาดก่อนล็อตใหญ่',
        },
        {
          problem: 'การพัฒนาดีไซเนอร์และบรรจุภัณฑ์ดูไกลเกินเอื้อม',
          solution: 'ไฟล์แบรนด์ของคุณจะถูกเปลี่ยนเป็นอาร์ตเวิร์กบอร์ดและบรรจุภัณฑ์ที่พร้อมผลิตโดยทีมออกแบบของเรา',
        },
        {
          problem: 'การสั่งซ้ำเหลื่อมล้ำในด้านคุณภาพหรือความพร้อม',
          solution: 'แม่พิมพ์และดีไซเนอร์เป็นของคุณ และการสั่งซ้ำผลิตบนแพลตฟอร์มที่ตรวจสอบแล้วเดิมด้วยคุณภาพสม่ำเสมอ',
        },
      ],
      steps: [
        { title: 'แชร์แบรนด์ของคุณ', body: 'ส่งโลโก้ สี และไฟล์แบรนด์ที่มีอยู่ของคุณ' },
        { title: 'พัฒนาอาร์ตเวิร์ก', body: 'เราออกแบบกราฟิกบอร์ด ผัง EVA และบรรจุภัณฑ์รอบแบรนด์ของคุณ' },
        { title: 'อนุมัติตัวอย่าง', body: 'ตัวอย่างจริงยืนยันสี งานผิว และบรรจุภัณฑ์' },
        { title: 'ผลิตและส่งมอบ', body: 'ผลิตตามจำนวนของคุณ โดยเราดูแล QC และการส่งออกตั้งแต่ต้นจนจบ' },
      ],
      caseStudy: {
        title: 'แบรนด์ใหม่ คำสั่งซื้อผลิตแรก',
        body: 'ร้านค้ากีฬาแห่งหนึ่งเปิดตัวไลน์บอร์ดพาเดิลของตัวเองจากโลโก้เพียงหนึ่งชิ้น เราพัฒนาอาร์ตเวิร์กบอร์ดและบรรจุภัณฑ์เต็มรูปแบบ ผลิตล็อตแรก 50 ลำเพื่อทดสอบตลาด แล้วขยายสู่คำสั่งซื้อผลิตเต็มรูปแบบภายในหนึ่งฤดูกาล',
        tags: ['พัฒนาแบรนด์', 'ออกแบบบรรจุภัณฑ์', 'การผลิตแบบขยาย'],
      },
      faqs: [
        {
          q: 'การผลิต SUP ไพรเวตเลเบลคืออะไร?',
          a: 'การผลิต SUP ไพรเวตเลเบลอนุญาตให้ธุรกิจขายผลิตภัณฑ์ SUP ภายใต้แบรนด์ของตนเอง พร้อมสเปกปรับแต่งและการสนับสนุนการผลิต',
        },
        {
          q: 'แบรนด์ที่มีอยู่แล้วพัฒนาผลิตภัณฑ์ SUP ใหม่ได้ไหม?',
          a: 'ได้ iSupfactory สนับสนุนแบรนด์ที่ต้องการขยายสู่ผลิตภัณฑ์ SUP — การเลือกผลิตภัณฑ์ ปรับสเปก กราฟิกปรับแต่ง และการผลิต',
        },
        {
          q: 'โปรแกรม SUP ไพรเวตเลเบลรวมอะไรบ้าง?',
          a: 'แบรนด์ของคุณบนตัวบอร์ดเอง — กราฟิก โลโก้ แผ่นรอง EVA — พร้อมใบพาย ปั๊ม เป้ และบรรจุภัณฑ์ที่มีแบรนด์เป็นตัวเลือก: ผลิตภัณฑ์สมบูรณ์ที่ขายได้ในชื่อของคุณ',
        },
        {
          q: 'ดีไซเนอร์เปลี่ยนได้ระหว่างคำสั่งซื้อไหม?',
          a: 'ได้ เมื่อไฟล์แบรนด์พร้อมผลิตแล้ว การสั่งซ้ำสามารถรีเฟรชกราฟิก สี หรือบรรจุภัณฑ์ได้ทุกเมื่อ',
        },
        {
          q: 'เรามีแค่โลโก้ คุณช่วยได้ไหม?',
          a: 'ได้ ทีมออกแบบของเราพัฒนาอาร์ตเวิร์กบอร์ดและบรรจุภัณฑ์เต็มรูปแบบจากโลโก้และสีแบรนด์ของคุณ',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'พูดคุยเรื่องโปรเจกต์ไพรเวตเลเบลของคุณ',
    },
    {
      slug: 'resort-sup',
      navLabel: 'บอร์ดพาเดิลรีสอร์ท',
      metaTitle: 'อุปกรณ์ SUP ปรับแต่งสำหรับรีสอร์ท | บอร์ดมีแบรนด์',
      metaDescription:
        'สร้างอุปกรณ์ SUP ปรับแต่งสำหรับรีสอร์ทและโรงแรมด้วยบอร์ดมีแบรนด์ อุปกรณ์เสริม และการสนับสนุนการผลิตจาก iSupfactory',
      kicker: 'บอร์ดพาเดิลรีสอร์ท',
      serviceType: 'อุปกรณ์ SUP สำหรับรีสอร์ทและโรงแรม',
      answer:
        'เราจัดหา SUP ยางพื้นมีแบรนด์สำหรับรีสอร์ทและโรงแรม ผลิตเพื่อการใช้งานรายวันของแขก: โครงสร้างดรอปสติตช์แรงดันสูง ตะเข็บเสริมแรง และ MOQ แบบขั้นบันไดตั้งแต่ล็อตทดลอง 20–50 ลำจนถึง 90–100+ ลำสำหรับการติดตั้งกองเรือเต็มรูปแบบ บอร์ดมีโลโก้และสีของคุณ และเราให้คำแนะนำเรื่องการจัดเก็บ การดูแลรักษา และกำหนดการสั่งซ้ำ',
      h1: 'โซลูชันอุปกรณ์ SUP ปรับแต่งสำหรับรีสอร์ทและโรงแรม',
      intro: [
        'กองบอร์ดพาเดิลของรีสอร์ทต้องทนต่อการใช้งานรายวันของแขก เก็บง่ายระหว่างฤดูกาล และมีแบรนด์ของคุณ เราผลิตบอร์ดที่ทนทาน เป็นมิตรกับแขก ในสีของคุณ และออกแบบโปรแกรมกองเรือรอบการดำเนินงานของคุณ',
        'จำนวนที่แนะนำมาจากรูปแบบการใช้งานจริง ไม่ใช่การคาดเดา — และโปรแกรมสั่งซ้ำทำให้กองเรือพร้อมใช้ทุกฤดูกาล',
      ],
      scenario: {
        title: 'คุณดำเนินกิจกรรมน้ำให้แขก',
        body: 'แขกคาดหวังประสบการณ์น้ำที่น่าจดจำ และอุปกรณ์เป็นตัวแทนของที่พักของคุณ คุณต้องการบอร์ดที่ทนพอสำหรับการเช่ารายวัน เก็บง่าย และมีแบรนด์ให้เข้ากับรีสอร์ท',
      },
      pairs: [
        {
          problem: 'กองบอร์ดสำหรับแขกสึกหรอเร็วจากการเช่ารายวัน',
          solution: 'โครงสร้างระดับให้เช่าพร้อมรางข้างเสริมแรงและวัสดุทน UV ผลิตเพื่อการใช้งานซ้ำ ๆ',
        },
        {
          problem: 'พื้นที่จัดเก็บจำกัดนอกฤดูกาล',
          solution: 'ตัวเลือกแบบยางพื้นที่จัดเก็บง่าย พับเก็บในตู้ได้เมื่อฤดูกาลจบ',
        },
        {
          problem: 'อุปกรณ์ดูเป็นสินค้าทั่วไป ไม่ใช่ของที่พักของคุณ',
          solution: 'กราฟิกทั้งบอร์ด โลโก้ และแบรนด์บน EVA ในสีรีสอร์ทของคุณ — รวมถึงอุปกรณ์เสริมมีแบรนด์',
        },
        {
          problem: 'การเปลี่ยนและเติมกองเรือไม่เป็นระบบ',
          solution: 'โปรแกรมสั่งซ้ำกองเรือพร้อมคุณภาพสม่ำเสมอ การสนับสนุนอะไหล่ และคำแนะนำจำนวนที่ตรงไปตรงมา',
        },
      ],
      steps: [
        { title: 'เล่าการดำเนินงานของคุณ', body: 'จำนวนแขก แนวชายฝั่ง การจัดเก็บ และความยาวฤดูกาล' },
        { title: 'รับแผนกองเรือ', body: 'เราแนะนำชนิดบอร์ดและจำนวนจากรูปแบบการใช้งาน' },
        { title: 'อนุมัติตัวอย่างมีแบรนด์', body: 'สีและโลโก้ของคุณยืนยันบนบอร์ดจริง' },
        { title: 'รับมอบและดูแลรักษา', body: 'การส่งมอบ อะไหล่ และโปรแกรมสั่งซ้ำสำหรับฤดูกาลถัดไป' },
      ],
      caseStudy: {
        title: 'กองบอร์ดแขกรีสอร์ทริมทะเล',
        body: 'รีสอร์ทริมทะเลแห่งหนึ่งติดตั้งโปรแกรมชายหาดด้วยบอร์ดยางพื้นมีแบรนด์ 40 ลำในสีรีสอร์ท รวมใบพายและปั๊มมีแบรนด์ บอร์ดทั้งหมดเก็บในตู้เดียวนอกฤดูกาล และกองเรือได้รับการเติมใหม่หลังฤดูกาลที่สองด้วยคุณภาพสม่ำเสมอ',
        tags: ['กองบอร์ดแขกมีแบรนด์', 'การจัดเก็บแบบยางพื้น', 'เติมกองเรือรายฤดู'],
      },
      faqs: [
        {
          q: 'รีสอร์ทปรับแต่งอุปกรณ์ SUP ด้วยโลโก้ของตนได้ไหม?',
          a: 'ได้ รีสอร์ทปรับแต่งกราฟิก สี และอุปกรณ์เสริมได้ตามความต้องการของโปรเจกต์ — แบรนด์ทั้งบอร์ดในสีของที่พักของคุณ',
        },
        {
          q: 'คุณจัดหา SUP หลายลำสำหรับการดำเนินงานรีสอร์ทได้ไหม?',
          a: 'ได้ โซลูชันการผลิตพัฒนาได้ตามความต้องการของกองเรือ ตั้งแต่กองเรือเริ่มต้นจนถึงโปรแกรมเติมใหม่รายฤดู',
        },
        {
          q: 'รีสอร์ทต้องการบอร์ดกี่ลำ?',
          a: 'รีสอร์ทส่วนใหญ่เริ่มที่ 20–50 ลำและขยายตามความต้องการ เราแนะนำจำนวนจากจำนวนแขกและแนวชายฝั่งของคุณ ไม่ใช่การคาดเดา',
        },
        {
          q: 'บอร์ดยางพื้นเหมาะกับการใช้งานรีสอร์ทไหม?',
          a: 'ใช่ SUP ยางพื้นยุคใหม่ทนทานมากและเก็บหรือขนส่งง่ายกว่ามาก — เป็นตัวเลือกยอดนิยมของรีสอร์ทที่มีพื้นที่จัดเก็บจำกัด',
        },
        {
          q: 'กองเรือใส่โลโก้และสีของเราได้ไหม?',
          a: 'ได้ — กราฟิกทั้งบอร์ด การพิมพ์โลโก้ แบรนด์บนแผ่นรอง EVA และอุปกรณ์เสริมมีแบรนด์ล้วนเป็นส่วนหนึ่งของโปรแกรมรีสอร์ท',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'ขอโซลูชัน SUP รีสอร์ท',
    },
    {
      slug: 'club-sup',
      navLabel: 'บอร์ดทีม SUP ปรับแต่ง',
      metaTitle: 'อุปกรณ์ SUP ปรับแต่งสำหรับคลับและทีม',
      metaDescription:
        'iSupfactory ให้โซลูชันอุปกรณ์ SUP ปรับแต่งสำหรับคลับ ทีม และอีเวนต์ รวมถึงกราฟิก สเปก และการสนับสนุนการผลิต',
      kicker: 'บอร์ดทีม SUP ปรับแต่ง',
      serviceType: 'อุปกรณ์ SUP สำหรับคลับและทีม',
      answer:
        'คลับและทีมได้กองเรือที่ทนทานและสม่ำเสมอในสีของตัวเอง: ตำแหน่งโลโก้ ความยาวใบพายปรับแต่ง และชุดอุปกรณ์เสริมบนสเปกบอร์ดมาตรฐานเดียว เพื่อให้การซ่อมแซมและอะไหล่ง่ายขึ้นในทุกการสั่งซ้ำ MOQ เริ่มต้นที่ 90–100+ ลำ (ปริมาณ); มีล็อตทดลองตั้งแต่ 20–50 ลำเพื่อตรวจสอบสเปกก่อน',
      h1: 'อุปกรณ์ SUP ปรับแต่งสำหรับคลับและทีม',
      intro: [
        'คลับพาเดิลต้องการบอร์ดที่ทนการฝึกซ้อมรายวัน มีลุคของทีม และสม่ำเสมอในทุกการสั่งซ้ำ เราผลิตบอร์ดทีมปรับแต่งด้วยชื่อและสีคลับของคุณ ในราคาระดับกองเรือ',
        'โปรแกรมคลับยังรวมด้านปฏิบัติ: อะไหล่ คำแนะนำการซ่อมแซม และการสนับสนุนสั่งซ้ำด้วยคุณภาพเดิม',
      ],
      scenario: {
        title: 'คลับของคุณจัดฝึกซ้อมและกิจกรรมทีม',
        body: 'บอร์ดถูกใช้โดยสมาชิกทุกวันและเป็นตัวแทนคลับในอีเวนต์และการแข่งขัน คุณต้องการอุปกรณ์ทีมที่ทนทานพร้อมแบรนด์คลับ โดยไม่ต้องบริหารความสัมพันธ์กับโรงงานเอง',
      },
      pairs: [
        {
          problem: 'บอร์ดฝึกซ้อมรับการใช้งานหนักซ้ำ ๆ',
          solution: 'โครงสร้างเสริมแรงผลิตเพื่อการใช้งานมืออาชีพรายวัน พร้อมคำแนะนำการซ่อมแซมและการสนับสนุนอะไหล่',
        },
        {
          problem: 'กองเรือดูไม่เข้ากันและไร้แบรนด์',
          solution: 'ชื่อคลับ สี และโลโก้พิมพ์บนทุกลำเพื่อกองเรือทีมที่เป็นเอกภาพ',
        },
        {
          problem: 'การขยายกองเรือกลายเป็นการล่าสต็อกที่เข้ากัน',
          solution: 'การสั่งซ้ำผลิตบนแพลตฟอร์มที่ตรวจสอบแล้วเดิม บอร์ดใหม่จึงเข้ากับบอร์ดเดิม',
        },
        {
          problem: 'งบประมาณกองเรือจำกัด',
          solution: 'ราคากองเรือและผู้ติดต่อประจำสำหรับการสั่งซ้ำ อะไหล่ และคำถามการดูแลรักษา',
        },
      ],
      steps: [
        { title: 'เล่าเรื่องคลับของคุณ', body: 'จำนวนสมาชิก ประเภทกิจกรรม และอุปกรณ์ปัจจุบัน' },
        { title: 'เลือกชนิดบอร์ด', body: 'รูปทรงฝึกซ้อม เริ่มต้น และทีมที่เข้ากับโปรแกรมของคุณ' },
        { title: 'เพิ่มแบรนด์คลับ', body: 'ชื่อ สี และโลโก้ของคุณบนบอร์ดและอุปกรณ์เสริม' },
        { title: 'สั่งซื้อและเติบโต', body: 'จัดหากองเรือ อะไหล่ และการสั่งซ้ำที่สม่ำเสมอ' },
      ],
      caseStudy: {
        title: 'เติมกองเรือคลับใหม่',
        body: 'คลับพาเดิลแห่งหนึ่งรีแบรนด์และเติมกองเรือด้วยบอร์ดฝึกซ้อมมีแบรนด์ 25 ลำพร้อมอะไหล่ทดแทน สมาชิกฝึกบนอุปกรณ์ที่เข้ากัน และคลับขยายกองเรือในฤดูกาลถัดไปด้วยการสั่งซ้ำแบบเดิม',
        tags: ['แบรนด์คลับ', 'เติมกองเรือ', 'สนับสนุนอะไหล่'],
      },
      faqs: [
        {
          q: 'คลับ SUP ปรับแต่งบอร์ดทีมได้ไหม?',
          a: 'ได้ คลับปรับแต่งกราฟิก สี และการกำหนดค่าผลิตภัณฑ์ได้ — ชื่อคลับ สี และโลโก้บนทุกลำ',
        },
        {
          q: 'คุณรองรับการผลิต SUP สำหรับอีเวนต์ได้ไหม?',
          a: 'ได้ การวางแผนการผลิตพัฒนาได้ตามความต้องการของอีเวนต์ รวมถึงบอร์ดฉบับอีเวนต์และอุปกรณ์เสริม',
        },
        {
          q: 'บอร์ดแบบไหนเหมาะกับการฝึกซ้อมคลับ?',
          a: 'บอร์ดที่เสถียรและทนทานเหมาะกับระดับสมาชิกของคุณ — รูปทรงเริ่มต้นกว้างสำหรับสอน รูปทรงทัวริ่งสำหรับฝึกระยะไกล',
        },
        {
          q: 'คุณมีราคากองเรือสำหรับคลับไหม?',
          a: 'มี — ราคาตามปริมาณใช้กับกองเรือคลับ พร้อมผู้ติดต่อประจำสำหรับการสั่งซ้ำ อะไหล่ และคำถามการดูแลรักษา',
        },
        {
          q: 'บอร์ดที่เสียหายซ่อมหรือเปลี่ยนได้ไหม?',
          a: 'เราจัดหาอะไหล่ทดแทน คำแนะนำการซ่อมแซม และการสนับสนุนสั่งซ้ำเพื่อให้กองเรือสม่ำเสมอ',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'พูดคุยเรื่องโปรเจกต์ SUP คลับของคุณ',
    },
    {
      slug: 'school-sup',
      navLabel: 'โปรแกรมบอร์ดพาเดิลโรงเรียน',
      metaTitle: 'อุปกรณ์ SUP โรงเรียน | บอร์ดพาเดิลปรับแต่งเพื่อการศึกษา',
      metaDescription:
        'จัดหาโซลูชันอุปกรณ์ SUP ที่ปลอดภัยและเชื่อถือได้สำหรับโรงเรียน ค่าย และองค์กร พร้อมการสนับสนุนการผลิตแบบปรับแต่งจาก iSupfactory',
      kicker: 'โปรแกรมบอร์ดพาเดิลโรงเรียน',
      serviceType: 'อุปกรณ์ SUP สำหรับโรงเรียนและโปรแกรม',
      answer:
        'สำหรับโรงเรียนและโปรแกรมการศึกษา เราจัดหาบอร์ดที่เสถียร เหมาะกับผู้เริ่มต้น พร้อมคำแนะนำความปลอดภัยที่พิมพ์บนบอร์ด ใบพายหุ้ม และอุปกรณ์เสริมป้องกัน ในขนาดที่เข้ากับจำนวนชั้นเรียนและการจัดเก็บของคุณ ล็อตปริมาณมาตรฐานคือ 90–100+ ลำต่อม้วน 150 ม. โดยมีล็อตทดลองตั้งแต่ 20–50 ลำ; ระยะเวลาผลิตรองรับวงจรการจัดซื้อของโรงเรียน',
      h1: 'โซลูชัน SUP ที่ปลอดภัยและเชื่อถือได้สำหรับโรงเรียนและโปรแกรม',
      intro: [
        'โรงเรียนดำเนินกีฬาพาเดิลแบบต่างออกไป: ชั้นเรียนใหญ่ ความสามารถหลากหลาย ความต้องการด้านความปลอดภัยเข้มงวด และงบประมาณการศึกษา โปรแกรมโรงเรียนของเราจัดหาบอร์ดที่เสถียร เหมาะกับผู้เริ่มต้น ตัวเลือกแพ็กเกจที่เข้ากับขนาดชั้นเรียน และคำแนะนำจากมุมมองผู้สอน',
        'การจัดหาจำนวนมากและการสนับสนุนสั่งซ้ำทำให้อุปกรณ์พร้อมใช้ปีแล้วปีเล่าสำหรับรุ่นนักเรียนใหม่',
      ],
      scenario: {
        title: 'คุณสอนกีฬาพาเดิลให้นักเรียน',
        body: 'ชั้นเรียนใหญ่และระดับความสามารถหลากหลาย คุณต้องการบอร์ดที่เสถียรและปลอดภัยสำหรับผู้เริ่มต้น จำนวนที่เข้ากับขนาดชั้นเรียน และโปรแกรมอุปกรณ์ที่เข้ากับงบประมาณและวงจรการจัดซื้อของโรงเรียน',
      },
      pairs: [
        {
          problem: 'นักเรียนต้องการความเสถียรสูงสุดบนน้ำ',
          solution: 'บอร์ดผู้เริ่มต้นแบบกว้างปริมาตรสูงและบอร์ดหลายคน ออกแบบให้ให้อภัยผู้เริ่มต้น',
        },
        {
          problem: 'ขนาดชั้นเรียนต้องการอุปกรณ์สม่ำเสมอในปริมาณมาก',
          solution: 'ราคาโปรแกรมแบบจำนวนมากสำหรับปริมาณระดับชั้นเรียน ด้วยคุณภาพเดียวกันในทุกลำ',
        },
        {
          problem: 'ผู้สอนบริหารความปลอดภัยด้วยคนช่วยจำกัด',
          solution: 'บอร์ดมาพร้อมคำแนะนำการใช้งานที่ชัดเจน และเราให้คำแนะนำจำนวนและผังพื้นที่สำหรับแหล่งน้ำของคุณ',
        },
        {
          problem: 'อุปกรณ์ต้องอยู่รอดหลายรุ่นนักเรียน',
          solution: 'โครงสร้างเสริมแรงพร้อมอะไหล่และการสนับสนุนสั่งซ้ำเพื่ออายุโปรแกรมที่ยาวนาน',
        },
      ],
      steps: [
        { title: 'แชร์โปรแกรมของคุณ', body: 'ขนาดชั้นเรียน แหล่งน้ำ การจัดผู้สอน และวงรอบงบประมาณ' },
        { title: 'สร้างแพ็กเกจ', body: 'ชนิดบอร์ดและจำนวนที่เข้ากับการสอน ไม่ใช่การคาดเดา' },
        { title: 'อนุมัติตัวอย่าง', body: 'ตรวจสอบความเสถียร โครงสร้าง และงานผิวบนบอร์ดจริง' },
        { title: 'ส่งมอบและต่ออายุ', body: 'จัดหาจำนวนมาก อะไหล่ และการสั่งซ้ำสำหรับรุ่นใหม่' },
      ],
      caseStudy: {
        title: 'โปรแกรมกีฬาทางน้ำโรงเรียน',
        body: 'โรงเรียนแห่งหนึ่งเปิดรายวิชาเลือกกีฬาพาเดิลด้วยกองบอร์ดผู้เริ่มต้น 15 ลำและบอร์ดหลายคนสำหรับคาบแรก ผู้สอนรายงานความก้าวหน้าในคาบแรกที่เร็วขึ้นบนแพลตฟอร์มที่เสถียร และโปรแกรมต่ออายุอุปกรณ์ด้วยการสั่งซ้ำแบบเดิมในปีถัดไป',
        tags: ['กองบอร์ดผู้เริ่มต้น', 'เปิดโปรแกรม', 'การสั่งซื้อต่ออายุ'],
      },
      faqs: [
        {
          q: 'อุปกรณ์ SUP แบบไหนเหมาะกับโรงเรียน?',
          a: 'การเลือกอุปกรณ์ SUP ขึ้นกับอายุผู้ใช้ สภาพแวดล้อมการใช้งาน และความต้องการของโปรแกรม — บอร์ดกว้างที่เสถียรเป็นตัวเลือกมาตรฐานสำหรับการสอน',
        },
        {
          q: 'โรงเรียนปรับแต่งอุปกรณ์ SUP ได้ไหม?',
          a: 'ได้ โรงเรียนปรับแต่งกราฟิก สี และแพ็กเกจอุปกรณ์ได้ตามโปรแกรมของตน',
        },
        {
          q: 'บอร์ดแบบไหนดีที่สุดสำหรับคาบ SUP ในโรงเรียน?',
          a: 'บอร์ดผู้เริ่มต้นกว้างที่เสถียรและบอร์ดหลายคนเหมาะที่สุด — ปริมาตรทำให้ให้อภัยผู้เริ่มต้นและเสถียรแม้มีผู้ใช้หลายคน',
        },
        {
          q: 'จำนวนเข้ากับขนาดชั้นเรียนของเราได้ไหม?',
          a: 'ได้ — ราคาโปรแกรมสร้างรอบปริมาณระดับชั้นเรียน และเราแนะนำตัวเลขจากแหล่งน้ำและการหมุนเวียนของคุณ',
        },
        {
          q: 'คุณทำงานกับกรอบเวลาการจัดซื้อของโรงเรียนไหม?',
          a: 'ทำ เราวางแผนระยะเวลาตัวอย่างและการผลิตตามวงจรงบประมาณและฤดูกาลของโรงเรียน',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'พูดคุยเรื่องโปรแกรม SUP โรงเรียนของคุณ',
    },
  ],
  tl: [
    {
      slug: 'custom-sup',
      navLabel: 'Produksyon ng Custom SUP',
      metaTitle: 'Pag-develop ng Custom SUP | Mga Solusyon sa Customized Paddle Board',
      metaDescription:
        'Mag-develop ng mga custom SUP product kasama ang iSupfactory. Sinusuportahan namin ang mga kinakailangan sa produkto, customization, prototype at produksyon para sa mga negosyo at organisasyon.',
      kicker: 'Tagagawa ng Custom SUP',
      serviceType: 'Pag-develop ng Custom SUP Product',
      answer:
        'Gumagawa kami ng mga custom inflatable SUP, hard board at accessory mula sa iyong kinakailangan — hugis, graphics, materyales at packaging — mula engineering, sampling hanggang produksyon. Ang mga custom project ay nagsisimula sa 90–100+ unit kada 150 m roll (dami); ang mga sample ay naipapadala sa loob ng 7–12 araw, at ang produksyon ay tumatakbo nang 25–35 araw pagkatapos ng kumpirmadong PO at deposito.',
      h1: 'Mga Custom SUP Product na Binuo Ayon sa Iyong mga Kinakailangan',
      intro: [
        'Kailangan mo ng mga paddle board na ginawa ayon sa iyong specification — hugis, graphics, materyales, packaging — nang hindi mo na kailangang patakbuhin ang sarili mong pabrika. Kami ang manufacturing partner na kumukuha ng iyong kinakailangan at nagbabalik ng maihahatid na produkto.',
        'Bawat proyekto ay hawak ng isang itinalagang specialist na namamahala sa disenyo, mga sample, produksyon at paghahatid, kaya laging alam mo kung nasaan ang iyong order.',
      ],
      scenario: {
        title: 'Kailangan mo ng mga board na ginawa ayon sa iyong specification',
        body: 'Isang kinakailangan sa produkto — hindi isang pinili mula sa katalogo. Ang iyong kagustuhan sa hugis, ang iyong graphics, ang iyong antas ng kalidad, ang iyong packaging. Ine-engineer, sinusample at ginagawa namin ito sa mga napatunayang platform, na may flexibility mula sa pinakamaliit na unang run.',
      },
      pairs: [
        {
          problem: 'Ang mga katalogo ng pabrika ay nag-aalok lamang ng mga stock na disenyo na hindi mo mababago.',
          solution: 'Gumagawa kami ng mga custom board gamit ang iyong hugis, graphics at specification — mula unang sample hanggang sa buong production run.',
        },
        {
          problem: 'Ang malalaking minimum order ay naglalagay sa iyo sa imbentaryo bago pa ma-validate ang merkado.',
          solution: 'Ang custom na volume production ay nagsisimula sa 90–100+ unit kada disenyo, habang ang mga pilot run sa mga umiiral na platform ay nagsisimula sa 20–50 unit — kaya nananatiling maliit ang mga unang run habang patas pa rin ang presyo kada unit.',
        },
        {
          problem: 'Wala kang design o engineering team sa iyong panig.',
          solution: 'Ang aming in-house na design at engineering team ay ginagawang production-ready na drawing ang isang ideya, sketch o reference board.',
        },
        {
          problem: 'Hindi kilalang kalidad ng pabrika at mabagal na komunikasyon.',
          solution: 'May-ari ang isang project specialist ng mga sample, QC milestone at timeline ng paghahatid mula simula hanggang tapos — isang point of contact, malinaw na mga update.',
        },
      ],
      steps: [
        { title: 'Isumite ang iyong proyekto', body: 'Sabihin sa amin ang iyong mga kinakailangan, o ibahagi ang mga sketch at reference na imahe.' },
        { title: 'Disenyo at sample', body: 'Gumagawa kami ng mga drawing at nagpapadala ng pisikal na sample sa loob ng 7–12 araw.' },
        { title: 'Aprubahan at gawin', body: 'Pagkatapos ng iyong pag-apruba, ang produksyon ay tumatakbo nang 25–35 araw na may multi-point na QC.' },
        { title: 'Ihahatid at i-reorder', body: 'Export sa buong mundo na may propesyonal na packing, kasama ang reorder support sa tuloy-tuloy na kalidad.' },
      ],
      caseStudy: {
        title: 'Pagpapalawak ng produkto ng outdoor brand',
        body: 'Isang outdoor gear brand ang pumasok sa paddle sports gamit ang isang branded na touring board. Binuo namin ang board mula sa magaspang na sketch, nakamit ang pag-apruba ng sample sa loob ng 15 araw at ginawa ang unang production run sa loob ng 25–35 araw.',
        tags: ['Pag-develop ng board', 'Mga branded graphic', 'Unang production run'],
      },
      faqs: [
        {
          q: 'Maaari ba ninyong i-develop ang isang SUP product mula sa aking ideya?',
          a: 'Oo. Tinutulungan namin kayong suriin ang iyong mga kinakailangan at magdevelop ng production-ready na solusyon — mula konsepto at mga drawing hanggang sa pisikal na sample.',
        },
        {
          q: 'Maaari ba akong mag-customize ng mga graphic at kulay ng SUP?',
          a: 'Oo. Ang mga custom na graphic, kulay at elemento ng branding ay maaaring i-develop ayon sa mga kinakailangan ng proyekto.',
        },
        {
          q: 'Ano ang pinakamababang order para sa custom SUP manufacturing?',
          a: 'Ang custom na volume production ay nagsisimula sa 90–100+ unit kada disenyo, na may mga pilot run mula 20–50 unit sa mga umiiral na platform. Ang mas malalaking dami ay nagbubukas ng mas magandang presyo kada unit, at ang mga reorder ay pinapanatili ang iyong tooling at mga disenyo.',
        },
        {
          q: 'Ano ang maaaring i-customize sa isang board?',
          a: 'Hugis at mga sukat, konstruksyon at materyales, mga graphic at logo, layout ng EVA pad, mga accessory (paddle, pump, bag) at packaging.',
        },
        {
          q: 'Nagbibigay ba kayo ng mga sample bago ang produksyon?',
          a: 'Oo — ang isang pisikal na sample ay ginagawa at inaapruba bago ang anumang production run. Karaniwang 7–12 araw ang sample time.',
        },
        {
          q: 'Maaari ba ninyong hawakan lamang ang aking mga brand asset, nang walang kumpletong design team?',
          a: 'Oo. Ang aming design team ay nagde-develop ng production-ready na artwork mula sa iyong logo, mga kulay ng brand o magaspang na konsepto.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Pag-usapan ang Iyong Custom SUP Project',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Mga Private Label Paddle Board',
      metaTitle: 'Produksyon ng Private Label SUP | Custom na Produksyon ng SUP',
      metaDescription:
        'Nagbibigay ang iSupfactory ng suporta sa private label SUP manufacturing para sa mga umiiral na brand, at tumutulong magdevelop ng mga customized SUP product mula specification hanggang produksyon.',
      kicker: 'Mga Private Label Paddle Board',
      serviceType: 'Produksyon ng Private Label SUP',
      answer:
        'Inilalagay ng private label ang iyong brand sa mga napatunayan at handang gawing SUP platform nang walang bagong tooling. Pumili ng base model, ilapat ang iyong logo, mga kulay, packaging at mga accessory, at umorder mula 90–100+ unit kada 150 m roll (dami). Ito ang pinakamabilis at pinakamababang-risk na paraan ng paglulunsad; 7–12 araw ang mga sample at 25–35 araw ang produksyon pagkatapos ng PO.',
      h1: 'Suporta sa Produksyon ng Private Label SUP para sa Iyong Brand',
      intro: [
        'Ang private label production ay nagpapahintulot sa iyo na maglunsad ng linya ng paddle board sa ilalim ng iyong sariling brand nang hindi namumuhunan sa tooling o pabrika. Ang iyong logo, mga kulay at packaging ay pupunta sa mga platform na naberipikahan ang kalidad, na may mga daming lumalaki kasama ng demand.',
        'Sinusuportahan namin ang panig ng produkto upang makapag-focus ka sa panig ng brand: ang disenyo, packaging at pamamahala ng reorder ay hawak namin.',
      ],
      scenario: {
        title: 'May brand ka — at kailangan ng produkto sa ilalim nito',
        body: 'Isang pagkakakilanlan ng brand nang walang imbentaryo. Gusto mo ng napagbibibilhang linya ng paddle board na may dalang iyong pangalan, sa daming tumutugma sa iyong yugto — mula sa unang validation batch hanggang sa mga paulit-ulit na fleet.',
      },
      pairs: [
        {
          problem: 'Nasa sticker lamang ang branding — mukhang generic pa rin ang produkto.',
          solution: 'Buong brand integration: mga graphic ng board, logo, layout ng EVA pad, branded na paddle, pump, bag at packaging.',
        },
        {
          problem: 'Pinipilit ka ng mga unang order na bumili ng daan-daang unit na maaaring hindi mo mabenta.',
          solution: 'Magsimula sa 20–50 unit na pilot batch sa isang standard na platform, pagkatapos ay mag-scale patungo sa standard volume run mula 90–100+ unit — i-validate ang merkado bago ang malalaking batch.',
        },
        {
          problem: 'Parang hindi abot-kaya ang pag-develop ng disenyo at packaging.',
          solution: 'Ang iyong mga brand asset ay ginagawang production-ready na artwork ng board at packaging ng aming design team.',
        },
        {
          problem: 'Nag-iiba-iba ang kalidad o availability ng mga reorder.',
          solution: 'Sa iyo mananatili ang tooling at mga disenyo, at ang mga reorder ay tumatakbo sa parehong naberipikahang platform sa tuloy-tuloy na kalidad.',
        },
      ],
      steps: [
        { title: 'Ibahagi ang iyong brand', body: 'Ipadala ang iyong logo, mga kulay at anumang umiiral na brand asset.' },
        { title: 'I-develop ang artwork', body: 'Idinisenyo namin ang mga graphic ng board, EVA layout at packaging sa paligid ng iyong brand.' },
        { title: 'Aprubahan ang sample', body: 'Ang isang pisikal na sample ay kumukumpirma sa mga kulay, finish at packaging.' },
        { title: 'Gawin at ihahatid', body: 'Ang produksyon ay tumatakbo ayon sa iyong dami, na ang QC at export ay hawak mula simula hanggang tapos.' },
      ],
      caseStudy: {
        title: 'Bagong brand, unang production order',
        body: 'Isang sports retailer ang naglunsad ng sarili nitong linya ng paddle board mula sa isang logo lamang. Binuo namin ang kumpletong artwork ng board at packaging, gumawa ng unang run na 50 unit para sa market testing, pagkatapos ay nag-scale patungo sa buong production order sa loob ng isang season.',
        tags: ['Pag-develop ng brand', 'Disenyo ng packaging', 'Scaled na produksyon'],
      },
      faqs: [
        {
          q: 'Ano ang private label SUP manufacturing?',
          a: 'Ang private label SUP manufacturing ay nagpapahintulot sa mga negosyo na magbenta ng mga SUP product sa ilalim ng sarili nilang brand na may customized na specification at suporta sa produksyon.',
        },
        {
          q: 'Maaari bang mag-develop ang mga umiiral na brand ng mga bagong SUP product?',
          a: 'Oo. Sinusuportahan ng iSupfactory ang mga brand na nais palawakin patungo sa mga SUP product — pagpili ng produkto, pagsasaayos ng specification, mga custom na graphic at produksyon.',
        },
        {
          q: 'Ano ang kasama sa isang private label SUP program?',
          a: 'Ang iyong brand sa mismong board — mga graphic, logo, EVA pad — bukod pa sa opsyonal na branded na paddle, pump, backpack at packaging: isang kumpletong napagbibilibang produkto sa iyong pangalan.',
        },
        {
          q: 'Maaari bang magbago ang disenyo sa pagitan ng mga order?',
          a: 'Oo. Kapag production-ready na ang mga brand asset, ang mga reorder ay maaaring mag-refresh ng mga graphic, kulay o packaging anumang oras.',
        },
        {
          q: 'Logo lamang ang meron kami. Maaari pa ba kayong tumulong?',
          a: 'Oo. Ang aming design team ay nagde-develop ng kumpletong artwork ng board at packaging mula sa iyong logo at mga kulay ng brand.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Pag-usapan ang Iyong Private Label Project',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Mga Paddle Board ng Resort',
      metaTitle: 'Custom na Kagamitan sa SUP para sa mga Resort | Mga Branded na Board',
      metaDescription:
        'Gumawa ng customized na kagamitan sa SUP para sa mga resort at hotel na may mga branded na board, accessory at suporta sa produksyon mula sa iSupfactory.',
      kicker: 'Mga Paddle Board ng Resort',
      serviceType: 'Kagamitan sa SUP ng Resort at Hotel',
      answer:
        'Nagtutustos kami ng mga branded inflatable SUP para sa mga resort at hotel, na ginawa para sa pang-araw-araw na paggamit ng mga bisita: high-pressure na drop-stitch na konstruksyon, pinalakas na mga tahi at tiered na MOQ mula 20–50 pilot unit hanggang 90–100+ para sa mga rollout ng fleet. Ang mga board ay may dalang iyong logo at mga kulay, at nagbibigay kami ng mga payo sa storage, maintenance at mga iskedyul ng reorder.',
      h1: 'Mga Solusyon sa Custom na Kagamitan sa SUP para sa mga Resort at Hotel',
      intro: [
        'Ang mga fleet ng paddle board ng resort ay dapat makaligtas sa pang-araw-araw na paggamit ng mga bisita, madaling i-store sa pagitan ng mga season at may dalang iyong brand. Gumagawa kami ng mga matibay at bisita-friendly na board sa iyong mga kulay at binubuo ang fleet program sa paligid ng iyong operasyon.',
        'Ang mga dami ay inirerekomenda mula sa mga pattern ng paggamit, hindi hula-hula — at ang mga reorder program ay pinapanatiling bago ang fleet season pagkatapos ng season.',
      ],
      scenario: {
        title: 'Nagtataguyod ka ng mga water activity para sa mga bisita',
        body: 'Umasa ang mga bisita sa isang hindi malilimutang karanasan sa tubig, at ang kagamitan ay kumakatawan sa iyong property. Kailangan mo ng mga board na sapat ang tibay para sa pang-araw-araw na rental, madaling i-store, at branded upang tumugma sa resort.',
      },
      pairs: [
        {
          problem: 'Mabilis nagagasgas ang mga fleet ng bisita sa pang-araw-araw na paggamit sa rental.',
          solution: 'Rental-grade na konstruksyon na may mga pinalakas na rail at UV-resistant na materyales na ginawa para sa mga paulit-ulit na session.',
        },
        {
          problem: 'Limitado ang espasyo ng storage sa labas ng season.',
          solution: 'Mga storage-friendly na inflatable na opsyon na kasya sa isang cabinet kapag natapos ang season.',
        },
        {
          problem: 'Mukhang generic ang kagamitan, hindi katulad ng iyong property.',
          solution: 'Buong-board na mga graphic, logo at EVA branding sa mga kulay ng iyong resort — kabilang ang mga branded na accessory.',
        },
        {
          problem: 'Hindi organisado ang pagpapalit at pag-refresh ng fleet.',
          solution: 'Isang fleet reorder program na may tuloy-tuloy na kalidad, suporta sa mga spare part at tapat na gabay sa dami.',
        },
      ],
      steps: [
        { title: 'Ilarawan ang iyong operasyon', body: 'Dami ng bisita, shoreline, storage at haba ng season.' },
        { title: 'Kumuha ng fleet plan', body: 'Inirerekomenda namin ang mga uri ng board at dami batay sa mga pattern ng paggamit.' },
        { title: 'Aprubahan ang branded na sample', body: 'Ang iyong mga kulay at logo ay kumpirmadong nasa isang pisikal na board.' },
        { title: 'Tanggapin at panatilihin', body: 'Paghahatid, mga spare part at isang reorder program para sa mga susunod na season.' },
      ],
      caseStudy: {
        title: 'Fleet ng bisita ng isang coastal resort',
        body: 'Isang coastal resort ay naglagay ng kagamitan sa beach program nito ng 40 branded inflatable board sa mga kulay ng resort, kabilang ang mga branded na paddle at pump. Ang mga board ay naka-store sa isang cabinet sa off-season, at ang fleet ay na-refresh pagkatapos ng ikalawang season sa tuloy-tuloy na kalidad.',
        tags: ['Branded na fleet ng bisita', 'Pag-iimbak ng inflatable', 'Pag-refresh kada season'],
      },
      faqs: [
        {
          q: 'Maaari bang i-customize ng mga resort ang kagamitan sa SUP gamit ang kanilang logo?',
          a: 'Oo. Ang mga resort ay maaaring mag-customize ng mga graphic, kulay at accessory ayon sa mga kinakailangan ng proyekto — buong-board na branding sa mga kulay ng iyong property.',
        },
        {
          q: 'Maaari ba kayong magtustos ng maraming SUP unit para sa mga operasyon ng resort?',
          a: 'Oo. Ang mga solusyon sa produksyon ay maaaring i-develop batay sa mga kinakailangan ng fleet, mula sa isang starter fleet hanggang sa mga seasonal refresh program.',
        },
        {
          q: 'Ilang board ang kailangan ng isang resort?',
          a: 'Karamihan sa mga resort ay nagsisimula sa 20–50 board at lumalaki kasama ng demand. Inirerekomenda namin ang mga dami batay sa iyong dami ng bisita at shoreline, hindi hula-hula.',
        },
        {
          q: 'Angkop ba ang mga inflatable board para sa paggamit ng resort?',
          a: 'Oo. Ang mga modernong inflatable SUP board ay napakatibay at mas madaling i-store at i-transport — ang sikat na pagpilian para sa mga resort na may limitadong storage.',
        },
        {
          q: 'Maaari bang magdala ang fleet ng aming logo at mga kulay?',
          a: 'Oo — ang buong-board na mga graphic, pag-print ng logo, EVA pad branding at mga branded na accessory ay bahagi lahat ng resort program.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Humiling ng Solusyon sa Resort SUP',
    },
    {
      slug: 'club-sup',
      navLabel: 'Mga Custom na Board ng Club Team',
      metaTitle: 'Custom na Kagamitan sa SUP para sa mga Club at Team',
      metaDescription:
        'Nagbibigay ang iSupfactory ng mga customized na solusyon sa kagamitan sa SUP para sa mga club, team at event, kabilang ang mga graphic, specification at suporta sa produksyon.',
      kicker: 'Mga Custom na Board ng Club Team',
      serviceType: 'Kagamitan sa SUP ng Club at Team',
      answer:
        'Ang mga club at team ay nakakakuha ng matibay at tuloy-tuloy na mga fleet sa kanilang mga kulay: paglalagay ng logo, mga custom na haba ng paddle at mga bundle ng accessory sa isang standardized na spec ng board, upang manatiling simple ang mga repair at spare sa lahat ng reorder. Nagsisimula ang MOQ sa 90–100+ unit (dami); available ang mga pilot run mula 20–50 unit upang i-validate muna ang spec.',
      h1: 'Custom na Kagamitan sa SUP para sa mga Club at Team',
      intro: [
        'Ang mga paddling club ay nangangailangan ng mga board na nakakaligtas sa pang-araw-araw na training, mukhang kabilang sa team at nananatiling pare-pareho sa lahat ng reorder. Gumagawa kami ng mga custom na team board na may pangalan at mga kulay ng iyong club, sa fleet-friendly na presyo.',
        'Kasama rin ng mga club program ang praktikal na panig: mga spare part, gabay sa repair at suporta sa reorder sa parehong kalidad.',
      ],
      scenario: {
        title: 'Ang iyong club ay nagtataguyod ng training at mga team session',
        body: 'Ang mga board ay ginagamit ng mga miyembro araw-araw at kumakatawan sa club sa mga event at regatta. Gusto mo ng matibay na kagamitan ng team na may club branding, nang hindi mo na kailangang pamahalaan ang iyong relasyon sa pabrika.',
      },
      pairs: [
        {
          problem: 'Ang mga training board ay nakakakuha ng mabigat na paulit-ulit na paggamit.',
          solution: 'Pinalakas na konstruksyon na ginawa para sa pang-araw-araw na propesyonal na paggamit, na may gabay sa repair at suporta sa mga spare part.',
        },
        {
          problem: 'Mukhang hindi tugma at walang brand ang mga fleet.',
          solution: 'Pangalan ng club, mga kulay at logo na naka-print sa bawat board para sa isang nagkakaisang team fleet.',
        },
        {
          problem: 'Ang paglaki ng fleet ay nangangahulugan ng paghahanap ng tumutugmang stock.',
          solution: 'Ang mga reorder ay tumatakbo sa parehong naberipikahang platform, kaya tumutugma ang mga bagong board sa mga umiiral.',
        },
        {
          problem: 'Masikip ang mga badyet ng fleet.',
          solution: 'Fleet pricing at isang itinalagang kontak para sa mga reorder, piyesa at tanong sa maintenance.',
        },
      ],
      steps: [
        { title: 'Sabihin sa amin ang tungkol sa club', body: 'Bilang ng mga miyembro, mga uri ng session at kasalukuyang kagamitan.' },
        { title: 'Piliin ang mga uri ng board', body: 'Mga hugis na pang-training, pang-beginner at pang-team na tumutugma sa iyong program.' },
        { title: 'Magdagdag ng club branding', body: 'Ang iyong pangalan, mga kulay at logo sa mga board at accessory.' },
        { title: 'Umorder at lumago', body: 'Pagtutustos ng fleet, mga spare part at tuloy-tuloy na mga reorder.' },
      ],
      caseStudy: {
        title: 'Pag-refresh ng fleet ng club',
        body: 'Isang paddling club ay nag-rebrand at nag-refresh ng fleet nito ng 25 branded training board at mga replacement part. Nagte-training ang mga miyembro sa magkatugmang kagamitan, at pinalawak ng club ang fleet sa susunod na season gamit ang magkamukang reorder.',
        tags: ['Club branding', 'Pag-refresh ng fleet', 'Suporta sa mga piyesa'],
      },
      faqs: [
        {
          q: 'Maaari bang mag-customize ang mga SUP club ng mga team board?',
          a: 'Oo. Ang mga club ay maaaring mag-customize ng mga graphic, kulay at kunpigurasyon ng produkto — pangalan ng club, mga kulay at logo sa bawat board.',
        },
        {
          q: 'Maaari ba kayong sumuporta sa event-based na produksyon ng SUP?',
          a: 'Oo. Ang pagpaplano ng produksyon ay maaaring i-develop ayon sa mga kinakailangan ng event, kabilang ang mga event edition na board at accessory.',
        },
        {
          q: 'Anong mga board ang pinakaangkop para sa training ng club?',
          a: 'Mga matatag at matibay na board na angkop sa antas ng iyong mga miyembro — malalapad na hugis na pang-beginner para sa mga aralin, mga hugis na touring para sa distance training.',
        },
        {
          q: 'Nag-aalok ba kayo ng fleet pricing para sa mga club?',
          a: 'Oo — ang volume pricing ay naaangkop sa mga fleet ng club, na may isang itinalagang kontak para sa mga reorder, piyesa at tanong sa maintenance.',
        },
        {
          q: 'Maaari bang ayusin o palitan ang mga sirang board?',
          a: 'Nagbibigay kami ng mga replacement part, gabay sa repair at suporta sa reorder upang manatiling pare-pareho ang fleet.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Pag-usapan ang Iyong Club SUP Project',
    },
    {
      slug: 'school-sup',
      navLabel: 'Programang Paddle Board ng Paaralan',
      metaTitle: 'Kagamitan sa SUP ng Paaralan | Mga Custom Paddle Board para sa Edukasyon',
      metaDescription:
        'Magbigay ng ligtas at maaasahang mga solusyon sa kagamitan sa SUP para sa mga paaralan, kampo at organisasyon na may customized na suporta sa produksyon mula sa iSupfactory.',
      kicker: 'Programang Paddle Board ng Paaralan',
      serviceType: 'Kagamitan sa SUP ng Paaralan at Program',
      answer:
        'Para sa mga paaralan at education program, nagtutustos kami ng matatag at beginner-friendly na mga board na may naka-print na gabay sa kaligtasan, mga padded paddle at protektibong accessory, na sukat ayon sa bilang ng iyong klase at setup ng storage. Ang standard volume batch ay 90–100+ unit kada 150 m roll na may mga pilot run mula 20–50 unit; sinusuportahan ng mga lead time ang procurement cycle ng paaralan.',
      h1: 'Ligtas at Maaasahang mga Solusyon sa SUP para sa mga Paaralan at Program',
      intro: [
        'Iba ang pagtakbo ng mga paaralan ng paddle sports: malalaking klase, magkakaibang kakayahan, mahigpit na pangangailangan sa kaligtasan at mga badyet sa edukasyon. Ang aming school program ay nagbibigay ng matatag at beginner-friendly na mga board, mga opsyon sa package na umaangkop sa laki ng klase, at gabay mula sa pananaw ng mga instructor.',
        'Ang bulk supply at suporta sa reorder ay pinapanatiling available ang kagamitan taun-taon para sa mga bagong batch ng mag-aaral.',
      ],
      scenario: {
        title: 'Nagtuturo ka ng paddle sports sa mga mag-aaral',
        body: 'Malalaki ang mga klase at nag-iiba-iba ang antas ng kakayahan. Kailangan mo ng mga board na matatag at ligtas para sa mga first-timer, mga daming tumutugma sa laki ng klase, at isang equipment program na umaangkop sa badyet at procurement cycle ng paaralan.',
      },
      pairs: [
        {
          problem: 'Kailangan ng mga mag-aaral ng pinakamataas na katatagan sa tubig.',
          solution: 'Malalapad at high-volume na mga beginner board at multi-person na mga board na idinisenyo upang mapatawad ang mga first-timer.',
        },
        {
          problem: 'Ang mga laki ng klase ay nangangailangan ng tuloy-tuloy na kagamitan sa malaking sukat.',
          solution: 'Bulk program pricing para sa mga dami ng klase, na may parehong kalidad sa bawat board.',
        },
        {
          problem: 'Pinamamahalaan ng mga instructor ang kaligtasan nang may limitadong tulong.',
          solution: 'Ang mga board ay may malinaw na gabay sa paggamit, at nagbibigay kami ng mga payo sa dami at layout para sa iyong water area.',
        },
        {
          problem: 'Dapat makaligtas ang kagamitan sa maraming batch ng mag-aaral.',
          solution: 'Pinalakas na konstruksyon bukod pa sa mga spare part at suporta sa reorder para sa mahabang buhay ng program.',
        },
      ],
      steps: [
        { title: 'Ibahagi ang iyong program', body: 'Mga laki ng klase, water area, setup ng instructor at cycle ng badyet.' },
        { title: 'Buuin ang package', body: 'Mga uri ng board at dami na tumutugma sa pagtuturo, hindi hula-hula.' },
        { title: 'Aprubahan ang sample', body: 'I-verify ang katatagan, konstruksyon at finish sa isang pisikal na board.' },
        { title: 'Ihahatid at i-renew', body: 'Bulk supply, mga spare part at mga reorder para sa mga bagong batch.' },
      ],
      caseStudy: {
        title: 'Programa ng water sports ng paaralan',
        body: 'Isang paaralan ang naglunsad ng elective sa paddle sports gamit ang 15-board na beginner fleet at multi-person na mga board para sa mga unang aralin. Nag-ulat ang mga instructor ng mas mabilis na progreso sa unang session sa mga matatag na platform, at na-renew ng program ang kagamitan gamit ang tumutugmang reorder sa susunod na taon.',
        tags: ['Beginner fleet', 'Paglulunsad ng program', 'Mga renewal order'],
      },
      faqs: [
        {
          q: 'Anong kagamitan sa SUP ang angkop para sa mga paaralan?',
          a: 'Ang pagpili ng kagamitan sa SUP ay nakadepende sa edad ng user, kapaligiran ng paggamit at mga kinakailangan ng program — ang malalapad at matatag na board ang standard na pagpilian para sa pagtuturo.',
        },
        {
          q: 'Maaari bang mag-customize ang mga paaralan ng kagamitan sa SUP?',
          a: 'Oo. Ang mga paaralan ay maaaring mag-customize ng mga graphic, kulay at package ng kagamitan ayon sa kanilang program.',
        },
        {
          q: 'Anong mga board ang pinakamahusay para sa mga aralin sa SUP ng paaralan?',
          a: 'Ang malalapad at matatag na beginner board at multi-person na mga board ay perpekto — ang kanilang volume ay nagpapatawad sa mga first-timer at nagpapanatiling matatag kahit maraming rider.',
        },
        {
          q: 'Maaari bang tumugma ang mga dami sa mga laki ng aming klase?',
          a: 'Oo — ang program pricing ay binuo sa paligid ng mga dami ng klase, at inirerekomenda namin ang mga bilang batay sa iyong water area at rotation.',
        },
        {
          q: 'Nagtatrabaho ba kayo kasama ang mga timeline ng procurement ng paaralan?',
          a: 'Oo. Iniiskedyul namin ang mga lead time ng sample at produksyon ayon sa cycle ng badyet at season ng paaralan.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Pag-usapan ang Iyong School SUP Program',
    },
  ],
  el: [
    {
      slug: 'custom-sup',
      navLabel: 'Κατασκευή Custom SUP',
      metaTitle: 'Ανάπτυξη Custom SUP | Προσαρμοσμένες Λύσεις Paddle Board',
      metaDescription:
        'Αναπτύξτε προϊόντα custom SUP με το iSupfactory. Υποστηρίζουμε απαιτήσεις προϊόντος, προσαρμογή, πρωτότυπα και κατασκευή για επιχειρήσεις και οργανισμούς.',
      kicker: 'Κατασκευαστής Custom SUP',
      serviceType: 'Ανάπτυξη Προϊόντος Custom SUP',
      answer:
        'Αναπτύσσουμε φουσκωτά SUP, hard board και αξεσουάρ custom από την απαίτησή σας — σχήμα, γραφικά, υλικά και συσκευασία — μέσω μηχανικής, δειγματοληψίας και παραγωγής. Τα custom έργα ξεκινούν από 90–100+ τεμάχια ανά ρολό 150 m (όγκος)· τα δείγματα αποστέλλονται σε 7–12 ημέρες και η παραγωγή διαρκεί 25–35 ημέρες μετά από επιβεβαιωμένη PO και προκαταβολή.',
      h1: 'Προϊόντα Custom SUP Σχεδιασμένα γύρω από τις Απαιτήσεις σας',
      intro: [
        'Χρειάζεστε paddle boards κατασκευασμένα σύμφωνα με την προδιαγραφή σας — σχήμα, γραφικά, υλικά, συσκευασία — χωρίς να λειτουργείτε εσείς εργοστάσιο. Είμαστε ο εταίρος κατασκευής που λαμβάνει την απαίτησή σας και επιστρέφει ένα παραδοτέο προϊόν.',
        'Κάθε έργο αναλαμβάνεται από έναν αφιερωμένο ειδικό που διαχειρίζεται τον σχεδιασμό, τα δείγματα, την παραγωγή και την παράδοση, ώστε να γνωρίζετε πάντα πού βρίσκεται η παραγγελία σας.',
      ],
      scenario: {
        title: 'Χρειάζεστε σανίδες κατασκευασμένες σύμφωνα με την προδιαγραφή σας',
        body: 'Μια απαίτηση προϊόντος — όχι μια επιλογή από κατάλογο. Οι προτιμήσεις σας σε σχήμα, τα γραφικά σας, το επίπεδο ποιότητάς σας, η συσκευασία σας. Το υλοποιούμε σε επίπεδο μηχανικής, λαμβάνουμε δείγμα και το παράγουμε σε δοκιμασμένες πλατφόρμες, με ευελιξία από την πρώτη μικρή παρτίδα.',
      },
      pairs: [
        {
          problem: 'Οι κατάλογοι των εργοστασίων προσφέρουν μόνο έτοιμα σχέδια που δεν μπορείτε να αλλάξετε.',
          solution: 'Κατασκευάζουμε custom σανίδες με τα σχήματα, τα γραφικά και τις προδιαγραφές σας — από το πρώτο δείγμα έως τις πλήρεις παρτίδες παραγωγής.',
        },
        {
          problem: 'Τα μεγάλα ελάχιστα όρια παραγγελίας σας δεσμεύουν σε απόθεμα πριν επικυρωθεί η αγορά.',
          solution: 'Η παραγωγή custom όγκου ξεκινά από 90–100+ τεμάχια ανά σχέδιο, ενώ οι πιλοτικές παρτίδες σε υπάρχουσες πλατφόρμες ξεκινούν από 20–50 τεμάχια — έτσι οι πρώτες παρτίδες παραμένουν μικρές, με δίκαιη τιμή ανά τεμάχιο.',
        },
        {
          problem: 'Δεν έχετε ομάδα σχεδιασμού ή μηχανικής στο πλευρό σας.',
          solution: 'Η εσωτερική μας ομάδα σχεδιασμού και μηχανικής μετατρέπει μια ιδέα, ένα σκίτσο ή μια σανίδα αναφοράς σε σχέδια έτοιμα για παραγωγή.',
        },
        {
          problem: 'Άγνωστη ποιότητα εργοστασίου και αργή επικοινωνία.',
          solution: 'Ένας ειδικός έργου αναλαμβάνει τα δείγματα, τα ορόσημα QC και τα χρονοδιαγράμματα παράδοσης από την αρχή έως το τέλος — ένα σημείο επαφής, σαφείς ενημερώσεις.',
        },
      ],
      steps: [
        { title: 'Υποβάλετε το έργο σας', body: 'Πείτε μας τις απαιτήσεις σας ή μοιραστείτε σκίτσα και εικόνες αναφοράς.' },
        { title: 'Σχεδιασμός & δείγμα', body: 'Αναπτύσσουμε σχέδια και αποστέλλουμε φυσικό δείγμα εντός 7–12 ημερών.' },
        { title: 'Έγκριση & παραγωγή', body: 'Μετά την έγκρισή σας, η παραγωγή διαρκεί 25–35 ημέρες με QC πολλαπλών σημείων.' },
        { title: 'Παράδοση & επαναπαραγγελία', body: 'Παγκόσμια εξαγωγή με επαγγελματική συσκευασία, συν υποστήριξη επαναπαραγγελιών σε σταθερή ποιότητα.' },
      ],
      caseStudy: {
        title: 'Επέκταση προϊόντος επωνυμίας outdoor',
        body: 'Μια επωνυμία εξοπλισμού outdoor μπήκε στα paddle sports με μια touring σανίδα με την επωνυμία της. Αναπτύξαμε τη σανίδα από ένα πρόχειρο σκίτσο, πετύχαμε έγκριση δείγματος σε 15 ημέρες και παράγουμε την πρώτη παρτίδα παραγωγής σε 25–35 ημέρες.',
        tags: ['Ανάπτυξη σανίδας', 'Γραφικά με επωνυμία', 'Πρώτη παρτίδα παραγωγής'],
      },
      faqs: [
        {
          q: 'Μπορείτε να αναπτύξτε ένα προϊόν SUP από την ιδέα μου;',
          a: 'Ναι. Σας βοηθάμε να αξιολογήσετε τις απαιτήσεις σας και να αναπτύξετε μια λύση έτοιμη για παραγωγή — από την ιδέα και τα σχέδια έως ένα φυσικό δείγμα.',
        },
        {
          q: 'Μπορώ να προσαρμόσω τα γραφικά και τα χρώματα του SUP;',
          a: 'Ναι. Custom γραφικά, χρώματα και στοιχεία επωνυμίας μπορούν να αναπτυχθούν σύμφωνα με τις απαιτήσεις του έργου.',
        },
        {
          q: 'Ποια είναι η ελάχιστη παραγγελία για κατασκευή custom SUP;',
          a: 'Η παραγωγή custom όγκου ξεκινά από 90–100+ τεμάχια ανά σχέδιο, με πιλοτικές παρτίδες από 20–50 τεμάχια σε υπάρχουσες πλατφόρμες. Μεγαλύτερες ποσότητες ξεκλειδώνουν καλύτερη τιμή ανά τεμάχιο, και οι επαναπαραγγελίες διατηρούν τα καλούπια και τα σχέδιά σας.',
        },
        {
          q: 'Τι μπορεί να προσαρμοστεί σε μια σανίδα;',
          a: 'Σχήμα και διαστάσεις, κατασκευή και υλικά, γραφικά και λογότυπα, διάταξη EVA pad, αξεσουάρ (παδάκι, αντλία, τσάντα) και συσκευασία.',
        },
        {
          q: 'Παρέχετε δείγματα πριν την παραγωγή;',
          a: 'Ναι — ένα φυσικό δείγμα παράγεται και εγκρίνεται πριν από οποιαδήποτε παρτίδα παραγωγής. Ο χρόνος δείγματος είναι συνήθως 7–12 ημέρες.',
        },
        {
          q: 'Μπορείτε να αναλάβετε μόνο τα στοιχεία της επωνυμίας μου, χωρίς πλήρη ομάδα σχεδιασμού;',
          a: 'Ναι. Η ομάδα σχεδιασμού μας αναπτύσσει artwork έτοιμο για παραγωγή από το λογότυπό σας, τα χρώματα της επωνυμίας ή ένα πρόχειρο concept.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Συζητήστε το Custom SUP Έργο σας',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Paddle Boards Ιδιωτικής Ετικέτας',
      metaTitle: 'Κατασκευή SUP Ιδιωτικής Ετικέτας | Custom Παραγωγή SUP',
      metaDescription:
        'Το iSupfactory παρέχει υποστήριξη κατασκευής SUP ιδιωτικής ετικέτας για υπάρχουσες επωνυμίες, βοηθώντας στην ανάπτυξη προσαρμοσμένων προϊόντων SUP από τις προδιαγραφές έως την παραγωγή.',
      kicker: 'Paddle Boards Ιδιωτικής Ετικέτας',
      serviceType: 'Κατασκευή SUP Ιδιωτικής Ετικέτας',
      answer:
        'Η ιδιωτική ετικέτα τοποθετεί την επωνυμία σας σε δοκιμασμένες, έτοιμες για παραγωγή πλατφόρμες SUP χωρίς νέα καλούπια. Επιλέξτε ένα βασικό μοντέλο, εφαρμόστε το λογότυπο, τα χρώματα, τη συσκευασία και τα αξεσουάρ σας, και παραγγείλτε από 90–100+ τεμάχια ανά ρολό 150 m (όγκος). Είναι ο πιο γρήγορος και χαμηλότερου κινδύνου τρόπος κυκλοφορίας· τα δείγματα χρειάζονται 7–12 ημέρες και η παραγωγή 25–35 ημέρες μετά την PO.',
      h1: 'Υποστήριξη Κατασκευής SUP Ιδιωτικής Ετικέτας για την Επωνυμία σας',
      intro: [
        'Η παραγωγή ιδιωτικής ετικέτας σας επιτρέπει να κυκλοφορήσετε μια σειρά paddle board με τη δική σας επωνυμία χωρίς επένδυση σε καλούπια ή εργοστάσιο. Το λογότυπο, τα χρώματα και η συσκευασία σας τοποθετούνται σε πλατφόρμες με επαληθευμένη ποιότητα, με ποσότητες που μεγαλώνουν μαζί με τη ζήτηση.',
        'Αναλαμβάνουμε την πλευρά του προϊόντος ώστε να εστιάσετε στην πλευρά της επωνυμίας: ο σχεδιασμός, η συσκευασία και η διαχείριση επαναπαραγγελιών αναλαμβάνονται από εμάς.',
      ],
      scenario: {
        title: 'Έχετε μια επωνυμία — και χρειάζεστε ένα προϊόν κάτω από αυτήν',
        body: 'Μια ταυτότητα επωνυμίας χωρίς απόθεμα. Θέλετε μια εμπορεύσιμη σειρά paddle board που να φέρει το όνομά σας, σε ποσότητα που ταιριάζει στο στάδιό σας — από την πρώτη παρτίδα επικύρωσης έως επαναλαμβανόμενους στόλους.',
      },
      pairs: [
        {
          problem: 'Επωνυμία μόνο σε ένα αυτοκόλλητο — το προϊόν εξακολουθεί να φαίνεται γενικό.',
          solution: 'Πλήρης ενσωμάτωση της επωνυμίας: γραφικά σανίδας, λογότυπο, διάταξη EVA pad, παδάκι, αντλία, τσάντα και συσκευασία με την επωνυμία σας.',
        },
        {
          problem: 'Οι πρώτες παραγγελίες σας αναγκάζουν να αγοράσετε εκατοντάδες μονάδες που ίσως δεν πουλήσετε.',
          solution: 'Ξεκινήστε με μια πιλοτική παρτίδα 20–50 μονάδων σε μια τυπική πλατφόρμα, κλιμακώστε έπειτα σε μια τυπική παρτίδα όγκου από 90–100+ τεμάχια — επικυρώστε την αγορά πριν από τις μεγάλες παρτίδες.',
        },
        {
          problem: 'Η ανάπτυξη σχεδιασμού και συσκευασίας φαίνεται απρόσιτη.',
          solution: 'Τα στοιχεία της επωνυμίας σας μετατρέπονται σε artwork σανίδας και συσκευασίας έτοιμο για παραγωγή από την ομάδα σχεδιασμού μας.',
        },
        {
          problem: 'Οι επαναπαραγγελίες μεταβάλλονται σε ποιότητα ή διαθεσιμότητα.',
          solution: 'Τα καλούπια και τα σχέδια παραμένουν δικά σας, και οι επαναπαραγγελίες γίνονται στις ίδιες επαληθευμένες πλατφόρμες σε σταθερή ποιότητα.',
        },
      ],
      steps: [
        { title: 'Μοιραστείτε την επωνυμία σας', body: 'Στείλτε το λογότυπο, τα χρώματα και τυχόν υπάρχοντα στοιχεία της επωνυμίας σας.' },
        { title: 'Ανάπτυξη artwork', body: 'Σχεδιάζουμε τα γραφικά της σανίδας, τη διάταξη EVA και τη συσκευασία γύρω από την επωνυμία σας.' },
        { title: 'Έγκριση δείγματος', body: 'Ένα φυσικό δείγμα επιβεβαιώνει χρώματα, φινίρισμα και συσκευασία.' },
        { title: 'Παραγωγή & παράδοση', body: 'Η παραγωγή πραγματοποιείται στην ποσότητά σας, με το QC και την εξαγωγή να καλύπτονται από άκρο σε άκρο.' },
      ],
      caseStudy: {
        title: 'Νέα επωνυμία, πρώτη παραγγελία παραγωγής',
        body: 'Ένας λιανοπωλητής αθλητικών ειδών κυκλοφόρησε τη δική του σειρά paddle board μόνο από ένα λογότυπο. Αναπτύξαμε το πλήρες artwork σανίδας και συσκευασίας, παράγουμε μια πρώτη παρτίδα 50 τεμαχίων για δοκιμή αγοράς και κλιμακώσαμε σε πλήρη παραγγελία παραγωγής εντός μιας σεζόν.',
        tags: ['Ανάπτυξη επωνυμίας', 'Σχεδιασμός συσκευασίας', 'Κλιμακωτή παραγωγή'],
      },
      faqs: [
        {
          q: 'Τι είναι η κατασκευή SUP ιδιωτικής ετικέτας;',
          a: 'Η κατασκευή SUP ιδιωτικής ετικέτας επιτρέπει στις επιχειρήσεις να πουλούν προϊόντα SUP με τη δική τους επωνυμία, με προσαρμοσμένες προδιαγραφές και υποστήριξη παραγωγής.',
        },
        {
          q: 'Μπορούν οι υπάρχουσες επωνυμίες να αναπτύξουν νέα προϊόντα SUP;',
          a: 'Ναι. Το iSupfactory υποστηρίζει επωνυμίες που επιθυμούν να επεκταθούν σε προϊόντα SUP — επιλογή προϊόντος, προσαρμογή προδιαγραφών, custom γραφικά και κατασκευή.',
        },
        {
          q: 'Τι περιλαμβάνεται σε ένα πρόγραμμα SUP ιδιωτικής ετικέτας;',
          a: 'Η επωνυμία σας πάνω στην ίδια τη σανίδα — γραφικά, λογότυπο, EVA pad — συν προαιρετικά παδάκι, αντλία, σακίδιο και συσκευασία με την επωνυμία σας: ένα πλήρες εμπορεύσιμο προϊόν με το όνομά σας.',
        },
        {
          q: 'Μπορεί ο σχεδιασμός να αλλάξει μεταξύ παραγγελιών;',
          a: 'Ναι. Μόλις τα στοιχεία της επωνυμίας είναι έτοιμα για παραγωγή, οι επαναπαραγγελίες μπορούν να ανανεώσουν γραφικά, χρώματα ή συσκευασία ανά πάσα στιγμή.',
        },
        {
          q: 'Έχουμε μόνο ένα λογότυπο. Μπορείτε ακόμα να βοηθήσετε;',
          a: 'Ναι. Η ομάδα σχεδιασμού μας αναπτύσσει το πλήρες artwork σανίδας και συσκευασίας από το λογότυπο και τα χρώματα της επωνυμίας σας.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Συζητήστε το Έργο Ιδιωτικής Ετικέτας σας',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Paddle Boards Θέρετρων',
      metaTitle: 'Custom Εξοπλισμός SUP για Θέρετρα | Σανίδες με Επωνυμία',
      metaDescription:
        'Δημιουργήστε προσαρμοσμένο εξοπλισμό SUP για θέρετρα και ξενοδοχεία με σανίδες με την επωνυμία σας, αξεσουάρ και υποστήριξη παραγωγής από το iSupfactory.',
      kicker: 'Paddle Boards Θέρετρων',
      serviceType: 'Εξοπλισμός SUP Θερέτρων & Ξενοδοχείων',
      answer:
        'Προμηθεύουμε φουσκωτά SUP με την επωνυμία σας για θέρετρα και ξενοδοχεία, κατασκευασμένα για καθημερινή χρήση από πελάτες: κατασκευή drop-stitch υψηλής πίεσης, ενισχυμένες ραφές και κλιμακωτά MOQ από 20–50 πιλοτικές μονάδες έως 90–100+ για την ανάπτυξη στόλων. Οι σανίδες φέρουν το λογότυπο και τα χρώματά σας, και σας συμβουλεύουμε για αποθήκευση, συντήρηση και χρονοδιαγράμματα επαναπαραγγελιών.',
      h1: 'Λύσεις Custom Εξοπλισμού SUP για Θέρετρα & Ξενοδοχεία',
      intro: [
        'Οι στόλοι paddle board των θέρετρων πρέπει να αντέχουν την καθημερινή χρήση από πελάτες, να αποθηκεύονται εύκολα μεταξύ των σεζόν και να φέρουν την επωνυμία σας. Κατασκευάζουμε ανθεκτικές, φιλικές προς τους πελάτες σανίδες στα χρώματά σας και δομούμε το πρόγραμμα στόλου γύρω από τη λειτουργία σας.',
        'Οι ποσότητες προτείνονται με βάση πρότυπα χρήσης, όχι μαντεψιές — και τα προγράμματα επαναπαραγγελίας κρατούν τον στόλο φρέσκο σεζόν με τη σεζόν.',
      ],
      scenario: {
        title: 'Λειτουργείτε δραστηριότητες στο νερό για τους πελάτες σας',
        body: 'Οι πελάτες περιμένουν μια αξέχαστη εμπειρία στο νερό, και ο εξοπλισμός εκπροσωπεί την ιδιοκτησία σας. Χρειάζεστε σανίδες αρκετά ανθεκτικές για καθημερινή ενοικίαση, εύκολες στην αποθήκευση και με επωνυμία που ταιριάζει στο θέρετρο.',
      },
      pairs: [
        {
          problem: 'Οι στόλοι για πελάτες φθείρονται γρήγορα με την καθημερινή χρήση ενοικίασης.',
          solution: 'Κατασκευή ποιότητας ενοικίασης με ενισχυμένες άκρες και υλικά ανθεκτικά στην UV, για επαναλαμβανόμενες χρήσεις.',
        },
        {
          problem: 'Ο χώρος αποθήκευσης είναι περιορισμένος εκτός σεζόν.',
          solution: 'Φουσκωτές επιλογές φιλικές προς την αποθήκευση που χωρούν σε ένα ντουλάπι όταν τελειώνει η σεζόν.',
        },
        {
          problem: 'Ο εξοπλισμός φαίνεται γενικός, όχι σαν την ιδιοκτησία σας.',
          solution: 'Γραφικά σε ολόκληρη τη σανίδα, λογότυπα και επωνυμία EVA στα χρώματα του θέρετρού σας — συμπεριλαμβανομένων αξεσουάρ με την επωνυμία σας.',
        },
        {
          problem: 'Η αντικατάσταση και η ανανέωση του στόλου είναι ασυντόνιστες.',
          solution: 'Ένα πρόγραμμα επαναπαραγγελίας στόλου με σταθερή ποιότητα, υποστήριξη ανταλλακτικών και ειλικρινή καθοδήγηση ποσοτήτων.',
        },
      ],
      steps: [
        { title: 'Περιγράψτε τη λειτουργία σας', body: 'Όγκος πελατών, ακτογραμμή, αποθήκευση και διάρκεια σεζόν.' },
        { title: 'Λάβετε ένα πλάνο στόλου', body: 'Προτείνουμε τύπους σανιδών και ποσότητες με βάση πρότυπα χρήσης.' },
        { title: 'Έγκριση δείγματος με επωνυμία', body: 'Τα χρώματα και το λογότυπό σας επιβεβαιωμένα πάνω σε μια φυσική σανίδα.' },
        { title: 'Παραλαβή και συντηρήστε', body: 'Παράδοση, ανταλλακτικά και ένα πρόγραμμα επαναπαραγγελίας για μελλοντικές σεζόν.' },
      ],
      caseStudy: {
        title: 'Στόλος πελατών παραθαλάσσιου θέρετρου',
        body: 'Ένα παραθαλάσσιο θέρετρο εξόπλισε το πρόγραμμα παραλίας του με 40 φουσκωτές σανίδες με την επωνυμία του στα χρώματα του θέρετρου, συμπεριλαμβανομένων παδακιών και αντλιών με την επωνυμία του. Οι σανίδες αποθηκεύονται σε ένα ντουλάπι εκτός σεζόν, και ο στόλος ανανεώθηκε μετά τη δεύτερη σεζόν σε σταθερή ποιότητα.',
        tags: ['Στόλος πελατών με επωνυμία', 'Αποθήκευση φουσκωτών', 'Ανανέωση ανά σεζόν'],
      },
      faqs: [
        {
          q: 'Μπορούν τα θέρετρα να προσαρμόσουν τον εξοπλισμό SUP με το λογότυπό τους;',
          a: 'Ναι. Τα θέρετρα μπορούν να προσαρμόσουν γραφικά, χρώματα και αξεσουάρ σύμφωνα με τις απαιτήσεις του έργου — επωνυμία σε ολόκληρη τη σανίδα στα χρώματα της ιδιοκτησίας σας.',
        },
        {
          q: 'Μπορείτε να προμηθεύσετε πολλές μονάδες SUP για λειτουργίες θέρετρου;',
          a: 'Ναι. Οι λύσεις παραγωγής μπορούν να αναπτυχθούν με βάση τις απαιτήσεις του στόλου, από έναν αρχικό στόλο έως προγράμματα εποχιακής ανανέωσης.',
        },
        {
          q: 'Πόσες σανίδες χρειάζεται ένα θέρετρο;',
          a: 'Τα περισσότερα θέρετρα ξεκινούν με 20–50 σανίδες και κλιμακώνονται ανάλογα με τη ζήτηση. Προτείνουμε ποσότητες με βάση τον όγκο πελατών και την ακτογραμμή σας, όχι μαντεψιές.',
        },
        {
          q: 'Είναι κατάλληλες οι φουσκωτές σανίδες για χρήση σε θέρετρο;',
          a: 'Ναι. Οι σύγχρονες φουσκωτές σανίδες SUP είναι εξαιρετικά ανθεκτικές και πολύ πιο εύκολες στην αποθήκευση και τη μεταφορά — η δημοφιλής επιλογή για θέρετρα με περιορισμένο αποθηκευτικό χώρο.',
        },
        {
          q: 'Μπορεί ο στόλος να φέρει το λογότυπο και τα χρώματά μας;',
          a: 'Ναι — γραφικά σε ολόκληρη τη σανίδα, εκτύπωση λογότυπου, επωνυμία EVA pad και αξεσουάρ με την επωνυμία σας αποτελούν μέρος του προγράμματος θέρετρων.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Ζητήστε μια Λύση SUP για Θέρετρα',
    },
    {
      slug: 'club-sup',
      navLabel: 'Custom Σανίδες SUP για Ομάδες',
      metaTitle: 'Custom Εξοπλισμός SUP για Συλλόγους & Ομάδες',
      metaDescription:
        'Το iSupfactory παρέχει προσαρμοσμένες λύσεις εξοπλισμού SUP για συλλόγους, ομάδες και εκδηλώσεις, συμπεριλαμβανομένων γραφικών, προδιαγραφών και υποστήριξης παραγωγής.',
      kicker: 'Custom Σανίδες SUP για Ομάδες',
      serviceType: 'Εξοπλισμός SUP Συλλόγων & Ομάδων',
      answer:
        'Οι σύλλογοι και οι ομάδες αποκτούν ανθεκτικούς, συνεπείς στόλους στα χρώματά τους: τοποθέτηση λογότυπου, custom μήκη παδακιών και πακέτα αξεσουάρ σε μία τυποποιημένη προδιαγραφή σανίδας, ώστε οι επισκευές και τα ανταλλακτικά να παραμένουν απλά σε όλες τις επαναπαραγγελίες. Το MOQ ξεκινά από 90–100+ τεμάχια (όγκος)· διαθέτιμες πιλοτικές παρτίδες από 20–50 μονάδες για να επικυρωθεί πρώτα η προδιαγραφή.',
      h1: 'Custom Εξοπλισμός SUP για Συλλόγους και Ομάδες',
      intro: [
        'Οι σύλλογοι των αθλημάτων με κουπί χρειάζονται σανίδες που αντέχουν την καθημερινή προπόνηση, μοιάζουν με την ομάδα και παραμένουν συνεπείς σε όλες τις επαναπαραγγελίες. Παράγουμε custom σανίδες ομάδας με το όνομα και τα χρώματα του συλλόγου σας, σε τιμές φιλικές προς τον στόλο.',
        'Τα προγράμματα συλλόγων περιλαμβάνουν επίσης την πρακτική πλευρά: ανταλλακτικά, καθοδήγηση επισκευών και υποστήριξη επαναπαραγγελιών στην ίδια ποιότητα.',
      ],
      scenario: {
        title: 'Ο σύλλογός σας διενεργεί προπονήσεις και συνεδρίες ομάδας',
        body: 'Οι σανίδες χρησιμοποιούνται από τα μέλη καθημερινά και εκπροσωπούν τον σύλλογο σε εκδηλώσεις και ρεγκάτες. Θέλετε ανθεκτικό εξοπλισμό ομάδας με την επωνυμία του συλλόγου, χωρίς να διαχειρίζεστε εσείς τις σχέσεις με το εργοστάσιο.',
      },
      pairs: [
        {
          problem: 'Οι σανίδες προπόνησης δέχονται βαριά επαναλαμβανόμενη χρήση.',
          solution: 'Ενισχυμένη κατασκευή για καθημερινή επαγγελματική χρήση, με καθοδήγηση επισκευών και υποστήριξη ανταλλακτικών.',
        },
        {
          problem: 'Οι στόλοι φαίνονται αταίριαστοι και χωρίς επωνυμία.',
          solution: 'Όνομα συλλόγου, χρώματα και λογότυπο τυπωμένα σε κάθε σανίδα για έναν ενιαίο στόλο ομάδας.',
        },
        {
          problem: 'Η μεγέθυνση του στόλου σημαίνει αναζήτηση ταιριαστού αποθέματος.',
          solution: 'Οι επαναπαραγγελίες γίνονται στις ίδιες επαληθευμένες πλατφόρμες, ώστε οι νέες σανίδες να ταιριάζουν με τις υπάρχουσες.',
        },
        {
          problem: 'Οι προϋπολογισμοί στόλων είναι σφιχτοί.',
          solution: 'Τιμολόγηση στόλου και ένας αφιερωμένος συνεργάτης για επαναπαραγγελίες, ανταλλακτικά και ερωτήσεις συντήρησης.',
        },
      ],
      steps: [
        { title: 'Πείτε μας για τον σύλλογο', body: 'Αριθμός μελών, τύποι συνεδριών και τρέχων εξοπλισμός.' },
        { title: 'Επιλέξτε τύπους σανιδών', body: 'Σχήματα προπόνησης, αρχαρίων και ομάδας που ταιριάζουν στο πρόγραμμά σας.' },
        { title: 'Προσθέστε την επωνυμία του συλλόγου', body: 'Το όνομα, τα χρώματα και το λογότυπό σας σε σανίδες και αξεσουάρ.' },
        { title: 'Παραγγείλτε & αναπτυχθείτε', body: 'Προμήθεια στόλου, ανταλλακτικά και σταθερές επαναπαραγγελίες.' },
      ],
      caseStudy: {
        title: 'Ανανέωση στόλου συλλόγου',
        body: 'Ένας σύλλογος αθλημάτων με κουπί άλλαξε την επωνυμία του και ανανέωσε τον στόλο του με 25 σανίδες προπόνησης με την επωνυμία του και ανταλλακτικά. Τα μέλη προπονούνται σε ταιριαστό εξοπλισμό, και ο σύλλογος επέκτεινε τον στόλο την επόμενη σεζόν με μια πανομοιότυπη επαναπαραγγελία.',
        tags: ['Επωνυμία συλλόγου', 'Ανανέωση στόλου', 'Υποστήριξη ανταλλακτικών'],
      },
      faqs: [
        {
          q: 'Μπορούν οι σύλλογοι SUP να προσαρμόσουν τις σανίδες της ομάδας τους;',
          a: 'Ναι. Οι σύλλογοι μπορούν να προσαρμόσουν γραφικά, χρώματα και διαμορφώσεις προϊόντος — όνομα συλλόγου, χρώματα και λογότυπο σε κάθε σανίδα.',
        },
        {
          q: 'Μπορείτε να υποστηρίξετε παραγωγή SUP βάσει εκδηλώσεων;',
          a: 'Ναι. Ο σχεδιασμός παραγωγής μπορεί να αναπτυχθεί σύμφωνα με τις απαιτήσεις της εκδήλωσης, συμπεριλαμβανομένων σανιδών και αξεσουάρ ειδικής έκδοσης εκδήλωσης.',
        },
        {
          q: 'Ποιες σανίδες είναι οι καλύτερες για την προπόνηση συλλόγου;',
          a: 'Σταθερές, ανθεκτικές σανίδες κατάλληλες για το επίπεδο των μελών σας — πλατιά σχήματα αρχαρίων για μαθήματα, touring σχήματα για προπόνηση αντοχής.',
        },
        {
          q: 'Προσφέρετε τιμολόγηση στόλου για συλλόγους;',
          a: 'Ναι — η τιμολόγηση όγκου ισχύει για τους στόλους συλλόγων, με έναν αφιερωμένο συνεργάτη για επαναπαραγγελίες, ανταλλακτικά και ερωτήσεις συντήρησης.',
        },
        {
          q: 'Μπορούν οι κατεστραμμένες σανίδες να επισκευαστούν ή να αντικατασταθούν;',
          a: 'Παρέχουμε ανταλλακτικά, καθοδήγηση επισκευών και υποστήριξη επαναπαραγγελιών ώστε ο στόλος να παραμένει συνεπής.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Συζητήστε το SUP Έργο του Συλλόγου σας',
    },
    {
      slug: 'school-sup',
      navLabel: 'Πρόγραμμα Paddle Board Σχολείων',
      metaTitle: 'Εξοπλισμός SUP Σχολείων | Custom Paddle Boards για Εκπαίδευση',
      metaDescription:
        'Παρέχετε ασφαλείς και αξιόπιστες λύσεις εξοπλισμού SUP για σχολεία, κατασκηνώσεις και οργανισμούς με προσαρμοσμένη υποστήριξη παραγωγής από το iSupfactory.',
      kicker: 'Πρόγραμμα Paddle Board Σχολείων',
      serviceType: 'Εξοπλισμός SUP Σχολείων & Προγραμμάτων',
      answer:
        'Για σχολεία και εκπαιδευτικά προγράμματα προμηθεύουμε σταθερές, φιλικές προς τους αρχάριους σανίδες με τυπωμένη καθοδήγηση ασφαλείας, επενδυμένα παδάκια και προστατευτικά αξεσουάρ, σε διαστάσεις κατάλληλες για τον αριθμό των τάξεων σας και την αποθήκευση. Η τυπική παρτίδα όγκου είναι 90–100+ τεμάχια ανά ρολό 150 m με πιλοτικές παρτίδες από 20–50 μονάδες· οι χρόνοι παράδοσης στηρίζουν τον κύκλο προμηθειών του σχολείου.',
      h1: 'Ασφαλείς και Αξιόπιστες Λύσεις SUP για Σχολεία και Προγράμματα',
      intro: [
        'Τα σχολεία λειτουργούν τα θαλάσσια αθλήματα με κουπί διαφορετικά: μεγάλες τάξεις, μικτή ικανότητα, αυστηρές ανάγκες ασφαλείας και εκπαιδευτικοί προϋπολογισμοί. Το σχολικό μας πρόγραμμα παρέχει σταθερές, φιλικές προς τους αρχάριους σανίδες, επιλογές πακέτων που ταιριάζουν στα μεγέθη των τάξεων, και καθοδήγηση από την οπτική γωνία των εκπαιδευτών.',
        'Η προμήθεια σε όγκο και η υποστήριξη επαναπαραγγελιών κρατούν τον εξοπλισμό διαθέσιμο χρόνο με τον χρόνο για νέες τάξεις μαθητών.',
      ],
      scenario: {
        title: 'Διδάσκετε θαλάσσια αθλήματα με κουπί σε μαθητές',
        body: 'Οι τάξεις είναι μεγάλες και τα επίπεδα ικανότητας ποικίλλουν. Χρειάζεστε σανίδες σταθερές και ασφαλείς για αρχάριους, ποσότητες που ταιριάζουν στα μεγέθη των τάξεων, και ένα πρόγραμμα εξοπλισμού που ταιριάζει σε σχολικό προϋπολογισμό και κύκλο προμηθειών.',
      },
      pairs: [
        {
          problem: 'Οι μαθητές χρειάζονται μέγιστη σταθερότητα στο νερό.',
          solution: 'Πλατιές, υψηλού όγκου σανίδες αρχαρίων και σανίδες πολλών ατόμων σχεδιασμένες να συγχωρούν τα λάθη των αρχαρίων.',
        },
        {
          problem: 'Τα μεγέθη των τάξεων απαιτούν συνεπή εξοπλισμό σε μεγάλη κλίμακα.',
          solution: 'Τιμολόγηση προγράμματος σε όγκο για ποσότητες τάξεων, με την ίδια ποιότητα σε κάθε σανίδα.',
        },
        {
          problem: 'Οι εκπαιδευτές διαχειρίζονται την ασφάλεια με περιορισμένη βοήθεια.',
          solution: 'Οι σανίδες συνοδεύονται από σαφή καθοδήγηση χρήσης, και σας συμβουλεύουμε για ποσότητες και διατάξεις για την υδάτινη περιοχή σας.',
        },
        {
          problem: 'Ο εξοπλισμός πρέπει να αντέξει πολλές τάξεις μαθητών.',
          solution: 'Ενισχυμένη κατασκευή συν ανταλλακτικά και υποστήριξη επαναπαραγγελιών για μακρά ζωή του προγράμματος.',
        },
      ],
      steps: [
        { title: 'Μοιραστείτε το πρόγραμμά σας', body: 'Μεγέθη τάξεων, υδάτινη περιοχή, διάταξη εκπαιδευτών και κύκλος προϋπολογισμού.' },
        { title: 'Δημιουργήστε το πακέτο', body: 'Τύποι σανιδών και ποσότητες ταιριασμένες στη διδασκαλία, όχι μαντεψιές.' },
        { title: 'Εγκρίνετε το δείγμα', body: 'Επαληθεύστε σταθερότητα, κατασκευή και φινίρισμα σε μια φυσική σανίδα.' },
        { title: 'Παράδοση & ανανέωση', body: 'Προμήθεια σε όγκο, ανταλλακτικά και επαναπαραγγελίες για νέες τάξεις.' },
      ],
      caseStudy: {
        title: 'Πρόγραμμα θαλασσίων σπορ σχολείου',
        body: 'Ένα σχολείο ξεκίνησε ένα μάθημα επιλογής σε θαλάσσιο άθλημα με κουπί με έναν στόλο αρχαρίων 15 σανιδών και σανίδες πολλών ατόμων για τα πρώτα μαθήματα. Οι εκπαιδευτές ανέφεραν ταχύτερη πρόοδο στην πρώτη συνεδρία στις σταθερές πλατφόρμες, και το πρόγραμμα ανανέωσε τον εξοπλισμό με μια ταιριαστή επαναπαραγγελία την επόμενη χρονιά.',
        tags: ['Στόλος αρχαρίων', 'Εκκίνηση προγράμματος', 'Επαναπαραγγελίες ανανέωσης'],
      },
      faqs: [
        {
          q: 'Ποιος εξοπλισμός SUP είναι κατάλληλος για σχολεία;',
          a: 'Η επιλογή εξοπλισμού SUP εξαρτάται από την ηλικία των χρηστών, το περιβάλλον χρήσης και τις απαιτήσεις του προγράμματος — οι πλατιές, σταθερές σανίδες είναι η τυπική επιλογή για τη διδασκαλία.',
        },
        {
          q: 'Μπορούν τα σχολεία να προσαρμόσουν τον εξοπλισμό SUP;',
          a: 'Ναι. Τα σχολεία μπορούν να προσαρμόσουν γραφικά, χρώματα και πακέτα εξοπλισμού σύμφωνα με το πρόγραμμά τους.',
        },
        {
          q: 'Ποιες σανίδες είναι οι καλύτερες για μαθήματα SUP σε σχολεία;',
          a: 'Οι πλατιές, σταθερές σανίδες αρχαρίων και οι σανίδες πολλών ατόμων είναι ιδανικές — ο όγκος τους τις κάνει συγχωρητικές για τους αρχάριους και σταθερές με αρκετούς αναβάτες.',
        },
        {
          q: 'Μπορούν οι ποσότητες να ταιριάζουν στα μεγέθη των τάξεών μας;',
          a: 'Ναι — η τιμολόγηση του προγράμματος δομείται γύρω από τις ποσότητες των τάξεων, και προτείνουμε αριθμούς με βάση την υδάτινη περιοχή και την εναλλαγή σας.',
        },
        {
          q: 'Συνεργάζεστε με τα χρονοδιαγράμματα προμηθειών των σχολείων;',
          a: 'Ναι. Σχεδιάζουμε τους χρόνους παράδοσης δειγμάτων και παραγωγής γύρω από τους κύκλους προϋπολογισμού και σεζόν του σχολείου.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Συζητήστε το Σχολικό Πρόγραμμα SUP',
    },
  ],
  hr: [
    {
      slug: 'custom-sup',
      navLabel: 'Prilagođena proizvodnja SUP',
      metaTitle: 'Razvoj prilagođenih SUP | Prilagođena rješenja za daske za veslanje',
      metaDescription:
        'Razvijte prilagođene SUP proizvode s tvrtkom iSupfactory. Podržavamo zahtjeve proizvoda, prilagodbu, prototipove i proizvodnju za tvrtke i organizacije.',
      kicker: 'Proizvođač prilagođenih SUP',
      serviceType: 'Razvoj prilagođenih SUP proizvoda',
      answer:
        'Razvijamo prilagođene nadvodene SUP daske, tvrde daske i dodatke prema vašem zahtjevu — oblik, grafika, materijali i pakiranje — kroz inženjering, uzorkovanje i proizvodnju. Prilagođeni projekti počinju od 90–100+ komada po roli od 150 m (standardna količina); uzorci se šalju u roku od 7–12 dana, a proizvodnja traje 25–35 dana nakon potvrđene PO i akontacije.',
      h1: 'Prilagođeni SUP proizvodi izrađeni prema vašim zahtjevima',
      intro: [
        'Trebate daske za veslanje izrađene prema vašoj specifikaciji — oblik, grafika, materijali, pakiranje — a da pritom sami ne vodite tvornicu. Mi smo proizvodni partner koji preuzima vaš zahtjev i vraća vam gotov proizvod.',
        'Svaki projekt vodi posvećeni specijalist koji upravlja dizajnom, uzorcima, proizvodnjom i isporukom, tako da uvijek znate gdje je vaša narudžba.',
      ],
      scenario: {
        title: 'Trebate daske izrađene prema vašoj specifikaciji',
        body: 'Zahtjev za proizvodom — ne odabir iz kataloga. Vaše preferencije oblika, vaša grafika, vaša razina kvalitete, vaše pakiranje. Konstruiramo, uzorkujemo i proizvodimo na provjerenim platformama, uz fleksibilnost od prve male serije.',
      },
      pairs: [
        {
          problem: 'Tvornički katalozi nude samo standardne dizajne koje ne možete promijeniti.',
          solution: 'Proizvodimo prilagođene daske s vašim oblicima, grafikom i specifikacijama — od prvog uzorka do punih proizvodnih serija.',
        },
        {
          problem: 'Velika minimalna količina narudžbe veže vas uz zalihu prije nego što se tržište potvrdi.',
          solution: 'Proizvodnja prilagođenih dasaka u standardnim količinama počinje od 90–100+ komada po dizajnu, dok pilot serije na postojećim platformama počinju od 20–50 komada — tako prve serije ostaju male, a cijena po komadu pravedna.',
        },
        {
          problem: 'Nemate dizajnerski ni inženjerski tim na svojoj strani.',
          solution: 'Naš interni dizajnerski i inženjerski tim pretvara ideju, skicu ili referentnu dasku u crteže spremne za proizvodnju.',
        },
        {
          problem: 'Nepoznata kvaliteta tvornice i spora komunikacija.',
          solution: 'Specijalist projekta odgovoran je za uzorke, QC kontrolne točke i rokove isporuke od početka do kraja — jedna kontaktna osoba, jasne informacije.',
        },
      ],
      steps: [
        { title: 'Pošaljite svoj projekt', body: 'Recite nam svoje zahtjeve ili podijelite skice i referentne slike.' },
        { title: 'Dizajn i uzorak', body: 'Razvijamo crteže i šaljemo fizički uzorak u roku od 7–12 dana.' },
        { title: 'Odobrenje i proizvodnja', body: 'Nakon vašeg odobrenja proizvodnja traje 25–35 dana uz QC provjere na više točaka.' },
        { title: 'Isporuka i ponovna narudžba', body: 'Izvoz širom svijeta s profesionalnim pakiranjem te podrška za ponovne narudžbe pri dosljednoj kvaliteti.' },
      ],
      caseStudy: {
        title: 'Proširenje proizvodne linije outdoor brenda',
        body: 'Brend outdoor opreme krenuo je u sportove veslanja s touring daskom pod vlastitim brendom. Dasku smo razvili iz grube skice, odobrenje uzorka postigli u 15 dana, a prvu proizvodnu seriju proizveli u 25–35 dana.',
        tags: ['Razvoj daske', 'Grafika s brendom', 'Prva proizvodna serija'],
      },
      faqs: [
        {
          q: 'Možete li razviti SUP proizvod iz moje ideje?',
          a: 'Da. Pomažemo vam procijeniti zahtjeve i razviti rješenje spremno za proizvodnju — od koncepta i crteža do fizičkog uzorka.',
        },
        {
          q: 'Mogu li prilagoditi grafiku i boje SUP-a?',
          a: 'Da. Prilagođena grafika, boje i elementi brenda mogu se razviti prema zahtjevima projekta.',
        },
        {
          q: 'Koja je minimalna narudžba za proizvodnju prilagođenih SUP?',
          a: 'Proizvodnja prilagođenih dasaka u standardnim količinama počinje od 90–100+ komada po dizajnu, s pilot serijama od 20–50 komada na postojećim platformama. Veće količine otključavaju povoljniju cijenu po komadu, a ponovne narudžbe zadržavaju vaše alate i dizajne.',
        },
        {
          q: 'Što se sve može prilagoditi na dasci?',
          a: 'Oblik i dimenzije, konstrukcija i materijali, grafika i logotipi, raspored EVA podloge, dodaci (veslo, pumpa, torba) i pakiranje.',
        },
        {
          q: 'Dostavljate li uzorke prije proizvodnje?',
          a: 'Da — fizički uzorak proizvodi se i odobrava prije svake proizvodne serije. Rok uzorkovanja u pravilu je 7–12 dana.',
        },
        {
          q: 'Možete li preuzeti samo materijale mog brenda, bez cjelovitog dizajnerskog tima?',
          a: 'Da. Naš dizajnerski tim razvija grafiku spremnu za proizvodnju iz vašeg logotipa, boja brenda ili grube ideje.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Raspravite o svom prilagođenom SUP projektu',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Private label daske za veslanje',
      metaTitle: 'Proizvodnja private label SUP | Prilagođena SUP proizvodnja',
      metaDescription:
        'iSupfactory pruža podršku za proizvodnju private label SUP postojećim brendovima, pomažući u razvoju prilagođenih SUP proizvoda od specifikacije do proizvodnje.',
      kicker: 'Private label daske za veslanje',
      serviceType: 'Proizvodnja private label SUP',
      answer:
        'Private label stavlja vaš brend na provjerene SUP platforme spremne za proizvodnju, bez novih alata. Odaberite osnovni model, primijenite svoj logotip, boje, pakiranje i dodatke te naručite od 90–100+ komada po roli od 150 m (standardna količina). To je najbrži i najmanje rizičan način lansiranja; uzorci traju 7–12 dana, a proizvodnja 25–35 dana nakon PO.',
      h1: 'Podrška za proizvodnju private label SUP za vaš brend',
      intro: [
        'Private label proizvodnja omogućuje vam lansiranje linije daski za veslanje pod vlastitim brendom bez ulaganja u alate ili tvornicu. Vaš logotip, boje i pakiranje idu na platforme s provjerenom kvalitetom, s količinama koje rastu s potražnjom.',
        'Pokrivamo stranu proizvoda kako biste se vi mogli usredotočiti na brend: dizajn, pakiranje i upravljanje ponovnim narudžbama preuzimamo mi.',
      ],
      scenario: {
        title: 'Imate brend — a trebate proizvod pod njim',
        body: 'Identitet brenda bez zalihe. Želite prodajivu liniju daski za veslanje koja nosi vaše ime, u količini koja odgovara vašoj fazi — od prve validacijske serije do ponovljenih flota.',
      },
      pairs: [
        {
          problem: 'Brendiranje samo na naljepnici — proizvod i dalje izgleda generički.',
          solution: 'Potpuna integracija brenda: grafika daske, logotip, raspored EVA podloge, veslo, pumpa, torba i pakiranje s brendom.',
        },
        {
          problem: 'Prve narudžbe prisiljavaju vas na kupnju stotina komada koje možda nećete prodati.',
          solution: 'Počnite s pilot serijom od 20–50 komada na standardnoj platformi, a zatim prijeđite na standardnu serijsku proizvodnju od 90–100+ komada — potvrdite tržište prije velikih serija.',
        },
        {
          problem: 'Razvoj dizajna i pakiranja čini se nedostižnim.',
          solution: 'Naš dizajnerski tim pretvara vaše materijale brenda u grafiku daske i pakiranja spremnu za proizvodnju.',
        },
        {
          problem: 'Ponovne narudžbe variraju u kvaliteti ili dostupnosti.',
          solution: 'Alati i dizajni ostaju vaši, a ponovne narudžbe izvode se na istim provjerenim platformama uz dosljednu kvalitetu.',
        },
      ],
      steps: [
        { title: 'Podijelite svoj brend', body: 'Pošaljite svoj logotip, boje i postojeće materijale brenda.' },
        { title: 'Razvoj grafike', body: 'Dizajniramo grafiku daske, raspored EVA podloge i pakiranje oko vašeg brenda.' },
        { title: 'Odobrite uzorak', body: 'Fizički uzorak potvrđuje boje, završnu obradu i pakiranje.' },
        { title: 'Proizvodnja i isporuka', body: 'Proizvodnja se odvija do vaše količine, uz QC i izvoz riješene od početka do kraja.' },
      ],
      caseStudy: {
        title: 'Novi brend, prva proizvodna narudžba',
        body: 'Trgovac sportskom opremom lansirao je vlastitu liniju daski za veslanje samo iz logotipa. Razvili smo kompletnu grafiku daske i pakiranja, proizveli prvu seriju od 50 komada za testiranje tržišta, a zatim unutar jedne sezone prešli na punu proizvodnu narudžbu.',
        tags: ['Razvoj brenda', 'Dizajn pakiranja', 'Skalirana proizvodnja'],
      },
      faqs: [
        {
          q: 'Što je proizvodnja private label SUP?',
          a: 'Proizvodnja private label SUP omogućuje tvrtkama prodaju SUP proizvoda pod vlastitim brendom uz prilagođene specifikacije i proizvodnu podršku.',
        },
        {
          q: 'Mogu li postojeći brendovi razviti nove SUP proizvode?',
          a: 'Da. iSupfactory podržava brendove koji se žele proširiti na SUP proizvode — odabir proizvoda, prilagodba specifikacije, prilagođena grafika i proizvodnja.',
        },
        {
          q: 'Što uključuje private label SUP program?',
          a: 'Vaš brend na samoj dasci — grafika, logotip, EVA podloga — te po želji veslo, pumpa, ruksak i pakiranje s brendom: potpuno prodajiv proizvod pod vašim imenom.',
        },
        {
          q: 'Može li se dizajn promijeniti između narudžbi?',
          a: 'Da. Nakon što su materijali brenda spremni za proizvodnju, ponovne narudžbe mogu u svakom trenutku osvježiti grafiku, boje ili pakiranje.',
        },
        {
          q: 'Imamo samo logotip. Možete li ipak pomoći?',
          a: 'Da. Naš dizajnerski tim razvija kompletnu grafiku daske i pakiranja iz vašeg logotipa i boja brenda.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Raspravite o svom private label projektu',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Daske za veslanje za odmarališta',
      metaTitle: 'Prilagođena SUP oprema za odmarališta | Daske s brendom',
      metaDescription:
        'Stvorite prilagođenu SUP opremu za odmarališta i hotele uz daske s brendom, dodatke i proizvodnu podršku tvrtke iSupfactory.',
      kicker: 'Daske za veslanje za odmarališta',
      serviceType: 'SUP oprema za odmarališta i hotele',
      answer:
        'Isporučujemo nadvodene SUP daske s brendom za odmarališta i hotele, izrađene za svakodnevnu upotrebu gostiju: drop-stitch konstrukcija pod visokim tlakom, ojačani šavovi i stupnjevani MOQ od 20–50 komada za pilot serije do 90–100+ za uvođenje flota. Daske nose vaš logotip i boje, a savjetujemo i o skladištenju, održavanju i rasporedu ponovnih narudžbi.',
      h1: 'Prilagođena rješenja SUP opreme za odmarališta i hotele',
      intro: [
        'Flote daski za veslanje u odmaralištima moraju izdržati svakodnevnu upotrebu gostiju, lako se skladištiti između sezona i nositi vaš brend. Izrađujemo izdržljive daske prilagođene gostima u vašim bojama i strukturiramo program flote oko vašeg poslovanja.',
        'Količine se preporučuju na temelju obrazaca korištenja, a ne nagađanja — a programi ponovnih narudžbi održavaju flotu svježom sezonu za sezonom.',
      ],
      scenario: {
        title: 'Vodite vodene aktivnosti za goste',
        body: 'Gosti očekuju nezaboravno iskustvo na vodi, a oprema predstavlja vaš objekt. Trebate daske dovoljno izdržljive za svakodnevni najam, lake za skladištenje i brendirane u skladu s odmaralištem.',
      },
      pairs: [
        {
          problem: 'Flote za goste brzo se troše svakodnevnim najmom.',
          solution: 'Konstrukcija namijenjena najmu s ojačanim rubovima i materijalima otpornima na UV, izrađena za ponovljene sesije.',
        },
        {
          problem: 'Skladišni prostor je ograničen izvan sezone.',
          solution: 'Nadvodene opcije pogodne za skladištenje koje se na kraju sezone spremaju u ormar.',
        },
        {
          problem: 'Oprema izgleda generički, a ne kao vaš objekt.',
          solution: 'Grafika preko cijele daske, logotipi i brendiranje EVA podloge u bojama vašeg odmarališta — uključujući dodatke s brendom.',
        },
        {
          problem: 'Zamjena i osvježavanje flote nije usklađeno.',
          solution: 'Program ponovnih narudžbi flote uz dosljednu kvalitetu, podršku rezervnih dijelova i iskrene smjernice o količinama.',
        },
      ],
      steps: [
        { title: 'Opišite svoje poslovanje', body: 'Broj gostiju, obalna linija, skladištenje i duljina sezone.' },
        { title: 'Dobijte plan flote', body: 'Preporučujemo vrste daski i količine na temelju obrazaca korištenja.' },
        { title: 'Odobrenje uzorka s brendom', body: 'Vaše boje i logotip potvrđeni na fizičkoj dasci.' },
        { title: 'Preuzmite i održavajte', body: 'Isporuka, rezervni dijelovi i program ponovnih narudžbi za buduće sezone.' },
      ],
      caseStudy: {
        title: 'Flota za goste obalnog odmarališta',
        body: 'Obalno odmaralište opremilo je svoj plažni program s 40 nadvodenih daski s brendom u bojama odmarališta, uključujući vesla i pumpe s brendom. Daske se izvan sezone spremaju u jedan ormar, a flota je osvježena nakon druge sezone uz dosljednu kvalitetu.',
        tags: ['Flota za goste s brendom', 'Skladištenje nadvodenih daski', 'Sezonsko osvježavanje'],
      },
      faqs: [
        {
          q: 'Mogu li odmarališta prilagoditi SUP opremu svojim logotipom?',
          a: 'Da. Odmarališta mogu prilagoditi grafiku, boje i dodatke prema zahtjevima projekta — brendiranje cijele daske u bojama vašeg objekta.',
        },
        {
          q: 'Možete li isporučiti više SUP komada za poslovanje odmarališta?',
          a: 'Da. Proizvodna rješenja mogu se razviti prema zahtjevima flote, od početne flote do programa sezonskog osvježavanja.',
        },
        {
          q: 'Koliko daski treba odmaralište?',
          a: 'Većina odmarališta počinje s 20–50 daski i skalira se s potražnjom. Količine preporučujemo na temelju vašeg broja gostiju i obalne linije, a ne nagađanja.',
        },
        {
          q: 'Jesu li nadvodene daske prikladne za upotrebu u odmaralištima?',
          a: 'Da. Moderne nadvodene SUP daske iznimno su izdržljive i mnogo lakše za skladištenje i transport — popularan izbor za odmarališta s ograničenim skladišnim prostorom.',
        },
        {
          q: 'Može li flota nositi naš logotip i boje?',
          a: 'Da — grafika preko cijele daske, tisak logotipa, brendiranje EVA podloge i dodaci s brendom sve su dio programa za odmarališta.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Zatražite SUP rješenje za odmarališta',
    },
    {
      slug: 'club-sup',
      navLabel: 'Prilagođene SUP daske za timove',
      metaTitle: 'Prilagođena SUP oprema za klubove i timove',
      metaDescription:
        'iSupfactory pruža prilagođena rješenja SUP opreme za klubove, timove i eventove, uključujući grafiku, specifikacije i proizvodnu podršku.',
      kicker: 'Prilagođene SUP daske za timove',
      serviceType: 'SUP oprema za klubove i timove',
      answer:
        'Klubovi i timovi dobivaju izdržljive, dosljedne flote u svojim bojama: postavljanje logotipa, prilagođene duljine vesala i setovi dodataka na jednoj standardiziranoj specifikaciji daske, tako da popravci i rezervni dijelovi ostaju jednostavni kroz sve ponovne narudžbe. MOQ počinje od 90–100+ komada (standardna količina); dostupne su pilot serije od 20–50 komada za prethodnu provjeru specifikacije.',
      h1: 'Prilagođena SUP oprema za klubove i timove',
      intro: [
        'Veslački klubovi trebaju daske koje podnose svakodnevne treninge, izgledaju kao tim i ostaju dosljedne kroz ponovne narudžbe. Proizvodimo prilagođene timske daske s imenom i bojama vašeg kluba, po cijenama prilagođenima flotama.',
        'Klubski programi obuhvaćaju i praktičnu stranu: rezervni dijelovi, smjernice za popravke i podrška za ponovne narudžbe pri istoj kvaliteti.',
      ],
      scenario: {
        title: 'Vaš klub provodi treninge i timske sesije',
        body: 'Daske članovi svakodnevno koriste, a predstavljaju klub na eventima i regatama. Želite izdržljivu timsku opremu s brendom kluba, a da sami ne upravljate odnosima s tvornicom.',
      },
      pairs: [
        {
          problem: 'Daske za trening podnose tešku ponovljenu upotrebu.',
          solution: 'Ojačana konstrukcija izrađena za svakodnevnu profesionalnu upotrebu, sa smjernicama za popravke i podrškom rezervnih dijelova.',
        },
        {
          problem: 'Flote izgledaju nepovezano i nebrendirano.',
          solution: 'Ime kluba, boje i logotip otisnuti na svakoj dasci za jedinstvenu timsku flotu.',
        },
        {
          problem: 'Širenje flote znači traženje odgovarajuće zalihe.',
          solution: 'Ponovne narudžbe izvode se na istim provjerenim platformama, pa se nove daske podudaraju s postojećima.',
        },
        {
          problem: 'Budžeti flota su ograničeni.',
          solution: 'Cijene za flote i posvećena kontaktna osoba za ponovne narudžbe, dijelove i pitanja održavanja.',
        },
      ],
      steps: [
        { title: 'Recite nam o klubu', body: 'Broj članova, vrste sesija i trenutačna oprema.' },
        { title: 'Odaberite vrste daski', body: 'Oblici za trening, početnike i tim usklađeni s vašim programom.' },
        { title: 'Dodajte brend kluba', body: 'Vaše ime, boje i logotip na daskama i dodacima.' },
        { title: 'Naručite i rastite', body: 'Opskrba flote, rezervni dijelovi i dosljedne ponovne narudžbe.' },
      ],
      caseStudy: {
        title: 'Osvježavanje flote kluba',
        body: 'Veslački klub promijenio je brend i osvježio flotu s 25 daski za trening s brendom i rezervnim dijelovima. Članovi treniraju na usklađenoj opremi, a klub je proširio flotu sljedeće sezone identičnom ponovnom narudžbom.',
        tags: ['Brend kluba', 'Osvježavanje flote', 'Podrška dijelovima'],
      },
      faqs: [
        {
          q: 'Mogu li SUP klubovi prilagoditi timske daske?',
          a: 'Da. Klubovi mogu prilagoditi grafiku, boje i konfiguracije proizvoda — ime kluba, boje i logotip na svakoj dasci.',
        },
        {
          q: 'Možete li podržati SUP proizvodnju vezanu uz eventove?',
          a: 'Da. Planiranje proizvodnje može se razviti prema zahtjevima eventa, uključujući daske i dodatke u posebnom izdanju za event.',
        },
        {
          q: 'Koje su daske najbolje za klupski trening?',
          a: 'Stabilne, izdržljive daske prilagođene razini vaših članova — široki oblici za početnike za podučavanje, touring oblici za trening izdržljivosti.',
        },
        {
          q: 'Nudite li cijene flota za klubove?',
          a: 'Da — volumne cijene primjenjuju se na klupske flote, uz posvećenu kontaktnu osobu za ponovne narudžbe, dijelove i pitanja održavanja.',
        },
        {
          q: 'Mogu li se oštećene daske popraviti ili zamijeniti?',
          a: 'Osiguravamo rezervne dijelove, smjernice za popravke i podršku za ponovne narudžbe kako bi flota ostala dosljedna.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Raspravite o svom klupskom SUP projektu',
    },
    {
      slug: 'school-sup',
      navLabel: 'Školski program daski za veslanje',
      metaTitle: 'Školska SUP oprema | Prilagođene daske za veslanje za obrazovanje',
      metaDescription:
        'Osigurajte sigurna i pouzdana rješenja SUP opreme za škole, kampove i organizacije uz prilagođenu proizvodnu podršku tvrtke iSupfactory.',
      kicker: 'Školski program daski za veslanje',
      serviceType: 'SUP oprema za škole i programe',
      answer:
        'Za škole i obrazovne programe isporučujemo stabilne daske pogodne za početnike s otisnutim sigurnosnim uputama, veslima s oblogom i zaštitnim dodacima, dimenzionirane prema broju vaših razreda i mogućnostima skladištenja. Standardna serijska količina je 90–100+ komada po roli od 150 m, uz pilot serije od 20–50 komada; rokovi isporuke prate školski ciklus nabave.',
      h1: 'Sigurna i pouzdana SUP rješenja za škole i programe',
      intro: [
        'Škole vode sportove veslanja drugačije: veliki razredi, različite razine sposobnosti, strogi sigurnosni zahtjevi i obrazovni budžeti. Naš školski program nudi stabilne daske pogodne za početnike, opcije paketa prilagođene veličinama razreda i smjernice iz perspektive instruktora.',
        'Nabava u velikim količinama i podrška za ponovne narudžbe drže opremu dostupnom iz godine u godinu za nove generacije učenika.',
      ],
      scenario: {
        title: 'Podučavate učenike sportovima veslanja',
        body: 'Razredi su veliki, a razine sposobnosti različite. Trebate daske stabilne i sigurne za prve korake, količine koje odgovaraju veličinama razreda te program opreme koji se uklapa u školski budžet i ciklus nabave.',
      },
      pairs: [
        {
          problem: 'Učenici trebaju maksimalnu stabilnost na vodi.',
          solution: 'Široke daske velikog volumena za početnike i daske za više osoba, dizajnirane da opraštaju pogreške početnicima.',
        },
        {
          problem: 'Veličine razreda zahtijevaju dosljednu opremu u velikim razmjerima.',
          solution: 'Volumne programske cijene za količine razreda, s istom kvalitetom na svakoj dasci.',
        },
        {
          problem: 'Instruktori upravljaju sigurnošću uz ograničenu pomoć.',
          solution: 'Daske dolaze s jasnim uputama za upotrebu, a mi savjetujemo o količinama i rasporedima za vaše vodeno područje.',
        },
        {
          problem: 'Oprema mora izdržati više generacija učenika.',
          solution: 'Ojačana konstrukcija plus rezervni dijelovi i podrška za ponovne narudžbe za dugotrajan život programa.',
        },
      ],
      steps: [
        { title: 'Podijelite svoj program', body: 'Veličine razreda, vodeno područje, postava instruktora i ciklus budžeta.' },
        { title: 'Izgradite paket', body: 'Vrste daski i količine usklađene s podučavanjem, a ne s nagađanjima.' },
        { title: 'Odobrite uzorak', body: 'Provjerite stabilnost, konstrukciju i završnu obradu na fizičkoj dasci.' },
        { title: 'Isporuka i obnova', body: 'Nabava u velikim količinama, rezervni dijelovi i ponovne narudžbe za nove generacije.' },
      ],
      caseStudy: {
        title: 'Školski program sportova na vodi',
        body: 'Škola je pokrenula izborni predmet sportova veslanja s flotom od 15 daski za početnike i daskama za više osoba za prve satove. Instruktori su prijavili brži napredak u prvoj sesiji na stabilnim platformama, a program je obnovio opremu odgovarajućom ponovnom narudžbom sljedeće godine.',
        tags: ['Flota za početnike', 'Lansiranje programa', 'Narudžbe obnove'],
      },
      faqs: [
        {
          q: 'Koja je SUP oprema prikladna za škole?',
          a: 'Odabir SUP opreme ovisi o dobi korisnika, okolini primjene i zahtjevima programa — široke, stabilne daske standardni su izbor za podučavanje.',
        },
        {
          q: 'Mogu li škole prilagoditi SUP opremu?',
          a: 'Da. Škole mogu prilagoditi grafiku, boje i pakete opreme prema svom programu.',
        },
        {
          q: 'Koje su daske najbolje za školske satove SUP-a?',
          a: 'Široke, stabilne daske za početnike i daske za više osoba idealne su — njihov volumen oprašta pogreške početnicima i drži ih stabilnima pod više vozača.',
        },
        {
          q: 'Mogu li količine odgovarati veličinama naših razreda?',
          a: 'Da — programske cijene grade se oko količina razreda, a brojeve preporučujemo na temelju vašeg vodenog područja i rotacije.',
        },
        {
          q: 'Prilagođavate li se vremenskim okvirima školske nabave?',
          a: 'Da. Rokove uzorkovanja i proizvodnje planiramo prema školskim budžetskim i sezonskim ciklusima.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Raspravite o svom školskom SUP programu',
    },
  ],
  sk: [
    {
      slug: 'custom-sup',
      navLabel: 'Výroba vlastných SUP',
      metaTitle: 'Vývoj vlastných SUP | Prispôsobené riešenia pádlových dosiek',
      metaDescription:
        'Vyvíjajte vlastné produkty SUP so spoločnosťou iSupfactory. Podporujeme požiadavky na produkty, prispôsobenie, prototypy a výrobu pre firmy a organizácie.',
      kicker: 'Výrobca vlastných SUP',
      serviceType: 'Vývoj vlastných produktov SUP',
      answer:
        'Vyvíjame vlastné nafukovacie SUP, pevné dosky a príslušenstvo podľa vašej požiadavky — tvar, grafika, materiály a balenie — prostredníctvom inžinierstva, vzorkovania a výroby. Vlastné projekty začínajú od 90–100+ ks na rolu 150 m (objem); vzorky sa odosielajú do 7–12 dní a výroba trvá 25–35 dní po potvrdenom PO a akonte.',
      h1: 'Vlastné produkty SUP postavené okolo vašich požiadaviek',
      intro: [
        'Potrebujete pádlové dosky vyrobené podľa vašej špecifikácie — tvar, grafika, materiály, balenie — a pritom sami neviesť továreň. My sme výrobný partner, ktorý preberie vašu požiadavku a vráti hotový produkt.',
        'Každý projekt má určeného špecialistu, ktorý riadi dizajn, vzorky, výrobu a dodanie, takže vždy viete, v akej fáze je vaša objednávka.',
      ],
      scenario: {
        title: 'Potrebujete dosky vyrobené podľa vašej špecifikácie',
        body: 'Požiadavka na produkt — nie výber z katalógu. Vaše preferencie tvaru, vaša grafika, vaša úroveň kvality, vaše balenie. Konštruujeme, vzorkujeme a vyrábame na overených platformách s flexibilitou od prvej malej série.',
      },
      pairs: [
        {
          problem: 'Továrenské katalógy ponúkajú len skladové dizajny, ktoré nemôžete zmeniť.',
          solution: 'Vyrábame vlastné dosky s vašimi tvarmi, grafikou a špecifikáciami — od prvej vzorky po plné výrobné série.',
        },
        {
          problem: 'Vysoké minimálne objednávky vás viažu na zásoby ešte pred overením trhu.',
          solution: 'Výroba vlastných dosiek v štandardných objemoch začína od 90–100+ ks na dizajn, pričom pilotné série na existujúcich platformách začínajú od 20–50 ks — prvé série teda zostávajú malé a cena za kus spravodlivá.',
        },
        {
          problem: 'Nemáte na svojej strane dizajnérsky ani inžiniersky tím.',
          solution: 'Náš interný dizajnérsky a inžiniersky tím premení nápad, skicu alebo referenčnú dosku na výkresy pripravené na výrobu.',
        },
        {
          problem: 'Neznáma kvalita továrne a pomalá komunikácia.',
          solution: 'Projektový špecialista zodpovedá za vzorky, QC milníky a termíny dodania od začiatku do konca — jeden kontaktný bod, jasné informácie.',
        },
      ],
      steps: [
        { title: 'Odošlite svoj projekt', body: 'Povedzte nám svoje požiadavky alebo zdieľajte skice a referenčné obrázky.' },
        { title: 'Dizajn a vzorka', body: 'Vyvíjame výkresy a odosielame fyzickú vzorku do 7–12 dní.' },
        { title: 'Schválenie a výroba', body: 'Po vašom schválení prebieha výroba 25–35 dní s viacbodovým QC.' },
        { title: 'Dodanie a opätovná objednávka', body: 'Celosvetový export s profesionálnym balením a podpora opätovných objednávok pri konzistentnej kvalite.' },
      ],
      caseStudy: {
        title: 'Rozšírenie produktovej línie outdoorovej značky',
        body: 'Značka outdoorového vybavenia vstúpila do pádlových športov s touring doskou pod vlastnou značkou. Dosku sme vyvinuli z hrubej skice, schválenie vzorky dosiahli za 15 dní a prvú výrobnú sériu vyrobili za 25–35 dní.',
        tags: ['Vývoj dosky', 'Grafika so značkou', 'Prvá výrobná séria'],
      },
      faqs: [
        {
          q: 'Môžete vyvinúť produkt SUP z môjho nápadu?',
          a: 'Áno. Pomáhame vyhodnotiť vaše požiadavky a vyvinúť riešenie pripravené na výrobu — od konceptu a výkresov po fyzickú vzorku.',
        },
        {
          q: 'Môžem prispôsobiť grafiku a farby SUP?',
          a: 'Áno. Vlastnú grafiku, farby a prvky brandingu možno vyvinúť podľa požiadaviek projektu.',
        },
        {
          q: 'Aká je minimálna objednávka pre výrobu vlastných SUP?',
          a: 'Výroba v štandardných objemoch začína od 90–100+ ks na dizajn, s pilotnými sériami od 20–50 ks na existujúcich platformách. Väčšie množstvá prinášajú lepšiu cenu za kus a opätovné objednávky si uchovávajú vaše nástroje a dizajny.',
        },
        {
          q: 'Čo všetko možno na doske prispôsobiť?',
          a: 'Tvar a rozmery, konštrukciu a materiály, grafiku a logá, rozloženie EVA podložky, príslušenstvo (pádlo, pumpa, taška) a balenie.',
        },
        {
          q: 'Poskytujete vzorky pred výrobou?',
          a: 'Áno — pred každou výrobnou sériou sa vyrobí a schváli fyzická vzorka. Čas vzorkovania je zvyčajne 7–12 dní.',
        },
        {
          q: 'Môžete pracovať len s mojimi značkovými podkladmi, bez plného dizajnérskeho tímu?',
          a: 'Áno. Náš dizajnérsky tím vyvíja grafiku pripravenú na výrobu z vášho loga, farieb značky alebo hrubého konceptu.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Prediskutujte svoj projekt vlastného SUP',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Pádlové dosky so súkromnou značkou',
      metaTitle: 'Výroba SUP so súkromnou značkou | Vlastná výroba SUP',
      metaDescription:
        'iSupfactory poskytuje existujúcim značkám podporu výroby SUP so súkromnou značkou a pomáha vyvíjať prispôsobené produkty SUP od špecifikácií po výrobu.',
      kicker: 'Pádlové dosky so súkromnou značkou',
      serviceType: 'Výroba SUP so súkromnou značkou',
      answer:
        'Súkromná značka umiestni vašu značku na overené SUP platformy pripravené na výrobu bez nových nástrojov. Zvoľte základný model, použite svoje logo, farby, balenie a príslušenstvo a objednávajte od 90–100+ ks na rolu 150 m (objem). Je to najrýchlejšia a najmenej riziková cesta k uvedeniu na trh; vzorky trvajú 7–12 dní a výroba 25–35 dní po PO.',
      h1: 'Podpora výroby SUP so súkromnou značkou pre vašu značku',
      intro: [
        'Výroba so súkromnou značkou vám umožňuje uviesť na trh líniu pádlových dosiek pod vlastnou značkou bez investícií do nástrojov alebo továrne. Vaše logo, farby a balenie idú na platformy s overenou kvalitou a množstvá rastú s dopytom.',
        'Pokrývame produktovú stranu, aby ste sa vy mohli sústrediť na značku: dizajn, balenie a správu opätovných objednávok preberáme my.',
      ],
      scenario: {
        title: 'Máte značku — a potrebujete pod ňou produkt',
        body: 'Identita značky bez zásob. Chcete predajnú líniu pádlových dosiek nesúcu vaše meno, v množstve zodpovedajúcom vašej fáze — od prvej validačnej šarže po opakované flotily.',
      },
      pairs: [
        {
          problem: 'Branding len na samolepke — produkt stále vyzerá genericky.',
          solution: 'Plná integrácia značky: grafika dosky, logo, rozloženie EVA podložky, pádlo, pumpa, taška a balenie so značkou.',
        },
        {
          problem: 'Prvé objednávky vás nútia kupovať stovky kusov, ktoré možno nepredáte.',
          solution: 'Začnite pilotnou šaržou 20–50 ks na štandardnej platforme a potom prejdite na štandardnú objemovú sériu od 90–100+ ks — overte trh pred veľkými šaržami.',
        },
        {
          problem: 'Rozvoj dizajnu a balenia sa zdá nedosiahnuteľný.',
          solution: 'Náš dizajnérsky tím premení vaše značkové podklady na grafiku dosky a balenia pripravenú na výrobu.',
        },
        {
          problem: 'Opätovné objednávky kolíšu v kvalite alebo dostupnosti.',
          solution: 'Nástroje a dizajny zostávajú vaše a opätovné objednávky prebiehajú na tých istých overených platformách pri konzistentnej kvalite.',
        },
      ],
      steps: [
        { title: 'Zdieľajte svoju značku', body: 'Pošlite svoje logo, farby a prípadné existujúce značkové podklady.' },
        { title: 'Vývoj grafiky', body: 'Navrhujeme grafiku dosky, rozloženie EVA a balenie okolo vašej značky.' },
        { title: 'Schváľte vzorku', body: 'Fyzická vzorka potvrdí farby, povrchovú úpravu a balenie.' },
        { title: 'Výroba a dodanie', body: 'Výroba prebieha do vášho množstva, s QC a exportom riešenými od začiatku do konca.' },
      ],
      caseStudy: {
        title: 'Nová značka, prvá výrobná objednávka',
        body: 'Športový maloobchodník uviedol na trh vlastnú líniu pádlových dosiek len z loga. Vyvinuli sme kompletnú grafiku dosky a balenia, vyrobili prvú sériu 50 ks na testovanie trhu a potom prešli na plnú výrobnú objednávku v rámci jednej sezóny.',
        tags: ['Rozvoj značky', 'Dizajn balenia', 'Škálovaná výroba'],
      },
      faqs: [
        {
          q: 'Čo je výroba SUP so súkromnou značkou?',
          a: 'Výroba SUP so súkromnou značkou umožňuje firmám predávať produkty SUP pod vlastnou značkou s prispôsobenými špecifikáciami a výrobnou podporou.',
        },
        {
          q: 'Môžu existujúce značky vyvíjať nové produkty SUP?',
          a: 'Áno. iSupfactory podporuje značky, ktoré sa chcú rozšíriť do produktov SUP — výber produktu, úprava špecifikácií, vlastná grafika a výroba.',
        },
        {
          q: 'Čo zahŕňa program SUP so súkromnou značkou?',
          a: 'Vaša značka na samotnej doske — grafika, logo, EVA podložka — plus prípadné pádlo, pumpa, batoh a balenie so značkou: kompletný predajný produkt pod vaším menom.',
        },
        {
          q: 'Môže sa dizajn medzi objednávkami zmeniť?',
          a: 'Áno. Keď sú značkové podklady pripravené na výrobu, opätovné objednávky môžu kedykoľvek obnoviť grafiku, farby alebo balenie.',
        },
        {
          q: 'Máme len logo. Môžete nám aj tak pomôcť?',
          a: 'Áno. Náš dizajnérsky tím vyvíja kompletnú grafiku dosky a balenia z vášho loga a farieb značky.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Prediskutujte svoj projekt súkromnej značky',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Pádlové dosky pre rezorty',
      metaTitle: 'Vlastné vybavenie SUP pre rezorty | Dosky so značkou',
      metaDescription:
        'Vytvorte prispôsobené vybavenie SUP pre rezorty a hotely s doskami so značkou, príslušenstvom a výrobnou podporou od iSupfactory.',
      kicker: 'Pádlové dosky pre rezorty',
      serviceType: 'Vybavenie SUP pre rezorty a hotely',
      answer:
        'Dodávame nafukovacie SUP so značkou pre rezorty a hotely, vytvorené na každodenné používanie hosťami: drop-stitch konštrukcia na vysoký tlak, zosilnené švy a stupňovité MOQ od 20–50 pilotných kusov až po 90–100+ pri nasadení flotíl. Dosky nesú vaše logo a farby a radiíme so skladovaním, údržbou a harmonogramom opätovných objednávok.',
      h1: 'Riešenia vlastného vybavenia SUP pre rezorty a hotely',
      intro: [
        'Flotily pádlových dosiek v rezortoch musia zvládnuť každodenné používanie hosťami, dať sa medzi sezónami ľahko skladovať a niesť vašu značku. Staviame odolné, hosťom prispôsobené dosky vo vašich farbách a štruktúrujeme program flotily okolo vašej prevádzky.',
        'Množstvá odporúčame na základe vzorcov používania, nie odhadov — a programy opätovných objednávok udržiavajú flotilu čerstvú sezónu po sezóne.',
      ],
      scenario: {
        title: 'Prevádzkujete vodné aktivity pre hostí',
        body: 'Hostia očakávajú zapamätateľný zážitok na vode a vybavenie reprezentuje vaše zariadenie. Potrebujete dosky dostatočne odolné na každodenný prenájom, ľahko skladovateľné a opatrené značkou ladiacou s rezortom.',
      },
      pairs: [
        {
          problem: 'Hosťovské flotily sa pri každodennom prenájme rýchlo opotrebúvajú.',
          solution: 'Prenájmová konštrukcia so zosilnenými bočnicami a materiálmi odolnými voči UV, vytvorená na opakované použitie.',
        },
        {
          problem: 'Skladovací priestor je mimo sezóny obmedzený.',
          solution: 'Nafukovacie možnosti vhodné na skladovanie, ktoré sa po skončení sezóny zmestia do skrine.',
        },
        {
          problem: 'Vybavenie vyzerá genericky, nie ako vaše zariadenie.',
          solution: 'Grafika na celej doske, logá a EVA branding vo farbách vášho rezortu — vrátane príslušenstva so značkou.',
        },
        {
          problem: 'Nahradzovanie a obnova flotily je nekoordinovaná.',
          solution: 'Program opätovných objednávok flotily s konzistentnou kvalitou, podporou náhradných dielov a férovým usmernením o množstvách.',
        },
      ],
      steps: [
        { title: 'Opíšte svoju prevádzku', body: 'Počet hostí, brehová línia, skladovanie a dĺžka sezóny.' },
        { title: 'Získajte plán flotily', body: 'Odporúčame typy dosiek a množstvá na základe vzorcov používania.' },
        { title: 'Schválenie vzorky so značkou', body: 'Vaše farby a logo potvrdené na fyzickej doske.' },
        { title: 'Prevezmite a udržiavajte', body: 'Dodanie, náhradné diely a program opätovných objednávok pre budúce sezóny.' },
      ],
      caseStudy: {
        title: 'Hosťovská flotila pobrežného rezortu',
        body: 'Pobrežný rezort vybavil svoj plážový program 40 nafukovacími doskami so značkou vo farbách rezortu, vrátane pádel a púmp so značkou. Dosky sa mimo sezóny skladujú v jednej skrini a flotila bola po druhej sezóne obnovená pri konzistentnej kvalite.',
        tags: ['Hosťovská flotila so značkou', 'Skladovanie nafukovacích dosiek', 'Sezónna obnova'],
      },
      faqs: [
        {
          q: 'Môžu rezorty prispôsobiť vybavenie SUP svojím logom?',
          a: 'Áno. Rezorty môžu prispôsobiť grafiku, farby a príslušenstvo podľa požiadaviek projektu — branding celej dosky vo farbách vášho zariadenia.',
        },
        {
          q: 'Môžete dodať viac kusov SUP pre prevádzku rezortu?',
          a: 'Áno. Výrobné riešenia možno vyvinúť na základe požiadaviek flotily, od úvodnej flotily po programy sezónnej obnovy.',
        },
        {
          q: 'Koľko dosiek potrebuje rezort?',
          a: 'Väčšina rezortov začína s 20–50 doskami a škáluje podľa dopytu. Množstvá odporúčame na základe počtu vašich hostí a brehovej línie, nie odhadov.',
        },
        {
          q: 'Sú nafukovacie dosky vhodné na použitie v rezortoch?',
          a: 'Áno. Moderné nafukovacie dosky SUP sú mimoriadne odolné a oveľa ľahšie sa skladujú a prepravujú — obľúbená voľba pre rezorty s obmedzeným skladovacím priestorom.',
        },
        {
          q: 'Môže flotila niesť naše logo a farby?',
          a: 'Áno — grafika na celej doske, tlač loga, EVA branding a príslušenstvo so značkou sú všetko súčasťou programu pre rezorty.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Vyžiadajte si riešenie SUP pre rezorty',
    },
    {
      slug: 'club-sup',
      navLabel: 'Vlastné SUP dosky pre tímy',
      metaTitle: 'Vlastné vybavenie SUP pre kluby a tímy',
      metaDescription:
        'iSupfactory poskytuje prispôsobené riešenia vybavenia SUP pre kluby, tímy a eventy vrátane grafiky, špecifikácií a výrobnej podpory.',
      kicker: 'Vlastné SUP dosky pre tímy',
      serviceType: 'Vybavenie SUP pre kluby a tímy',
      answer:
        'Kluby a tímy získavajú odolné, konzistentné flotily vo svojich farbách: umiestnenie loga, vlastné dĺžky pádel a sady príslušenstva na jednej štandardizovanej špecifikácii dosky, takže opravy a náhradné diely zostávajú jednoduché naprieč opätovnými objednávkami. MOQ začína od 90–100+ ks (objem); na prvé overenie špecifikácie sú k dispozícii pilotné série od 20–50 ks.',
      h1: 'Vlastné vybavenie SUP pre kluby a tímy',
      intro: [
        'Pádlové kluby potrebujú dosky, ktoré zvládnu každodenné tréningy, vyzerajú ako tím a zostávajú konzistentné naprieč opätovnými objednávkami. Vyrábame vlastné tímové dosky s názvom a farbami vášho klubu za flotilové ceny.',
        'Klubové programy zahŕňajú aj praktickú stránku: náhradné diely, usmernenie k opravám a podporu opätovných objednávok pri rovnakej kvalite.',
      ],
      scenario: {
        title: 'Váš klub prevádzkuje tréningy a tímové aktivity',
        body: 'Dosky členovia denne používajú a reprezentujú klub na eventoch a regatách. Chcete odolné tímové vybavenie s klubovým brandingom, a pritom sami neriadite vzťahy s továrnou.',
      },
      pairs: [
        {
          problem: 'Tréningové dosky sú vystavené náročnému opakovanému používaniu.',
          solution: 'Zosilnená konštrukcia vytvorená na každodenné profesionálne používanie, s usmernením k opravám a podporou náhradných dielov.',
        },
        {
          problem: 'Flotily pôsobia nejednotne a bez značky.',
          solution: 'Názov klubu, farby a logo vytlačené na každej doske pre jednotnú tímovú flotilu.',
        },
        {
          problem: 'Rozširovanie flotily znamená hľadanie zodpovedajúcich skladových kusov.',
          solution: 'Opätovné objednávky prebiehajú na tých istých overených platformách, takže nové dosky ladia s existujúcimi.',
        },
        {
          problem: 'Rozpočty flotíl sú napäté.',
          solution: 'Flotilové ceny a určený kontakt pre opätovné objednávky, diely a otázky údržby.',
        },
      ],
      steps: [
        { title: 'Povedzte nám o klube', body: 'Počet členov, typy tréningov a súčasné vybavenie.' },
        { title: 'Vyberte typy dosiek', body: 'Tréningové, začiatočnícke a tímové tvary zladené s vašim programom.' },
        { title: 'Pridajte klubový branding', body: 'Vaše meno, farby a logo na doskách a príslušenstve.' },
        { title: 'Objednajte a rastite', body: 'Dodávky flotily, náhradné diely a konzistentné opätovné objednávky.' },
      ],
      caseStudy: {
        title: 'Obnova flotily klubu',
        body: 'Pádlový klub si zmenil značku a obnovil flotilu 25 tréningovými doskami so značkou a náhradnými dielmi. Členovia trénujú na jednotnom vybavení a klub rozšíril flotilu v nasledujúcej sezóne identickou opätovnou objednávkou.',
        tags: ['Klubový branding', 'Obnova flotily', 'Podpora dielov'],
      },
      faqs: [
        {
          q: 'Môžu SUP kluby prispôsobiť tímové dosky?',
          a: 'Áno. Kluby môžu prispôsobiť grafiku, farby a konfigurácie produktov — názov klubu, farby a logo na každej doske.',
        },
        {
          q: 'Môžete podporiť výrobu SUP viazanú na eventy?',
          a: 'Áno. Plánovanie výroby možno vyvinúť podľa požiadaviek eventu, vrátane dosiek a príslušenstva v edícii eventu.',
        },
        {
          q: 'Ktoré dosky sú najlepšie na klubový tréning?',
          a: 'Stabilné, odolné dosky prispôsobené úrovni vašich členov — široké začiatočnícke tvary na výuku, touring tvary na tréning na dlhé vzdialenosti.',
        },
        {
          q: 'Ponúkate flotilové ceny pre kluby?',
          a: 'Áno — objemové ceny sa vzťahujú na klubové flotily, s určeným kontaktom pre opätovné objednávky, diely a otázky údržby.',
        },
        {
          q: 'Môžu sa poškodené dosky opraviť alebo vymeniť?',
          a: 'Poskytujeme náhradné diely, usmernenie k opravám a podporu opätovných objednávok, aby flotila zostala konzistentná.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Prediskutujte svoj klubový projekt SUP',
    },
    {
      slug: 'school-sup',
      navLabel: 'Školský program pádlových dosiek',
      metaTitle: 'Školské vybavenie SUP | Vlastné pádlové dosky pre vzdelávanie',
      metaDescription:
        'Poskytnite bezpečné a spoľahlivé riešenia vybavenia SUP pre školy, tábory a organizácie s prispôsobenou výrobnou podporou od iSupfactory.',
      kicker: 'Školský program pádlových dosiek',
      serviceType: 'Vybavenie SUP pre školy a programy',
      answer:
        'Pre školy a vzdelávacie programy dodávame stabilné dosky vhodné pre začiatočníkov s vytlačeným bezpečnostným usmernením, polstrovanými pádlami a ochranným príslušenstvom, dimenzované podľa počtu vašich tried a skladovacích možností. Štandardná objemová šarža je 90–100+ ks na rolu 150 m s pilotnými sériami od 20–50 ks; lehoty podporujú školský obstarávací cyklus.',
      h1: 'Bezpečné a spoľahlivé riešenia SUP pre školy a programy',
      intro: [
        'Školy prevádzkujú pádlové športy inak: veľké triedy, zmiešané úrovne schopností, prísne bezpečnostné požiadavky a vzdelávacie rozpočty. Náš školský program poskytuje stabilné dosky vhodné pre začiatočníkov, možnosti balíkov zodpovedajúce veľkostiam tried a usmernenie z pohľadu inštruktorov.',
        'Hromadné dodávky a podpora opätovných objednávok udržiavajú vybavenie dostupné rok čo rok pre nové ročníky študentov.',
      ],
      scenario: {
        title: 'Učíte študentov pádlovým športom',
        body: 'Triedy sú veľké a úrovne schopností sa rôznia. Potrebujete dosky stabilné a bezpečné pre začiatočníkov, množstvá zodpovedajúce veľkostiam tried a program vybavenia, ktorý sedí do školského rozpočtu a obstarávacieho cyklu.',
      },
      pairs: [
        {
          problem: 'Študenti potrebujú na vode maximálnu stabilitu.',
          solution: 'Široké začiatočnícke dosky s vysokým objemom a viacmiestne dosky navrhnuté tak, aby odpúšťali chyby začiatočníkom.',
        },
        {
          problem: 'Veľkosti tried vyžadujú konzistentné vybavenie vo veľkom meradle.',
          solution: 'Programové hromadné ceny pre množstvá tried, s rovnakou kvalitou na každej doske.',
        },
        {
          problem: 'Inštruktori zabezpečujú bezpečnosť s obmedzenou pomocou.',
          solution: 'Dosky prichádzajú s jasným návodom na používanie a my radiíme s množstvami a rozložením pre vašu vodnú plochu.',
        },
        {
          problem: 'Vybavenie musí prežiť viacero ročníkov študentov.',
          solution: 'Zosilnená konštrukcia plus náhradné diely a podpora opätovných objednávok pre dlhý život programu.',
        },
      ],
      steps: [
        { title: 'Zdieľajte svoj program', body: 'Veľkosti tried, vodná plocha, zostava inštruktorov a cyklus rozpočtu.' },
        { title: 'Zostavte balík', body: 'Typy dosiek a množstvá zladené s výukou, nie s odhadmi.' },
        { title: 'Schváľte vzorku', body: 'Overte stabilitu, konštrukciu a povrchovú úpravu na fyzickej doske.' },
        { title: 'Dodajte a obnovujte', body: 'Hromadné dodávky, náhradné diely a opätovné objednávky pre nové ročníky.' },
      ],
      caseStudy: {
        title: 'Školský program vodných športov',
        body: 'Škola spustila voliteľný predmet pádlových športov so začiatočníckou flotilou 15 dosiek a viacmiestnymi doskami na prvé hodiny. Inštruktori hlásili rýchlejší pokrok v prvej lekcii na stabilných platformách a program obnovil vybavenie zodpovedajúcou opätovnou objednávkou v nasledujúcom roku.',
        tags: ['Začiatočnícka flotila', 'Spustenie programu', 'Obnovovacie objednávky'],
      },
      faqs: [
        {
          q: 'Aké vybavenie SUP je vhodné pre školy?',
          a: 'Výber vybavenia SUP závisí od veku používateľov, prostredia používania a požiadaviek programu — široké, stabilné dosky sú štandardnou voľbou na výuku.',
        },
        {
          q: 'Môžu školy prispôsobiť vybavenie SUP?',
          a: 'Áno. Školy môžu prispôsobiť grafiku, farby a balíky vybavenia podľa svojho programu.',
        },
        {
          q: 'Ktoré dosky sú najlepšie na školské hodiny SUP?',
          a: 'Široké, stabilné začiatočnícke dosky a viacmiestne dosky sú ideálne — ich objem odpúšťa chyby začiatočníkom a drží ich stabilné pod viacerými jazdcami.',
        },
        {
          q: 'Môžu množstvá zodpovedať veľkostiam našich tried?',
          a: 'Áno — programové ceny sa stavajú okolo množstiev tried a čísla odporúčame na základe vašej vodnej plochy a rotácie.',
        },
        {
          q: 'Pracujete s časovými rámami školského obstarávania?',
          a: 'Áno. Lehoty vzoriek a výroby plánujeme okolo školských rozpočtových a sezónnych cyklov.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Prediskutujte svoj školský program SUP',
    },
  ],
  bg: [
    {
      slug: 'custom-sup',
      navLabel: 'Производство на персонализирани SUP',
      metaTitle: 'Разработка на персонализирани SUP | Персонализирани решения за дъски за гребане',
      metaDescription:
        'Разработвайте персонализирани SUP продукти с iSupfactory. Подкрепяме продуктови изисквания, персонализация, прототипи и производство за компании и организации.',
      kicker: 'Производител на персонализирани SUP',
      serviceType: 'Разработка на персонализирани SUP продукти',
      answer:
        'Разработваме персонализирани надуваеми SUP, твърди дъски и аксесоари според вашето изискване — форма, графики, материали и опаковка — чрез инженеринг, образци и производство. Персонализираните проекти започват от 90–100+ бр. на ролка от 150 m (обем); образците се изпращат за 7–12 дни, а производството отнема 25–35 дни след потвърдени PO и депозит.',
      h1: 'Персонализирани SUP продукти, изградени около вашите изисквания',
      intro: [
        'Нуждаете се от дъски за гребане, произведени по ваша спецификация — форма, графики, материали, опаковка — без сами да управлявате завод. Ние сме производственият партньор, който поема вашето изискване и връща готов за доставка продукт.',
        'Всеки проект се води от определен специалист, който управлява дизайна, образците, производството и доставката, така че винаги да знаете на какъв етап е вашата поръчка.',
      ],
      scenario: {
        title: 'Нуждаете се от дъски, произведени по ваша спецификация',
        body: 'Продуктово изискване — не избор от каталог. Вашите предпочитания за форма, вашите графики, вашето ниво на качество, вашата опаковка. Проектираме, изработваме образци и произвеждаме върху доказани платформи, с гъвкавост още от първата малка серия.',
      },
      pairs: [
        {
          problem: 'Заводските каталози предлагат само складови дизайни, които не можете да промените.',
          solution: 'Произвеждаме персонализирани дъски с ваши форми, графики и спецификации — от първия образец до пълните производствени серии.',
        },
        {
          problem: 'Високите минимални количества ви обвързват със стоки, преди пазарът да е валидиран.',
          solution: 'Персонализираното серийно производство започва от 90–100+ бр. на дизайн, а пилотните серии върху съществуващи платформи — от 20–50 бр., така че първите серии остават малки, а цената на брой — честна.',
        },
        {
          problem: 'Нямате дизайнерски или инженерен екип на ваша страна.',
          solution: 'Нашият вътрешен дизайнерски и инженерен екип превръща идея, скица или референтна дъска в чертежи, готови за производство.',
        },
        {
          problem: 'Непознато качество на завода и бавна комуникация.',
          solution: 'Проектен специалист носи отговорност за образците, QC етапите и сроковете за доставка от начало до край — една контактна точка, ясни обновления.',
        },
      ],
      steps: [
        { title: 'Изпратете вашия проект', body: 'Кажете ни вашите изисквания или споделете скици и референтни изображения.' },
        { title: 'Дизайн и образец', body: 'Разработваме чертежи и изпращаме физически образец в рамките на 7–12 дни.' },
        { title: 'Одобрение и производство', body: 'След вашето одобрение производството продължава 25–35 дни с QC на няколко контролни точки.' },
        { title: 'Доставка и повторна поръчка', body: 'Глобален експорт с професионално опаковане, плюс поддръжка на повторни поръчки при последователно качество.' },
      ],
      caseStudy: {
        title: 'Разширение на продуктова линия на марка за открито',
        body: 'Марка за оборудване за открито навлезе в гребните спортове с брандирана touring дъска. Разработихме дъската от груба скица, постигнахме одобрение на образеца за 15 дни и произведохме първата производствена серия за 25–35 дни.',
        tags: ['Разработка на дъска', 'Брандирана графика', 'Първа производствена серия'],
      },
      faqs: [
        {
          q: 'Можете ли да разработите SUP продукт от моята идея?',
          a: 'Да. Помагаме да оцените вашите изисквания и да разработим решение, готово за производство — от концепция и чертежи до физически образец.',
        },
        {
          q: 'Мога ли да персонализирам графиките и цветовете на SUP?',
          a: 'Да. Персонализирани графики, цветове и елементи на брандиране могат да бъдат разработени според изискванията на проекта.',
        },
        {
          q: 'Каква е минималната поръчка за производство на персонализирани SUP?',
          a: 'Персонализираното серийно производство започва от 90–100+ бр. на дизайн, с пилотни серии от 20–50 бр. върху съществуващи платформи. По-големите количества отключват по-добра цена на брой, а повторните поръчки запазват вашите инструменти и дизайни.',
        },
        {
          q: 'Какво може да се персонализира на една дъска?',
          a: 'Форма и размери, конструкция и материали, графики и лого, подредба на EVA подложката, аксесоари (гребло, помпа, торба) и опаковка.',
        },
        {
          q: 'Предоставяте ли образци преди производството?',
          a: 'Да — физически образец се изработва и одобрява преди всяка производствена серия. Срокът за образец обикновено е 7–12 дни.',
        },
        {
          q: 'Можете ли да работите само с моите маркови материали, без пълен дизайнерски екип?',
          a: 'Да. Нашият дизайнерски екип разработва графика, готова за производство, от вашето лого, маркови цветове или груба концепция.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Обсъдете вашия персонализиран SUP проект',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Дъски за гребане под частна марка',
      metaTitle: 'Производство на SUP под частна марка | Персонализирано SUP производство',
      metaDescription:
        'iSupfactory предоставя на съществуващите марки поддръжка за производство на SUP под частна марка и помага да се разработват персонализирани SUP продукти — от спецификации до производство.',
      kicker: 'Дъски за гребане под частна марка',
      serviceType: 'Производство на SUP под частна марка',
      answer:
        'Частната марка поставя вашата марка върху доказани, готови за производство SUP платформи без нови инструменти. Изберете базов модел, приложете вашето лого, цветове, опаковка и аксесоари и поръчайте от 90–100+ бр. на ролка от 150 m (обем). Това е най-бързият и най-малко рисков път към пазара; образците са готови за 7–12 дни, а производството — 25–35 дни след PO.',
      h1: 'Поддръжка за производство на SUP под частна марка за вашата марка',
      intro: [
        'Производството под частна марка ви позволява да стартирате линия от дъски за гребане под собствена марка, без инвестиции в инструменти или завод. Вашето лого, цветове и опаковка отиват върху платформи с проверено качество, с количества, които растат заедно с търсенето.',
        'Ние поемаме продуктовата страна, за да се фокусирате върху марката: дизайнът, опаковката и управлението на повторните поръчки се обработват от нас.',
      ],
      scenario: {
        title: 'Имате марка — и се нуждаете от продукт под нея',
        body: 'Маркова идентичност без стоки. Искате продаваема линия от дъски за гребане, носеща вашето име, в количество, съответстващо на вашия етап — от първа партида за валидиране до повторни флотилии.',
      },
      pairs: [
        {
          problem: 'Брандиране само върху стикер — продуктът продължава да изглежда генеричен.',
          solution: 'Пълна интеграция на марката: графика на дъската, лого, подредба на EVA подложката, брандирани гребло, помпа, торба и опаковка.',
        },
        {
          problem: 'Първите поръчки ви карат да купувате стотици бройки, които може да не продадете.',
          solution: 'Започнете с пилотна партида от 20–50 бр. върху стандартна платформа, след което мащабирайте към стандартна серийна поръчка от 90–100+ бр. — валидирайте пазара преди големите партии.',
        },
        {
          problem: 'Разработката на дизайн и опаковка изглежда недостижима.',
          solution: 'Нашият дизайнерски екип превръща вашите маркови материали в графика на дъската и опаковката, готова за производство.',
        },
        {
          problem: 'Повторните поръчки се колебаят в качество или наличност.',
          solution: 'Инструментите и дизайните остават ваши, а повторните поръчки се изпълняват на същите проверени платформи при последователно качество.',
        },
      ],
      steps: [
        { title: 'Споделете вашата марка', body: 'Изпратете вашето лого, цветове и всички съществуващи маркови материали.' },
        { title: 'Разработка на графика', body: 'Проектираме графиката на дъската, подредбата на EVA и опаковката около вашата марка.' },
        { title: 'Одобрете образеца', body: 'Физически образец потвърждава цветовете, довършката и опаковката.' },
        { title: 'Производство и доставка', body: 'Производството се изпълнява до вашето количество, с QC и експорт, обработени от начало до край.' },
      ],
      caseStudy: {
        title: 'Нова марка, първа производствена поръчка',
        body: 'Спортен търговец на дребно стартира собствена линия дъски за гребане само от лого. Разработихме цялата графика на дъската и опаковката, произведохме първа серия от 50 бр. за пазарно тестване и след това мащабирахме до пълна производствена поръчка в рамките на един сезон.',
        tags: ['Разработка на марка', 'Дизайн на опаковка', 'Мащабирано производство'],
      },
      faqs: [
        {
          q: 'Какво е производството на SUP под частна марка?',
          a: 'Производството на SUP под частна марка позволява на компаниите да продават SUP продукти под собствена марка с персонализирани спецификации и производствена поддръжка.',
        },
        {
          q: 'Могат ли съществуващите марки да разработват нови SUP продукти?',
          a: 'Да. iSupfactory подкрепя марки, които искат да се разширят към SUP продукти — избор на продукт, коригиране на спецификации, персонализирани графики и производство.',
        },
        {
          q: 'Какво включва програмата за SUP под частна марка?',
          a: 'Вашата марка върху самата дъска — графики, лого, EVA подложка — плюс по избор брандирани гребло, помпа, раница и опаковка: пълен продаваем продукт под вашето име.',
        },
        {
          q: 'Може ли дизайнът да се променя между поръчките?',
          a: 'Да. След като марковите материали са готови за производство, повторните поръчки могат да обновят графики, цветове или опаковка по всяко време.',
        },
        {
          q: 'Имаме само лого. Можете ли пак да помогнете?',
          a: 'Да. Нашият дизайнерски екип разработва цялата графика на дъската и опаковката от вашето лого и маркови цветове.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Обсъдете вашия проект за частна марка',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Дъски за гребане за курорти',
      metaTitle: 'Персонализирано SUP оборудване за курорти | Брандирани дъски',
      metaDescription:
        'Създайте персонализирано SUP оборудване за курорти и хотели с брандирани дъски, аксесоари и производствена поддръжка от iSupfactory.',
      kicker: 'Дъски за гребане за курорти',
      serviceType: 'SUP оборудване за курорти и хотели',
      answer:
        'Доставяме брандирани надуваеми SUP за курорти и хотели, изградени за ежедневна употреба от гости: drop-stitch конструкция за високо налягане, подсилени шевове и степенувани MOQ от 20–50 пилотни броя до 90–100+ за разгръщане на флотилии. Дъските носят вашето лого и цветове, а ние съветваме за съхранение, поддръжка и графици за повторни поръчки.',
      h1: 'Решения с персонализирано SUP оборудване за курорти и хотели',
      intro: [
        'Флотилиите от дъски за гребане в курортите трябва да издържат на ежедневна употреба от гости, да се съхраняват лесно между сезоните и да носят вашата марка. Изграждаме издръжливи, удобни за гостите дъски във вашите цветове и структурираме програмата за флотилията около вашата операция.',
        'Количествата се препоръчват въз основа на модели на употреба, не на предположения — а програмите за повторни поръчки поддържат флотилията свежа сезон след сезон.',
      ],
      scenario: {
        title: 'Управлявате водни активности за гости',
        body: 'Гостите очакват запомнящо се изживяване на водата, а оборудването представя вашия обект. Нуждаете се от дъски, достатъчно издръжливи за ежедневно наемане, лесни за съхранение и брандирани в съответствие с курорта.',
      },
      pairs: [
        {
          problem: 'Флотилиите за гости се износват бързо при ежедневно наемане.',
          solution: 'Конструкция за наемане с подсилени страни и UV-устойчиви материали, създадена за многократни сесии.',
        },
        {
          problem: 'Пространството за съхранение е ограничено извън сезона.',
          solution: 'Надуваеми варианти, удобни за съхранение, които се прибират в килер, когато сезонът свърши.',
        },
        {
          problem: 'Оборудването изглежда генерично, а не като вашия обект.',
          solution: 'Графика по цялата дъска, лого и EVA брандиране в цветовете на вашия курорт — включително брандирани аксесоари.',
        },
        {
          problem: 'Подмяната и обновяването на флотилията е некоординирано.',
          solution: 'Програма за повторни поръчки на флотилията с последователно качество, поддръжка на резервни части и честни насоки за количества.',
        },
      ],
      steps: [
        { title: 'Опишете вашата операция', body: 'Брой гости, крайбрежна линия, съхранение и дължина на сезона.' },
        { title: 'Получете план за флотилията', body: 'Препоръчваме типове дъски и количества въз основа на модели на употреба.' },
        { title: 'Одобрете брандирания образец', body: 'Вашите цветове и лого, потвърдени върху физическа дъска.' },
        { title: 'Приемете и поддържайте', body: 'Доставка, резервни части и програма за повторни поръчки за бъдещи сезони.' },
      ],
      caseStudy: {
        title: 'Флотилия за гости на крайбрежен курорт',
        body: 'Крайбрежен курорт обзаведе плажната си програма с 40 брандирани надуваеми дъски в цветовете на курорта, включително брандирани гребла и помпи. Дъските се съхраняват в един килер извън сезона, а флотилията беше обновена след втория сезон при последователно качество.',
        tags: ['Брандирана флотилия за гости', 'Съхранение на надуваеми дъски', 'Сезонно обновяване'],
      },
      faqs: [
        {
          q: 'Могат ли курортите да персонализират SUP оборудването със своето лого?',
          a: 'Да. Курортите могат да персонализират графики, цветове и аксесоари според изискванията на проекта — брандиране по цялата дъска в цветовете на вашия обект.',
        },
        {
          q: 'Можете ли да доставите множество SUP бройки за курортни операции?',
          a: 'Да. Производствени решения могат да бъдат разработени въз основа на изискванията на флотилията — от начална флотилия до програми за сезонно обновяване.',
        },
        {
          q: 'Колко дъски са нужни на един курорт?',
          a: 'Повечето курорти започват с 20–50 дъски и мащабират според търсенето. Препоръчваме количества въз основа на вашия брой гости и крайбрежна линия, а не на предположения.',
        },
        {
          q: 'Подходящи ли са надуваемите дъски за употреба в курорти?',
          a: 'Да. Съвременните надуваеми SUP дъски са изключително издръжливи и много по-лесни за съхранение и транспорт — популярният избор за курорти с ограничено пространство.',
        },
        {
          q: 'Може ли флотилията да носи нашето лого и цветове?',
          a: 'Да — графиката по цялата дъска, печат на лого, EVA брандиране и брандирани аксесоари са част от програмата за курорти.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Поискайте решение за курортно SUP',
    },
    {
      slug: 'club-sup',
      navLabel: 'Персонализирани SUP отборни дъски',
      metaTitle: 'Персонализирано SUP оборудване за клубове и отбори',
      metaDescription:
        'iSupfactory предоставя персонализирани решения за SUP оборудване за клубове, отбори и събития, включително графики, спецификации и производствена поддръжка.',
      kicker: 'Персонализирани SUP отборни дъски',
      serviceType: 'SUP оборудване за клубове и отбори',
      answer:
        'Клубовете и отборите получават издръжливи, последователни флотилии в своите цветове: разположение на лого, персонализирани дължини на греблата и пакети аксесоари върху една стандартизирана спецификация на дъската, така че ремонтите и резервните части да останат прости при повторни поръчки. MOQ започва от 90–100+ бр. (обем); налични са пилотни серии от 20–50 бр. за първо валидиране на спецификацията.',
      h1: 'Персонализирано SUP оборудване за клубове и отбори',
      intro: [
        'Клубовете по гребане се нуждаят от дъски, които издържат на ежедневни тренировки, изглеждат като отбора и остават последователни при повторни поръчки. Произвеждаме персонализирани отборни дъски с името и цветовете на вашия клуб, при приятни за флотилията цени.',
        'Клубните програми включват и практичната страна: резервни части, насоки за ремонт и поддръжка на повторни поръчки при същото качество.',
      ],
      scenario: {
        title: 'Вашият клуб провежда тренировки и отборни сесии',
        body: 'Дъските се използват ежедневно от членовете и представят клуба на събития и регати. Искате издръжливо отборно оборудване с клубно брандиране, без сами да управлявате връзките с завода.',
      },
      pairs: [
        {
          problem: 'Тренировъчните дъски понасят интензивна многократна употреба.',
          solution: 'Подсилена конструкция, създадена за ежедневна професионална употреба, с насоки за ремонт и поддръжка на резервни части.',
        },
        {
          problem: 'Флотилиите изглеждат несъответстващи и небрандирани.',
          solution: 'Име на клуба, цветове и лого, отпечатани на всяка дъска, за единна отборна флотилия.',
        },
        {
          problem: 'Разрастването на флотилията означава търсене на съответстващи складови дъски.',
          solution: 'Повторните поръчки се изпълняват на същите проверени платформи, така че новите дъски съответстват на съществуващите.',
        },
        {
          problem: 'Бюджетите за флотилии са ограничени.',
          solution: 'Цени за флотилии и определен контакт за повторни поръчки, части и въпроси по поддръжката.',
        },
      ],
      steps: [
        { title: 'Разкажете ни за клуба', body: 'Брой членове, типове сесии и текущо оборудване.' },
        { title: 'Изберете типове дъски', body: 'Тренировъчни, за начинаещи и отборни форми, съобразени с вашата програма.' },
        { title: 'Добавете клубно брандиране', body: 'Вашето име, цветове и лого върху дъските и аксесоарите.' },
        { title: 'Поръчайте и растете', body: 'Доставка за флотилията, резервни части и последователни повторни поръчки.' },
      ],
      caseStudy: {
        title: 'Обновяване на клубна флотилия',
        body: 'Клуб по гребане смени брандирането си и обнови флотилията си с 25 брандирани тренировъчни дъски и резервни части. Членовете тренират на еднакво оборудване, а клубът разшири флотилията през следващия сезон с идентична повторна поръчка.',
        tags: ['Клубно брандиране', 'Обновяване на флотилия', 'Поддръжка на части'],
      },
      faqs: [
        {
          q: 'Могат ли SUP клубовете да персонализират отборните дъски?',
          a: 'Да. Клубовете могат да персонализират графики, цветове и продуктови конфигурации — име на клуба, цветове и лого на всяка дъска.',
        },
        {
          q: 'Можете ли да подкрепите SUP производство, обвързано със събития?',
          a: 'Да. Производственото планиране може да бъде разработено според изискванията на събитието, включително дъски и аксесоари в издание за събитието.',
        },
        {
          q: 'Кои дъски са най-подходящи за клубни тренировки?',
          a: 'Стабилни, издръжливи дъски, съобразени с нивото на вашите членове — широки форми за начинаещи за уроци, touring форми за тренировки на дълги разстояния.',
        },
        {
          q: 'Предлагате ли цени за флотилии за клубове?',
          a: 'Да — обемното ценообразуване се прилага за клубни флотилии, с определен контакт за повторни поръчки, части и въпроси по поддръжката.',
        },
        {
          q: 'Могат ли повредените дъски да се ремонтират или заменят?',
          a: 'Осигуряваме резервни части, насоки за ремонт и поддръжка на повторни поръчки, за да остане флотилията последователна.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Обсъдете вашия клубен SUP проект',
    },
    {
      slug: 'school-sup',
      navLabel: 'Училищна програма за дъски за гребане',
      metaTitle: 'Училищно SUP оборудване | Персонализирани дъски за гребане за образование',
      metaDescription:
        'Осигурете безопасни и надеждни решения за SUP оборудване за училища, лагери и организации с персонализирана производствена поддръжка от iSupfactory.',
      kicker: 'Училищна програма за дъски за гребане',
      serviceType: 'SUP оборудване за училища и програми',
      answer:
        'За училища и образователни програми доставяме стабилни дъски, подходящи за начинаещи, с отпечатани насоки за безопасност, меко подплатени гребла и защитни аксесоари, оразмерени според броя на вашите класове и възможностите за съхранение. Стандартната серийна партида е 90–100+ бр. на ролка от 150 m с пилотни серии от 20–50 бр.; сроковете подкрепят училищния цикъл на поръчки.',
      h1: 'Безопасни и надеждни SUP решения за училища и програми',
      intro: [
        'Училищата управляват гребните спортове различно: големи класове, смесени способности, строги изисквания за безопасност и образователни бюджети. Нашата училищна програма осигурява стабилни дъски, подходящи за начинаещи, пакетни варианти, пасващи на размера на класовете, и насоки от гледна точка на инструкторите.',
        'Доставките на едро и поддръжката на повторни поръчки поддържат оборудването налично година след година за новите поколения ученици.',
      ],
      scenario: {
        title: 'Обучавате ученици на гребни спортове',
        body: 'Класовете са големи и нивата на умение варират. Нуждаете се от дъски, стабилни и безопасни за начинаещи, количества, съответстващи на размера на класовете, и програма за оборудване, която се вписва в училищен бюджет и цикъл на поръчки.',
      },
      pairs: [
        {
          problem: 'Учениците се нуждаят от максимална стабилност на водата.',
          solution: 'Широки, с висок обем дъски за начинаещи и дъски за няколко души, проектирани да прощават на начинаещите.',
        },
        {
          problem: 'Размерите на класовете изискват последователно оборудване в мащаб.',
          solution: 'Програмни цени на едро за количества по класове, със същото качество във всяка дъска.',
        },
        {
          problem: 'Инструкторите осигуряват безопасността с ограничена помощ.',
          solution: 'Дъските идват с ясни насоки за употреба, а ние съветваме за количества и разположение за вашата водна площ.',
        },
        {
          problem: 'Оборудването трябва да издържи на няколко поколения ученици.',
          solution: 'Подсилена конструкция плюс резервни части и поддръжка на повторни поръчки за дълъг живот на програмата.',
        },
      ],
      steps: [
        { title: 'Споделете вашата програма', body: 'Размери на класовете, водна площ, инструкторска организация и бюджетен цикъл.' },
        { title: 'Изградете пакета', body: 'Типове дъски и количества, съобразени с обучението, а не с предположения.' },
        { title: 'Одобрете образеца', body: 'Проверете стабилността, конструкцията и довършката върху физическа дъска.' },
        { title: 'Доставете и обновете', body: 'Доставка на едро, резервни части и повторни поръчки за новите поколения.' },
      ],
      caseStudy: {
        title: 'Училищна програма за водни спортове',
        body: 'Училище стартира избираем урок по гребни спортове с начална флотилия от 15 дъски и дъски за няколко души за първите уроци. Инструкторите докладват по-бърз напредък в първата сесия върху стабилните платформи, а програмата обнови оборудването със съответстваща повторна поръчка следващата година.',
        tags: ['Начална флотилия', 'Старт на програма', 'Поръчки за обновяване'],
      },
      faqs: [
        {
          q: 'Кое SUP оборудване е подходящо за училища?',
          a: 'Изборът на SUP оборудване зависи от възрастта на потребителите, средата на употреба и изискванията на програмата — широките, стабилни дъски са стандартният избор за обучение.',
        },
        {
          q: 'Могат ли училищата да персонализират SUP оборудването?',
          a: 'Да. Училищата могат да персонализират графики, цветове и пакети оборудване според своята програма.',
        },
        {
          q: 'Кои дъски са най-подходящи за училищни SUP уроци?',
          a: 'Широките, стабилни дъски за начинаещи и дъските за няколко души са идеални — обемът им прощава грешките на начинаещите и ги държи стабилни под няколко ездачи.',
        },
        {
          q: 'Могат ли количествата да съответстват на размерите на нашите класове?',
          a: 'Да — програмните цени се изграждат около количествата по класове, а ние препоръчваме числа въз основа на вашата водна площ и ротация.',
        },
        {
          q: 'Работите ли със сроковете на училищните поръчки?',
          a: 'Да. Планираме сроковете за образци и производство около училищните бюджетни и сезонни цикли.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Обсъдете вашата училищна SUP програма',
    },
  ],
  sl: [
    {
      slug: 'custom-sup',
      navLabel: 'Proizvodnja SUP po meri',
      metaTitle: 'Razvoj SUP po meri | Rešitve veslaških desk po meri',
      metaDescription:
        'Razvijajte izdelke SUP po meri z iSupfactory. Podpiramo zahteve izdelkov, prilagoditve, prototipe in proizvodnjo za podjetja in organizacije.',
      kicker: 'Proizvajalec SUP po meri',
      serviceType: 'Razvoj izdelkov SUP po meri',
      answer:
        'Razvijamo napihljive deske SUP po meri, trde deske in dodatke glede na vaše zahteve — oblika, grafike, materiali in embalaža — z inženiringom, vzorčenjem in proizvodnjo. Projekti po meri se začnejo pri 90–100+ kosov na zvitek materiala 150 m (prostornina); vzorci so pripravljeni v 7–12 dneh, proizvodnja pa traja 25–35 dni po potrjenem PO in akontaciji.',
      h1: 'Izdelki SUP po meri, zgrajeni okoli vaših zahtev',
      intro: [
        'Potrebujete veslaške deske, izdelane po vaši specifikaciji — oblika, grafike, materiali, embalaža — ne da bi sami upravljali tovarno. Mi smo proizvodni partner, ki prevzame vaše zahteve in vrne izdelek, pripravljen za odpošiljanje.',
        'Vsak projekt vodi določen projektni specialist, ki upravlja oblikovanje, vzorce, proizvodnjo in dostavo, tako da vedno veste, v kateri fazi je vaše naročilo.',
      ],
      scenario: {
        title: 'Potrebujete deske, izdelane po vaši specifikaciji',
        body: 'Zahteva po izdelku — ne izbira iz kataloga. Vaše želje glede oblike, vaše grafike, vaša raven kakovosti, vaša embalaža. Oblikujemo, izdelujemo vzorce in proizvajamo na preizkušenih platformah, s prilagodljivostjo že od prve majhne serije.',
      },
      pairs: [
        {
          problem: 'Tovarniški katalogi ponujajo le skladiščne modele, ki jih ne morete spremeniti.',
          solution: 'Izdelujemo deske po meri z vašimi oblikami, grafikami in specifikacijami — od prvega vzorca do polnih proizvodnih serij.',
        },
        {
          problem: 'Visoke minimalne količine vas vežejo na blago, preden je trg potrjen.',
          solution: 'Proizvodnja po meri se začne pri 90–100+ kosov na obliko, pilotne serije na obstoječih platformah pa pri 20–50 kosov, tako da prve serije ostanejo majhne, cena na kos pa poštena.',
        },
        {
          problem: 'Nimate lastne oblikovalske ali inženirske ekipe.',
          solution: 'Naša notranja oblikovalska in inženirska ekipa spremeni idejo, skico ali referenčno desko v risbe, pripravljene za proizvodnjo.',
        },
        {
          problem: 'Neznana kakovost tovarne in počasna komunikacija.',
          solution: 'Projektni specialist odgovarja za vzorce, QC kontrole in rok dobave od začetka do konca — ena kontaktna točka, jasne posodobitve.',
        },
      ],
      steps: [
        { title: 'Pošljite svoj projekt', body: 'Povejte nam svoje zahteve ali delite skice in referenčne slike.' },
        { title: 'Oblikovanje in vzorec', body: 'Razvijemo risbe in pošljemo fizični vzorec v 7–12 dneh.' },
        { title: 'Odobritev in proizvodnja', body: 'Po vaši odobritvi proizvodnja traja 25–35 dni s QC na več kontrolnih točkah.' },
        { title: 'Dostava in ponovna naročila', body: 'Globalni izvoz s profesionalno embalažo plus podpora ponovnih naročil pri dosledni kakovosti.' },
      ],
      caseStudy: {
        title: 'Širitev linije izdelkov znamke za dejavnosti na prostem',
        body: 'Znamka opreme za dejavnosti na prostem je vstopila v veslaške športe z desko touring z lastno znamko. Desko smo razvili iz grobe skice, dosegli odobritev vzorca v 15 dneh in izdelali prvo proizvodno serijo v 25–35 dneh.',
        tags: ['Razvoj deske', 'Grafika z znamko', 'Prva proizvodna serija'],
      },
      faqs: [
        {
          q: 'Ali lahko razvijete izdelek SUP iz moje ideje?',
          a: 'Da. Pomagamo vam oceniti zahteve in razviti rešitev, pripravljeno za proizvodnjo — od koncepta in risb do fizičnega vzorca.',
        },
        {
          q: 'Ali lahko prilagodim grafike in barve SUP?',
          a: 'Da. Grafike po meri, barve in elementi znamke se lahko razvijejo glede na zahteve projekta.',
        },
        {
          q: 'Kakšna je minimalna količina za proizvodnjo SUP po meri?',
          a: 'Proizvodnja po meri se začne pri 90–100+ kosov na obliko, s pilotnimi serijami od 20–50 kosov na obstoječih platformah. Večje količine odklenejo boljšo ceno na kos, ponovna naročila pa ohranijo vaša orodja in oblikovanja.',
        },
        {
          q: 'Kaj vse je mogoče prilagoditi na deski?',
          a: 'Oblika in mere, konstrukcija in materiali, grafike in logotip, postavitev EVA podloge, dodatki (veslo, črpalka, torba) in embalaža.',
        },
        {
          q: 'Ali pred proizvodnjo zagotovite vzorce?',
          a: 'Da — fizični vzorec se izdela in odobri pred vsako proizvodno serijo. Rok za vzorec je običajno 7–12 dni.',
        },
        {
          q: 'Ali lahko delate samo z mojim gradivom znamke, brez cele oblikovalske ekipe?',
          a: 'Da. Naša oblikovalska ekipa iz vašega logotipa, barv znamke ali grobe predstave razvije grafiko, pripravljeno za proizvodnjo.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Pogovorite se o svojem projektu SUP po meri',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Veslaške deske pod zasebno znamko',
      metaTitle: 'Proizvodnja SUP pod zasebno znamko | Proizvodnja SUP po meri',
      metaDescription:
        'iSupfactory obstoječim znamkam nudi podporo proizvodnje SUP pod zasebno znamko in pomaga razvijati izdelke SUP po meri — od specifikacij do proizvodnje.',
      kicker: 'Veslaške deske pod zasebno znamko',
      serviceType: 'Proizvodnja SUP pod zasebno znamko',
      answer:
        'Zasebna znamka postavi vašo znamko na preizkušene, proizvodnji pripravljene platforme SUP brez novih orodij. Izberite osnovni model, dodajte svoj logotip, barve, embalažo in dodatke ter naročite od 90–100+ kosov na zvitek materiala 150 m (prostornina). To je najhitrejša in najmanj tvegana pot na trg; vzorci so pripravljeni v 7–12 dneh, proizvodnja pa v 25–35 dneh po PO.',
      h1: 'Podpora proizvodnje SUP pod zasebno znamko za vašo znamko',
      intro: [
        'Proizvodnja pod zasebno znamko vam omogoča zagon linije veslaških desk pod lastno znamko brez naložb v orodja ali tovarno. Vaš logotip, barve in embalaža gredo na platforme s preverjeno kakovostjo, količine pa rastejo skupaj s povpraševanjem.',
        'Mi prevzamemo stran izdelka, da se vi osredotočite na znamko: oblikovanje, embalaža in upravljanje ponovnih naročil se obravnavajo pri nas.',
      ],
      scenario: {
        title: 'Imate znamko — in potrebujete izdelek pod njo',
        body: 'Identiteta znamke brez izdelkov. Želite prodajno linijo veslaških desk, ki nosi vaše ime, v količini, ki ustreza vaši fazi — od prve serije za potrditev trga do ponovnih naročil celotnih flot.',
      },
      pairs: [
        {
          problem: 'Znamka le na nalepki — izdelek še vedno izgleda generično.',
          solution: 'Popolna integracija znamke: grafika deske, logotip, postavitev EVA podloge, veslo, črpalka, torba in embalaža z vašo znamko.',
        },
        {
          problem: 'Prva naročila vas silijo v nakup sto kosov, ki jih morda ne boste prodali.',
          solution: 'Začnite s pilotno serijo 20–50 kosov na standardni platformi, nato povečajte na standardno naročilo 90–100+ kosov — potrdite trg pred velikimi serijami.',
        },
        {
          problem: 'Razvoj oblikovanja in embalaže se zdi nedosegljiv.',
          solution: 'Naša oblikovalska ekipa spremeni vaše gradivo znamke v grafiko deske in embalažo, pripravljeno za proizvodnjo.',
        },
        {
          problem: 'Ponovna naročila nihajo v kakovosti ali razpoložljivosti.',
          solution: 'Orodja in oblikovanja ostanejo vaša, ponovna naročila pa se izvajajo na istih preizkušenih platformah pri dosledni kakovosti.',
        },
      ],
      steps: [
        { title: 'Delite svojo znamko', body: 'Pošljite svoj logotip, barve in morebitno obstoječe gradivo znamke.' },
        { title: 'Razvoj grafike', body: 'Grafiko deske, postavitev EVA podloge in embalažo oblikujemo okoli vaše znamke.' },
        { title: 'Odobrite vzorec', body: 'Fizični vzorec potrdi barve, obdelavo in embalažo.' },
        { title: 'Proizvodnja in dostava', body: 'Proizvodnja po vaši količini, QC in izvoz pa uredimo od začetka do konca.' },
      ],
      caseStudy: {
        title: 'Nova znamka, prvo proizvodno naročilo',
        body: 'Športni trgovec je zagnal lastno linijo veslaških desk iz samega logotipa. Razvili smo celotno grafiko deske in embalažo, izdelali prvo serijo 50 kosov za preizkus trga in nato v eni sezoni povečali na polno proizvodno naročilo.',
        tags: ['Razvoj znamke', 'Oblikovanje embalaže', 'Povečana proizvodnja'],
      },
      faqs: [
        {
          q: 'Kaj je proizvodnja SUP pod zasebno znamko?',
          a: 'Proizvodnja SUP pod zasebno znamko podjetjem omogoča prodajo izdelkov SUP pod lastno znamko s prilagojenimi specifikacijami in proizvodno podporo.',
        },
        {
          q: 'Ali lahko obstoječe znamke razvijajo nove izdelke SUP?',
          a: 'Da. iSupfactory podpira znamke, ki se želijo razširiti na izdelke SUP — izbira izdelka, prilagoditev specifikacij, grafike po meri in proizvodnja.',
        },
        {
          q: 'Kaj vključuje program SUP pod zasebno znamko?',
          a: 'Vaša znamka na sami deski — grafike, logotip, EVA podloga — po želji pa še veslo, črpalka, nahrbtnik in embalaža z znamko: celoten prodajni izdelek pod vašim imenom.',
        },
        {
          q: 'Ali se oblikovanje lahko spreminja med naročili?',
          a: 'Da. Ko je gradivo znamke pripravljeno za proizvodnjo, lahko ponovna naročila kadar koli osvežijo grafike, barve ali embalažo.',
        },
        {
          q: 'Imamo samo logotip. Ali lahko vseeno pomagate?',
          a: 'Da. Naša oblikovalska ekipa iz vašega logotipa in barv znamke razvije celotno grafiko deske in embalažo.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Pogovorite se o svojem projektu zasebne znamke',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Veslaške deske za letovišča',
      metaTitle: 'Oprema SUP po meri za letovišča | Deske z znamko',
      metaDescription:
        'Ustvarite opremo SUP po meri za letovišča in hotele z deskami z znamko, dodatki in proizvodno podporo iSupfactory.',
      kicker: 'Veslaške deske za letovišča',
      serviceType: 'Oprema SUP za letovišča in hotele',
      answer:
        'Dobavljamo napihljive deske SUP z znamko za letovišča in hotele, zgrajene za vsakodnevno uporabo gostov: drop-stitch konstrukcija za visok tlak, ojačani šivi in stopnjevani MOQ od 20–50 kosov pilotne serije do 90–100+ kosov za uvajanje celotnih flot. Deske nosijo vaš logotip in barve, mi pa svetujemo o shranjevanju, vzdrževanju in načrtovanju ponovnih naročil.',
      h1: 'Rešitve opreme SUP po meri za letovišča in hotele',
      intro: [
        'Flote veslaških desk v letoviščih morajo prenesti vsakodnevno uporabo gostov, se med sezunami enostavno shraniti in nositi vašo znamko. Gradimo vzdržljive, gostom prijazne deske v vaših barvah in program flote oblikujemo okoli vašega poslovanja.',
        'Količine priporočamo na podlagi vzorcev uporabe, ne ugibanj — programi ponovnih naročil pa floto ohranjajo svežo sezono za sezono.',
      ],
      scenario: {
        title: 'Upravljate vodne dejavnosti za goste',
        body: 'Gosti pričakujejo nepozabno doživetje na vodi, oprema pa predstavlja vaš objekt. Potrebujete deske, dovolj vzdržljive za vsakodnevni najem, enostavne za shranjevanje in z znamko, usklajeno z letoviščem.',
      },
      pairs: [
        {
          problem: 'Flote za goste se pri vsakodnevnem najemu hitro obrabijo.',
          solution: 'Konstrukcija za najem z ojačanimi boji in UV-odpornimi materiali, ustvarjena za večkratne uporabe.',
        },
        {
          problem: 'Prostor za shranjevanje je izven sezone omejen.',
          solution: 'Napihljive različice, prijazne do shranjevanja, ki se ob koncu sezone spravijo v eno shrambo.',
        },
        {
          problem: 'Oprema izgleda generično in ne kot vaš objekt.',
          solution: 'Grafika po celotni deski, logotip in EVA podloga z znamko v barvah vašega letovišča — vključno s dodatki z znamko.',
        },
        {
          problem: 'Zamenjava in obnova flote je neusklajena.',
          solution: 'Program ponovnih naročil flote z dosledno kakovostjo, oskrba rezervnih delov in poštena navodila o količinah.',
        },
      ],
      steps: [
        { title: 'Opišite svoje poslovanje', body: 'Število gostov, obala, shranjevanje in dolžina sezone.' },
        { title: 'Prejmite načrt flote', body: 'Priporočimo tipe desk in količine glede na vzorce uporabe.' },
        { title: 'Odobrite vzorec z znamko', body: 'Vaše barve in logotip, potrjeni na fizični deski.' },
        { title: 'Prevzemite in vzdržujte', body: 'Dostava, rezervni deli in program ponovnih naročil za prihodnje sezone.' },
      ],
      caseStudy: {
        title: 'Flota za goste obmorskega letovišča',
        body: 'Obmorsko letovišče je opremilo svoj program na plaži s 40 napihljivimi deskami z znamko v barvah letovišča, vključno z vesli in črpalkami z znamko. Deske se izven sezone shranjujejo v eni shrambi, flota pa je bila po drugi sezoni obnovljena pri dosledni kakovosti.',
        tags: ['Flota za goste z znamko', 'Shranjevanje napihljivih desk', 'Sezonska obnova'],
      },
      faqs: [
        {
          q: 'Ali lahko letovišča prilagodijo opremo SUP s svojim logotipom?',
          a: 'Da. Letovišča lahko prilagodijo grafike, barve in dodatke glede na zahteve projekta — znamka po celotni deski v barvah vašega objekta.',
        },
        {
          q: 'Ali lahko dobavite več kosov SUP za delovanje letovišč?',
          a: 'Da. Proizvodne rešitve se lahko razvijejo glede na zahteve flote — od začetne flote do programov sezonske obnove.',
        },
        {
          q: 'Koliko desk potrebuje letovišče?',
          a: 'Večina letovišč začne s 20–50 deskami in se prilagodi povpraševanju. Količine priporočamo glede na število gostov in obalo, ne ugibanj.',
        },
        {
          q: 'Ali so napihljive deske primerne za uporabo v letoviščih?',
          a: 'Da. Sodobne napihljive deske SUP so izjemno vzdržljive in precej lažje za shranjevanje in prevoz — priljubljena izbira letovišč z omejenim prostorom.',
        },
        {
          q: 'Ali lahko flota nosi naš logotip in barve?',
          a: 'Da — grafika po celotni deski, tisk logotipa, EVA podloga z znamko in dodatki z znamko so del programa za letovišča.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Zahtevajte rešitev SUP za letovišča',
    },
    {
      slug: 'club-sup',
      navLabel: 'Ekipne deske SUP po meri',
      metaTitle: 'Oprema SUP po meri za klube in ekipe',
      metaDescription:
        'iSupfactory ponuja rešitve opreme SUP po meri za klube, ekipe in prireditve, vključno z grafikami, specifikacijami in proizvodno podporo.',
      kicker: 'Ekipne deske SUP po meri',
      serviceType: 'Oprema SUP za klube in ekipe',
      answer:
        'Klubi in ekipe prejmejo vzdržljive, dosledne flote v svojih barvah: postavitev logotipa, dolžine vesel po meri in paketi dodatkov na eni poenoteni specifikaciji deske, tako da ostanejo popravila in rezervni deli preprosti pri ponovnih naročilih. MOQ se začne pri 90–100+ kosov (prostornina); na voljo so pilotne serije 20–50 kosov za prvo potrditev specifikacije.',
      h1: 'Oprema SUP po meri za klube in ekipe',
      intro: [
        'Veslaški klubi potrebujejo deske, ki prenesejo vsakodnevne treninge, izgledajo kot ekipa in ostanejo dosledne pri ponovnih naročilih. Izdelujemo ekipne deske po meri z imenom in barvami vašega kluba po cenah, prijaznih do flot.',
        'Klubski programi vključujejo tudi praktično stran: rezervni deli, navodila za popravila in podpora ponovnih naročil pri enaki kakovosti.',
      ],
      scenario: {
        title: 'Vaš klub izvaja treninge in skupinske ure',
        body: 'Deske člani uporabljajo vsak dan, predstavljajo pa klub na prireditvah in regatah. Želite vzdržljivo ekipno opremo s klubsko znamko, ne da bi sami upravljali stike s tovarno.',
      },
      pairs: [
        {
          problem: 'Deske za trening prenašajo intenzivno večkratno uporabo.',
          solution: 'Ojačana konstrukcija, ustvarjena za vsakodnevno poklicno uporabo, z navodili za popravila in oskrbo rezervnih delov.',
        },
        {
          problem: 'Flote izgledajo neusklajeno in brez znamke.',
          solution: 'Ime kluba, barve in logotip, natisnjeni na vsaki deski, za poenoteno ekipno floto.',
        },
        {
          problem: 'Širitev flote pomeni iskanje ujemajočih se skladiščnih desk.',
          solution: 'Ponovna naročila se izvajajo na istih preizkušenih platformah, tako da nove deske ustrezajo obstoječim.',
        },
        {
          problem: 'Proračuni za flote so omejeni.',
          solution: 'Cene za flote in določen kontakt za ponovna naročila, dele in vprašanja vzdrževanja.',
        },
      ],
      steps: [
        { title: 'Povejte nam o klubu', body: 'Število članov, vrste treningov in trenutna oprema.' },
        { title: 'Izberite tipe desk', body: 'Trening, začetniške in ekipne oblike, prilagojene vašemu programu.' },
        { title: 'Dodajte klubsko znamko', body: 'Vaše ime, barve in logotip na deskah in dodatkih.' },
        { title: 'Naročite in rastite', body: 'Dostava za floto, rezervni deli in dosledna ponovna naročila.' },
      ],
      caseStudy: {
        title: 'Obnova klubske flote',
        body: 'Veslaški klub je zamenjal znamko in obnovil svojo floto s 25 deskami za trening z znamko in rezervnimi deli. Člani trenirajo na enaki opremi, klub pa je naslednjo sezono floto razširil z identičnim ponovnim naročilom.',
        tags: ['Klubska znamka', 'Obnova flote', 'Oskrba delov'],
      },
      faqs: [
        {
          q: 'Ali lahko klubi SUP prilagodijo ekipne deske?',
          a: 'Da. Klubi lahko prilagodijo grafike, barve in konfiguracije izdelkov — ime kluba, barve in logotip na vsaki deski.',
        },
        {
          q: 'Ali lahko podpirate proizvodnjo SUP, vezano na prireditve?',
          a: 'Da. Proizvodno načrtovanje se lahko razvije glede na zahteve prireditve, vključno z deskami in dodatki v izdaji za prireditev.',
        },
        {
          q: 'Katere deske so najbolj primerne za klubske treninge?',
          a: 'Stabilne, vzdržljive deske, prilagojene ravni vaših članov — široke oblike za začetnike pri urah, touring oblike za dolge treninge.',
        },
        {
          q: 'Ali ponujate cene za flote za klube?',
          a: 'Da — obsegovno oblikovanje cen velja za klubske flote, z določenim kontaktom za ponovna naročila, dele in vprašanja vzdrževanja.',
        },
        {
          q: 'Ali je mogoče poškodovane deske popraviti ali zamenjati?',
          a: 'Zagotavljamo rezervne dele, navodila za popravila in podporo ponovnih naročil, da flota ostane dosledna.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Pogovorite se o svojem klubskem projektu SUP',
    },
    {
      slug: 'school-sup',
      navLabel: 'Šolski program veslaških desk',
      metaTitle: 'Šolska oprema SUP | Veslaške deske po meri za izobraževanje',
      metaDescription:
        'Zagotovite varne in zanesljive rešitve opreme SUP za šole, tabore in organizacije s proizvodno podporo po meri iSupfactory.',
      kicker: 'Šolski program veslaških desk',
      serviceType: 'Oprema SUP za šole in programe',
      answer:
        'Za šole in izobraževalne programe dobavljamo stabilne deske, primerne za začetnike, z natisnjenimi varnostnimi navodili, mehko oblazinjenimi vesli in zaščitnimi dodatki, dimenzionirane glede na število vaših razredov in možnosti shranjevanja. Standardna proizvodna serija je 90–100+ kosov na zvitek materiala 150 m s pilotnimi serijami 20–50 kosov; roki podpirajo šolski naročevalski cikel.',
      h1: 'Varne in zanesljive rešitve SUP za šole in programe',
      intro: [
        'Šole upravljajo veslaške športe različno: veliki razredi, različne ravni sposobnosti, strogi varnostni standardi in izobraževalni proračuni. Naš šolski program zagotavlja stabilne, začetnikom prijazne deske, pakete, prilagojene velikostim razredov, in nasvete z vidika inštruktorjev.',
        'Dostave v večjih količinah in podpora ponovnih naročil opremo ohranjajo razpoložljivo leto za letom za nove generacije učencev.',
      ],
      scenario: {
        title: 'Učite učence veslaških športov',
        body: 'Razredi so veliki in ravni sposobnosti se razlikujejo. Potrebujete deske, stabilne in varne za začetnike, količine, ki ustrezajo velikostim razredov, in program opreme, ki se prilega šolskemu proračunu in naročevalskemu ciklu.',
      },
      pairs: [
        {
          problem: 'Učenci potrebujejo največjo stabilnost na vodi.',
          solution: 'Široke deske z visoko prostornino za začetnike in več osebne deske, oblikovane tako, da odpuščajo začetniške napake.',
        },
        {
          problem: 'Velikosti razredov zahtevajo dosledno opremo v velikem obsegu.',
          solution: 'Programske cene za velike količine za količine razredov, z enako kakovostjo na vsaki deski.',
        },
        {
          problem: 'Inštruktorji zagotavljajo varnost z omejeno pomočjo.',
          solution: 'Deske prihajajo z jasnimi navodili za uporabo, mi pa svetujemo o količinah in postavitvi za vašo vodno površino.',
        },
        {
          problem: 'Oprema mora zdržati več generacij učencev.',
          solution: 'Ojačana konstrukcija plus rezervni deli in podpora ponovnih naročil za dolgo življenjsko dobo programa.',
        },
      ],
      steps: [
        { title: 'Delite svoj program', body: 'Velikosti razredov, vodna površina, organizacija inštruktorjev in proračunski cikel.' },
        { title: 'Sestavite paket', body: 'Tipi desk in količine, usklajeni z usposabljanjem in ne z ugibanji.' },
        { title: 'Odobrite vzorec', body: 'Preverite stabilnost, konstrukcijo in obdelavo na fizični deski.' },
        { title: 'Dobavite in obnovite', body: 'Dostava v večjih količinah, rezervni deli in ponovna naročila za nove generacije.' },
      ],
      caseStudy: {
        title: 'Šolski program vodnih športov',
        body: 'Šola je zagnala izbirni predmet veslaških športov z začetno floto 15 desk in več osebnimi deskami za prve ure. Inštruktorji so poročali o hitrejšem napredku v prvi uri na stabilnih platformah, program pa je naslednje leto opremo obnovil z ustreznim ponovnim naročilom.',
        tags: ['Začetna flota', 'Zagon programa', 'Naročila za obnovo'],
      },
      faqs: [
        {
          q: 'Katera oprema SUP je primerna za šole?',
          a: 'Izbira opreme SUP je odvisna od starosti uporabnikov, okolja uporabe in zahtev programa — široke, stabilne deske so standardna izbira za usposabljanje.',
        },
        {
          q: 'Ali lahko šole prilagodijo opremo SUP?',
          a: 'Da. Šole lahko prilagodijo grafike, barve in pakete opreme glede na svoj program.',
        },
        {
          q: 'Katere deske so najboljše za šolske ure SUP?',
          a: 'Široke, stabilne deske za začetnike in več osebne deske so idealne — njihova prostornina odpušča napake začetnikom in jih drži stabilne pod več veslači.',
        },
        {
          q: 'Ali se lahko količine prilagodijo velikostim naših razredov?',
          a: 'Da — programske cene se gradijo okoli količin razredov, številke pa priporočamo glede na vašo vodno površino in rotacijo.',
        },
        {
          q: 'Ali delate s šolskimi roki naročanja?',
          a: 'Da. Roke vzorcev in proizvodnje načrtujemo okoli šolskih proračunskih in sezonskih ciklov.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Pogovorite se o svojem šolskem programu SUP',
    },
  ],
  sr: [
    {
      slug: 'custom-sup',
      navLabel: 'Производња SUP по мери',
      metaTitle: 'Развој SUP по мери | Решења веслачких дасака по мери',
      metaDescription:
        'Развијајте производе SUP по мери са iSupfactory. Подржавамо захтеве производа, прилагођавања, прототипове и производњу за предузећа и организације.',
      kicker: 'Произвођач SUP по мери',
      serviceType: 'Развој производа SUP по мери',
      answer:
        'Развијамо надуване SUP даске по мери, чврсте даске и опрему према вашим захтевима — облик, графике, материјали и паковање — уз инжењеринг, узорковање и производњу. Пројекти по мери почињу од 90–100+ комада по ролни материјала од 150 m (запремина); узорци су спремни за 7–12 дана, а производња траје 25–35 дана после потврђеног PO и депозита.',
      h1: 'Производи SUP по мери, изграђени око ваших захтева',
      intro: [
        'Потребне су вам веслачке даске израђене по вашој спецификацији — облик, графике, материјали, паковање — а да сами не управљате фабриком. Ми смо производни партнер који преузима ваше захтеве и враћа производ спреман за отпрему.',
        'Сваки пројекат води одређени пројектни специјалиста, који управља дизајном, узорцима, производњом и испоруком, тако да увек знате у којој је фази ваша поруџбина.',
      ],
      scenario: {
        title: 'Потребне су вам даске израђене по вашој спецификацији',
        body: 'Захтев за производом — не избор из каталога. Ваше жеље у погледу облика, ваше графике, ваш ниво квалитета, ваше паковање. Дизајнирамо, израђујемо узорке и производимо на провереним платформама, са прилагодљивошћу већ од прве мале серије.',
      },
      pairs: [
        {
          problem: 'Фабрички каталоги нуде само складишне моделе које не можете променити.',
          solution: 'Израђујемо даске по мери са вашим облицима, графикама и спецификацијама — од првог узорка до пуних производних серија.',
        },
        {
          problem: 'Високе минималне количине вас везују за робу пре него што је тржиште потврђено.',
          solution: 'Производња по мери почиње од 90–100+ комада по облику, а пилотске серије на постојећим платформама од 20–50 комада, тако да прве серије остају мале, а цена по комаду поштена.',
        },
        {
          problem: 'Немате сопствени дизајнерски или инжењерски тим.',
          solution: 'Наш унутрашњи дизајнерски и инжењерски тим претвара идеју, скицу или референтну даску у цртеже спремне за производњу.',
        },
        {
          problem: 'Непознат квалитет фабрике и спора комуникација.',
          solution: 'Пројектни специјалиста одговара за узорке, QC контроле и рок испоруке од почетка до краја — једна контактна тачка, јасна обавештења.',
        },
      ],
      steps: [
        { title: 'Пошаљите свој пројекат', body: 'Реците нам своје захтеве или поделите скице и референтне слике.' },
        { title: 'Дизајн и узорак', body: 'Развијамо цртеже и шаљемо физички узорак за 7–12 дана.' },
        { title: 'Одобрење и производња', body: 'После вашег одобрења производња траје 25–35 дана уз QC на више контролних тачака.' },
        { title: 'Испорука и поновне поруџбине', body: 'Глобални извоз уз професионално паковање, плус подршка поновних поруџбина уз доследан квалитет.' },
      ],
      caseStudy: {
        title: 'Ширење линије производа бренда за активности на отвореном',
        body: 'Бренд опреме за активности на отвореном ушао је у веслачке спортове са touring даском под сопственим брендом. Даску смо развили из грубе скице, постигли одобрење узорка за 15 дана и израдили прву производну серију за 25–35 дана.',
        tags: ['Развој даске', 'Графика са брендом', 'Прва производна серија'],
      },
      faqs: [
        {
          q: 'Можете ли да развијете производ SUP из моје идеје?',
          a: 'Да. Помажемо вам да процените захтеве и развијете решење спремно за производњу — од концепта и цртежа до физичког узорка.',
        },
        {
          q: 'Могу ли да прилагодим графике и боје SUP?',
          a: 'Да. Графике по мери, боје и елементи бренда могу се развити према захтевима пројекта.',
        },
        {
          q: 'Која је минимална количина за производњу SUP по мери?',
          a: 'Производња по мери почиње од 90–100+ комада по облику, уз пилотске серије од 20–50 комада на постојећим платформама. Веће количине откључавају бољу цену по комаду, а поновне поруџбине чувају ваше калупе и дизајне.',
        },
        {
          q: 'Шта се све може прилагодити на дасци?',
          a: 'Облик и мере, конструкција и материјали, графике и лого, распоред EVA подлоге, опрема (весло, пумпа, торба) и паковање.',
        },
        {
          q: 'Да ли пре производње обезбеђујете узорке?',
          a: 'Да — физички узорак се израђује и одобрава пре сваке производне серије. Рок за узорак је обично 7–12 дана.',
        },
        {
          q: 'Можете ли да радите само са мојим материјалом бренда, без целог дизајнерског тима?',
          a: 'Да. Наш дизајнерски тим из вашег логотипа, боја бренда или грубе представе развија графику спремну за производњу.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Разговарајте о свом пројекту SUP по мери',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Веслачке даске под приватним брендом',
      metaTitle: 'Производња SUP под приватним брендом | Производња SUP по мери',
      metaDescription:
        'iSupfactory постојећим брендовима нуди подршку производње SUP под приватним брендом и помаже да развију производе SUP по мери — од спецификација до производње.',
      kicker: 'Веслачке даске под приватним брендом',
      serviceType: 'Производња SUP под приватним брендом',
      answer:
        'Приватни бренд ставља ваш бренд на проверене, производњи спремне SUP платформе без нових калупа. Изаберите основни модел, додајте свој лого, боје, паковање и опрему и наручите од 90–100+ комада по ролни материјала од 150 m (запремина). То је најбржи и најмање ризичан пут на тржиште; узорци су спремни за 7–12 дана, а производња за 25–35 дана после PO.',
      h1: 'Подршка производње SUP под приватним брендом за ваш бренд',
      intro: [
        'Производња под приватним брендом омогућава вам да покренете линију веслачких дасака под сопственим брендом без улагања у калупе или фабрику. Ваш лого, боје и паковање иду на платформе са провереним квалитетом, а количине расту заједно са потражњом.',
        'Ми преузимамо страну производа, да бисте се ви усредсредили на бренд: дизајн, паковање и управљање поновним поруџбинама обрађују се код нас.',
      ],
      scenario: {
        title: 'Имате бренд — а треба вам производ под њим',
        body: 'Идентитет бренда без производа. Желите продајну линију веслачких дасака која носи ваше име, у количини која одговара вашој фази — од прве серије за потврду тржишта до поновних поруџбина целих флота.',
      },
      pairs: [
        {
          problem: 'Бренд само на налепници — производ и даље изгледа генерички.',
          solution: 'Потпуна интеграција бренда: графика даске, лого, распоред EVA подлоге, весло, пумпа, торба и паковање са вашим брендом.',
        },
        {
          problem: 'Прве поруџбине вас приморавају на куповину сто комада које можда нећете продати.',
          solution: 'Почните са пилотском серијом од 20–50 комада на стандардној платформи, затим повећајте на стандардну поруџбину од 90–100+ комада — потврдите тржиште пре великих серија.',
        },
        {
          problem: 'Развој дизајна и паковања делује недостижно.',
          solution: 'Наш дизајнерски тим претвара ваш материјал бренда у графику даске и паковање спремно за производњу.',
        },
        {
          problem: 'Поновне поруџбине осцилују у квалитету или доступности.',
          solution: 'Калупи и дизајни остају ваши, а поновне поруџбине се изводе на истим провереним платформама уз доследан квалитет.',
        },
      ],
      steps: [
        { title: 'Поделите свој бренд', body: 'Пошаљите свој лого, боје и евентуално постојећи материјал бренда.' },
        { title: 'Развој графике', body: 'Графику даске, распоред EVA подлоге и паковање дизајнирамо око вашег бренда.' },
        { title: 'Одобрите узорак', body: 'Физички узорак потврђује боје, обраду и паковање.' },
        { title: 'Производња и испорука', body: 'Производњу према вашој количини, QC и извоз сређујемо од почетка до краја.' },
      ],
      caseStudy: {
        title: 'Нови бренд, прва производна поруџбина',
        body: 'Спортски трговац је покренуо сопствену линију веслачких дасака из самог логотипа. Развили смо целокупну графику даске и паковање, израдили прву серију од 50 комада за пробу тржишта и затим у једној сезони повећали на пуну производну поруџбину.',
        tags: ['Развој бренда', 'Дизајн паковања', 'Повећана производња'],
      },
      faqs: [
        {
          q: 'Шта је производња SUP под приватним брендом?',
          a: 'Производња SUP под приватним брендом омогућава предузећима да продају производе SUP под сопственим брендом уз прилагођене спецификације и производну подршку.',
        },
        {
          q: 'Могу ли постојећи брендови да развијају нове производе SUP?',
          a: 'Да. iSupfactory подржава брендове који желе да се прошире на производе SUP — избор производа, прилагођавање спецификација, графике по мери и производња.',
        },
        {
          q: 'Шта обухвата програм SUP под приватним брендом?',
          a: 'Ваш бренд на самој дасци — графике, лого, EVA подлога — по жељи и весло, пумпа, ранац и паковање са брендом: целокупан продајни производ под вашим именом.',
        },
        {
          q: 'Да ли се дизајн може мењати између поруџбина?',
          a: 'Да. Када је материјал бренда спреман за производњу, поновне поруџбине могу у сваком тренутку освежити графике, боје или паковање.',
        },
        {
          q: 'Имамо само лого. Можете ли ипак да помогнете?',
          a: 'Да. Наш дизајнерски тим из вашег логотипа и боја бренда развија целокупну графику даске и паковање.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Разговарајте о свом пројекту приватног бренда',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Веслачке даске за одмаралишта',
      metaTitle: 'Опрема SUP по мери за одмаралишта | Даске са брендом',
      metaDescription:
        'Направите опрему SUP по мери за одмаралишта и хотеле уз даске са брендом, опрему и производну подршку iSupfactory.',
      kicker: 'Веслачке даске за одмаралишта',
      serviceType: 'Опрема SUP за одмаралишта и хотеле',
      answer:
        'Испоручујемо надуване SUP даске са брендом за одмаралишта и хотеле, изграђене за свакодневну употребу гостију: drop-stitch конструкција за висок притисак, ојачани шавови и степеновани MOQ од 20–50 комада пилотске серије до 90–100+ комада за увођење целих флота. Даске носе ваш лого и боје, а ми саветујемо о чувању, одржавању и планирању поновних поруџбина.',
      h1: 'Решења опреме SUP по мери за одмаралишта и хотеле',
      intro: [
        'Флоте веслачких дасака у одмаралиштима морају да издрже свакодневну употребу гостију, да се ван сезоне лако чувају и да носе ваш бренд. Градимо издржљиве даске пријатељске према гостима у вашим бојама, а програм флоте обликујемо око вашег пословања.',
        'Количине препоручујемо на основу образаца употребе, а не нагађања — а програми поновних поруџбина одржавају флоту свежом сезону за сезоном.',
      ],
      scenario: {
        title: 'Управљате воденим активностима за госте',
        body: 'Гости очекују незаборавно искуство на води, а опрема представља ваш објекат. Потребне су вам даске довољно издржљиве за свакодневно изнајмљивање, једноставне за чување и са брендом усаглашеним са одмаралиштем.',
      },
      pairs: [
        {
          problem: 'Флоте за госте се при свакодневном изнајмљивању брзо хабају.',
          solution: 'Конструкција за изнајмљивање са ојачаним боковима и UV-отпорним материјалима, створена за вишеструке употребе.',
        },
        {
          problem: 'Простор за чување је ван сезоне ограничен.',
          solution: 'Надуване верзије, погодне за чување, које се на крају сезоне сместе у једно складиште.',
        },
        {
          problem: 'Опрема изгледа генерички, а не као ваш објекат.',
          solution: 'Графика по целој дасци, лого и EVA подлога са брендом у бојама вашег одмаралишта — укључујући опрему са брендом.',
        },
        {
          problem: 'Замена и обнова флоте је неусаглашена.',
          solution: 'Програм поновних поруџбина флоте уз доследан квалитет, снабдевање резервним деловима и поштена упутства о количинама.',
        },
      ],
      steps: [
        { title: 'Опишите своје пословање', body: 'Број гостију, обала, чување и дужина сезоне.' },
        { title: 'Примите план флоте', body: 'Препоручујемо типове дасака и количине према обрасцима употребе.' },
        { title: 'Одобрите узорак са брендом', body: 'Ваше боје и лого, потврђени на физичкој дасци.' },
        { title: 'Примајте и одржавајте', body: 'Испорука, резервни делови и програм поновних поруџбина за будуће сезоне.' },
      ],
      caseStudy: {
        title: 'Флота за госте приморског одмаралишта',
        body: 'Приморско одмаралиште је опремило свој програм на плажи са 40 надуваних дасака са брендом у бојама одмаралишта, укључујући весла и пумпе са брендом. Даске се ван сезоне чувају у једном складишту, а флота је после друге сезоне обновљена уз доследан квалитет.',
        tags: ['Флота за госте са брендом', 'Чување надуваних дасака', 'Сезонска обнова'],
      },
      faqs: [
        {
          q: 'Могу ли одмаралишта да прилагоде опрему SUP својим логотипом?',
          a: 'Да. Одмаралишта могу да прилагоде графике, боје и опрему према захтевима пројекта — бренд по целој дасци у бојама вашег објекта.',
        },
        {
          q: 'Можете ли да испоручите више комада SUP за рад одмаралишта?',
          a: 'Да. Производна решења могу се развити према захтевима флоте — од почетне флоте до програма сезонске обнове.',
        },
        {
          q: 'Колико дасака треба одмаралиште?',
          a: 'Већина одмаралишта почиње са 20–50 дасака и прилагођава се потражњи. Количине препоручујемо према броју гостију и обали, а не нагађању.',
        },
        {
          q: 'Да ли су надуване даске погодне за употребу у одмаралиштима?',
          a: 'Да. Савремене надуване SUP даске су изузетно издржљиве и знатно лакше за чување и транспорт — популаран избор одмаралишта са ограниченим простором.',
        },
        {
          q: 'Може ли флота да носи наш лого и боје?',
          a: 'Да — графика по целој дасци, штампа логотипа, EVA подлога са брендом и опрема са брендом део су програма за одмаралишта.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Затражите решење SUP за одмаралишта',
    },
    {
      slug: 'club-sup',
      navLabel: 'Тимске даске SUP по мери',
      metaTitle: 'Опрема SUP по мери за клубове и тимове',
      metaDescription:
        'iSupfactory нуди решења опреме SUP по мери за клубове, тимове и манифестације, укључујући графике, спецификације и производну подршку.',
      kicker: 'Тимске даске SUP по мери',
      serviceType: 'Опрема SUP за клубове и тимове',
      answer:
        'Клубови и тимови добијају издржљиве, доследне флоте у својим бојама: постављање логотипа, дужине весала по мери и пакети опреме на једној обједињеној спецификацији даске, тако да поправке и резервни делови остају једноставни при поновним поруџбинама. MOQ почиње од 90–100+ комада (запремина); доступне су пилотске серије од 20–50 комада за прву потврду спецификације.',
      h1: 'Опрема SUP по мери за клубове и тимове',
      intro: [
        'Веслачки клубови требају даске које издржавају свакодневне тренинге, изгледају као тим и остају доследне при поновним поруџбинама. Израђујемо тимске даске по мери са именом и бојама вашег клуба по ценама пријатељским за флоте.',
        'Клубски програми обухватају и практичну страну: резервни делови, упутства за поправке и подршка поновних поруџбина уз исти квалитет.',
      ],
      scenario: {
        title: 'Ваш клуб одржава тренинге и групне часове',
        body: 'Чланови користе даске сваки дан, а оне представљају клуб на манифестацијама и регатама. Желите издржљиву тимску опрему са клубским брендом, а да сами не управљате контактима са фабриком.',
      },
      pairs: [
        {
          problem: 'Даске за тренинг подносе интензивну вишеструку употребу.',
          solution: 'Ојачана конструкција, створена за свакодневну професионалну употребу, уз упутства за поправке и снабдевање резервним деловима.',
        },
        {
          problem: 'Флоте изгледају неусаглашено и без бренда.',
          solution: 'Име клуба, боје и лого, одштампани на свакој дасци, за обједињену тимску флоту.',
        },
        {
          problem: 'Ширење флоте значи тражење одговарајућих складишних дасака.',
          solution: 'Поновне поруџбине се изводе на истим провереним платформама, тако да нове даске одговарају постојећим.',
        },
        {
          problem: 'Буџети за флоте су ограничени.',
          solution: 'Цене за флоте и одређени контакт за поновне поруџбине, делове и питања одржавања.',
        },
      ],
      steps: [
        { title: 'Реците нам о клубу', body: 'Број чланова, врсте тренинга и тренутна опрема.' },
        { title: 'Изаберите типове дасака', body: 'Тренинг, почетнички и тимски облици, прилагођени вашем програму.' },
        { title: 'Додајте клубски бренд', body: 'Ваше име, боје и лого на даскама и опреми.' },
        { title: 'Наручите и растите', body: 'Испорука за флоту, резервни делови и доследне поновне поруџбине.' },
      ],
      caseStudy: {
        title: 'Обнова клубске флоте',
        body: 'Веслачки клуб је променио бренд и обновио своју флоту са 25 дасака за тренинг са брендом и резервним деловима. Чланови тренирају на истој опреми, а клуб је следеће сезоне проширио флоту идентичном поновном поруџбином.',
        tags: ['Клубски бренд', 'Обнова флоте', 'Снабдевање деловима'],
      },
      faqs: [
        {
          q: 'Могу ли клубови SUP да прилагоде тимске даске?',
          a: 'Да. Клубови могу да прилагоде графике, боје и конфигурације производа — име клуба, боје и лого на свакој дасци.',
        },
        {
          q: 'Можете ли да подржите производњу SUP везану за манифестације?',
          a: 'Да. Производно планирање може се развити према захтевима манифестације, укључујући даске и опрему у издању за догађај.',
        },
        {
          q: 'Које даске су најприкладније за клубске тренинге?',
          a: 'Стабилне, издржљиве даске, прилагођене нивоу ваших чланова — широки облици за почетнике на часовима, touring облици за дуге тренинге.',
        },
        {
          q: 'Да ли нудите цене за флоте за клубове?',
          a: 'Да — опсежно обликовање цена важи за клубске флоте, уз одређени контакт за поновне поруџбине, делове и питања одржавања.',
        },
        {
          q: 'Да ли је могуће оштећене даске поправити или заменити?',
          a: 'Обезбеђујемо резервне делове, упутства за поправке и подршку поновних поруџбина, да флота остане доследна.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Разговарајте о свом клубском пројекту SUP',
    },
    {
      slug: 'school-sup',
      navLabel: 'Школски програм веслачких дасака',
      metaTitle: 'Школска опрема SUP | Веслачке даске по мери за образовање',
      metaDescription:
        'Обезбедите безбедна и поуздана решења опреме SUP за школе, кампове и организације уз производну подршку по мери iSupfactory.',
      kicker: 'Школски програм веслачких дасака',
      serviceType: 'Опрема SUP за школе и програме',
      answer:
        'За школе и образовне програме испоручујемо стабилне даске погодне за почетнике, са одштампаним безбедносним упутствима, меко подметнутим веслима и заштитном опремом, димензионисане према броју ваших разреда и могућностима чувања. Стандардна производна серија је 90–100+ комада по ролни материјала од 150 m уз пилотске серије од 20–50 комада; рокови подржавају школски циклус набавке.',
      h1: 'Безбедна и поуздана решења SUP за школе и програме',
      intro: [
        'Школе различито управљају веслачким спортовима: велики разреди, различити нивои способности, строги безбедносни стандарди и образовни буџети. Наш школски програм обезбеђује стабилне даске пријатељске према почетницима, пакете прилагођене величинама разреда и савете из перспективе инструктора.',
        'Испоруке у већим количинама и подршка поновних поруџбина одржавају опрему доступном годину за годином за нове генерације ученика.',
      ],
      scenario: {
        title: 'Учите ученике веслачких спортова',
        body: 'Разреди су велики, а нивои способности се разликују. Потребне су вам стабилне и безбедне даске за почетнике, количине које одговарају величинама разреда и програм опреме који се уклапа у школски буџет и циклус набавке.',
      },
      pairs: [
        {
          problem: 'Ученицима је потребна највећа стабилност на води.',
          solution: 'Широке даске са високом запремином за почетнике и вишесместне даске, обликоване тако да опраштају почетничке грешке.',
        },
        {
          problem: 'Величине разреда захтевају доследну опрему у великом обиму.',
          solution: 'Програмске цене за велике количине за количине разреда, уз исти квалитет на свакој дасци.',
        },
        {
          problem: 'Инструктори обезбеђују безбедност уз ограничену помоћ.',
          solution: 'Даске долазе са јасним упутствима за употребу, а ми саветујемо о количинама и поставци за вашу водену површину.',
        },
        {
          problem: 'Опрема мора да издржи више генерација ученика.',
          solution: 'Ојачана конструкција плус резервни делови и подршка поновних поруџбина за дуг животни век програма.',
        },
      ],
      steps: [
        { title: 'Поделите свој програм', body: 'Величине разреда, водена површина, организација инструктора и буџетски циклус.' },
        { title: 'Саставите пакет', body: 'Типови дасака и количине, усаглашени са обуком, а не са нагађањима.' },
        { title: 'Одобрите узорак', body: 'Проверите стабилност, конструкцију и обраду на физичкој дасци.' },
        { title: 'Испоручите и обновите', body: 'Испорука у већим количинама, резервни делови и поновне поруџбине за нове генерације.' },
      ],
      caseStudy: {
        title: 'Школски програм водених спортова',
        body: 'Школа је покренула изборни предмет веслачких спортова са почетном флотом од 15 дасака и вишесместним даскама за прве часове. Инструктори су пријавили бржи напредак у првом часу на стабилним платформама, а програм је следеће године обновио опрему одговарајућом поновном поруџбином.',
        tags: ['Почетна флота', 'Покретање програма', 'Поруџбине за обнову'],
      },
      faqs: [
        {
          q: 'Која опрема SUP је погодна за школе?',
          a: 'Избор опреме SUP зависи од старости корисника, окружења употребе и захтева програма — широке, стабилне даске су стандардни избор за обуку.',
        },
        {
          q: 'Могу ли школе да прилагоде опрему SUP?',
          a: 'Да. Школе могу да прилагоде графике, боје и пакете опреме према свом програму.',
        },
        {
          q: 'Које даске су најбоље за школске часове SUP?',
          a: 'Широке, стабилне даске за почетнике и вишесместне даске су идеалне — њихова запремина опрашта почетничке грешке и држи их стабилним под више веслача.',
        },
        {
          q: 'Могу ли се количине прилагодити величинама наших разреда?',
          a: 'Да — програмске цене се граде око количина разреда, а бројке препоручујемо према вашој воденој површини и ротацији.',
        },
        {
          q: 'Да ли радите са школским роковима наручивања?',
          a: 'Да. Рокове узорака и производње планирамо око школских буџетских и сезонских циклуса.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Разговарајте о свом школском програму SUP',
    },
  ],
  he: [
    {
      slug: 'custom-sup',
      navLabel: 'ייצור SUP מותאם',
      metaTitle: 'פיתוח SUP מותאם | פתרונות לוחות פאדל מותאמים',
      metaDescription:
        'פתחו מוצרי SUP מותאמים עם iSupfactory. אנחנו תומכים בדרישות מוצר, בהתאמה אישית, באבות-טיפוס ובייצור עבור עסקים וארגונים.',
      kicker: 'יצרן לוחות SUP מותאמים',
      serviceType: 'פיתוח מוצרי SUP מותאמים',
      answer:
        'אנחנו מפתחים לוחות SUP מתנפחים מותאמים, לוחות קשיחים ואביזרים לפי הדרישה שלכם — צורה, גרפיקה, חומרים ואריזה — דרך הנדסה, דגימות וייצור. פרויקטים מותאמים מתחילים מ-90–100+ יחידות לגליל של 150 מ׳ (נפח); דגימות מוכנות בתוך 7–12 ימים, והייצור אורך 25–35 ימים לאחר הזמנת רכש (PO) מאושרת ומקדמה.',
      h1: 'מוצרי SUP מותאמים, בנויים סביב הדרישות שלכם',
      intro: [
        'אתם צריכים לוחות פאדל שבנויים לפי המפרט שלכם — צורה, גרפיקה, חומרים, אריזה — בלי לנהל מפעל בעצמכם. אנחנו שותף הייצור שלוקח את הדרישה שלכם ומחזיר מוצר מוגמר שניתן לשווק.',
        'כל פרויקט מנוהל על ידי מומחה ייעודי שאחראי על העיצוב, הדגימות, הייצור והאספקה, כך שתמיד תדעו איפה ההזמנה שלכם עומדת.',
      ],
      scenario: {
        title: 'אתם צריכים לוחות שבנויים לפי המפרט שלכם',
        body: 'דרישת מוצר — לא בחירה מקטלוג. העדפות הצורה שלכם, הגרפיקה שלכם, רמת האיכות שלכם, האריזה שלכם. אנחנו מהנדסים, מדגימים ומייצרים את המוצר על פלטפורמות מוכחות, עם גמישות החל מהריצה הקטנה הראשונה.',
      },
      pairs: [
        {
          problem: 'קטלוגים של מפעלים מציעים רק דגמים סטנדרטיים שאי אפשר לשנות.',
          solution: 'אנחנו מייצרים לוחות מותאמים עם הצורות, הגרפיקה והמפרטים שלכם — מהדגימה הראשונה ועד ריצות ייצור מלאות.',
        },
        {
          problem: 'כמויות מינימליות גבוהות נועלות אתכם במלאי עוד לפני שהשוק אומת.',
          solution: 'ייצור מותאם בנפח מתחיל מ-90–100+ יחידות לעיצוב, ואילו ריצות פיילוט על פלטפורמות קיימות מתחילות מ-20–50 יחידות — כך הריצות הראשונות נשארות קטנות ומחיר היחידה נשאר הוגן.',
        },
        {
          problem: 'אין לכם צוות עיצוב או הנדסה מהצד שלכם.',
          solution: 'צוות העיצוב וההנדסה הפנימי שלנו הופך רעיון, סקיצה או לוח ייחוס לשרטוטים מוכנים לייצור.',
        },
        {
          problem: 'איכות מפעל בלתי מוכרת ותקשורת איטית.',
          solution: 'מומחה פרויקטים אחראי מההתחלה ועד הסוף על הדגימות, אבני הדרך של ה-QC ולוחות הזמנים לאספקה — נקודת קשר אחת, עדכונים ברורים.',
        },
      ],
      steps: [
        { title: 'הגשת הפרויקט שלכם', body: 'ספרו לנו את הדרישות שלכם, או שתפו סקיצות ותמונות ייחוס.' },
        { title: 'עיצוב ודגימה', body: 'אנחנו מפתחים שרטוטים ושולחים דגימה פיזית בתוך 7–12 ימים.' },
        { title: 'אישור וייצור', body: 'לאחר האישור שלכם הייצור אורך 25–35 ימים עם QC במספר נקודות ביקורת.' },
        { title: 'אספקה והזמנות חוזרות', body: 'ייצוא לכל העולם באריזה מקצועית, בתוספת תמיכה בהזמנות חוזרות באיכות עקבית.' },
      ],
      caseStudy: {
        title: 'הרחבת קו מוצרים של מותג אאוטדור',
        body: 'מותג ציוד אאוטדור נכנס לספורט הפאדל עם לוח touring ממותג. פיתחנו את הלוח מסקיצה גולמית, הגענו לאישור דגימה בתוך 15 ימים וייצרנו את ריצת הייצור הראשונה בתוך 25–35 ימים.',
        tags: ['פיתוח לוח', 'גרפיקה ממותגת', 'ריצת ייצור ראשונה'],
      },
      faqs: [
        {
          q: 'האם אתם יכולים לפתח מוצר SUP מהרעיון שלי?',
          a: 'כן. אנחנו עוזרים להעריך את הדרישות שלכם ולפתח פתרון מוכן לייצור — מקונספט ושרטוטים ועד דגימה פיזית.',
        },
        {
          q: 'האם אפשר להתאים אישית את הגרפיקה והצבעים של ה-SUP?',
          a: 'כן. גרפיקה מותאמת, צבעים ואלמנטים של מיתוג ניתנים לפיתוח בהתאם לדרישות הפרויקט.',
        },
        {
          q: 'מהי כמות ההזמנה המינימלית לייצור SUP מותאם?',
          a: 'ייצור מותאם בנפח מתחיל מ-90–100+ יחידות לעיצוב, עם ריצות פיילוט מ-20–50 יחידות על פלטפורמות קיימות. כמויות גדולות יותר פותחות תמחור יחידה טוב יותר, והזמנות חוזרות שומרות על התבניות והעיצובים שלכם.',
        },
        {
          q: 'מה ניתן להתאמה אישית בלוח?',
          a: 'צורה ומידות, מבנה וחומרים, גרפיקה ולוגו, פריסת משטח EVA, אביזרים (משוט, משאבה, תיק) ואריזה.',
        },
        {
          q: 'האם אתם מספקים דגימות לפני הייצור?',
          a: 'כן — דגימה פיזית מיוצרת ומאושרת לפני כל ריצת ייצור. זמן הדגימה הוא בדרך כלל 7–12 ימים.',
        },
        {
          q: 'האם אתם יכולים לעבוד רק עם נכסי המותג שלי, בלי צוות עיצוב מלא?',
          a: 'כן. צוות העיצוב שלנו מפתח אמנות מוכנה לייצור מהלוגו, מצבעי המותג או מקונספט גולמי שלכם.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'דיון בפרויקט ה-SUP המותאם שלכם',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'לוחות פאדל במותג פרטי',
      metaTitle: 'ייצור SUP במותג פרטי | ייצור SUP מותאם',
      metaDescription:
        'iSupfactory מספק תמיכת ייצור SUP במותג פרטי למותגים קיימים ומסייע לפתח מוצרי SUP מותאמים — ממפרט ועד ייצור.',
      kicker: 'לוחות פאדל במותג פרטי',
      serviceType: 'ייצור SUP במותג פרטי',
      answer:
        'מותג פרטי שם את המותג שלכם על פלטפורמות SUP מוכחות ומוכנות לייצור, בלי תבניות חדשות. בחרו דגם בסיס, הוסיפו את הלוגו, הצבעים, האריזה והאביזרים שלכם, והזמינו מ-90–100+ יחידות לגליל של 150 מ׳ (נפח). זו הדרך המהירה והפחות מסוכנת ביותר להשיק; דגימות תוך 7–12 ימים וייצור תוך 25–35 ימים לאחר הזמנת רכש (PO).',
      h1: 'תמיכת ייצור SUP במותג פרטי עבור המותג שלכם',
      intro: [
        'ייצור במותג פרטי מאפשר לכם להשיק קו לוחות פאדל תחת המותג שלכם בלי להשקיע בתבניות או במפעל. הלוגו, הצבעים והאריזה שלכם הולכים על פלטפורמות שאיכותן אומתה, בכמויות שגדלות יחד עם הביקוש.',
        'אנחנו מטפלים בצד של המוצר כדי שתוכלו להתמקד בצד של המותג: עיצוב, אריזה וניהול ההזמנות החוזרות מטופלים אצלנו.',
      ],
      scenario: {
        title: 'יש לכם מותג — ואתם צריכים מוצר תחתיו',
        body: 'זהות מותג בלי מלאי. אתם רוצים קו לוחות פאדל שניתן למכור שנושא את השם שלכם, בכמות שמתאימה לשלב שבו אתם נמצאים — מאצוות אימות ראשונה ועד הזמנות חוזרות של ציים שלמים.',
      },
      pairs: [
        {
          problem: 'מיתוג רק על מדבקה — המוצר עדיין נראה גנרי.',
          solution: 'שילוב מותג מלא: גרפיקת לוח, לוגו, פריסת משטח EVA, משוט, משאבה, תיק ואריזה ממותגים.',
        },
        {
          problem: 'הזמנות ראשונות מכריחות אתכם לקנות מאות יחידות שאולי לא תמכרו.',
          solution: 'התחילו עם אצוות פיילוט של 20–50 יחידות על פלטפורמה סטנדרטית, ואז הרחיבו לריצת נפח סטנדרטית מ-90–100+ יחידות — אמתו את השוק לפני אצוות גדולות.',
        },
        {
          problem: 'פיתוח עיצוב ואריזה מרגיש בלתי מושג.',
          solution: 'צוות העיצוב שלנו הופך את נכסי המותג שלכם לאמנות לוח ואריזה מוכנה לייצור.',
        },
        {
          problem: 'הזמנות חוזרות סוטות באיכות או בזמינות.',
          solution: 'התבניות והעיצובים נשארים שלכם, וההזמנות החוזרות רצות על אותן פלטפורמות מאומתות באיכות עקבית.',
        },
      ],
      steps: [
        { title: 'שיתוף המותג שלכם', body: 'שלחו את הלוגו, הצבעים וכל נכסי מותג קיימים.' },
        { title: 'פיתוח אמנות', body: 'אנחנו מעצבים גרפיקת לוח, פריסת EVA ואריזה סביב המותג שלכם.' },
        { title: 'אישור דגימה', body: 'דגימה פיזית מאשרת צבעים, גימור ואריזה.' },
        { title: 'ייצור ואספקה', body: 'ייצור לפי הכמות שלכם, עם QC וייצוא מטופלים מקצה לקצה.' },
      ],
      caseStudy: {
        title: 'מותג חדש, הזמנת ייצור ראשונה',
        body: 'קמעונאי ספורט השיק קו לוחות פאדל משלו החל מלוגו בלבד. פיתחנו את מלוא אמנות הלוח והאריזה, ייצרנו ריצה ראשונה של 50 יחידות לבדיקת שוק, ואז הרחבנו להזמנת ייצור מלאה בתוך עונה אחת.',
        tags: ['פיתוח מותג', 'עיצוב אריזה', 'הגדלת ייצור'],
      },
      faqs: [
        {
          q: 'מהו ייצור SUP במותג פרטי?',
          a: 'ייצור SUP במותג פרטי מאפשר לעסקים למכור מוצרי SUP תחת המותג שלהם, עם מפרטים מותאמים ותמיכת ייצור.',
        },
        {
          q: 'האם מותגים קיימים יכולים לפתח מוצרי SUP חדשים?',
          a: 'כן. iSupfactory תומך במותגים שרוצים להתרחב למוצרי SUP — בחירת מוצרים, כוונון מפרטים, גרפיקה מותאמת וייצור.',
        },
        {
          q: 'מה כלול בתוכנית SUP במותג פרטי?',
          a: 'המותג שלכם על הלוח עצמו — גרפיקה, לוגו, משטח EVA — בתוספת משוט, משאבה, תרמיל ואריזה ממותגים לפי בקשה: מוצר שלם הניתן למכירה תחת השם שלכם.',
        },
        {
          q: 'האם העיצוב יכול להשתנות בין הזמנות?',
          a: 'כן. ברגע שנכסי המותג מוכנים לייצור, הזמנות חוזרות יכולות לרענן גרפיקה, צבעים או אריזה בכל עת.',
        },
        {
          q: 'יש לנו רק לוגו. האם אתם עדיין יכולים לעזור?',
          a: 'כן. צוות העיצוב שלנו מפתח את מלוא אמנות הלוח והאריזה מהלוגו ומצבעי המותג שלכם.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'דיון בפרויקט המותג הפרטי שלכם',
    },
    {
      slug: 'resort-sup',
      navLabel: 'לוחות פאדל לאתרי נופש',
      metaTitle: 'ציוד SUP מותאם לאתרי נופש | לוחות ממותגים',
      metaDescription:
        'צרו ציוד SUP מותאם לאתרי נופש ולמלונות עם לוחות ממותגים, אביזרים ותמיכת ייצור מ-iSupfactory.',
      kicker: 'לוחות פאדל לאתרי נופש',
      serviceType: 'ציוד SUP לאתרי נופש ומלונות',
      answer:
        'אנחנו מספקים לוחות SUP מתנפחים ממותגים לאתרי נופש ומלונות, בנויים לשימוש אורחים יומיומי: מבנה drop-stitch בלחץ גבוה, תפרים מחוזקים ו-MOQ מדורג — מ-20–50 יחידות פיילוט ועד 90–100+ להצבת ציים שלמים. הלוחות נושאים את הלוגו והצבעים שלכם, ואנחנו מייעצים על אחסון, תחזוקה ולוחות זמנים להזמנות חוזרות.',
      h1: 'פתרונות ציוד SUP מותאמים לאתרי נופש ומלונות',
      intro: [
        'ציי לוחות פאדל באתרי נופש צריכים לשרוד שימוש אורחים יומיומי, להישמר בקלות בין העונות ולשאת את המותג שלכם. אנחנו בונים לוחות עמידים וידידותיים לאורחים בצבעים שלכם, ומעצבים את תוכנית הצי סביב הפעילות שלכם.',
        'כמויות מומלצות מתוך דפוסי שימוש, לא ניחושים — ותוכניות הזמנות חוזרות שומרות על הצי רענן עונה אחר עונה.',
      ],
      scenario: {
        title: 'אתם מפעילים פעילויות מים לאורחים',
        body: 'אורחים מצפים לחוויית מים בלתי נשכחת, והציוד מייצג את הנכס שלכם. אתם צריכים לוחות עמידים מספיק להשכרה יומיומית, קלים לאחסון וממותגים להתאים לאתר הנופש.',
      },
      pairs: [
        {
          problem: 'ציי אורחים נשחקים מהר בשימוש השכרה יומיומי.',
          solution: 'מבנה בדרגת השכרה עם דפנות מחוזקות וחומרים עמידים ל-UV, שנבנה למפגשים חוזרים.',
        },
        {
          problem: 'שטח האחסון מוגבל מחוץ לעונה.',
          solution: 'אפשרויות מתנפחות נוחות לאחסון, שנארזות במחסן אחד כשהעונה מסתיימת.',
        },
        {
          problem: 'הציוד נראה גנרי, לא כמו הנכס שלכם.',
          solution: 'גרפיקת לוח מלאה, לוגו ומיתוג EVA בצבעי אתר הנופש שלכם — לרבות אביזרים ממותגים.',
        },
        {
          problem: 'החלפת הצי ורענונו אינן מתואמות.',
          solution: 'תוכנית הזמנות חוזרות לצי באיכות עקבית, עם תמיכה בחלקי חילוף והכוונה כנה בכמויות.',
        },
      ],
      steps: [
        { title: 'תיאור הפעילות שלכם', body: 'היקף אורחים, קו חוף, אחסון ואורך עונה.' },
        { title: 'קבלת תוכנית צי', body: 'אנחנו ממליצים על סוגי לוחות וכמויות לפי דפוסי שימוש.' },
        { title: 'אישור דגימה ממותגת', body: 'הצבעים והלוגו שלכם מאושרים על לוח פיזי.' },
        { title: 'קבלה ותחזוקה', body: 'אספקה, חלקי חילוף ותוכנית הזמנות חוזרות לעונות הבאות.' },
      ],
      caseStudy: {
        title: 'צי אורחים באתר נופש חופי',
        body: 'אתר נופש חופי צייד את תוכנית החוף שלו ב-40 לוחות מתנפחים ממותגים בצבעי האתר, לרבות משוטים ומשאבות ממותגים. הלוחות נשמרים במחסן אחד מחוץ לעונה, והצי רוענן לאחר העונה השנייה באיכות עקבית.',
        tags: ['צי אורחים ממותג', 'אחסון מתנפחים', 'רענון עונתי'],
      },
      faqs: [
        {
          q: 'האם אתרי נופש יכולים להתאים אישית ציוד SUP עם הלוגו שלהם?',
          a: 'כן. אתרי נופש יכולים להתאים גרפיקה, צבעים ואביזרים לפי דרישות הפרויקט — מיתוג לוח מלא בצבעי הנכס שלכם.',
        },
        {
          q: 'האם אתם יכולים לספק מספר יחידות SUP לפעילות אתרי נופש?',
          a: 'כן. ניתן לפתח פתרונות ייצור לפי דרישות הצי — מצי התחלתי ועד תוכניות רענון עונתי.',
        },
        {
          q: 'כמה לוחות צריך אתר נופש?',
          a: 'רוב אתרי הנופש מתחילים עם 20–50 לוחות ומתאימים לפי הביקוש. אנחנו ממליצים כמויות לפי היקף האורחים וקו החוף שלכם, לא ניחושים.',
        },
        {
          q: 'האם לוחות מתנפחים מתאימים לשימוש באתרי נופש?',
          a: 'כן. לוחות SUP מתנפחים מודרניים עמידים במיוחד וקלים הרבה יותר לאחסון ולתובלה — הבחירה הפופולרית לאתרי נופש עם אחסון מוגבל.',
        },
        {
          q: 'האם הצי יכול לשאת את הלוגו והצבעים שלנו?',
          a: 'כן — גרפיקת לוח מלאה, הדפסת לוגו, מיתוג משטח EVA ואביזרים ממותגים — כולם חלק מתוכנית אתרי הנופש.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'בקשת פתרון SUP לאתרי נופש',
    },
    {
      slug: 'club-sup',
      navLabel: 'לוחות SUP קבוצתיים מותאמים',
      metaTitle: 'ציוד SUP מותאם למועדונים ולקבוצות',
      metaDescription:
        'iSupfactory מספק פתרונות ציוד SUP מותאמים למועדונים, לקבוצות ולאירועים, לרבות גרפיקה, מפרטים ותמיכת ייצור.',
      kicker: 'לוחות SUP קבוצתיים מותאמים',
      serviceType: 'ציוד SUP למועדונים ולקבוצות',
      answer:
        'מועדונים וקבוצות מקבלים ציים עמידים ועקביים בצבעים שלהם: מיקום לוגו, אורכי משוט מותאמים וחבילות אביזרים על מפרט לוח אחד מאוחד, כך שתיקונים וחלקי חילוף נשארים פשוטים לאורך הזמנות חוזרות. ה-MOQ מתחיל מ-90–100+ יחידות (נפח); ריצות פיילוט מ-20–50 יחידות זמינות לאימות המפרט תחילה.',
      h1: 'ציוד SUP מותאם למועדונים ולקבוצות',
      intro: [
        'מועדוני פאדל צריכים לוחות ששורדים אימונים יומיומיים, נראים כמו הקבוצה ונשארים עקביים לאורך הזמנות חוזרות. אנחנו מייצרים לוחות קבוצה מותאמים עם השם והצבעים של המועדון שלכם, בתמחור ידידותי לציים.',
        'תוכניות מועדונים כוללות גם את הצד המעשי: חלקי חילוף, הנחיות תיקון ותמיכה בהזמנות חוזרות באותה איכות.',
      ],
      scenario: {
        title: 'המועדון שלכם מקיים אימונים ומפגשי קבוצה',
        body: 'חברים משתמשים בלוחות מדי יום, והלוחות מייצגים את המועדון באירועים ובתחרויות. אתם רוצים ציוד קבוצתי עמיד עם מיתוג המועדון, בלי לנהל בעצמכם את הקשרים עם המפעל.',
      },
      pairs: [
        {
          problem: 'לוחות אימון סופגים שימוש חוזר וכבד.',
          solution: 'מבנה מחוזק שנבנה לשימוש מקצועי יומיומי, עם הנחיות תיקון ותמיכה בחלקי חילוף.',
        },
        {
          problem: 'הציים נראים לא תואמים ולא ממותגים.',
          solution: 'שם המועדון, הצבעים והלוגו מודפסים על כל לוח, לצי קבוצתי מאוחד.',
        },
        {
          problem: 'הגדלת הצי פירושה חיפוש אחר מלאי תואם.',
          solution: 'ההזמנות החוזרות רצות על אותן פלטפורמות מאומתות, כך שלוחות חדשים תואמים לקיימים.',
        },
        {
          problem: 'תקציבי הציים מצומצמים.',
          solution: 'תמחור לציים וגורם קשר ייעודי להזמנות חוזרות, לחלקים ולשאלות תחזוקה.',
        },
      ],
      steps: [
        { title: 'ספרו לנו על המועדון', body: 'מספר חברים, סוגי מפגשים וציוד נוכחי.' },
        { title: 'בחירת סוגי לוחות', body: 'צורות אימון, מתחילים וקבוצה שמתאימות לתוכנית שלכם.' },
        { title: 'הוספת מיתוג מועדון', body: 'השם, הצבעים והלוגו שלכם על הלוחות והאביזרים.' },
        { title: 'הזמנה וצמיחה', body: 'אספקת צי, חלקי חילוף והזמנות חוזרות עקביות.' },
      ],
      caseStudy: {
        title: 'רענון צי מועדון',
        body: 'מועדון פאדל חידש את המיתוג ורענן את הצי שלו ב-25 לוחות אימון ממותגים וחלקי חילוף. החברים מתאמנים על ציוד תואם, והמועדון הרחיב את הצי בעונה שאחר כך בהזמנה חוזרת זהה.',
        tags: ['מיתוג מועדון', 'רענון צי', 'תמיכה בחלקי חילוף'],
      },
      faqs: [
        {
          q: 'האם מועדוני SUP יכולים להתאים אישית לוחות קבוצה?',
          a: 'כן. מועדונים יכולים להתאים גרפיקה, צבעים וקונפיגורציות מוצר — שם המועדון, הצבעים והלוגו על כל לוח.',
        },
        {
          q: 'האם אתם יכולים לתמוך בייצור SUP לאירועים?',
          a: 'כן. ניתן לפתח תכנון ייצור לפי דרישות האירוע, לרבות לוחות ואביזרים במהדורת אירוע.',
        },
        {
          q: 'אילו לוחות הכי מתאימים לאימוני מועדון?',
          a: 'לוחות יציבים ועמידים שמתאימים לרמת החברים שלכם — צורות רחבות למתחילים לשיעורים, צורות touring לאימוני מרחק.',
        },
        {
          q: 'האם אתם מציעים תמחור ציים למועדונים?',
          a: 'כן — תמחור נפח חל על ציי מועדונים, עם גורם קשר ייעודי להזמנות חוזרות, לחלקים ולשאלות תחזוקה.',
        },
        {
          q: 'האם ניתן לתקן או להחליף לוחות פגומים?',
          a: 'אנחנו מספקים חלקי חילוף, הנחיות תיקון ותמיכה בהזמנות חוזרות כדי שהצי יישאר עקבי.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'דיון בפרויקט ה-SUP של המועדון שלכם',
    },
    {
      slug: 'school-sup',
      navLabel: 'תוכנית לוחות פאדל לבתי ספר',
      metaTitle: 'ציוד SUP לבתי ספר | לוחות פאדל מותאמים לחינוך',
      metaDescription:
        'ספקו פתרונות ציוד SUP בטוחים ואמינים לבתי ספר, למחנות ולארגונים עם תמיכת ייצור מותאמת מ-iSupfactory.',
      kicker: 'תוכנית לוחות פאדל לבתי ספר',
      serviceType: 'ציוד SUP לבתי ספר ולתוכניות',
      answer:
        'עבור בתי ספר ותוכניות חינוך אנחנו מספקים לוחות יציבים וידידותיים למתחילים עם הנחיות בטיחות מודפסות, משוטים מרופדים ואביזרי הגנה, במידות שמתאימות למספר הכיתות ולהיקף האחסון שלכם. אצוות הנפח הסטנדרטית היא 90–100+ יחידות לגליל של 150 מ׳, עם ריצות פיילוט מ-20–50 יחידות; לוחות הזמנים תואמים את מחזור הרכש של בית הספר.',
      h1: 'פתרונות SUP בטוחים ואמינים לבתי ספר ולתוכניות',
      intro: [
        'בתי ספר מנהלים ספורט פאדל בצורה שונה: כיתות גדולות, רמות מיומנות מעורבות, דרישות בטיחות נוקשות ותקציבי חינוך. תוכנית בתי הספר שלנו מספקת לוחות יציבים וידידותיים למתחילים, אפשרויות חבילה שמתאימות לגדלי כיתות והכוונה מנקודת מבט של מדריכים.',
        'אספקה בכמויות גדולות ותמיכה בהזמנות חוזרות שומרות על הציוד זמין שנה אחר שנה עבור מחזורי תלמידים חדשים.',
      ],
      scenario: {
        title: 'אתם מלמדים ספורט פאדל לתלמידים',
        body: 'הכיתות גדולות ורמות המיומנות מגוונות. אתם צריכים לוחות יציבים ובטוחים למתחילים, כמויות שמתאימות לגדלי הכיתות ותוכנית ציוד שמשתלבת בתקציב ובמחזור הרכש של בית ספר.',
      },
      pairs: [
        {
          problem: 'תלמידים זקוקים ליציבות מרבית על המים.',
          solution: 'לוחות מתחילים רחבים ובעלי נפח גבוה ולוחות מרובי משתתפים, שעוצבו לסלוח על טעויות מתחילים.',
        },
        {
          problem: 'גדלי הכיתות דורשים ציוד עקבי בהיקף גדול.',
          solution: 'תמחור תוכנית לכמויות כיתה, עם אותה איכות בכל לוח.',
        },
        {
          problem: 'מדריכים מנהלים את הבטיחות בעזרה מוגבלת.',
          solution: 'הלוחות מגיעים עם הנחיות שימוש ברורות, ואנחנו מייעצים על כמויות ופריסה לשטח המים שלכם.',
        },
        {
          problem: 'הציוד חייב לשרוד מספר מחזורי תלמידים.',
          solution: 'מבנה מחוזק בתוספת חלקי חילוף ותמיכה בהזמנות חוזרות לחיי תוכנית ארוכים.',
        },
      ],
      steps: [
        { title: 'שיתוף התוכנית שלכם', body: 'גדלי כיתות, שטח מים, מבנה מדריכים ומחזור תקציב.' },
        { title: 'בניית החבילה', body: 'סוגי לוחות וכמויות שמתאימים להוראה, לא לניחושים.' },
        { title: 'אישור דגימה', body: 'בדקו יציבות, מבנה וגימור על לוח פיזי.' },
        { title: 'אספקה וחידוש', body: 'אספקה בכמויות גדולות, חלקי חילוף והזמנות חוזרות למחזורים חדשים.' },
      ],
      caseStudy: {
        title: 'תוכנית ספורט מים בבית ספר',
        body: 'בית ספר השיק מקצוע בחירה בספורט פאדל עם צי התחלתי של 15 לוחות ולוחות מרובי משתתפים לשיעורים הראשונים. המדריכים דיווחו על התקדמות מהירה יותר במפגש הראשון על הפלטפורמות היציבות, והתוכנית חידשה את הציוד בהזמנה תואמת בשנה שלאחר מכן.',
        tags: ['צי למתחילים', 'השקת תוכנית', 'הזמנות חידוש'],
      },
      faqs: [
        {
          q: 'איזה ציוד SUP מתאים לבתי ספר?',
          a: 'בחירת ציוד SUP תלויה בגיל המשתמשים, בסביבת השימוש ובדרישות התוכנית — לוחות רחבים ויציבים הם הבחירה הסטנדרטית להוראה.',
        },
        {
          q: 'האם בתי ספר יכולים להתאים אישית ציוד SUP?',
          a: 'כן. בתי ספר יכולים להתאים גרפיקה, צבעים וחבילות ציוד לפי התוכנית שלהם.',
        },
        {
          q: 'אילו לוחות הכי מתאימים לשיעורי SUP בבית ספר?',
          a: 'לוחות מתחילים רחבים ויציבים ולוחות מרובי משתתפים הם האידיאליים — הנפח שלהם סלחני למתחילים ושומר על יציבות גם עם מספר רוכבים.',
        },
        {
          q: 'האם הכמויות יכולות להתאים לגדלי הכיתות שלנו?',
          a: 'כן — תמחור התוכנית נבנה סביב כמויות כיתה, ואנחנו ממליצים מספרים לפי שטח המים והסבבים שלכם.',
        },
        {
          q: 'האם אתם עובדים עם לוחות זמנים של רכש בתי ספר?',
          a: 'כן. אנחנו מתכננים את זמני הדגימה והייצור סביב מחזורי התקציב והעונה של בית הספר.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'דיון בתוכנית ה-SUP הבית-ספרית שלכם',
    },
  ],
  ms: [
    {
      slug: 'custom-sup',
      navLabel: 'Pengeluaran SUP Tersuai',
      metaTitle: 'Pembangunan SUP Tersuai | Penyelesaian Papan Dayung Tersuai',
      metaDescription:
        'Bangunkan produk SUP tersuai bersama iSupfactory. Kami menyokong keperluan produk, penerapan, prototaip dan pembuatan untuk perniagaan dan organisasi.',
      kicker: 'Pengeluar SUP Tersuai',
      serviceType: 'Pembangunan Produk SUP Tersuai',
      answer:
        'Kami membangunkan SUP tiup, papan keras dan aksesori tersuai daripada keperluan anda — bentuk, grafik, material dan pembungkusan — melalui kejuruteraan, pensampelan dan pengeluaran. Projek tersuai bermula dari 90–100+ unit setiap gulungan 150 m (volum); sampel dihantar dalam masa 7–12 hari, dan pengeluaran mengambil masa 25–35 hari selepas PO dan deposit disahkan.',
      h1: 'Produk SUP Tersuai Dibina Mengikut Keperluan Anda',
      intro: [
        'Anda memerlukan papan dayung yang dibina mengikut spesifikasi anda — bentuk, grafik, material, pembungkusan — tanpa menguruskan kilang sendiri. Kami ialah rakan kongsi pembuatan yang mengambil keperluan anda dan memulangkan produk yang siap dihantar.',
        'Setiap projek dikendalikan oleh pakar khusus yang mengurus reka bentuk, sampel, pengeluaran dan penghantaran, supaya anda sentiasa tahu kedudukan pesanan anda.',
      ],
      scenario: {
        title: 'Anda memerlukan papan yang dibina mengikut spesifikasi anda',
        body: 'Ini keperluan produk — bukan pilihan katalog. Keutamaan bentuk anda, grafik anda, tahap kualiti anda, pembungkusan anda. Kami merekayasa, menyampel dan mengeluarkannya di platform yang terbukti, dengan fleksibiliti sejak kelompok kecil pertama.',
      },
      pairs: [
        {
          problem: 'Katalog kilang hanya menawarkan reka bentuk stok yang tidak boleh anda ubah.',
          solution: 'Kami mengeluarkan papan tersuai dengan bentuk, grafik dan spesifikasi anda — daripada sampel pertama hingga kelompok pengeluaran penuh.',
        },
        {
          problem: 'Kuantiti minimum besar mengunci anda pada inventori sebelum pasaran disahkan.',
          solution: 'Pengeluaran volum tersuai bermula dari 90–100+ unit setiap reka bentuk, manakala kelompok pilot di platform sedia ada bermula dari 20–50 unit — jadi kelompok pertama kekal kecil sementara harga unit kekal adil.',
        },
        {
          problem: 'Anda tiada pasukan reka bentuk atau kejuruteraan di pihak anda.',
          solution: 'Pasukan reka bentuk dan kejuruteraan dalaman kami menukar idea, lakaran atau papan rujukan menjadi lukisan sedia pengeluaran.',
        },
        {
          problem: 'Kualiti kilang tidak diketahui dan komunikasi lambat.',
          solution: 'Pakar projek memegang sampel, penanda aras QC dan garis masa penghantaran dari mula hingga tamat — satu titik hubungan, kemas kini yang jelas.',
        },
      ],
      steps: [
        { title: 'Hantar projek anda', body: 'Beritahu kami keperluan anda, atau kongsi lakaran dan imej rujukan.' },
        { title: 'Reka bentuk dan sampel', body: 'Kami membangunkan lukisan dan menghantar sampel fizikal dalam masa 7–12 hari.' },
        { title: 'Luluskan dan keluarkan', body: 'Selepas kelulusan anda, pengeluaran mengambil masa 25–35 hari dengan QC berbilang titik.' },
        { title: 'Hantar dan pesan semula', body: 'Eksport ke seluruh dunia dengan pembungkusan profesional, serta sokongan pesanan semula pada kualiti yang konsisten.' },
      ],
      caseStudy: {
        title: 'Pengembangan produk jenama luar rumah',
        body: 'Sebuah jenama kelengkapan luar rumah memasuki sukan dayung dengan papan touring berjenama. Kami membangunkan papan itu daripada lakaran kasar, mencapai kelulusan sampel dalam masa 15 hari dan mengeluarkan kelompok pengeluaran pertama dalam masa 25–35 hari.',
        tags: ['Pembangunan papan', 'Grafik berjenama', 'Kelompok pengeluaran pertama'],
      },
      faqs: [
        {
          q: 'Bolehkah anda membangunkan produk SUP daripada idea saya?',
          a: 'Ya. Kami membantu menilai keperluan anda dan membangunkan penyelesaian sedia pengeluaran — daripada konsep dan lukisan hingga sampel fizikal.',
        },
        {
          q: 'Bolehkah saya terapkan grafik dan warna SUP tersuai?',
          a: 'Ya. Grafik tersuai, warna dan elemen penjenamaan boleh dibangunkan mengikut keperluan projek.',
        },
        {
          q: 'Berapakah pesanan minimum untuk pengeluaran SUP tersuai?',
          a: 'Pengeluaran volum tersuai bermula dari 90–100+ unit setiap reka bentuk, dengan kelompok pilot dari 20–50 unit di platform sedia ada. Kuantiti lebih besar membuka harga unit yang lebih baik, dan pesanan semula mengekalkan perkakasan dan reka bentuk anda.',
        },
        {
          q: 'Apa yang boleh diterapkan pada sebuah papan?',
          a: 'Bentuk dan dimensi, pembinaan dan material, grafik dan logo, susun atur pad EVA, aksesori (dayung, pam, beg) dan pembungkusan.',
        },
        {
          q: 'Adakah anda menyediakan sampel sebelum pengeluaran?',
          a: 'Ya — sampel fizikal dihasilkan dan diluluskan sebelum sebarang kelompok pengeluaran. Masa pensampelan lazimnya 7–12 hari.',
        },
        {
          q: 'Bolehkah anda mengendalikan aset jenama saya sahaja, tanpa pasukan reka bentuk penuh?',
          a: 'Ya. Pasukan reka bentuk kami membangunkan karya seni sedia pengeluaran daripada logo, warna jenama atau konsep kasar anda.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Bincang Projek SUP Tersuai Anda',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Papan Dayung Label Peribadi',
      metaTitle: 'Pengeluaran SUP Label Peribadi | Pengeluaran SUP Tersuai',
      metaDescription:
        'iSupfactory menyediakan sokongan pengeluaran SUP label peribadi untuk jenama sedia ada, membantu membangunkan produk SUP tersuai daripada spesifikasi hingga pengeluaran.',
      kicker: 'Papan Dayung Label Peribadi',
      serviceType: 'Pengeluaran SUP Label Peribadi',
      answer:
        'Label peribadi meletakkan jenama anda pada platform SUP yang terbukti dan sedia dikeluarkan tanpa perkakasan baharu. Pilih model asas, terapkan logo, warna, pembungkusan dan aksesori anda, dan pesan dari 90–100+ unit setiap gulungan 150 m (volum). Ia cara paling pantas dan berisiko paling rendah untuk dilancarkan; sampel mengambil masa 7–12 hari dan pengeluaran 25–35 hari selepas PO.',
      h1: 'Sokongan Pengeluaran SUP Label Peribadi Untuk Jenama Anda',
      intro: [
        'Pengeluaran label peribadi membolehkan anda melancarkan lini papan dayung di bawah jenama anda sendiri tanpa melabur dalam perkakasan atau kilang. Logo, warna dan pembungkusan anda diletakkan pada platform yang disahkan kualitinya, dengan kuantiti yang berkembang mengikut permintaan.',
        'Kami menyokong sisi produk supaya anda boleh fokus pada sisi jenama: reka bentuk, pembungkusan dan pengurusan pesanan semula dikendalikan oleh kami.',
      ],
      scenario: {
        title: 'Anda ada jenama — dan memerlukan produk di bawahnya',
        body: 'Identiti jenama tanpa inventori. Anda mahu lini papan dayung yang boleh dijual dengan nama anda, pada kuantiti yang sepadan dengan peringkat anda — daripada kelompok pengesahan pertama hingga armada berulang.',
      },
      pairs: [
        {
          problem: 'Penjenamaan hanya pada pelekat — produk itu masih kelihatan generik.',
          solution: 'Integrasi jenama penuh: grafik papan, logo, susun atur pad EVA, dayung, pam, beg dan pembungkusan berjenama.',
        },
        {
          problem: 'Pesanan pertama memaksa anda membeli ratusan unit yang mungkin tidak anda jual.',
          solution: 'Mulakan dengan kelompok pilot 20–50 unit di platform standard, kemudian tingkatkan ke kelompok volum standard dari 90–100+ unit — sahkan pasaran sebelum kelompok besar.',
        },
        {
          problem: 'Pembangunan reka bentuk dan pembungkusan terasa di luar jangkauan.',
          solution: 'Aset jenama anda ditukarkan menjadi karya seni papan dan pembungkusan sedia pengeluaran oleh pasukan reka bentuk kami.',
        },
        {
          problem: 'Pesanan semula hanyut dalam kualiti atau ketersediaan.',
          solution: 'Perkakasan dan reka bentuk kekal milik anda, dan pesanan semula dijalankan di platform yang sama yang telah disahkan pada kualiti yang konsisten.',
        },
      ],
      steps: [
        { title: 'Kongsi jenama anda', body: 'Hantar logo, warna dan sebarang aset jenama sedia ada anda.' },
        { title: 'Bangunkan karya seni', body: 'Kami mereka bentuk grafik papan, susun atur EVA dan pembungkusan di sekeliling jenama anda.' },
        { title: 'Luluskan sampel', body: 'Sampel fizikal mengesahkan warna, kemasan dan pembungkusan.' },
        { title: 'Keluarkan dan hantar', body: 'Pengeluaran mengikut kuantiti anda, dengan QC dan eksport dikendalikan hujung ke hujung.' },
      ],
      caseStudy: {
        title: 'Jenama baharu, pesanan pengeluaran pertama',
        body: 'Sebuah peruncit sukan melancarkan lini papan dayungnya sendiri daripada logo sahaja. Kami membangunkan keseluruhan karya seni papan dan pembungkusan, mengeluarkan kelompok pertama 50 unit untuk ujian pasaran, kemudian meningkatkan ke pesanan pengeluaran penuh dalam masa satu musim.',
        tags: ['Pembangunan jenama', 'Reka bentuk pembungkusan', 'Pengeluaran berskala'],
      },
      faqs: [
        {
          q: 'Apakah itu pengeluaran SUP label peribadi?',
          a: 'Pengeluaran SUP label peribadi membolehkan perniagaan menjual produk SUP di bawah jenama mereka sendiri dengan spesifikasi tersuai dan sokongan pengeluaran.',
        },
        {
          q: 'Bolehkah jenama sedia ada membangunkan produk SUP baharu?',
          a: 'Ya. iSupfactory menyokong jenama yang ingin mengembangkan ke produk SUP — pemilihan produk, penyesuaian spesifikasi, grafik tersuai dan pembuatan.',
        },
        {
          q: 'Apa yang termasuk dalam program SUP label peribadi?',
          a: 'Jenama anda pada papan itu sendiri — grafik, logo, pad EVA — ditambah dayung, pam, beg galas dan pembungkusan berjenama secara pilihan: produk lengkap yang boleh dijual di bawah nama anda.',
        },
        {
          q: 'Bolehkah reka bentuk berubah antara pesanan?',
          a: 'Ya. Sebaik sahaja aset jenama sedia pengeluaran, pesanan semula boleh menyegarkan grafik, warna atau pembungkusan pada bila-bila masa.',
        },
        {
          q: 'Kami hanya ada logo. Bolehkah anda tetap membantu?',
          a: 'Ya. Pasukan reka bentuk kami membangunkan keseluruhan karya seni papan dan pembungkusan daripada logo dan warna jenama anda.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Bincang Projek Label Peribadi Anda',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Papan Dayung Resort',
      metaTitle: 'Peralatan SUP Tersuai untuk Resort | Papan Berjenama',
      metaDescription:
        'Ciptakan peralatan SUP tersuai untuk resort dan hotel dengan papan berjenama, aksesori dan sokongan pengeluaran daripada iSupfactory.',
      kicker: 'Papan Dayung Resort',
      serviceType: 'Peralatan SUP Resort & Hotel',
      answer:
        'Kami membekalkan SUP tiup berjenama untuk resort dan hotel, dibina untuk penggunaan tetamu harian: pembinaan drop-stitch bertekanan tinggi, jahitan diperkukuh dan MOQ berperingkat dari 20–50 unit pilot hingga 90–100+ untuk pelancaran armada. Papan membawa logo dan warna anda, dan kami menasihati tentang penyimpanan, penyenggaraan dan jadual pesanan semula.',
      h1: 'Penyelesaian Peralatan SUP Tersuai Untuk Resort & Hotel',
      intro: [
        'Armada papan dayung resort perlu bertahan dengan penggunaan tetamu harian, disimpan dengan mudah antara musim dan membawa jenama anda. Kami membina papan tahan lama dan mesra tetamu dalam warna anda serta menyusun program armada mengikut operasi anda.',
        'Kuantiti disyorkan daripada corak penggunaan, bukan tekaan — dan program pesanan semula mengekalkan armada segar musim demi musim.',
      ],
      scenario: {
        title: 'Anda mengendalikan aktiviti air untuk tetamu',
        body: 'Tetamu menjangkakan pengalaman air yang mengesankan, dan peralatan mewakili harta anda. Anda memerlukan papan yang cukup tahan lama untuk sewaan harian, mudah disimpan, dan berjenama sepadan dengan resort.',
      },
      pairs: [
        {
          problem: 'Armada tetamu cepat haus dengan penggunaan sewaan harian.',
          solution: 'Pembinaan gred sewaan dengan rel diperkukuh dan material rintang UV, dibina untuk sesi berulang.',
        },
        {
          problem: 'Ruang penyimpanan terhad di luar musim.',
          solution: 'Pilihan tiup yang mesra penyimpanan yang boleh dimasukkan ke dalam satu stor apabila musim tamat.',
        },
        {
          problem: 'Peralatan kelihatan generik, tidak seperti harta anda.',
          solution: 'Grafik papan penuh, logo dan penjenamaan EVA dalam warna resort anda — termasuk aksesori berjenama.',
        },
        {
          problem: 'Penggantian dan penyegaran armada tidak terselaras.',
          solution: 'Program pesanan semula armada dengan kualiti konsisten, sokongan alat ganti dan panduan kuantiti yang jujur.',
        },
      ],
      steps: [
        { title: 'Huraikan operasi anda', body: 'Volum tetamu, garis pantai, penyimpanan dan panjang musim.' },
        { title: 'Dapatkan pelan armada', body: 'Kami mengesyorkan jenis papan dan kuantiti berdasarkan corak penggunaan.' },
        { title: 'Luluskan sampel berjenama', body: 'Warna dan logo anda disahkan pada papan fizikal.' },
        { title: 'Terima dan senggarakan', body: 'Penghantaran, alat ganti dan program pesanan semula untuk musim akan datang.' },
      ],
      caseStudy: {
        title: 'Armada tetamu resort pesisir pantai',
        body: 'Sebuah resort pesisir pantai melengkapi program pantainya dengan 40 papan tiup berjenama dalam warna resort, termasuk dayung dan pam berjenama. Papan disimpan dalam satu stor di luar musim, dan armada disegarkan semula selepas musim kedua pada kualiti yang konsisten.',
        tags: ['Armada tetamu berjenama', 'Penyimpanan tiup', 'Penyegaran bermusim'],
      },
      faqs: [
        {
          q: 'Bolehkah resort menterapkan peralatan SUP dengan logo mereka?',
          a: 'Ya. Resort boleh menterapkan grafik, warna dan aksesori mengikut keperluan projek — penjenamaan papan penuh dalam warna harta anda.',
        },
        {
          q: 'Bolehkah anda membekalkan berbilang unit SUP untuk operasi resort?',
          a: 'Ya. Penyelesaian pengeluaran boleh dibangunkan berdasarkan keperluan armada, daripada armada permulaan hingga program penyegaran bermusim.',
        },
        {
          q: 'Berapa banyak papan yang diperlukan oleh sebuah resort?',
          a: 'Kebanyakan resort bermula dengan 20–50 papan dan meningkatkan skala mengikut permintaan. Kami mengesyorkan kuantiti berdasarkan volum tetamu dan garis pantai anda, bukan tekaan.',
        },
        {
          q: 'Adakah papan tiup sesuai untuk penggunaan resort?',
          a: 'Ya. Papan SUP tiup moden sangat tahan lama dan jauh lebih mudah disimpan dan diangkut — pilihan popular untuk resort dengan penyimpanan terhad.',
        },
        {
          q: 'Bolehkah armada membawa logo dan warna kami?',
          a: 'Ya — grafik papan penuh, percetakan logo, penjenamaan pad EVA dan aksesori berjenama semuanya sebahagian daripada program resort.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Mohon Penyelesaian SUP Resort',
    },
    {
      slug: 'club-sup',
      navLabel: 'Papan Pasukan SUP Tersuai',
      metaTitle: 'Peralatan SUP Tersuai untuk Kelab & Pasukan',
      metaDescription:
        'iSupfactory menyediakan penyelesaian peralatan SUP tersuai untuk kelab, pasukan dan acara termasuk grafik, spesifikasi dan sokongan pengeluaran.',
      kicker: 'Papan Pasukan SUP Tersuai',
      serviceType: 'Peralatan SUP Kelab & Pasukan',
      answer:
        'Kelab dan pasukan mendapat armada tahan lama dan konsisten dalam warna mereka: peletakan logo, panjang dayung tersuai dan bundel aksesori pada satu spesifikasi papan standard, jadi pembaikan dan alat ganti kekal mudah merentas pesanan semula. MOQ bermula pada 90–100+ unit (volum); kelompok pilot dari 20–50 unit tersedia untuk mengesahkan spesifikasi terlebih dahulu.',
      h1: 'Peralatan SUP Tersuai Untuk Kelab Dan Pasukan',
      intro: [
        'Kelab dayung memerlukan papan yang bertahan dengan latihan harian, kelihatan seperti pasukan dan kekal konsisten merentas pesanan semula. Kami mengeluarkan papan pasukan tersuai dengan nama dan warna kelab anda, pada harga mesra armada.',
        'Program kelab juga merangkumi sisi praktikal: alat ganti, panduan pembaikan dan sokongan pesanan semula pada kualiti yang sama.',
      ],
      scenario: {
        title: 'Kelab anda mengendalikan latihan dan sesi pasukan',
        body: 'Papan digunakan oleh ahli setiap hari dan mewakili kelab di acara dan regatta. Anda mahu peralatan pasukan yang tahan lama dengan penjenamaan kelab, tanpa menguruskan hubungan kilang sendiri.',
      },
      pairs: [
        {
          problem: 'Papan latihan menerima penggunaan berulang yang berat.',
          solution: 'Pembinaan diperkukuh yang dibina untuk penggunaan profesional harian, dengan panduan pembaikan dan sokongan alat ganti.',
        },
        {
          problem: 'Armada kelihatan tidak sepadan dan tidak berjenama.',
          solution: 'Nama kelab, warna dan logo dicetak pada setiap papan untuk armada pasukan yang bersatu.',
        },
        {
          problem: 'Membesarkan armada bermakna memburu stok yang sepadan.',
          solution: 'Pesanan semula dijalankan di platform yang sama yang telah disahkan, jadi papan baharu sepadan dengan yang sedia ada.',
        },
        {
          problem: 'Belanjawan armada ketat.',
          solution: 'Harga armada dan seorang kenalan khusus untuk pesanan semula, alat ganti dan soalan penyenggaraan.',
        },
      ],
      steps: [
        { title: 'Ceritakan tentang kelab anda', body: 'Bilangan ahli, jenis sesi dan peralatan semasa.' },
        { title: 'Pilih jenis papan', body: 'Bentuk latihan, pemula dan pasukan yang sepadan dengan program anda.' },
        { title: 'Tambah penjenamaan kelab', body: 'Nama, warna dan logo anda pada papan dan aksesori.' },
        { title: 'Pesan dan berkembang', body: 'Bekalan armada, alat ganti dan pesanan semula yang konsisten.' },
      ],
      caseStudy: {
        title: 'Penyegaran armada kelab',
        body: 'Sebuah kelab dayung mengemas kini identiti jenamanya dan menyegarkan armadanya dengan 25 papan latihan berjenama dan alat ganti. Ahli berlatih dengan peralatan yang sepadan, dan kelab itu memperluaskan armada pada musim berikutnya dengan pesanan semula yang serupa.',
        tags: ['Penjenamaan kelab', 'Penyegaran armada', 'Sokongan alat ganti'],
      },
      faqs: [
        {
          q: 'Bolehkah kelab SUP menterapkan papan pasukan tersuai?',
          a: 'Ya. Kelab boleh menterapkan grafik, warna dan konfigurasi produk — nama kelab, warna dan logo pada setiap papan.',
        },
        {
          q: 'Bolehkah anda menyokong pengeluaran SUP berasaskan acara?',
          a: 'Ya. Perancangan pengeluaran boleh dibangunkan mengikut keperluan acara, termasuk papan dan aksesori edisi acara.',
        },
        {
          q: 'Papan apakah yang terbaik untuk latihan kelab?',
          a: 'Papan stabil dan tahan lama yang sesuai dengan tahap ahli anda — bentuk pemula lebar untuk pelajaran, bentuk touring untuk latihan jarak jauh.',
        },
        {
          q: 'Adakah anda menawarkan harga armada untuk kelab?',
          a: 'Ya — harga volum terpakai pada armada kelab, dengan seorang kenalan khusus untuk pesanan semula, alat ganti dan soalan penyenggaraan.',
        },
        {
          q: 'Bolehkah papan yang rosak dibaiki atau diganti?',
          a: 'Kami menyediakan alat ganti, panduan pembaikan dan sokongan pesanan semula supaya armada kekal konsisten.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Bincang Projek SUP Kelab Anda',
    },
    {
      slug: 'school-sup',
      navLabel: 'Program Papan Dayung Sekolah',
      metaTitle: 'Peralatan SUP Sekolah | Papan Dayung Tersuai untuk Pendidikan',
      metaDescription:
        'Sediakan penyelesaian peralatan SUP yang selamat dan dipercayai untuk sekolah, kem dan organisasi dengan sokongan pengeluaran tersuai daripada iSupfactory.',
      kicker: 'Program Papan Dayung Sekolah',
      serviceType: 'Peralatan SUP Sekolah & Program',
      answer:
        'Untuk sekolah dan program pendidikan kami membekalkan papan stabil dan mesra pemula dengan panduan keselamatan bercetak, dayung berlapik dan aksesori pelindung, bersaiz mengikut bilangan kelas dan tetapan penyimpanan anda. Kelompok volum standard ialah 90–100+ unit setiap gulungan 150 m dengan kelompok pilot dari 20–50 unit; masa penghantaran menyokong kitaran perolehan sekolah.',
      h1: 'Penyelesaian SUP Selamat Dan Dipercayai Untuk Sekolah Dan Program',
      intro: [
        'Sekolah mengendalikan sukan dayung secara berbeza: kelas besar, kebolehan bercampur, keperluan keselamatan ketat dan belanjawan pendidikan. Program sekolah kami menyediakan papan stabil dan mesra pemula, pilihan pakej yang sesuai dengan saiz kelas, dan panduan daripada perspektif jurulatih.',
        'Bekalan pukal dan sokongan pesanan semula mengekalkan peralatan tersedia tahun demi tahun untuk kumpulan pelajar baharu.',
      ],
      scenario: {
        title: 'Anda mengajar sukan dayung kepada pelajar',
        body: 'Kelas besar dan tahap kebolehan berbeza-beza. Anda memerlukan papan yang stabil dan selamat untuk pemula, kuantiti yang sepadan dengan saiz kelas, dan program peralatan yang sesuai dengan belanjawan sekolah dan kitaran perolehan.',
      },
      pairs: [
        {
          problem: 'Pelajar memerlukan kestabilan maksimum di atas air.',
          solution: 'Papan pemula lebar dan bervolum tinggi serta papan berbilang penumpang yang direka untuk memaafkan kesilapan pemula.',
        },
        {
          problem: 'Saiz kelas menuntut peralatan konsisten secara besar-besaran.',
          solution: 'Harga program pukal untuk kuantiti kelas, dengan kualiti yang sama pada setiap papan.',
        },
        {
          problem: 'Jurulatih mengurus keselamatan dengan bantuan terhad.',
          solution: 'Papan dilengkapi panduan penggunaan yang jelas, dan kami menasihati tentang kuantiti dan susun atur untuk kawasan air anda.',
        },
        {
          problem: 'Peralatan mesti bertahan merentasi berbilang kumpulan pelajar.',
          solution: 'Pembinaan diperkukuh ditambah alat ganti dan sokongan pesanan semula untuk hayat program yang panjang.',
        },
      ],
      steps: [
        { title: 'Kongsi program anda', body: 'Saiz kelas, kawasan air, susunan jurulatih dan kitaran belanjawan.' },
        { title: 'Bina pakejnya', body: 'Jenis papan dan kuantiti yang sepadan dengan pengajaran, bukan tekaan.' },
        { title: 'Luluskan sampel', body: 'Sahkan kestabilan, pembinaan dan kemasan pada papan fizikal.' },
        { title: 'Hantar dan baharui', body: 'Bekalan pukal, alat ganti dan pesanan semula untuk kumpulan baharu.' },
      ],
      caseStudy: {
        title: 'Program sukan air sekolah',
        body: 'Sebuah sekolah melancarkan mata pelajaran elektif sukan dayung dengan armada pemula 15 papan dan papan berbilang penumpang untuk pelajaran pertama. Jurulatih melaporkan kemajuan sesi pertama yang lebih pantas di platform stabil, dan program itu memperbaharui peralatan dengan pesanan semula yang sepadan pada tahun berikutnya.',
        tags: ['Armada pemula', 'Pelancaran program', 'Pesanan pembaharuan'],
      },
      faqs: [
        {
          q: 'Peralatan SUP apakah yang sesuai untuk sekolah?',
          a: 'Pemilihan peralatan SUP bergantung pada umur pengguna, persekitaran penggunaan dan keperluan program — papan lebar dan stabil ialah pilihan standard untuk pengajaran.',
        },
        {
          q: 'Bolehkah sekolah menterapkan peralatan SUP tersuai?',
          a: 'Ya. Sekolah boleh menterapkan grafik, warna dan pakej peralatan mengikut program mereka.',
        },
        {
          q: 'Papan apakah yang terbaik untuk pelajaran SUP sekolah?',
          a: 'Papan pemula lebar dan stabil serta papan berbilang penumpang adalah ideal — volumnya memaafkan kesilapan pemula dan kekal stabil dengan beberapa penunggang.',
        },
        {
          q: 'Bolehkah kuantiti sepadan dengan saiz kelas kami?',
          a: 'Ya — harga program dibina mengikut kuantiti kelas, dan kami mengesyorkan angka berdasarkan kawasan air dan giliran anda.',
        },
        {
          q: 'Adakah anda bekerja dengan garis masa perolehan sekolah?',
          a: 'Ya. Kami merancang masa pensampelan dan masa pengeluaran mengikut kitaran belanjawan dan musim sekolah.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Bincang Program SUP Sekolah Anda',
    },
  ],
  lt: [
    {
      slug: 'custom-sup',
      navLabel: 'Individuali SUP gamyba',
      metaTitle: 'Individuali SUP plėtra | Individualūs irklo lentų sprendimai',
      metaDescription:
        'Kurkite individualius SUP produktus su iSupfactory. Palaikome produkto reikalavimus, pritaikymą, prototipus ir gamybą įmonėms bei organizacijoms.',
      kicker: 'Individualių SUP gamintojas',
      serviceType: 'Individuali SUP produktų plėtra',
      answer:
        'Kuriame individualius pripučiamus SUP, kietas lentas ir priedus pagal jūsų reikalavimą — forma, grafika, medžiagos ir pakuotė — atlikdami inžineriją, pavyzdžių kūrimą ir gamybą. Individualūs projektai prasideda nuo 90–100+ vnt. vienam 150 m ritiniui (tūris); pavyzdžiai išsiunčiami per 7–12 dienų, o gamyba — 25–35 dienos po patvirtinto PU ir avanso.',
      h1: 'Individualūs SUP produktai pagal jūsų reikalavimus',
      intro: [
        'Jums reikia irklo lentų, pagamintų pagal jūsų specifikaciją — forma, grafika, medžiagos, pakuotė — nevaldant nuosavos gamyklos. Mes esame gamybos partneris, kuris paima jūsų reikalavimą ir grąžina paruoštą pristatyti produktą.',
        'Kiekvieną projektą prižiūri paskirtas specialistas, valdantis dizainą, pavyzdžius, gamybą ir pristatymą, todėl jūs visada žinote, kokioje stadijoje yra jūsų užsakymas.',
      ],
      scenario: {
        title: 'Jums reikia lentų, pagamintų pagal jūsų specifikaciją',
        body: 'Tai produkto reikalavimas — o ne katalogo pasirinkimas. Jūsų pageidaujama forma, jūsų grafika, jūsų kokybės lygis, jūsų pakuotė. Mes tai projektuojame, kuriame pavyzdžius ir gaminame patikrintose platformose, užtikrindami lankstumą nuo pirmosios mažos serijos.',
      },
      pairs: [
        {
          problem: 'Gamyklų katalogai siūlo tik standartinius dizainus, kurių negalima keisti.',
          solution: 'Gaminame individualias lentas su jūsų formomis, grafika ir specifikacijomis — nuo pirmojo pavyzdžio iki pilnų gamybos serijų.',
        },
        {
          problem: 'Dideli minimalūs kiekiai priverčia kaupti atsargas dar nepatvirtinus rinkos.',
          solution: 'Individuali tūrio gamyba pradedama nuo 90–100+ vnt. vienam dizainui, o esamų platformų pilotinės serijos — nuo 20–50 vnt., todėl pirmosios serijos išlieka mažos, o vieneto kainos — sąžiningos.',
        },
        {
          problem: 'Jūsų pusėje nėra dizaino ar inžinerijos komandos.',
          solution: 'Mūsų vidinė dizaino ir inžinerijos komanda idėją, eskizą ar atskaitos lentą paverčia gamybai paruoštais brėžiniais.',
        },
        {
          problem: 'Nežinoma gamyklos kokybė ir lėta komunikacija.',
          solution: 'Projekto specialistas atsako už pavyzdžius, kokybės kontrolės etapus ir pristatymo terminus nuo pradžios iki galo — vienas kontaktinis asmuo, aiški informacija apie eigą.',
        },
      ],
      steps: [
        { title: 'Pateikite savo projektą', body: 'Papasakokite mums savo reikalavimus arba bendrinkite eskizus ir atskaitos vaizdus.' },
        { title: 'Dizainas ir pavyzdys', body: 'Rengiame brėžinius ir per 7–12 dienų išsiunčiame fizinį pavyzdį.' },
        { title: 'Patvirtinkite ir gaminkite', body: 'Po jūsų patvirtinimo gamybos terminas — 25–35 dienos su kokybės kontrole keliuose etapuose.' },
        { title: 'Pristatymas ir pakartotiniai užsakymai', body: 'Eksportas į visą pasaulį su profesionaliu pakavimu bei pakartotinių užsakymų palaikymas išlaikant tokią pačią kokybę.' },
      ],
      caseStudy: {
        title: 'Lauko įrangos prekės ženklo produktų plėtra',
        body: 'Lauko įrangos prekės ženklas žengė į irklo sportą su ženklinta touring lenta. Sukūrėme lentą pagal apytikslų eskizą, pavyzdį patvirtinome per 15 dienų, o pirmąją gamybos seriją pagaminome per 25–35 dienas.',
        tags: ['Lentų plėtra', 'Ženklinta grafika', 'Pirmoji gamybos serija'],
      },
      faqs: [
        {
          q: 'Ar galite sukurti SUP produktą iš mano idėjos?',
          a: 'Taip. Padedame įvertinti jūsų reikalavimus ir sukurti gamybai paruoštą sprendimą — nuo koncepcijos ir brėžinių iki fizinio pavyzdžio.',
        },
        {
          q: 'Ar galiu pritaikyti SUP grafiką ir spalvas?',
          a: 'Taip. Individuali grafika, spalvos ir prekės ženklo elementai gali būti kuriami pagal projekto reikalavimus.',
        },
        {
          q: 'Koks yra minimalus individualios SUP gamybos užsakymas?',
          a: 'Individuali tūrio gamyba pradedama nuo 90–100+ vnt. vienam dizainui, o esamų platformų pilotinės serijos — nuo 20–50 vnt. Didesni kiekiai atveria geresnes vieneto kainas, o pakartotiniai užsakymai išsaugo jūsų įrankinę ir dizainus.',
        },
        {
          q: 'Kas lentoje gali būti pritaikyta?',
          a: 'Forma ir matmenys, konstrukcija ir medžiagos, grafika ir logotipai, EVA denio pagalvėlės išdėstymas, priedai (irklas, pompa, maišas) ir pakuotė.',
        },
        {
          q: 'Ar prieš gamybą pateikiate pavyzdžių?',
          a: 'Taip — prieš bet kurią gamybos seriją yra pagaminamas ir patvirtinamas fizinis pavyzdys. Pavyzdžių terminas paprastai 7–12 dienų.',
        },
        {
          q: 'Ar galite dirbti tik su mano prekės ženklo turtais, be pilnos dizaino komandos?',
          a: 'Taip. Mūsų dizaino komanda iš jūsų logotipo, prekės ženklo spalvų ar apytikslės koncepcijos sukuria gamybai paruoštą grafiką.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Aptarkite savo individualų SUP projektą',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Privataus ženklinimo irklo lentos',
      metaTitle: 'Privataus ženklinimo SUP gamyba | Individuali SUP gamyba',
      metaDescription:
        'iSupfactory teikia privataus ženklinimo SUP gamybos pagalbą esamiems prekės ženklams, padedant kurti individualius SUP produktus nuo specifikacijų iki gamybos.',
      kicker: 'Privataus ženklinimo irklo lentos',
      serviceType: 'Privataus ženklinimo SUP gamyba',
      answer:
        'Privatus ženklinimas stato jūsų prekės ženklą ant patikrintų, gamybai paruoštų SUP platformų be naujos įrankinės. Pasirinkite bazinį modelį, pritaikykite savo logotipą, spalvas, pakuotę ir priedus bei užsisakykite nuo 90–100+ vnt. vienam 150 m ritiniui (tūris). Tai greičiausias ir mažiausiai rizikingas paleidimo kelias; pavyzdžiams reikia 7–12 dienų, o gamybai — 25–35 dienos po PU.',
      h1: 'Privataus ženklinimo SUP gamybos pagalba jūsų prekės ženklui',
      intro: [
        'Privataus ženklinimo gamyba leidžia jums paleisti irklo lentų liniją su savo prekės ženklu neinvestuojant į įrankinę ar gamyklą. Jūsų logotipas, spalvos ir pakuotė atsiduria kokybiškai patikrintose platformose, o kiekiai auga kartu su paklausa.',
        'Mes palaikome produkto pusę, kad jūs galėtumėte sutelkti dėmesį į prekės ženklą: dizainu, pakavimu ir pakartotinių užsakymų valdymu pasirūpiname mes.',
      ],
      scenario: {
        title: 'Turite prekės ženklą — ir jums reikia produkto su juo',
        body: 'Prekės ženklo tapatybė be atsargų. Jums reikia parduodamos irklo lentų linijos, nešiojančios jūsų vardą, kiekiais, atitinkančiais jūsų etapą — nuo pirmosios patvirtinimo partijos iki pasikartojančių flotilių.',
      },
      pairs: [
        {
          problem: 'Ženklinimas tik ant lipduko — produktas vis tiek atrodo bendrinis.',
          solution: 'Visapusiškas prekės ženklo integravimas: lentos grafika, logotipas, EVA denio pagalvėlės išdėstymas, ženklintas irklas, pompa, maišas ir pakuotė.',
        },
        {
          problem: 'Pirmieji užsakymai verčia pirkti šimtus vienetų, kurių galbūt neparduosite.',
          solution: 'Pradėkite nuo 20–50 vnt. pilotinės partijos standartinėje platformoje, tada didinkite iki standartinės tūrio serijos nuo 90–100+ vnt. — patvirtinkite rinką prieš dideles partijas.',
        },
        {
          problem: 'Dizaino ir pakuotės kūrimas atrodo nepasiekiamas.',
          solution: 'Mūsų dizaino komanda jūsų prekės ženklo turtus paverčia gamybai paruošta lentos ir pakuotės grafika.',
        },
        {
          problem: 'Pakartotinių užsakymų kokybė ar pasiekiamumas svyruoja.',
          solution: 'Įrankinė ir dizainai lieka jūsų, o pakartotiniai užsakymai vykdomi tose pačiose patikrintose platformose išlaikant tokią pačią kokybę.',
        },
      ],
      steps: [
        { title: 'Bendrinkite savo prekės ženklą', body: 'Atsiųskite savo logotipą, spalvas ir bet kokius esamus prekės ženklo turtus.' },
        { title: 'Sukurkite grafiką', body: 'Kuriame lentos grafiką, EVA išdėstymą ir pakuotę aplink jūsų prekės ženklą.' },
        { title: 'Patvirtinkite pavyzdį', body: 'Fizinis pavyzdys patvirtina spalvas, apdailą ir pakuotę.' },
        { title: 'Gamyba ir pristatymas', body: 'Gamyba pagal jūsų kiekį, kokybės kontrole ir eksportu pasirūpinama nuo pradžios iki galo.' },
      ],
      caseStudy: {
        title: 'Naujas prekės ženklas, pirmasis gamybos užsakymas',
        body: 'Sporto mažmenininkas paleido savo irklo lentų liniją turėdamas tik logotipą. Sukūrėme visą lentos ir pakuotės grafiką, rinkos testavimui pagaminome pirmąją 50 vnt. seriją, o per vieną sezoną išplėtėme iki pilno gamybos užsakymo.',
        tags: ['Prekės ženklo plėtra', 'Pakuotės dizainas', 'Išplėstinė gamyba'],
      },
      faqs: [
        {
          q: 'Kas yra privataus ženklinimo SUP gamyba?',
          a: 'Privataus ženklinimo SUP gamyba leidžia įmonėms parduoti SUP produktus su savo prekės ženklu, pritaikytomis specifikacijomis ir gamybos pagalba.',
        },
        {
          q: 'Ar esami prekės ženklai gali kurti naujus SUP produktus?',
          a: 'Taip. iSupfactory padeda prekės ženklams, norintiems plėstis į SUP produktus — produktų parinkimas, specifikacijų pritaikymas, individuali grafika ir gamyba.',
        },
        {
          q: 'Kas įeina į privataus ženklinimo SUP programą?',
          a: 'Jūsų prekės ženklas ant pačios lentos — grafika, logotipas, EVA denio pagalvėlė — papildomai ženklintas irklas, pompa, kuprinė ir pakuotė: baigtas parduodamas produktas su jūsų vardu.',
        },
        {
          q: 'Ar dizainas gali keistis tarp užsakymų?',
          a: 'Taip. Kai prekės ženklo turtai paruošti gamybai, pakartotiniai užsakymai gali bet kada atnaujinti grafiką, spalvas ar pakuotę.',
        },
        {
          q: 'Turime tik logotipą. Ar vis tiek galite padėti?',
          a: 'Taip. Mūsų dizaino komanda iš jūsų logotipo ir prekės ženklo spalvų sukuria visą lentos ir pakuotės grafiką.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Aptarkite savo privataus ženklinimo projektą',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Kurortų irklo lentos',
      metaTitle: 'Individuali SUP įranga kurortams | Ženklintos lentos',
      metaDescription:
        'Sukurkite individualizuotą SUP įrangą kurortams ir viešbučiams su ženklintomis lentomis, priedais ir gamybos pagalba iš iSupfactory.',
      kicker: 'Kurortų irklo lentos',
      serviceType: 'Kurortų ir viešbučių SUP įranga',
      answer:
        'Tiekime ženklintas pripučiamas SUP lentas kurortams ir viešbučiams, sukurtas kasdieniam svečių naudojimui: aukšto slėgio drop-stitch konstrukcija, sutvirtintos siūlės ir pakopiniai MOQ — nuo 20–50 vnt. pilotų iki 90–100+ flotilės išplėtimui. Lentos nešioja jūsų logotipą ir spalvas, o mes patariame dėl laikymo, priežiūros ir pakartotinių užsakymų grafiko.',
      h1: 'Individualūs SUP įrangos sprendimai kurortams ir viešbučiams',
      intro: [
        'Kurortų irklo lentų flotilės turi atlaikyti kasdienį svečių naudojimą, būti lengvai laikomos tarp sezonų ir nešioti jūsų prekės ženklą. Gaminame patvarias, svečiams patogias lentas jūsų spalvomis ir flotilės programą formuojame pagal jūsų veiklą.',
        'Kiekiai rekomenduojami pagal naudojimo modelius, o ne spėjimus — o pakartotinių užsakymų programos palaiko flotilę šviežią sezoną po sezono.',
      ],
      scenario: {
        title: 'Jūs organizuojate vandens veiklą svečiams',
        body: 'Svečiai tikisi įsimintinos vandens patirties, o įranga atstovauja jūsų objektą. Jums reikia lentų, pakankamai patvarių kasdienei nuomai, lengvai laikomų ir ženklintų pagal kurortą.',
      },
      pairs: [
        {
          problem: 'Svečių flotilės nuo kasdienio nuomos naudojimo greitai dėvisi.',
          solution: 'Nuomos klasės konstrukcija su sutvirtintomis briaunomis ir UV atspariomis medžiagomis, sukurta pakartotinėms sesijoms.',
        },
        {
          problem: 'Laikymo vieta ne sezono metu ribota.',
          solution: 'Laikymui patogios pripučiamos parinktys, kurios pasibaigus sezonui telpa į vieną spintą.',
        },
        {
          problem: 'Įranga atrodo bendrinė, o ne kaip jūsų objektas.',
          solution: 'Visos lentos grafika, logotipai ir EVA ženklinimas jūsų kurorto spalvomis — įskaitant ženklintus priedus.',
        },
        {
          problem: 'Flotilės keitimas ir atnaujinimas nekoordinuotas.',
          solution: 'Flotilės pakartotinių užsakymų programa su pastovia kokybe, atsarginių dalių palaikymu ir sąžiningomis kiekio rekomendacijomis.',
        },
      ],
      steps: [
        { title: 'Aprašykite savo veiklą', body: 'Svečių skaičius, pakrantė, laikymas ir sezono trukmė.' },
        { title: 'Gaukite flotilės planą', body: 'Rekomenduojame lentų tipus ir kiekius pagal naudojimo modelius.' },
        { title: 'Patvirtinkite ženklintą pavyzdį', body: 'Jūsų spalvos ir logotipas patvirtinami ant fizinės lentos.' },
        { title: 'Gaukite ir prižiūrėkite', body: 'Pristatymas, atsarginės dalys ir pakartotinių užsakymų programa būsimiems sezonams.' },
      ],
      caseStudy: {
        title: 'Pajūrio kurorto svečių flotilė',
        body: 'Pajūrio kuroras savo paplūdimio programą apginklavo 40 ženklintų pripučiamų lentų kurorto spalvomis, įskaitant ženklintus irklus ir pompas. Lentos laikomos vienoje spintoje ne sezono metu, o flotilė buvo atnaujinta po antrojo sezono išlaikant tokią pačią kokybę.',
        tags: ['Ženklinta svečių flotilė', 'Pripučiamų lentų laikymas', 'Sezoninis atnaujinimas'],
      },
      faqs: [
        {
          q: 'Ar kurortai gali individualizuoti SUP įrangą su savo logotipu?',
          a: 'Taip. Kurortai gali individualizuoti grafiką, spalvas ir priedus pagal projekto reikalavimus — visos lentos ženklinimas jūsų objekto spalvomis.',
        },
        {
          q: 'Ar galite tiekti kelis SUP vienetus kurortų veiklai?',
          a: 'Taip. Gamybos sprendimai gali būti kuriami pagal flotilės reikalavimus — nuo pradinės flotilės iki sezoninio atnaujinimo programų.',
        },
        {
          q: 'Kiek lentų reikia kurortui?',
          a: 'Dauguma kurortų pradeda nuo 20–50 lentų ir didėja pagal paklausą. Kieklius rekomenduojame pagal jūsų svečių skaičių ir pakrantę, o ne spėjimus.',
        },
        {
          q: 'Ar pripučiamos lentos tinka kurortų naudojimui?',
          a: 'Taip. Modernios pripučiamos SUP lentos yra itin patvarios ir daug lengviau laikomos bei transportuojamos — populiarus pasirinkimas kurortams su ribotu laikymu.',
        },
        {
          q: 'Ar flotilė gali nešioti mūsų logotipą ir spalvas?',
          a: 'Taip — visos lentos grafika, logotipo spausdinimas, EVA denio pagalvėlės ženklinimas ir ženklinti priedai yra kurortų programos dalis.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Pateikite užklausą kurortų SUP sprendimui',
    },
    {
      slug: 'club-sup',
      navLabel: 'Individualios SUP komandų lentos',
      metaTitle: 'Individuali SUP įranga klubams ir komandoms',
      metaDescription:
        'iSupfactory teikia individualius SUP įrangos sprendimus klubams, komandoms ir renginiams, įskaitant grafiką, specifikacijas ir gamybos pagalbą.',
      kicker: 'Individualios SUP komandų lentos',
      serviceType: 'Klubų ir komandų SUP įranga',
      answer:
        'Klubai ir komandos gauna patvarias, pastovias flotiles savo spalvomis: logotipo išdėstymas, individualūs irklų ilgiai ir priedų rinkiniai vienoje standartizuotoje lentos specifikacijoje, kad remontas ir atsarginės dalys pakartotiniuose užsakymuose išliktų paprasti. MOQ prasideda nuo 90–100+ vnt. (tūris); prieinamos pilotinės serijos nuo 20–50 vnt. specifikacijai pirma patvirtinti.',
      h1: 'Individuali SUP įranga klubams ir komandoms',
      intro: [
        'Irklavimo klubams reikia lentų, atlaikančių kasdienes treniruotes, atrodančių kaip komanda ir išliekančių pastovias tarp pakartotinių užsakymų. Gaminame individualias komandų lentas su jūsų klubo vardu ir spalvomis flotilėms palankiomis kainomis.',
        'Klubų programos taip pat apima praktinę pusę: atsarginės dalys, remonto patarimai ir pakartotinių užsakymų palaikymas tokios pačios kokybės.',
      ],
      scenario: {
        title: 'Jūsų klubas vykdo treniruotes ir komandų sesijas',
        body: 'Lentas kasdien naudoja nariai, o renginiuose ir regatose jos atstovauja klubui. Jums reikia patvarios komandos įrangos su klubo ženklinimu — be būtinybės patiems valdyti ryšius su gamykla.',
      },
      pairs: [
        {
          problem: 'Treniruočių lentos patiria sunkų pakartotinį naudojimą.',
          solution: 'Sutvirtinta konstrukcija, sukurta kasdieniam profesionaliam naudojimui, su remonto patarimais ir atsarginių dalių palaikymu.',
        },
        {
          problem: 'Flotilės atrodo nesuderintos ir be ženklinimo.',
          solution: 'Klubo pavadinimas, spalvos ir logotipas atspausdinti ant kiekvienos lentos vieningai komandos flotilei.',
        },
        {
          problem: 'Flotilės plėtra reiškia atitinkamų atsargų paiešką.',
          solution: 'Pakartotiniai užsakymai vykdomi tose pačiose patikrintose platformose, todėl naujos lentos dera su esamomis.',
        },
        {
          problem: 'Flotilės biudžetai yra riboti.',
          solution: 'Flotilių kainodara ir paskirtas kontaktinis asmuo pakartotiniams užsakymams, atsarginėms dalims ir priežiūros klausimams.',
        },
      ],
      steps: [
        { title: 'Papasakokite apie klubą', body: 'Narių skaičius, sesijų tipai ir dabartinė įranga.' },
        { title: 'Pasirinkite lentų tipus', body: 'Treniruočių, pradedančiųjų ir komandų formos, atitinkančios jūsų programą.' },
        { title: 'Pridėkite klubo ženklinimą', body: 'Jūsų pavadinimas, spalvos ir logotipas ant lentų ir priedų.' },
        { title: 'Užsisakykite ir augite', body: 'Flotilės tiekimas, atsarginės dalys ir pastovūs pakartotiniai užsakymai.' },
      ],
      caseStudy: {
        title: 'Klubo flotilės atnaujinimas',
        body: 'Irklavimo klubas atnaujino prekės ženklo tapatybę ir atnaujino flotilę 25 ženklintomis treniruočių lentomis ir atsarginėmis dalimis. Nariai treniruojasi su derančia įranga, o klubas kitą sezoną išplėtė flotilę identišku pakartotiniu užsakymu.',
        tags: ['Klubo ženklinimas', 'Flotilės atnaujinimas', 'Atsarginių dalių palaikymas'],
      },
      faqs: [
        {
          q: 'Ar SUP klubai gali individualizuoti komandų lentas?',
          a: 'Taip. Klubai gali individualizuoti grafiką, spalvas ir produktų konfigūracijas — klubo pavadinimas, spalvos ir logotipas ant kiekvienos lentos.',
        },
        {
          q: 'Ar galite palaikyti renginiais pagrįstą SUP gamybą?',
          a: 'Taip. Gamybos planavimas gali būti kuriamas pagal renginio reikalavimus, įskaitant renginio leidimo lentas ir priedus.',
        },
        {
          q: 'Kokios lentos geriausios klubų treniruotėms?',
          a: 'Stabilios, patvarios lentos, atitinkančios jūsų narių lygį — platūs pradedančiųjų formos pamokoms, touring formos distancijos treniruotėms.',
        },
        {
          q: 'Ar siūlote flotilių kainodarą klubams?',
          a: 'Taip — tūrio kainodara taikoma klubų flotilėms, su paskirtu kontaktiniu asmenimi pakartotiniams užsakymams, dalims ir priežiūros klausimams.',
        },
        {
          q: 'Ar pažeistos lentos gali būti suremontuotos arba pakeistos?',
          a: 'Teikiame atsarginių dalių, remonto patarimų ir pakartotinių užsakymų palaikymą, kad flotilė išliktų pastovi.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Aptarkite savo klubo SUP projektą',
    },
    {
      slug: 'school-sup',
      navLabel: 'Mokyklų irklo lentų programa',
      metaTitle: 'Mokyklų SUP įranga | Individualios irklo lentos švietimui',
      metaDescription:
        'Tiekite saugius ir patikimus SUP įrangos sprendimus mokykloms, stovykloms ir organizacijoms su individualia gamybos pagalba iš iSupfactory.',
      kicker: 'Mokyklų irklo lentų programa',
      serviceType: 'Mokyklų ir programų SUP įranga',
      answer:
        'Mokykloms ir švietimo programoms tiekiame stabilias, pradedantiesiems pritaikytas lentas su atspausdinta saugos instrukcija, minkštus irklus ir apsaugos priedus, pritaikytus jūsų klasių skaičiui ir laikymo sąrankai. Standartinė tūrio partija — 90–100+ vnt. vienam 150 m ritiniui, o pilotinės serijos — nuo 20–50 vnt.; terminai atitinka mokyklų pirkimo ciklą.',
      h1: 'Saugūs ir patikimi SUP sprendimai mokykloms ir programoms',
      intro: [
        'Mokyklos irklo sportą vykdo kitaip: didelės klasės, skirtingi gebėjimai, griežti saugos reikalavimai ir švietimo biudžetai. Mūsų mokyklų programa suteikia stabilias, pradedantiesiems pritaikytas lentas, paketų parinktis, atitinkančias klasių dydžius, ir patarimus iš instruktorių perspektyvos.',
        'Masinis tiekimas ir pakartotinių užsakymų palaikymas įrangą išlaiko prieinamą metų po metų naujoms mokinių grupėms.',
      ],
      scenario: {
        title: 'Jūs mokote mokinius irklo sporto',
        body: 'Klasės didelės, o gebėjimų lygiai skiriasi. Jums reikia lentų, stabilių ir saugių pirmą kartą plaukiantiems, kiekių, atitinkančių klasių dydžius, ir įrangos programos, tilpančios į mokyklos biudžetą ir pirkimo ciklą.',
      },
      pairs: [
        {
          problem: 'Mokiniams vandenyje reikia maksimalaus stabilumo.',
          solution: 'Plačios, didelio tūrio pradedančiųjų lentos ir kelių asmenų lentos, sukurtos atleidžiančios pradedančiųjų klaidas.',
        },
        {
          problem: 'Klasių dydžiai reikalauja pastovios įrangos dideliais kiekiais.',
          solution: 'Masinės programos kainodara klasių kiekiams, su tokia pačia kokybe kiekvienoje lentoje.',
        },
        {
          problem: 'Instruktoriai saugą valdo turėdami ribotą pagalbą.',
          solution: 'Lentos pateikiamos su aiškia naudojimo instrukcija, o mes patariame dėl kiekių ir išdėstymo jūsų vandens zonai.',
        },
        {
          problem: 'Įranga turi atlaikyti kelias mokinių grupes.',
          solution: 'Sutvirtinta konstrukcija papildyta atsarginėmis dalimis ir pakartotinių užsakymų palaikymu ilgam programos gyvenimui.',
        },
      ],
      steps: [
        { title: 'Bendrinkite savo programą', body: 'Klasių dydžiai, vandens zona, instruktorių sąranka ir biudžeto ciklas.' },
        { title: 'Sukurkite paketą', body: 'Lentų tipai ir kiekiai, atitinkantys mokymą, o ne spėjimus.' },
        { title: 'Patvirtinkite pavyzdį', body: 'Patikrinkite stabilumą, konstrukciją ir apdailą ant fizinės lentos.' },
        { title: 'Pristatykite ir atnaujinkite', body: 'Masinis tiekimas, atsarginės dalys ir pakartotiniai užsakymai naujoms grupėms.' },
      ],
      caseStudy: {
        title: 'Mokyklos vandens sporto programa',
        body: 'Mokykla paleido irklo sporto pasirenkamąjį dalyką su 15 lentų pradedančiųjų flotile ir kelių asmenų lentomis pirmosioms pamokoms. Instruktoriai pranešė apie greitesnę pažangą pirmojoje sesijoje stabiliomis platformomis, o programa kitais metais atnaujino įrangą atitinkančiu pakartotiniu užsakymu.',
        tags: ['Pradedančiųjų flotilė', 'Programos paleidimas', 'Atnaujinimo užsakymai'],
      },
      faqs: [
        {
          q: 'Kokia SUP įranga tinka mokykloms?',
          a: 'SUP įrangos parinkimas priklauso nuo naudotojų amžiaus, naudojimo aplinkos ir programos reikalavimų — plačios, stabilios lentos yra standartinis pasirinkimas mokymui.',
        },
        {
          q: 'Ar mokyklos gali individualizuoti SUP įrangą?',
          a: 'Taip. Mokyklos gali individualizuoti grafiką, spalvas ir įrangos paketus pagal savo programą.',
        },
        {
          q: 'Kokios lentos geriausios mokyklų SUP pamokoms?',
          a: 'Plačios, stabilios pradedančiųjų lentos ir kelių asmenų lentos yra idealios — jų tūris atleidžia pradedančiųjų klaidas, o su keliais žmonėmis ant lentos jos išlieka stabilios.',
        },
        {
          q: 'Ar kiekiai gali atitikti mūsų klasių dydžius?',
          a: 'Taip — programos kainodara sudaroma pagal klasių kiekius, o skaičius rekomenduojame pagal jūsų vandens zoną ir rotaciją.',
        },
        {
          q: 'Ar dirbate pagal mokyklų pirkimo terminus?',
          a: 'Taip. Pavyzdžių ir gamybos terminus planuojame pagal mokyklos biudžeto ir sezono ciklus.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Aptarkite savo mokyklos SUP programą',
    },
  ],
  lv: [
    {
      slug: 'custom-sup',
      navLabel: 'Pielāgota SUP ražošana',
      metaTitle: 'Pielāgota SUP izstrāde | Pielāgoti airu dēļu risinājumi',
      metaDescription:
        'Izstrādājiet pielāgotus SUP produktus ar iSupfactory. Atbalstām produkta prasības, pielāgošanu, prototipus un ražošanu uzņēmumiem un organizācijām.',
      kicker: 'Pielāgoto SUP ražotājs',
      serviceType: 'Pielāgota SUP produktu izstrāde',
      answer:
        'Izstrādājam pielāgotus piepūšamos SUP, cietos dēļus un piederumus pēc jūsu prasības — forma, grafika, materiāli un iepakojums — ar inženieriju, paraugu izgatavošanu un ražošanu. Pielāgoti projekti sākas no 90–100+ gab. uz 150 m rulli (apjoms); paraugus nosūtām 7–12 dienu laikā, un ražošana ilgst 25–35 dienas pēc apstiprināta pirkuma pasūtījuma (PP) un avansa.',
      h1: 'Pielāgoti SUP produkti pēc jūsu prasībām',
      intro: [
        'Jums vajadzīgi airu dēļi, kas izgatavoti pēc jūsu specifikācijas — forma, grafika, materiāli, iepakojums — nevadot pašiem savu rūpnīcu. Mēs esam ražošanas partneris, kas pieņem jūsu prasību un nodod gatavu piegādājamu produktu.',
        'Katru projektu vada atbildīgs speciālists, kas pārvalda dizainu, paraugus, ražošanu un piegādi, tāpēc jūs vienmēr zināt, kādā posmā atrodas jūsu pasūtījums.',
      ],
      scenario: {
        title: 'Jums vajadzīgi dēļi, kas izgatavoti pēc jūsu specifikācijas',
        body: 'Šī ir produkta prasība — nevis kataloga izvēle. Jūsu vēlamā forma, jūsu grafika, jūsu kvalitātes līmenis, jūsu iepakojums. Mēs to izprojektējam, izgatavojam paraugus un ražojam pārbaudītās platformās ar elastību jau no pirmās mazās partijas.',
      },
      pairs: [
        {
          problem: 'Rūpnīcu katalogi piedāvā tikai standarta dizainus, ko nevar mainīt.',
          solution: 'Ražojam pielāgotus dēļus ar jūsu formām, grafiku un specifikācijām — no pirmā parauga līdz pilnām ražošanas partijām.',
        },
        {
          problem: 'Lieli minimālie apjomi piesaista krājumus vēl pirms tirgus apstiprināšanas.',
          solution: 'Pielāgota apjoma ražošana sākas no 90–100+ gab. uz dizainu, savukārt pilotpartijas esošajās platformās — no 20–50 gab., tāpēc pirmās partijas paliek mazas, bet vienības cena — taisnīga.',
        },
        {
          problem: 'Jūsu pusē nav dizaina vai inženierijas komandas.',
          solution: 'Mūsu iekšējā dizaina un inženierijas komanda ideju, skiču vai atsauces dēli pārvērš ražošanai gatavos rasējumos.',
        },
        {
          problem: 'Nezināma rūpnīcas kvalitāte un lēna komunikācija.',
          solution: 'Projekta speciālists atbild par paraugiem, kvalitātes kontroles posmiem un piegādes termiņiem no sākuma līdz beigām — viens kontaktpunkts, skaidra informācija par norisi.',
        },
      ],
      steps: [
        { title: 'Iesniedziet savu projektu', body: 'Pastāstiet mums savas prasības vai dalieties ar skiču un atsauces attēliem.' },
        { title: 'Dizains un paraugs', body: 'Izstrādājam rasējumus un 7–12 dienu laikā nosūtām fizisku paraugu.' },
        { title: 'Apstipriniet un ražojiet', body: 'Pēc jūsu apstiprinājuma ražošana ilgst 25–35 dienas ar kvalitātes kontroli vairākos posmos.' },
        { title: 'Piegāde un atkārtoti pasūtījumi', body: 'Eksports visā pasaulē ar profesionālu iepakojumu, kā arī atkārtotu pasūtījumu atbalsts nemainīgā kvalitātē.' },
      ],
      caseStudy: {
        title: 'Āra zīmola produkta paplašināšana',
        body: 'Āra ekipējuma zīmols ienāca airēšanas sportā ar zīmolotu touring dēli. Izstrādājām dēli no aptuvenas skices, parauga apstiprinājumu sasniedzām 15 dienu laikā un pirmo ražošanas partiju izgatavojām 25–35 dienās.',
        tags: ['Dēļu izstrāde', 'Zīmolota grafika', 'Pirmā ražošanas partija'],
      },
      faqs: [
        {
          q: 'Vai varat izstrādāt SUP produktu no manas idejas?',
          a: 'Jā. Palīdzam novērtēt jūsu prasības un izstrādāt ražošanai gatavu risinājumu — no koncepcijas un rasējumiem līdz fiziskam paraugam.',
        },
        {
          q: 'Vai varu pielāgot SUP grafiku un krāsas?',
          a: 'Jā. Pielāgotu grafiku, krāsas un zīmola elementus var izstrādāt atbilstoši projekta prasībām.',
        },
        {
          q: 'Kāds ir minimālais pasūtījums pielāgotai SUP ražošanai?',
          a: 'Pielāgota apjoma ražošana sākas no 90–100+ gab. uz dizainu, ar pilotpartijām no 20–50 gab. esošajās platformās. Lielāki daudzumi atver labāku vienības cenu, un atkārtoti pasūtījumi saglabā jūsu formas un dizainus.',
        },
        {
          q: 'Ko uz dēļa var pielāgot?',
          a: 'Formu un izmērus, konstrukciju un materiālus, grafiku un logotipus, EVA palikšņa izvietojumu, piederumus (airs, sūknis, soma) un iepakojumu.',
        },
        {
          q: 'Vai pirms ražošanas nodrošināt paraugus?',
          a: 'Jā — pirms jebkuras ražošanas partijas tiek izgatavots un apstiprināts fizisks paraugs. Parauga izgatavošanas laiks parasti ir 7–12 dienas.',
        },
        {
          q: 'Vai varat strādāt tikai ar maniem zīmola līdzekļiem, bez pilnas dizaina komandas?',
          a: 'Jā. Mūsu dizaina komanda no jūsu logotipa, zīmola krāsām vai aptuvenas koncepcijas izstrādā ražošanai gatavu grafiku.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Apspriediet savu pielāgoto SUP projektu',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Privātā zīmola airu dēļi',
      metaTitle: 'Privātā zīmola SUP ražošana | Pielāgota SUP ražošana',
      metaDescription:
        'iSupfactory sniedz privātā zīmola SUP ražošanas atbalstu esošiem zīmoliem, palīdzot izstrādāt pielāgotus SUP produktus no specifikācijām līdz ražošanai.',
      kicker: 'Privātā zīmola airu dēļi',
      serviceType: 'Privātā zīmola SUP ražošana',
      answer:
        'Privātā zīmola programma novieto jūsu zīmolu uz pārbaudītām, ražošanai gatavām SUP platformām bez jaunas formu izgatavošanas. Izvēlieties bāzes modeli, piemērojiet savu logotipu, krāsas, iepakojumu un piederumus un pasūtiet no 90–100+ gab. uz 150 m rulli (apjoms). Šis ir ātrākais un mazāk riskantākais palaišanas ceļš; paraugi aizņem 7–12 dienas, un ražošana ilgst 25–35 dienas pēc pirkuma pasūtījuma (PP).',
      h1: 'Privātā zīmola SUP ražošanas atbalsts jūsu zīmolam',
      intro: [
        'Privātā zīmola ražošana ļauj jums uzsākt airu dēļu līniju ar savu zīmolu, neinvestējot formu izgatavošanā vai rūpnīcā. Jūsu logotips, krāsas un iepakojums nonāk kvalitātē pārbaudītās platformās, un daudzumi aug līdzi pieprasījumam.',
        'Mēs atbalstām produkta pusi, lai jūs varētu koncentrēties uz zīmolu: dizainu, iepakojumu un atkārtotu pasūtījumu pārvaldību uzņemamies mēs.',
      ],
      scenario: {
        title: 'Jums ir zīmols — un tam vajadzīgs produkts',
        body: 'Zīmola identitāte bez krājumiem. Jums vajadzīga pārdodama airu dēļu līnija, kas nes jūsu vārdu, daudzumā, kas atbilst jūsu posmam — no pirmās pārbaudes partijas līdz atkārtotām flotēm.',
      },
      pairs: [
        {
          problem: 'Zīmola marķējums tikai uz uzlīmes — produkts joprojām izskatās vispārīgs.',
          solution: 'Pilnīga zīmola integrācija: dēļa grafika, logotips, EVA palikšņa izvietojums, zīmolots airs, sūknis, soma un iepakojums.',
        },
        {
          problem: 'Pirmie pasūtījumi liek iegādāties simtiem vienību, ko varbūt nepārdosiet.',
          solution: 'Sāciet ar 20–50 gab. pilotpartiju standarta platformā, pēc tam palieliniet līdz standarta apjoma partijai no 90–100+ gab. — apstipriniet tirgu pirms lielajām partijām.',
        },
        {
          problem: 'Dizaina un iepakojuma izstrāde šķiet nepieejama.',
          solution: 'Mūsu dizaina komanda jūsu zīmola līdzekļus pārvērš ražošanai gatavā dēļa un iepakojuma grafikā.',
        },
        {
          problem: 'Atkārtotu pasūtījumu kvalitāte vai pieejamība svārstās.',
          solution: 'Formas un dizaini paliek jūsu, un atkārtotie pasūtījumi notiek tajās pašās pārbaudītajās platformās nemainīgā kvalitātē.',
        },
      ],
      steps: [
        { title: 'Dalieties ar savu zīmolu', body: 'Nosūtiet savu logotipu, krāsas un visus esošos zīmola līdzekļus.' },
        { title: 'Izstrādājiet grafiku', body: 'Veidojam dēļa grafiku, EVA izvietojumu un iepakojumu ap jūsu zīmolu.' },
        { title: 'Apstipriniet paraugu', body: 'Fizisks paraugs apstiprina krāsas, apdari un iepakojumu.' },
        { title: 'Ražojiet un piegādājiet', body: 'Ražošana atbilstoši jūsu daudzumam, ar kvalitātes kontroli un eksportu no sākuma līdz beigām.' },
      ],
      caseStudy: {
        title: 'Jauns zīmols, pirmais ražošanas pasūtījums',
        body: 'Sporta mazumtirgotājs uzsāka savu airu dēļu līniju tikai ar logotipu. Izstrādājām pilnu dēļa un iepakojuma grafiku, tirgus testēšanai izgatavojām pirmo 50 gab. partiju un vienas sezonas laikā palielinājām apjomu līdz pilnam ražošanas pasūtījumam.',
        tags: ['Zīmola izstrāde', 'Iepakojuma dizains', 'Palielinātā ražošana'],
      },
      faqs: [
        {
          q: 'Kas ir privātā zīmola SUP ražošana?',
          a: 'Privātā zīmola SUP ražošana ļauj uzņēmumiem pārdot SUP produktus ar savu zīmolu, pielāgotām specifikācijām un ražošanas atbalstu.',
        },
        {
          q: 'Vai esoši zīmoli var izstrādāt jaunus SUP produktus?',
          a: 'Jā. iSupfactory atbalsta zīmolus, kas vēlas paplašināties SUP produktos — produktu izvēle, specifikāciju pielāgošana, pielāgota grafika un ražošana.',
        },
        {
          q: 'Kas ietilpst privātā zīmola SUP programmā?',
          a: 'Jūsu zīmols uz paša dēļa — grafika, logotips, EVA paliktnis — papildus zīmolots airs, sūknis, mugursoma un iepakojums: pilnīgs pārdodams produkts ar jūsu vārdu.',
        },
        {
          q: 'Vai dizains var mainīties starp pasūtījumiem?',
          a: 'Jā. Kad zīmola līdzekļi ir ražošanai gatavi, atkārtoti pasūtījumi jebkurā laikā var atjaunot grafiku, krāsas vai iepakojumu.',
        },
        {
          q: 'Mums ir tikai logotips. Vai joprojām varat palīdzēt?',
          a: 'Jā. Mūsu dizaina komanda no jūsu logotipa un zīmola krāsām izstrādā pilnu dēļa un iepakojuma grafiku.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Apspriediet savu privātā zīmola projektu',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Kūortu airu dēļi',
      metaTitle: 'Pielāgots SUP ekipējums kūortiem | Zīmoloti dēļi',
      metaDescription:
        'Izveidojiet pielāgotu SUP ekipējumu kūortiem un viesnīcām ar zīmolotiem dēļiem, piederumiem un ražošanas atbalstu no iSupfactory.',
      kicker: 'Kūortu airu dēļi',
      serviceType: 'Kūortu un viesnīcu SUP ekipējums',
      answer:
        'Piegādājam zīmolotus piepūšamos SUP kūortiem un viesnīcām, veidotus viesu ikdienas lietošanai: augsta spiediena drop-stitch konstrukcija, pastiprinātas šuves un pakāpeniski MOQ apjomi — no 20–50 gab. pilotvienībām līdz 90–100+ gab. flotes izvēršanai. Dēļi nes jūsu logotipu un krāsas, un mēs konsultējam par glabāšanu, apkopi un atkārtotu pasūtījumu grafiku.',
      h1: 'Pielāgoti SUP ekipējuma risinājumi kūortiem un viesnīcām',
      intro: [
        'Kūortu airu dēļu flotēm jāiztur viesu ikdienas lietošana, tās jāglabā viegli starp sezonām un jānes jūsu zīmols. Ražojam izturīgus, viesiem draudzīgus dēļus jūsu krāsās un veidojam flotes programmu ap jūsu darbību.',
        'Daudzumus iesakām pēc lietošanas modeļiem, nevis minējumiem — un atkārtotu pasūtījumu programmas uztur floti svaigu sezonu pēc sezonas.',
      ],
      scenario: {
        title: 'Jūs organizējat ūdens aktivitātes viesiem',
        body: 'Viesi sagaida neaizmirstamu ūdens pieredzi, un ekipējums pārstāv jūsu objektu. Jums vajadzīgi dēļi, kas pietiekami izturīgi ikdienas nomai, viegli glabājami un zīmoloti atbilstoši kūortam.',
      },
      pairs: [
        {
          problem: 'Viesu flotes ikdienas nomas lietošanā ātri nodilst.',
          solution: 'Nomai paredzēta konstrukcija ar pastiprinātām malām un UV izturīgiem materiāliem, veidota atkārtotām sesijām.',
        },
        {
          problem: 'Glabāšanas vieta ārpus sezonas ir ierobežota.',
          solution: 'Glabāšanai ērtas piepūšamās iespējas, ko sezonas beigās var salikt vienā skapī.',
        },
        {
          problem: 'Ekipējums izskatās vispārīgs, nevis kā jūsu objekts.',
          solution: 'Pilna dēļa grafika, logotipi un EVA marķējums jūsu kūorta krāsās — ieskaitot zīmolotus piederumus.',
        },
        {
          problem: 'Flotes nomaiņa un atjaunināšana ir nesaskaņota.',
          solution: 'Flotes atkārtoto pasūtījumu programma ar nemainīgu kvalitāti, rezerves daļu atbalstu un godīgiem daudzumu ieteikumiem.',
        },
      ],
      steps: [
        { title: 'Aprakstiet savu darbību', body: 'Viesu skaits, krasta līnija, glabāšana un sezonas garums.' },
        { title: 'Saņemiet flotes plānu', body: 'Iesakām dēļu tipus un daudzumus pēc lietošanas modeļiem.' },
        { title: 'Apstipriniet zīmolotu paraugu', body: 'Jūsu krāsas un logotips apstiprināti uz fiziska dēļa.' },
        { title: 'Saņemiet un uzturiet', body: 'Piegāde, rezerves daļas un atkārtotu pasūtījumu programma nākamajām sezonām.' },
      ],
      caseStudy: {
        title: 'Piekrastes kūorta viesu flote',
        body: 'Piekrastes kūorts aprīkoja savu pludmales programmu ar 40 zīmolotiem piepūšamajiem dēļiem kūorta krāsās, ieskaitot zīmolotus airus un sūkņus. Dēļi ārpus sezonas tiek glabāti vienā skapī, un flote pēc otrās sezonas tika atjaunināta nemainīgā kvalitātē.',
        tags: ['Zīmolota viesu flote', 'Piepūšamo dēļu glabāšana', 'Sezonas atjauninājums'],
      },
      faqs: [
        {
          q: 'Vai kūorti var pielāgot SUP ekipējumu ar savu logotipu?',
          a: 'Jā. Kūorti var pielāgot grafiku, krāsas un piederumus atbilstoši projekta prasībām — pilns dēļa marķējums jūsu objekta krāsās.',
        },
        {
          q: 'Vai varat piegādāt vairākas SUP vienības kūortu darbībai?',
          a: 'Jā. Ražošanas risinājumus var veidot atbilstoši flotes prasībām — no sākuma flotes līdz sezonas atjauninājuma programmām.',
        },
        {
          q: 'Cik daudz dēļu vajag kūortam?',
          a: 'Vairums kūortu sāk ar 20–50 dēļiem un palielina apjomu atbilstoši pieprasījumam. Daudzumus iesakām pēc jūsu viesu skaita un krasta līnijas, nevis minējumiem.',
        },
        {
          q: 'Vai piepūšamie dēļi ir piemēroti kūortu lietošanai?',
          a: 'Jā. Mūsdienu piepūšamie SUP dēļi ir ļoti izturīgi un daudz vieglāk glabājami un transportējami — populāra izvēle kūortiem ar ierobežotu glabāšanas telpu.',
        },
        {
          q: 'Vai flote var nest mūsu logotipu un krāsas?',
          a: 'Jā — pilna dēļa grafika, logotipa druka, EVA marķējums un zīmoloti piederumi ir daļa no kūortu programmas.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Iesniedziet pieprasījumu kūortu SUP risinājumam',
    },
    {
      slug: 'club-sup',
      navLabel: 'Pielāgoti SUP komandas dēļi',
      metaTitle: 'Pielāgots SUP ekipējums klubiem un komandām',
      metaDescription:
        'iSupfactory sniedz pielāgotus SUP ekipējuma risinājumus klubiem, komandām un pasākumiem, ieskaitot grafiku, specifikācijas un ražošanas atbalstu.',
      kicker: 'Pielāgoti SUP komandas dēļi',
      serviceType: 'Klubu un komandu SUP ekipējums',
      answer:
        'Klubi un komandas saņem izturīgas, nemainīgas flotes savās krāsās: logotipa izvietojums, pielāgoti airu garumi un piederumu komplekti uz vienas standarta dēļa specifikācijas, lai remonts un rezerves daļas atkārtotajos pasūtījumos paliktu vienkārši. MOQ sākas no 90–100+ gab. (apjoms); pieejamas pilotpartijas no 20–50 gab., lai vispirms apstiprinātu specifikāciju.',
      h1: 'Pielāgots SUP ekipējums klubiem un komandām',
      intro: [
        'Airēšanas klubiem vajadzīgi dēļi, kas iztur ikdienas treniņus, izskatās kā viena komanda un paliek nemainīgi atkārtotajos pasūtījumos. Ražojam pielāgotus komandas dēļus ar jūsu kluba nosaukumu un krāsām flotei draudzīgās cenās.',
        'Klubu programmas ietver arī praktisko pusi: rezerves daļas, remonta padomi un atkārtotu pasūtījumu atbalsts tajā pašā kvalitātē.',
      ],
      scenario: {
        title: 'Jūsu klubs rīko treniņus un komandu sesijas',
        body: 'Dēļus ikdienā lieto biedri, un tie pārstāv klubu pasākumos un regatēs. Jums vajadzīgs izturīgs komandas ekipējums ar kluba marķējumu — bez nepieciešamības pašiem pārvaldīt sakarus ar rūpnīcu.',
      },
      pairs: [
        {
          problem: 'Treniņu dēļi piedzīvo smagu atkārtotu lietošanu.',
          solution: 'Pastiprināta konstrukcija, veidota ikdienas profesionālai lietošanai, ar remonta padomiem un rezerves daļu atbalstu.',
        },
        {
          problem: 'Flotes izskatās nesaderīgas un bez marķējuma.',
          solution: 'Kluba nosaukums, krāsas un logotips uzdrukāti uz katra dēļa vienotai komandas flotei.',
        },
        {
          problem: 'Flotes paplašināšana nozīmē atbilstošu krājumu meklēšanu.',
          solution: 'Atkārtotie pasūtījumi notiek tajās pašās pārbaudītajās platformās, tāpēc jaunie dēļi sader ar esošajiem.',
        },
        {
          problem: 'Flotes budžeti ir ierobežoti.',
          solution: 'Flotes cenas un atbildīgais kontaktpunkts atkārtotiem pasūtījumiem, daļām un apkopes jautājumiem.',
        },
      ],
      steps: [
        { title: 'Pastāstiet par klubu', body: 'Biedru skaits, sesiju tipi un pašreizējais ekipējums.' },
        { title: 'Izvēlieties dēļu tipus', body: 'Treniņu, iesācēju un komandas formas, kas atbilst jūsu programmai.' },
        { title: 'Pievienojiet kluba marķējumu', body: 'Jūsu nosaukums, krāsas un logotips uz dēļiem un piederumiem.' },
        { title: 'Pasūtiet un augiet', body: 'Flotes piegāde, rezerves daļas un nemainīgi atkārtoti pasūtījumi.' },
      ],
      caseStudy: {
        title: 'Kluba flotes atjauninājums',
        body: 'Airēšanas klubs atjaunoja zīmola identitāti un atjaunināja floti ar 25 zīmolotiem treniņu dēļiem un rezerves daļām. Biedri trenējas ar saderīgu ekipējumu, un klubs nākamajā sezonā paplašināja floti ar identisku atkārtotu pasūtījumu.',
        tags: ['Kluba marķējums', 'Flotes atjauninājums', 'Rezerves daļu atbalsts'],
      },
      faqs: [
        {
          q: 'Vai SUP klubi var pielāgot komandas dēļus?',
          a: 'Jā. Klubi var pielāgot grafiku, krāsas un produktu konfigurācijas — kluba nosaukums, krāsas un logotips uz katra dēļa.',
        },
        {
          q: 'Vai varat atbalstīt pasākumu balstītu SUP ražošanu?',
          a: 'Jā. Ražošanas plānošanu var veidot atbilstoši pasākuma prasībām, ieskaitot pasākuma edīcijas dēļus un piederumus.',
        },
        {
          q: 'Kuri dēļi ir labākie klubu treniņiem?',
          a: 'Stabīli, izturīgi dēļi, kas atbilst jūsu biedru līmenim — platas iesācēju formas nodarbībām, touring formas distances treniņiem.',
        },
        {
          q: 'Vai piedāvājat flotes cenas klubiem?',
          a: 'Jā — apjoma cenas attiecas uz klubu flotēm, ar atbildīgo kontaktpunktu atkārtotiem pasūtījumiem, daļām un apkopes jautājumiem.',
        },
        {
          q: 'Vai bojātos dēļus var salabot vai nomainīt?',
          a: 'Nodrošinām rezerves daļas, remonta padomus un atkārtotu pasūtījumu atbalstu, lai flote paliktu nemainīga.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Apspriediet savu kluba SUP projektu',
    },
    {
      slug: 'school-sup',
      navLabel: 'Skolu airu dēļu programma',
      metaTitle: 'Skolas SUP ekipējums | Pielāgoti airu dēļi izglītībai',
      metaDescription:
        'Nodrošiniet drošus un uzticamus SUP ekipējuma risinājumus skolām, nometnēm un organizācijām ar pielāgotu ražošanas atbalstu no iSupfactory.',
      kicker: 'Skolu airu dēļu programma',
      serviceType: 'Skolu un programmu SUP ekipējums',
      answer:
        'Skolām un izglītības programmām piegādājam stabīlus, iesācējiem draudzīgus dēļus ar uzdrukātu drošības norādījumu, mīkstinātus airus un aizsargpiederumus, pielāgotus jūsu klašu skaitam un glabāšanas apstākļiem. Standarta apjoma partija ir 90–100+ gab. uz 150 m rulli ar pilotpartijām no 20–50 gab.; izpildes termiņi atbilst skolu iepirkumu ciklam.',
      h1: 'Droši un uzticami SUP risinājumi skolām un programmām',
      intro: [
        'Skolas airēšanas sportu organizē citādi: lielas klases, atšķirīgas prasmes, stingras drošības prasības un izglītības budžeti. Mūsu skolu programma nodrošina stabīlus, iesācējiem draudzīgus dēļus, komplektu iespējas, kas atbilst klašu izmēriem, un padomus no instruktoru skatpunkta.',
        'Apjoma piegāde un atkārtotu pasūtījumu atbalsts uztur ekipējumu pieejamu gadu pēc gada jaunām skolēnu grupām.',
      ],
      scenario: {
        title: 'Jūs mācat skolēniem airēšanas sportu',
        body: 'Klases ir lielas un prasmju līmeņi atšķiras. Jums vajadzīgi dēļi, kas ir stabīli un droši iesācējiem, daudzumi, kas atbilst klašu izmēriem, un ekipējuma programma, kas iekļaujas skolas budžetā un iepirkumu ciklā.',
      },
      pairs: [
        {
          problem: 'Skolēniem ūdenī vajadzīga maksimāla stabilitāte.',
          solution: 'Plati, liela apjoma iesācēju dēļi un vairāku personu dēļi, kas piedod iesācēju kļūdas.',
        },
        {
          problem: 'Klašu izmēri prasa nemainīgu ekipējumu lielos daudzumos.',
          solution: 'Apjoma programmu cenas klašu daudzumiem ar vienādu kvalitāti uz katra dēļa.',
        },
        {
          problem: 'Instruktori drošību nodrošina ar ierobežotu palīdzību.',
          solution: 'Dēļi tiek piegādāti ar skaidru lietošanas norādījumu, un mēs konsultējam par daudzumiem un izvietojumu jūsu ūdens zonai.',
        },
        {
          problem: 'Ekipējumam jāiztur vairākas skolēnu grupas.',
          solution: 'Pastiprināta konstrukcija ar rezerves daļām un atkārtotu pasūtījumu atbalstu ilgam programmas mūžam.',
        },
      ],
      steps: [
        { title: 'Dalieties ar savu programmu', body: 'Klašu izmēri, ūdens zona, instruktoru struktūra un budžeta cikls.' },
        { title: 'Izveidojiet komplektu', body: 'Dēļu tipi un daudzumi, kas atbilst mācībām, nevis minējumiem.' },
        { title: 'Apstipriniet paraugu', body: 'Pārbaudiet stabilitāti, konstrukciju un apdari uz fiziska dēļa.' },
        { title: 'Piegādājiet un atjaunojiet', body: 'Apjoma piegāde, rezerves daļas un atkārtoti pasūtījumi jaunām grupām.' },
      ],
      caseStudy: {
        title: 'Skolas ūdens sporta programma',
        body: 'Skola uzsāka airēšanas sporta izvēles kursu ar 15 dēļu iesācēju floti un vairāku personu dēļiem pirmajām nodarbībām. Instruktori ziņoja par ātrāku pirmās sesijas progresu uz stabīlām platformām, un programma nākamajā gadā atjaunoja ekipējumu ar atbilstošu atkārtotu pasūtījumu.',
        tags: ['Iesācēju flote', 'Programmas uzsākšana', 'Atjauninājuma pasūtījumi'],
      },
      faqs: [
        {
          q: 'Kāds SUP ekipējums ir piemērots skolām?',
          a: 'SUP ekipējuma izvēle atkarīga no lietotāju vecuma, lietošanas vides un programmas prasībām — plati, stabīli dēļi ir standarta izvēle mācībām.',
        },
        {
          q: 'Vai skolas var pielāgot SUP ekipējumu?',
          a: 'Jā. Skolas var pielāgot grafiku, krāsas un ekipējuma komplektus atbilstoši savai programmai.',
        },
        {
          q: 'Kuri dēļi ir labākie skolas SUP nodarbībām?',
          a: 'Plati, stabīli iesācēju dēļi un vairāku personu dēļi ir ideāli — to apjoms piedod iesācēju kļūdas, un tie paliek stabili arī ar vairākiem braucējiem uz dēļa.',
        },
        {
          q: 'Vai daudzumi var atbilst mūsu klašu izmēriem?',
          a: 'Jā — programmu cenas veido ap klašu daudzumiem, un skaitļus iesakām pēc jūsu ūdens zonas un rotācijas.',
        },
        {
          q: 'Vai strādājat pēc skolu iepirkumu termiņiem?',
          a: 'Jā. Paraugu un ražošanas termiņus plānojam ap skolas budžeta un sezonas cikliem.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Apspriediet savu skolas SUP programmu',
    },
  ],
  et: [
    {
      slug: 'custom-sup',
      navLabel: 'Kohandatud SUP-tootmine',
      metaTitle: 'Kohandatud SUP-arendus | Kohandatud sõudelaua lahendused',
      metaDescription:
        'Arenda koos iSupfactoryga kohandatud SUP-tooteid. Toetame tootenõudeid, kohandamist, prototüüpe ja tootmist ettevõtetele ja organisatsioonidele.',
      kicker: 'Kohandatud SUP-tootja',
      serviceType: 'Kohandatud SUP-toodete arendus',
      answer:
        'Arendame kohandatud täispuhutavaid SUP-e, kõvalaudu ja lisavarustust vastavalt sinu nõudele — kuju, graafika, materjalid ja pakend — inseneritöö, proovide arenduse ja tootmise kaudu. Kohandatud projektid algavad 90–100+ tk 150 m rulli kohta (maht); proovid saadetakse 7–12 päeva jooksul ja tootmine kestab 25–35 päeva pärast kinnitatud ostutellimust (OT) ja ettemaksu.',
      h1: 'Kohandatud SUP-tooted vastavalt sinu nõuetele',
      intro: [
        'Sul on vaja sõudelaudu, mis on valmistatud sinu spetsifikatsiooni järgi — kuju, graafika, materjalid, pakend — ilma et peaksid ise tehas juhtima. Me oleme tootmispartner, kes võtab vastu sinu nõude ja tagastab kohaletoimetatava toote.',
        'Iga projekti juhib pühendunud spetsialist, kes haldab disaini, proove, tootmist ja kohaletoimetamist, nii et sa tead alati, kus sinu tellimus seisab.',
      ],
      scenario: {
        title: 'Sul on vaja laudu, mis on valmistatud sinu spetsifikatsiooni järgi',
        body: 'See on tootenõue — mitte kataloogivalik. Sinu eelistatud kuju, sinu graafika, sinu kvaliteeditase, sinu pakend. Me projeteerime, valmistame proovid ja toodame seda kontrollitud platvormidel, paindlikkusega alates esimesest väikesest partiist.',
      },
      pairs: [
        {
          problem: 'Tehaste kataloogid pakuvad ainult standardeid, mida ei saa muuta.',
          solution: 'Toodame kohandatud laudu sinu kuju, graafika ja spetsifikatsioonidega — esimesest proovist kuni täistootmispartiideni.',
        },
        {
          problem: 'Suured minimaalsed kogused seovad sind laoga enne, kui turg on valideeritud.',
          solution: 'Kohandatud mahutootmine algab 90–100+ tk disaini kohta, samas kui pilotpartiid olemasolevatel platvormidel algavad 20–50 tk — nii jäävad esimesed partiid väikeseks ja ühikuhind õiglaseks.',
        },
        {
          problem: 'Sinul pole oma disaini- ega insenerimeeskonda.',
          solution: 'Meie sisemine disaini- ja insenerimeeskond muudab idee, visandi või võrdluslaua tootmisvalmis joonisteks.',
        },
        {
          problem: 'Tundmatu tehase kvaliteet ja aeglane suhtlus.',
          solution: 'Projektispetsialist vastutab algusest lõpuni proovide, kvaliteedikontrolli vahe-eesmärkide ja tähtaegade eest — üks kontaktpunkt, selged ülevaated.',
        },
      ],
      steps: [
        { title: 'Esita oma projekt', body: 'Räägi meile oma nõuetest või jaga visandeid ja võrdluspilte.' },
        { title: 'Disain ja proov', body: 'Arendame joonised ja saadame füüsilise proovi 7–12 päeva jooksul.' },
        { title: 'Kinnita ja tooda', body: 'Pärast sinu kinnitust kestab tootmine 25–35 päeva mitmepunktilise kvaliteedikontrolliga.' },
        { title: 'Kohaletoimetamine ja kordustellimused', body: 'Eksport kogu maailmas professionaalse pakkimisega ning kordustellimuste tugi järjepideval kvaliteedil.' },
      ],
      caseStudy: {
        title: 'Outdoor-brändi toote laiendamine',
        body: 'Outdoor-varustuse bränd liikus bränditud tuurilauaga sõudespordi poole. Arendasime laua visandist, jõudsime proovi kinnitamiseni 15 päevaga ja tootsime esimese tootmispartii 25–35 päevaga.',
        tags: ['Laua arendus', 'Bränditud graafika', 'Esimene tootmispartii'],
      },
      faqs: [
        {
          q: 'Kas saate arendada SUP-toote minu ideest?',
          a: 'Jah. Aitame hinnata sinu nõudeid ja arendada tootmisvalmis lahenduse — kontseptsioonist ja joonistest kuni füüsilise proovini.',
        },
        {
          q: 'Kas saan kohandada SUP-i graafikat ja värve?',
          a: 'Jah. Kohandatud graafika, värvid ja brändielemendid saab arendada vastavalt projektinõuetele.',
        },
        {
          q: 'Mis on kohandatud SUP-tootmise minimaalne tellimus?',
          a: 'Kohandatud mahutootmine algab 90–100+ tk disaini kohta, pilotpartiidega 20–50 tk olemasolevatel platvormidel. Suuremad kogused avavad parema ühikuhinna ja kordustellimused säilitavad sinu vahendid ja disainid.',
        },
        {
          q: 'Mida saab laual kohandada?',
          a: 'Kuju ja mõõdud, konstruktsioon ja materjalid, graafika ja logod, EVA-teki paigutus, lisavarustus (aer, pump, kott) ja pakend.',
        },
        {
          q: 'Kas pakute enne tootmist proove?',
          a: 'Jah — enne iga tootmispartiid valmistatakse ja kinnitatakse füüsiline proov. Proovi aeg on tavaliselt 7–12 päeva.',
        },
        {
          q: 'Kas saate hakkata ainult minu brändivahenditega, ilma täieliku disainimeeskonnata?',
          a: 'Jah. Meie disainimeeskond arendab tootmisvalmis graafika sinu logost, brändivärvitest või ligikaudsest kontseptsioonist.',
        },
      ],
      ctaLevel: 'hot',
      ctaLabel: 'Aruta oma kohandatud SUP-projekti',
    },
    {
      slug: 'private-label-sup',
      navLabel: 'Privaatbrändi sõudelauad',
      metaTitle: 'Privaatbrändi SUP-tootmine | Kohandatud SUP-tootmine',
      metaDescription:
        'iSupfactory pakub olemasolevatele brändidele privaatbrändi SUP-tootmise tuge, aidates arendada kohandatud SUP-tooteid spetsifikatsioonidest kuni tootmiseni.',
      kicker: 'Privaatbrändi sõudelauad',
      serviceType: 'Privaatbrändi SUP-tootmine',
      answer:
        'Privaatbränd asetab sinu brändi kontrollitud, tootmisvalmis SUP-platvormidele ilma uute vahenditeta. Vali baasmudel, rakenda oma logo, värvid, pakend ja lisavarustus ning telli alates 90–100+ tk 150 m rulli kohta (maht). See on kiireim ja vähima riskiga käivitustee; proovid võtavad 7–12 päeva ja tootmine kestab 25–35 päeva pärast ostutellimust (OT).',
      h1: 'Privaatbrändi SUP-tootmise tugi sinu brändile',
      intro: [
        'Privaatbrändi tootmine laseb sul käivitada sõudelaua sarja oma brändi all ilma investeerimata vahenditesse või tehasesse. Sinu logo, värvid ja pakend jõuavad kvaliteedis kontrollitud platvormidele ning kogused kasvavad koos nõudlusega.',
        'Me toetame toote poolt, et sina saaksid keskenduda brändile: disaini, pakendi ja kordustellimuste halduse võtame enda kanda.',
      ],
      scenario: {
        title: 'Sul on bränd — ja selle all on vaja toodet',
        body: 'Brändi identiteet ilma laota. Sa tahad müüdavat sõudelaua sarja, mis kannab sinu nime, koguses, mis vastab sinu etapile — esimesest valideerimispartiist korduvate laevastikeni.',
      },
      pairs: [
        {
          problem: 'Bränding ainult kleebisel — toode näeb endiselt üldine välja.',
          solution: 'Täielik brändi integreerimine: lauagraafika, logo, EVA-teki paigutus, bränditud aer, pump, kott ja pakend.',
        },
        {
          problem: 'Esimesed tellimused sunnivad ostma sadu ühikuid, mida ehk ei müü.',
          solution: 'Alusta 20–50 ühikulise pilotpartiiga standardsel platvormil, seejärel suurenda standardsesse mahupartiasse alates 90–100+ tk — valideeri turg enne suuri partiid.',
        },
        {
          problem: 'Disaini- ja pakendiarendus tundub kättesaamatu.',
          solution: 'Meie disainimeeskond muudab sinu brändivahendid tootmisvalmis lauagraafikaks ja pakendi disainiks.',
        },
        {
          problem: 'Kordustellimused kõiguvad kvaliteedis või saadavuses.',
          solution: 'Vahendid ja disainid jäävad sinule ning kordustellimused toimuvad samadel kontrollitud platvormidel järjepideval kvaliteedil.',
        },
      ],
      steps: [
        { title: 'Jaga oma brändi', body: 'Saada oma logo, värvid ja kõik olemasolevad brändivahendid.' },
        { title: 'Arenda graafika', body: 'Disainime lauagraafika, EVA-teki paigutuse ja pakendi sinu brändi ümber.' },
        { title: 'Kinnita proov', body: 'Füüsiline proov kinnitab värvid, viimistluse ja pakendi.' },
        { title: 'Tooda ja toimeta', body: 'Tootmine vastavalt sinu kogusele, kvaliteedikontrolli ja ekspordiga algusest lõpuni.' },
      ],
      caseStudy: {
        title: 'Uus bränd, esimene tootmistellimus',
        body: 'Spordijäemüüja käivitas oma sõudelaua sarja ainult logost. Me arendasime täieliku lauagraafika ja pakendi, valmistasime turu testimiseks esimese 50-tk partii ja suurendasime ühe hooajaga täieliku tootmistellimuseni.',
        tags: ['Brändi arendus', 'Pakendi disain', 'Suurendatud tootmine'],
      },
      faqs: [
        {
          q: 'Mis on privaatbrändi SUP-tootmine?',
          a: 'Privaatbrändi SUP-tootmine võimaldab ettevõtetel müüa SUP-tooteid oma brändi all kohandatud spetsifikatsioonide ja tootmise toega.',
        },
        {
          q: 'Kas olemasolevad brändid saavad arendada uusi SUP-tooteid?',
          a: 'Jah. iSupfactory toetab brände, kes soovivad SUP-toodetesse laieneda — toote valik, spetsifikatsioonide kohandamine, kohandatud graafika ja tootmine.',
        },
        {
          q: 'Mis sisaldub privaatbrändi SUP-programmis?',
          a: 'Sinu bränd laual endal — graafika, logo, EVA-tekk — lisaks valikuline bränditud aer, pump, seljakott ja pakend: täielik müüdav toode sinu nime all.',
        },
        {
          q: 'Kas disain võib tellimuste vahel muutuda?',
          a: 'Jah. Kui brändivahendid on tootmisvalmis, saavad kordustellimused igal ajal uuendada graafikat, värve või pakendit.',
        },
        {
          q: 'Meil on ainult logo. Kas saate ikkagi aidata?',
          a: 'Jah. Meie disainimeeskond arendab täieliku lauagraafika ja pakendi disaini sinu logost ja brändi värvidest.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Aruta oma privaatbrändi projekti',
    },
    {
      slug: 'resort-sup',
      navLabel: 'Kuurordi sõudelauad',
      metaTitle: 'Kohandatud SUP-varustus kuurortidele | Bränditud laudad',
      metaDescription:
        'Loo iSupfactoryga kohandatud SUP-varustus kuurortidele ja hotellidele — bränditud laudad, lisavarustus ja tootmise tugi.',
      kicker: 'Kuurordi sõudelauad',
      serviceType: 'Kuurordi ja hotelli SUP-varustus',
      answer:
        'Tarnime kuurortidele ja hotellidele bränditud täispuhutavaid SUP-e, mis on ehitatud külaliste igapäevaseks kasutuseks: kõrgrõhuline drop-stitch konstruktsioon, tugevdatud õmblused ja astmelised MOQ-d alates 20–50 pilotühikust kuni 90–100+ laevastiku laienemiseni. Laud kannab sinu logo ja värve, me nõustame ladustamise, hoolduse ja kordustellimuste graafiku osas.',
      h1: 'Kohandatud SUP-varustuse lahendused kuurortidele ja hotellidele',
      intro: [
        'Kuurordi sõudelaua laevastikud peavad taluma külaliste igapäevast kasutust, hõlpsasti hooajaväliselt ladustuma ja kandma sinu brändi. Me ehitame vastupidavaid, külalissõbralikke laudu sinu värvides ja struktureerime laevastiku programmi sinu tegevuse ümber.',
        'Koguseid soovitame kasutusmustrite, mitte pakkumiste põhjal — ja kordustellimuste programmid hoiavad laevastiku värskena hooajast hooajani.',
      ],
      scenario: {
        title: 'Sa korraldad külalistele veetegevusi',
        body: 'Külalised ootavad meeldejäävat veekogemust ja varustus esindab sinu objekti. Sul on vaja laudu, mis on piisavalt vastupidavad igapäevaseks rendiks, hõlpsasti ladustatavad ja bränditud kuurordiga sobivaks.',
      },
      pairs: [
        {
          problem: 'Külalislaevastikud kuluvad igapäevasel rendikasutusel kiiresti.',
          solution: 'Rendiklassi konstruktsioon tugevdatud äärte ja UV-kindlate materjalidega, ehitatud korduvateks seanssideks.',
        },
        {
          problem: 'Ladustamisruum on hooajaväliselt piiratud.',
          solution: 'Ladustamissõbralikud täispuhutavad valikud, mis mahutatakse hooaja lõppedes ühte kappi.',
        },
        {
          problem: 'Varustus näeb üldine välja, mitte sinu objekti moodi.',
          solution: 'Täislaudgraafika, logod ja EVA-bränding sinu kuurordi värvides — sealhulgas bränditud lisavarustus.',
        },
        {
          problem: 'Laevastiku asendamine ja uuendamine on koordineerimata.',
          solution: 'Laevastiku kordustellimuste programm järjepideva kvaliteedi, varuosade toe ja ausa kogusenõustamisega.',
        },
      ],
      steps: [
        { title: 'Kirjelda oma tegevust', body: 'Külastajate hulk, rannajoon, ladustamine ja hooaja pikkus.' },
        { title: 'Saa laevastikuplaan', body: 'Soovitame lauatüübid ja kogused kasutusmustrite põhjal.' },
        { title: 'Kinnita bränditud proov', body: 'Sinu värvid ja logo kinnitatud füüsilisel laual.' },
        { title: 'Võta vastu ja hoia', body: 'Kohaletoimetamine, varuosad ja kordustellimuste programm tulevasteks hooaegadeks.' },
      ],
      caseStudy: {
        title: 'Rannikukuurordi külalislaevastik',
        body: 'Rannikukuurort varustas oma rannaprogrammi 40 bränditud täispuhutava lauaga kuurordi värvides, sealhulgas bränditud aerud ja pumbad. Laudu säilitatakse hooajaväliselt ühes kapis ja laevastik uuendati teise hooaja järel järjepideval kvaliteedil.',
        tags: ['Bränditud külalislaevastik', 'Täispuhutavate laudade ladustamine', 'Hooajaline uuendamine'],
      },
      faqs: [
        {
          q: 'Kas kuurordid saavad kohandada SUP-varustust oma logoga?',
          a: 'Jah. Kuurordid saavad kohandada graafikat, värve ja lisavarustust vastavalt projektinõuetele — täislaudbränding sinu objekti värvides.',
        },
        {
          q: 'Kas saate kuurortide tegevuseks tarnida mitu SUP-ühikut?',
          a: 'Jah. Tootmislahendusi saab ehitada vastavalt laevastiku nõuetele, alustavast laevastikust hooajaliste uuendamise programmideni.',
        },
        {
          q: 'Mitu lauda kuurort vajab?',
          a: 'Enamik kuurorte alustab 20–50 lauaga ja suurendab koos nõudlusega. Soovitame koguseid sinu külastajate arvu ja rannajoone põhjal, mitte pakkumiste põhjal.',
        },
        {
          q: 'Kas täispuhutavad laudad sobivad kuurorti kasutuseks?',
          a: 'Jah. Kaasaegsed täispuhutavad SUP-lauad on äärmiselt vastupidavad ning palju hõlpsamini ladustatavad ja transporditavad — populaarne valik piiratud ladustamisruumiga kuurortidele.',
        },
        {
          q: 'Kas laevastik saab kanda meie logo ja värve?',
          a: 'Jah — täislaudgraafika, logo trükk, EVA-bränding ja bränditud lisavarustus on kõik osa kuurordi programmist.',
        },
      ],
      ctaLevel: 'warm',
      ctaLabel: 'Taotle kuurordi SUP-lahendust',
    },
    {
      slug: 'club-sup',
      navLabel: 'Kohandatud SUP-i võistkonna laudad',
      metaTitle: 'Kohandatud SUP-varustus klubidele ja võistkondadele',
      metaDescription:
        'iSupfactory pakub klubidele, võistkondadele ja üritustele kohandatud SUP-varustuse lahendusi, sealhulgas graafika, spetsifikatsioonid ja tootmise tugi.',
      kicker: 'Kohandatud SUP-i võistkonna laudad',
      serviceType: 'Klubi ja võistkonna SUP-varustus',
      answer:
        'Klubid ja võistkonnad saavad vastupidavaid, järjepidevaid laevastikke oma värvides: logo paigutus, kohandatud aerpikkused ja lisavarustuse komplektid ühel standardiseeritud lauaspetsifikatsioonil, nii et remont ja varuosad jäävad kordustellimustes lihtsaks. MOQ algab 90–100+ tk (maht); spetsifikatsiooni esmaseks kinnitamiseks on saadaval 20–50 ühikuga pilotpartiid.',
      h1: 'Kohandatud SUP-varustus klubidele ja võistkondadele',
      intro: [
        'Sõudeklubid vajavad laudu, mis taluvad igapäevast treeningut, näevad välja nagu üks võistkond ja püsivad kordustellimustes järjepidevad. Me toodame kohandatud võistkonnalaudu sinu klubi nime ja värvidega, laevastikusõbraliku hinnaga.',
        'Klubiprogrammid hõlmavad ka praktilise poole: varuosad, remondijuhised ja kordustellimuste tugi samal kvaliteedil.',
      ],
      scenario: {
        title: 'Sinu klubi korraldab treeninguid ja võistkonnaseansse',
        body: 'Laudu kasutavad liikmed igapäevaselt ja nad esindavad klubi üritustel ja regattidel. Sa tahad vastupidavat võistkonnavarustust klubi brändinguga, ilma et peaksid ise tehase suhteid haldama.',
      },
      pairs: [
        {
          problem: 'Treeninglauad saavad tugevat korduvat kasutust.',
          solution: 'Tugevdatud konstruktsioon, ehitatud igapäevaseks professionaalseks kasutuseks, remondijuhiste ja varuosade toega.',
        },
        {
          problem: 'Laevastikud näevad välja killustunud ja brändimata.',
          solution: 'Klubi nimi, värvid ja logo trükitakse igale lauale, et võistkond näeks ühtne välja.',
        },
        {
          problem: 'Laevastiku kasvatamine tähendab sobivate laudade otsimist.',
          solution: 'Kordustellimused toimuvad samadel kontrollitud platvormidel, nii et uued laudad sobivad olemasolevatega.',
        },
        {
          problem: 'Laevastiku eelarved on piiratud.',
          solution: 'Laevastiku hinnad ja pühendunud kontakt kordustellimuste, varuosade ja hooldusküsimuste jaoks.',
        },
      ],
      steps: [
        { title: 'Räägi meie klubi', body: 'Liikmete arv, seansitüübid ja praegune varustus.' },
        { title: 'Vali lauatüübid', body: 'Treening-, algaja- ja võistkonnakuju, mis sobivad sinu programmiga.' },
        { title: 'Lisa klubibränding', body: 'Sinu nimi, värvid ja logo laudadel ja lisavarustusel.' },
        { title: 'Telli ja kasva', body: 'Laevastiku tarned, varuosad ja järjepidevad kordustellimused.' },
      ],
      caseStudy: {
        title: 'Klubilaevastiku uuendamine',
        body: 'Sõudeklubi uuendas brändiidentiteeti ja värskendas laevastikku 25 bränditud treeninglaua ja varuosadega. Liikmed treenivad ühtsel varustusel ning klubi laiendas laevastikku järgmisel hooajal identse kordustellimusega.',
        tags: ['Klubibränding', 'Laevastiku uuendamine', 'Varuosade tugi'],
      },
      faqs: [
        {
          q: 'Kas SUP-klubid saavad kohandada võistkonnalaudu?',
          a: 'Jah. Klubid saavad kohandada graafikat, värve ja tootekonfiguratsioone — klubi nimi, värvid ja logo igal laual.',
        },
        {
          q: 'Kas saate toetada üritusel põhinevat SUP-tootmist?',
          a: 'Jah. Tootmisplaneerimist saab ehitada vastavalt ürituse nõuetele, sealhulgas ürituse eriväljaande laudad ja lisavarustus.',
        },
        {
          q: 'Millised laudad on klubitreeninguks parimad?',
          a: 'Stabiilsed, vastupidavad laudad, mis sobivad sinu liikmete tasemega — laiad algajalauad tundideks, tuurilauad distantsitreeninguks.',
        },
        {
          q: 'Kas pakute klubidele laevastikuhindu?',
          a: 'Jah — mahuhinnad kehtivad klubilaevastikele, pühendunud kontaktiga kordustellimuste, varuosade ja hooldusküsimuste jaoks.',
        },
        {
          q: 'Kas kahjustatud laudu saab remontida või asendada?',
          a: 'Pakume varuosasid, remondijuhiseid ja kordustellimuste tuge, et laevastik püsiks järjepidev.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Aruta oma klubi SUP-projekti',
    },
    {
      slug: 'school-sup',
      navLabel: 'Kooli sõudelaua programm',
      metaTitle: 'Koolide SUP-varustus | Kohandatud sõudelauad hariduseks',
      metaDescription:
        'Paku koolidele, laagritele ja organisatsioonidele ohutuid ja usaldusväärseid SUP-varustuse lahendusi iSupfactory kohandatud tootmise toega.',
      kicker: 'Kooli sõudelaua programm',
      serviceType: 'Kooli ja programmi SUP-varustus',
      answer:
        'Koolidele ja haridusprogrammidele tarnime stabiilseid, algajasõbralikke laudu trükitud ohutusjuhistega, polsterdatud aere ja kaitsevarustust, sinu klasside arvu ja ladustamistingimustega sobivalt. Standardne mahupartii on 90–100+ tk 150 m rulli kohta, pilotpartiidega alates 20–50 ühikust; tähtajad toetavad kooli hangete tsüklit.',
      h1: 'Ohutud ja usaldusväärsed SUP-lahendused koolidele ja programmidele',
      intro: [
        'Koolid korraldavad sõudesporti teisiti: suured klassid, erinevad oskused, ranged ohutusnõuded ja hariduseelarved. Meie kooliprogramm pakub stabiilseid, algajasõbralikke laudu, klasside suurusele vastavaid paketivalikuid ning juhiseid treeneri vaatenurgast.',
        'Mahutarned ja kordustellimuste tugi hoiavad varustuse kättesaadavana aasta-aastalt uute õpilasgruppide jaoks.',
      ],
      scenario: {
        title: 'Sa õpetad õpilastele sõudesporti',
        body: 'Klassid on suured ja oskustase varieerub. Sul on vaja laudu, mis on algajatele stabiilsed ja ohutud, koguseid, mis vastavad klasside suurusele, ning varustusprogrammi, mis mahub kooli eelarvesse ja hangete tsüklisse.',
      },
      pairs: [
        {
          problem: 'Õpilased vajavad vees maksimaalset stabiilsust.',
          solution: 'Laiad, suure mahuga algajalauad ja mitmekohalised laudad, mis andestavad algajate vead.',
        },
        {
          problem: 'Klasside suurus nõuab suures mahus järjepidevat varustust.',
          solution: 'Mahuprogrammi hinnad klasside koguste jaoks, sama kvaliteet igal laual.',
        },
        {
          problem: 'Treenerid tagavad ohutuse piiratud abiga.',
          solution: 'Lauad tulevad selge kasutusjuhendiga ja me nõustame koguste ning paigutuse osas sinu veepiirkonnale.',
        },
        {
          problem: 'Varustus peab taluma mitut õpilasgruppi.',
          solution: 'Tugevdatud konstruktsioon koos varuosade ja kordustellimuste toega pika programmieelu jaoks.',
        },
      ],
      steps: [
        { title: 'Jaga oma programmi', body: 'Klasside suurused, veepiirkond, treenerite struktuur ja eelarvetsükkel.' },
        { title: 'Koosta pakett', body: 'Lauatüübid ja kogused, mis sobivad õpetusega, mitte pakkumistega.' },
        { title: 'Kinnita proov', body: 'Kontrolli stabiilsust, konstruktsiooni ja viimistlust füüsilisel laual.' },
        { title: 'Toimeta ja uuenda', body: 'Mahutarned, varuosad ja kordustellimused uutele gruppidele.' },
      ],
      caseStudy: {
        title: 'Kooli vesispordiprogramm',
        body: 'Kool käivitas sõudesporti valikaine 15-lauasel algajalaevastikul ja esimeste tundide jaoks mitmekohaliste laudadega. Treenerid teatasid kiiremast edust esimesel seansil stabiilsetel platvormidel ning programm uuendas varustust järgmisel aastal vastava kordustellimusega.',
        tags: ['Algajate laevastik', 'Programmi käivitamine', 'Uuendamistellimused'],
      },
      faqs: [
        {
          q: 'Milline SUP-varustus sobib koolidele?',
          a: 'SUP-varustuse valik sõltub kasutajate east, kasutuskeskkonnast ja programmi nõuetest — laiad, stabiilsed laudad on õpetuse standardvalik.',
        },
        {
          q: 'Kas koolid saavad kohandada SUP-varustust?',
          a: 'Jah. Koolid saavad kohandada graafikat, värve ja varustuse pakette vastavalt oma programmile.',
        },
        {
          q: 'Millised laudad on kooli SUP-tundideks parimad?',
          a: 'Laiad, stabiilsed algajalauad ja mitmekohalised laudad on ideaalsed — nende kuju andestab algajate vead ja nad püsivad stabiilsed ka mitme sõitjaga.',
        },
        {
          q: 'Kas kogused saavad vastata meie klasside suurusele?',
          a: 'Jah — programmihinnad on üles ehitatud klasside koguste ümber ja soovitame arve sinu veepiirkonna ja rotatsiooni põhjal.',
        },
        {
          q: 'Kas töötate koolide hangete tähtaegade järgi?',
          a: 'Jah. Planeerime proovide ja tootmise tähtajad kooli eelarve ja hooaja tsüklite ümber.',
        },
      ],
      ctaLevel: 'cold',
      ctaLabel: 'Aruta oma kooli SUP-programmi',
    },
  ],
}

export function getSolutionPage(locale: Locale, slug: string): SolutionPageData | undefined {
  return pick(solutionPages, locale).find((p) => p.slug === slug)
}
