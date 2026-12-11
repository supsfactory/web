/**
 * Beginner SUP guides (/guides/{slug}).
 *
 * The legacy source renders these as dedicated Astro pages with embedded copy
 * (no YAML), so we ship a small structured dataset here instead. The slugs are
 * the ones referenced by the learning-center.yaml cards.
 */

export interface GuideSection {
  title: string
  body: string
}

export interface Guide {
  slug: string
  title: string
  intro: string[]
  sections: GuideSection[]
  faqs: { q: string; a: string }[]
  related?: { label: string; href: string }[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'How to Choose Your SUP',
    intro: [
      'Choosing your first inflatable SUP comes down to board size, width, construction and what is in the box. Here is what matters, in plain language.',
    ],
    sections: [
      {
        title: 'Length and Volume',
        body: 'Longer boards (11–12 ft) glide farther per stroke and track straighter — ideal for touring and distance paddling. Shorter boards turn more easily. For most riders, an all-around 10\'6"–11\'0" board is the sweet spot.',
      },
      {
        title: 'Width and Stability',
        body: 'Width drives stability more than anything else. A 32-inch deck is forgiving for beginners and stable enough for yoga; 30-inch boards suit lighter or more experienced paddlers who want speed and agility.',
      },
      {
        title: 'Construction Quality',
        body: 'Look for a military-grade drop-stitch PVC core rated to at least 15 PSI, double-layer PVC lamination and reinforced rail bands. These determine how rigid the board feels and how long it lasts under daily use.',
      },
      {
        title: 'What Should Be in the Box',
        body: 'A complete package saves money and hassle: board, 3-piece adjustable paddle, dual-action pump with gauge, coiled leash, fin(s), travel backpack and a repair kit.',
      },
    ],
    faqs: [
      { q: 'What size SUP board do I need?', a: 'Most beginners choose an all-around board around 11\'0" × 32" × 6" — stable, versatile and easy to transport. Heavier riders or paddlers who want distance should size up.' },
      { q: 'Is an inflatable SUP as rigid as a hard board?', a: 'A modern drop-stitch inflatable at 15–20 PSI is close to an entry-level hard board in rigidity, with the advantage of packing into a backpack.' },
    ],
    related: [
      { label: 'Browse our SUP platforms', href: '/products' },
      { label: 'Inflatable vs hardboard', href: '/inflatable-vs-hardboard' },
      { label: 'OEM manufacturing', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: "Beginner's Guide to Paddling",
    intro: [
      'Everything you need for your first sessions on the water: inflation, the first stand-up, the basic stroke, and how to stay safe while you build confidence.',
    ],
    sections: [
      {
        title: 'Inflate to Spec, Not to Feel',
        body: 'Inflate to the rated pressure (typically 15 PSI) using the gauge on your pump. A board at 10 PSI feels fine on grass but flexes badly on the water. Check the pressure on warm days — sun heats the air inside and raises pressure.',
      },
      {
        title: 'First Steps On Board',
        body: 'Launch from a beach or shallow entry, kneel first, then stand one foot at a time over the center line. Keep your feet shoulder-width, knees soft, and look at the horizon — your board follows your eyes.',
      },
      {
        title: 'The Basic Stroke',
        body: 'Reach forward with the paddle, plant the blade fully, and pull it alongside the board while rotating your torso. Switch sides every few strokes to go straight; use a few sweeps on one side to turn.',
      },
      {
        title: 'Practice the Fall First',
        body: 'Falling in is part of learning. Practice remounting in shallow water: swim to the center handle, kick your legs to the surface, and pull yourself onto the board in one motion.',
      },
    ],
    faqs: [
      { q: 'How long does it take to learn SUP?', a: 'Most people can paddle comfortably on flat water within their first hour-long session. Confidence with turns, wind and distance builds over a few sessions.' },
      { q: 'Do I need to be fit?', a: 'No — SUP is very accessible. You will naturally build balance, core strength and stamina with regular paddling.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Inflatable vs Hard Board',
    intro: [
      'The two construction families each win in different scenarios. Here is the honest comparison for recreational paddlers, clubs and rental operators.',
    ],
    sections: [
      {
        title: 'Portability and Storage',
        body: 'Inflatable boards deflate into a backpack that fits in a car trunk, RV or apartment closet — and they are the default choice for travel. Hard boards need roof racks, storage space and more careful handling.',
      },
      {
        title: 'Rigidity and Performance',
        body: 'Premium hard boards are stiffer and more responsive at high performance levels. At recreational speeds, a well-built drop-stitch inflatable at 15–20 PSI performs comparably for a fraction of the storage cost.',
      },
      {
        title: 'Durability',
        body: 'Inflatable PVC boards shrug off dock scrapes and shore impacts that would crack a hard shell — a key reason rental fleets and resorts choose inflatables for daily guest use.',
      },
      {
        title: 'Total Cost of Ownership',
        body: 'Inflatable boards cost less to ship, store and maintain, and they survive rougher handling. For most users and most fleets, an inflatable is the better all-around value.',
      },
    ],
    faqs: [
      { q: 'Which is better for beginners?', a: 'Inflatable boards — stable, forgiving, easy to store, and durable enough for the scrapes beginners create.' },
      { q: 'Can an inflatable SUP be as fast as a hard board?', a: 'At recreational speeds the difference is small. Hard boards only clearly win in racing and high-performance scenarios.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Water Safety Tips',
    intro: [
      'A safe session is a fun session. These basics apply to lakes, rivers and coastal paddling alike.',
    ],
    sections: [
      {
        title: 'Check Wind and Forecast',
        body: 'Offshore wind is the classic SUP trap: it pushes you away from shore faster than you can paddle back. Check the forecast, and when in doubt, stay within sheltered water.',
      },
      {
        title: 'Always Wear the Leash',
        body: 'A coiled leash keeps your board within reach if you fall — the board is your flotation device. Choose a leash matched to your conditions: coiled for flat water, straight for surf.',
      },
      {
        title: 'PFD and Personal Safety',
        body: 'Wear a buoyancy aid when conditions warrant it, or when regulations require it. Carry a whistle, tell someone your route and return time, and consider a phone in a waterproof pouch.',
      },
      {
        title: 'Know Your Limits',
        body: 'Build experience in flat water before wind or current. Respect cold water — it saps strength quickly. And never paddle alone in remote or open-water areas without a plan.',
      },
    ],
    faqs: [
      { q: 'Do I need a life jacket on a SUP?', a: 'Requirements vary by country and waterway. Even where it is optional, a leash plus a buoyancy aid is the responsible baseline, and children should always wear a properly fitted PFD.' },
      { q: 'Is it safe to SUP in a lake?', a: 'Yes — flat lakes are ideal for learning. Check wind direction, stay visible to boat traffic, and avoid busy boating lanes.' },
    ],
    related: [
      { label: 'Safety equipment on our platforms', href: '/products' },
      { label: 'Factory quality control', href: '/quality' },
      { label: 'Choose your first board', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'How to Choose a Custom SUP OEM Factory',
    intro: [
      'Buying inflatable paddle boards under your own brand comes down to one decision: which factory you trust with your first batch. Here is how to evaluate a custom SUP manufacturer before you send a PO.',
    ],
    sections: [
      {
        title: 'Start With a Trial Order, Not a MOQ Discussion',
        body: 'A factory that only talks minimums is a sign of a trading desk, not a plant. Real manufacturers offer tiered minimums — co-branding runs from 5–10 units, pilot batches from 20–50 units, standard volume runs from 90–100+ per 150 m roll, and full custom-mould projects at the volume tier. Order a small batch first: it tests communication, spec discipline and sample quality without betting your whole launch.',
      },
      {
        title: 'Check What Is Actually In-House',
        body: 'Drop-stitch SUP production has four core stages: material lamination, welding, printing and assembly. A true factory does all of them under one roof and lets you audit the floor. If the salesperson cannot show you a production line, you are likely buying through a middleman with no control over quality or lead time.',
      },
      {
        title: 'Samples Must Match Mass Production',
        body: 'A hand-finished sample is easy; consistent mass production is hard. Ask how the factory controls repeatability: material batch records, welding parameters, and a QC checklist that runs on every single board — not just the one you approve.',
      },
      {
        title: 'Know Your Costs Before the PO',
        body: 'Get the full cost picture in writing: unit price by quantity, tooling or mould costs if you want a new shape, artwork and printing setup, and packaging.',
      },
      {
        title: 'Ask for Third-Party Inspection',
        body: 'Reputable OEM SUP factories welcome pre-shipment inspections — many brands book a third-party QC visit per container. Confirm the factory can arrange inspections on sample and production runs, and that rejected units (for example, boards that lose more than 5% pressure) are excluded from the batch.',
      },
      {
        title: 'Lead Times That Hold',
        body: 'For inflatable SUPs, expect samples in 7–12 days and batch production in 25–35 days after confirmed PO and deposit, plus tooling time when you order a new mould. A factory that quotes dramatically shorter times than everyone else is quoting from a brochure, not a schedule.',
      },
    ],
    faqs: [
      { q: 'What is the minimum order for custom SUP boards?', a: 'Tiered minimums are standard: 1–2 units for samples, 5–10 units for co-branding, 20–50 units for a pilot batch, and 90–100+ units per 150 m roll for standard volume; fully custom-mould projects run at the volume tier.' },
      { q: 'Can I see a sample before mass production?', a: 'Yes — samples are ready in 7–12 days. Most factories credit sample and mould costs toward your first production order once it is confirmed.' },
      { q: 'How do I verify a SUP factory is real?', a: 'Ask for a live video walkthrough of the production floor, check for an operating plant address in Qingdao or another manufacturing hub, and request documentation of prior export orders. Trial orders are the ultimate proof.' },
      { q: 'What should a SUP factory quote include?', a: 'Unit price per board, tooling or mould costs, artwork setup, packaging, QC and inspection terms, and payment terms.' },
    ],
    related: [
      { label: 'Our OEM / ODM manufacturing', href: '/oem-manufacturing' },
      { label: 'SUP product development process', href: '/product-development' },
      { label: 'Factory capacity and plant', href: '/factory' },
      { label: 'How we control quality — 7 inspection gates', href: '/quality' },
      { label: 'MOQ & flexible branding guide (PDF)', href: '/oem-moq-guide' },
      { label: 'Verify us: trust & factory assurance', href: '/oem-trust-assurance' },
      { label: 'Start a custom SUP project', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private Label SUP: What You Actually Get From a Factory',
    intro: [
      'Private label is the fastest way to launch a SUP brand: your logo on a proven platform, without the cost and risk of designing a board from scratch. Here is what working with a custom SUP manufacturer actually includes.',
    ],
    sections: [
      {
        title: 'Private Label Means Proven Platforms',
        body: 'You start from platforms the factory already builds and tests — all-around, touring, yoga, race and more. The factory customizes branding, graphics and trim, which keeps costs low and lead times short. Minimums are tiered: co-branding from 5–10 units, pilot batches from 20–50 units, and 90–100+ units per 150 m roll for standard private-label volume.',
      },
      {
        title: 'Branding Goes Beyond the Logo',
        body: 'Private label covers your logo printing (digital or screen), custom color schemes, cut-to-shape EVA traction pads with your logo, accessory branding (paddle, pump, leash), retail box design and even point-of-sale displays. Send your artwork and the factory produces a visual proof before production.',
      },
      {
        title: 'What the Factory Handles for You',
        body: 'A full-service SUP factory manages artwork setup, material sourcing, sample production, a 100-point assembly QC checklist, pressure testing and export documentation (invoice, packing list, certificate of origin). You review proofs and approve the sample — the factory runs everything else.',
      },
      {
        title: 'What You Own: Brand, Market, Customer',
        body: 'In a private-label arrangement the factory builds the boards and you own the brand. Reputable manufacturers do not retail their own boards in your market or sell your custom design to others. Ask about market exclusivity in your quote.',
      },
      {
        title: 'Costs: Sample, Mould, Artwork Setup',
        body: 'Expect three types of charges: sample fees (7–12 days to produce), tooling costs when a new mould is required (volume-tier minimum), and artwork setup for printing. Most factories credit sample and mould costs toward your first production order.',
      },
      {
        title: 'From PO to Finished Batch',
        body: 'A typical private-label run: 30% deposit starts production, batch production completes in 25–35 days after confirmed PO and deposit, with the balance settled against the approved batch. Budget for the full run in your first order.',
      },
    ],
    faqs: [
      { q: 'What is the minimum order for private label SUP boards?', a: 'Co-branding runs from 5–10 units, pilot batches from 20–50 units, and standard private-label volume from 90–100+ units per 150 m roll; fully custom-mould projects run at the volume tier.' },
      { q: 'Can I send my own logo and artwork?', a: 'Yes — send your logo and artwork; the factory produces a visual proof before production so you approve colors, placement and finishing.' },
      { q: 'Is my custom SUP design exclusive to my brand?', a: 'Yes with standard private-label terms. Ask for an exclusivity clause in your purchase agreement; factories like ours do not resell your branded design.' },
      { q: 'How long does a private label SUP order take?', a: 'Samples ship in 7–12 days; batch production completes in 25–35 days after confirmed PO and deposit. Budget 8–12 weeks for the first full run.' },
    ],
    related: [
      { label: 'Private label SUP solutions', href: '/solutions/private-label-sup' },
      { label: 'Browse proven platforms', href: '/products/all-around' },
      { label: 'OEM / ODM manufacturing', href: '/oem-manufacturing' },
      { label: 'Start a custom SUP project', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Buying SUP Fleets for Rentals, Resorts & Clubs',
    intro: [
      'Fleet buyers need different answers than end users: durability per session, standardized spares, volume-level quantities and a supplier that delivers season after season. Here is what to plan before ordering your first fleet.',
    ],
    sections: [
      {
        title: 'Standardize on One or Two Specifications',
        body: 'Fleet operations run on standardization: one board size (usually 10\'6"–11\'0" × 32") for most guests, one hard-wearing package, one spares kit. It simplifies repairs, staff training, storage and reordering. Resist the temptation to buy ten different models.',
      },
      {
        title: 'High-Duty Boards Are a Different Product',
        body: 'A rental board takes dozens of sessions per season. Specify thicker PVC layers, reinforced rail bands and heavier-duty accessories compared with retail boards. Ask the factory how the fleet spec differs from the consumer version — real plants have both.',
      },
      {
        title: 'Size Quantities to Demand',
        body: 'Compute your fleet size against daily rotation and season length: 20–30 boards serve a small stand, 100+ a busy resort or club. Ask the factory for quantity guidance matched to your demand pattern.',
      },
      {
        title: 'Buy Spares With the Fleet',
        body: 'Order spare valves, repair kits, pumps, leashes and paddles in the same PO — they cost little per unit now and are painful to source mid-season. Ask the factory for a recommended spares ratio (typically 5–10% of fleet size for consumables).',
      },
      {
        title: 'Order Against the Season, Not During It',
        body: 'Production runs 25–35 days after confirmed PO and deposit. To have boards on the beach by spring, confirm orders in late autumn so production lands ahead of the season.',
      },
      {
        title: 'Brand the Fleet for Resale Value',
        body: 'Fleet boards can carry your logo, a rental numbering system and color coding by size. Screen-printed logos on 200+ unit runs are cost-effective, and a branded fleet doubles as marketing on the water.',
      },
    ],
    faqs: [
      { q: 'What is the best SUP for a rental fleet?', a: 'A 10\'6"–11\'0" × 32" all-around board with reinforced construction is the industry standard — stable for beginners, durable for daily use and easy to service.' },
      { q: 'How many boards does a rental operation need?', a: 'Plan for 20–30 boards for a small stand, scaling with rotation: 100+ units for busy resorts and clubs. Spares should be 5–10% of fleet size.' },
      { q: 'Can fleet boards be branded with our logo?', a: 'Yes — screen-printed logos, rental numbering and color-coded decks are standard customizations, particularly cost-effective from 200 units.' },
      { q: 'How long does a fleet order take?', a: 'Samples in 7–12 days, production in 25–35 days after confirmed PO and deposit — so place fleet orders well before your season starts.' },
    ],
    related: [
      { label: 'Resort and club solutions', href: '/solutions/resort-sup' },
      { label: 'Rental fleet case study', href: '/projects/rental-fleet-multi-site' },
      { label: 'Fleet-grade platforms', href: '/products/all-around' },
      { label: 'Talk to a project specialist', href: '/contact' },
    ],
  },
]

/** Spanish variants of the four beginner guides (same slugs, translated copy). */
export const GUIDES_ES: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Cómo elegir tu SUP',
    intro: [
      'Elegir tu primer SUP hinchable se resume a tamaño, ancho, construcción y qué incluye la caja. Aquí está lo que importa, en lenguaje claro.',
    ],
    sections: [
      {
        title: 'Longitud y volumen',
        body: 'Las tablas más largas (11–12 pies) planean más por remada y mantienen mejor la línea — ideales para travesía y distancia. Las más cortas giran con más facilidad. Para la mayoría, una tabla polivalente de 10\'6"–11\'0" es el punto óptimo.',
      },
      {
        title: 'Ancho y estabilidad',
        body: 'El ancho manda en la estabilidad por encima de todo. Una cubierta de 32 pulgadas es indulgente con los principiantes y estable para yoga; las de 30 pulgadas convienen a remeros más ligeros o con más experiencia que buscan velocidad y agilidad.',
      },
      {
        title: 'Calidad de construcción',
        body: 'Busca un núcleo de PVC drop-stitch de grado militar con presión nominal de al menos 15 PSI, laminado de PVC de doble capa y cintas de canto reforzadas. Eso determina cómo de rígida se siente la tabla y cuánto dura con uso diario.',
      },
      {
        title: 'Qué debe incluir la caja',
        body: 'Un paquete completo ahorra dinero y molestias: tabla, pala regulable de 3 piezas, bomba de doble acción con manómetro, leash espiral, quilla(s), mochila de viaje y kit de reparación.',
      },
    ],
    faqs: [
      { q: '¿Qué tamaño de tabla SUP necesito?', a: 'La mayoría de los principiantes elige una tabla polivalente de unos 11\'0" × 32" × 6" — estable, versátil y fácil de transportar. Los remeros más pesados o que quieren distancia deben subir de tamaño.' },
      { q: '¿Un SUP hinchable es tan rígido como uno rígido?', a: 'Un hinchable drop-stitch moderno a 15–20 PSI se acerca a una tabla rígida de entrada en rigidez, con la ventaja de que se guarda en una mochila.' },
    ],
    related: [
      { label: 'Nuestras plataformas de SUP', href: '/products' },
      { label: 'Hinchable vs tabla rígida', href: '/inflatable-vs-hardboard' },
      { label: 'Fabricación OEM', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Guía para empezar a remar',
    intro: [
      'Todo lo que necesitas para tus primeras sesiones en el agua: inflado, la primera vez de pie, la remada básica y cómo mantenerte seguro mientras ganas confianza.',
    ],
    sections: [
      {
        title: 'Infla según la especificación, no según la sensación',
        body: 'Infla hasta la presión nominal (normalmente 15 PSI) usando el manómetro de tu bomba. Una tabla a 10 PSI se siente bien en el césped, pero se flexiona mal en el agua. Comprueba la presión en días calurosos — el sol calienta el aire interior y sube la presión.',
      },
      {
        title: 'Primeros pasos a bordo',
        body: 'Entra desde la orilla o por aguas poco profundas, arrodíllate primero y luego ponte de pie un pie a la vez sobre la línea central. Mantén los pies a la anchura de los hombros, las rodillas suaves y la mirada en el horizonte — tu tabla sigue a tus ojos.',
      },
      {
        title: 'La remada básica',
        body: 'Alcanza hacia delante con la pala, hunde la pala por completo y tira de ella junto a la tabla girando el torso. Cambia de lado cada pocas remadas para ir recto; usa algunas barridas de un lado para girar.',
      },
    ],
    faqs: [
      { q: '¿Cuánto se tarda en aprender SUP?', a: 'La mayoría puede remar con comodidad en aguas tranquilas dentro de su primera sesión de una hora. La confianza con giros, viento y distancia se construye en unas pocas sesiones.' },
      { q: '¿Necesito estar en forma?', a: 'No — el SUP es muy accesible. Desarrollarás equilibrio, fuerza de core y resistencia de forma natural con la práctica regular.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Hinchable vs tabla rígida',
    intro: [
      'Las dos familias de construcción ganan en escenarios distintos. Aquí tienes la comparación honesta para remeros, clubes y operadores de alquiler.',
    ],
    sections: [
      {
        title: 'Rendimiento',
        body: 'Las tablas rígidas premium son más firmes y responden mejor a altas prestaciones. A velocidades recreativas, un hinchable drop-stitch bien construido a 15–20 PSI rinde de forma comparable por una fracción del coste de almacenamiento.',
      },
      {
        title: 'Durabilidad',
        body: 'Las tablas de PVC hinchable soportan roces contra embarcaderos e impactos en la orilla que agrietarían una carcasa rígida — una razón clave por la que las flotas de alquiler y los resorts eligen hinchables para el uso diario.',
      },
      {
        title: 'Coste y almacenamiento',
        body: 'Las hinchables cuestan menos de enviar, almacenar y mantener, y aguantan un trato más brusco. Para la mayoría de usuarios y flotas, una hinchable es la mejor relación calidad-precio global.',
      },
    ],
    faqs: [
      { q: '¿Cuál es mejor para principiantes?', a: 'Las hinchables — estables, indulgentes, fáciles de guardar y duraderas para los roces que generan los principiantes.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Consejos de seguridad en el agua',
    intro: [
      'Una sesión segura es una sesión divertida. Estos básicos valen para lagos, ríos y remo costero por igual.',
    ],
    sections: [
      {
        title: 'Viento y corrientes',
        body: 'El viento de tierra es la trampa clásica del SUP: te aleja de la costa más rápido de lo que puedes remar de vuelta. Revisa el pronóstico y, si hay dudas, quédate en aguas resguardadas.',
      },
      {
        title: 'Lleva siempre el leash',
        body: 'Un leash espiral mantiene tu tabla a mano si te caes — la tabla es tu dispositivo de flotación. Elige un leash según las condiciones: espiral para aguas tranquilas, recto para surf.',
      },
      {
        title: 'PFD y seguridad personal',
        body: 'Usa un dispositivo de flotación cuando las condiciones lo aconsejen o las normas lo exijan. Lleva un silbato, avisa de tu ruta y hora de vuelta, y considera un teléfono en bolsa impermeable.',
      },
      {
        title: 'Conoce tus límites',
        body: 'Gana experiencia en aguas tranquilas antes de viento o corriente. Respeta el agua fría — debilita rápido. Y nunca remes solo en zonas remotas o aguas abiertas sin un plan.',
      },
    ],
    faqs: [
      { q: '¿Necesito un chaleco salvavidas en un SUP?', a: 'Los requisitos varían por país y vía navegable. Aunque sea opcional, un leash más un dispositivo de flotación es la base responsable, y los niños siempre deben llevar un PFD bien ajustado.' },
      { q: '¿Es seguro remar en un lago?', a: 'Sí — los lagos tranquilos son ideales para aprender. Revisa la dirección del viento, mantente visible para el tráfico náutico y evita los canales de navegación concurridos.' },
    ],
    related: [
      { label: 'Equipo de seguridad en nuestras plataformas', href: '/products' },
      { label: 'Control de calidad de fábrica', href: '/quality' },
      { label: 'Elige tu primera tabla', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Cómo elegir una fábrica OEM de SUP a medida',
    intro: [
      'Comprar tablas de paddle surf hinchables bajo tu propia marca se resume a una decisión: en qué fábrica confías tu primer lote. Así se evalúa a un fabricante de SUP personalizados antes de enviar tu PO.',
    ],
    sections: [
      {
        title: 'Empieza con un pedido de prueba, no con una conversación de MOQ',
        body: 'Una fábrica que solo habla de mínimos es señal de mesa comercial, no de planta. Los fabricantes reales ofrecen mínimos por tramos — co-branding desde 5–10 unidades, lotes piloto desde 20–50 unidades, producción de volumen estándar desde 90–100+ por rollo de 150 m y proyectos de molde a medida en el tramo de volumen. Pide primero un lote pequeño: prueba la comunicación, la disciplina de especificación y la calidad de la muestra sin arriesgar todo tu lanzamiento.',
      },
      {
        title: 'Comprueba qué hay realmente en casa',
        body: 'La producción de SUP drop-stitch tiene cuatro etapas centrales: laminado de material, soldadura, impresión y montaje. Una fábrica real las hace todas bajo el mismo techo y te deja auditar la planta. Si el vendedor no puede enseñarte una línea de producción, probablemente estás comprando a través de un intermediario sin control sobre la calidad ni los plazos.',
      },
      {
        title: 'Las muestras deben coincidir con la producción en serie',
        body: 'Una muestra acabada a mano es fácil; la producción en serie consistente es difícil. Pregunta cómo controla la fábrica la repetibilidad: registros de lotes de material, parámetros de soldadura y una lista de control de calidad que se aplique a cada tabla — no solo a la que apruebas.',
      },
      {
        title: 'Conoce tus costes antes del PO',
        body: 'Consigue el panorama completo de costes por escrito: precio unitario por cantidad, costes de utillaje o molde si quieres una forma nueva, preparación de arte e impresión y embalaje.',
      },
      {
        title: 'Pide inspección de terceros',
        body: 'Las fábricas OEM de SUP de reputación aceptan inspecciones previas al envío — muchas marcas contratan la visita de un inspector por contenedor. Confirma que la fábrica puede organizar inspecciones sobre muestras y sobre producción, y que las unidades rechazadas (por ejemplo, tablas que pierden más del 5% de presión) se excluyen del lote.',
      },
      {
        title: 'Plazos que se cumplen',
        body: 'Para SUP hinchables, espera muestras en 7–12 días y producción en serie en 25–35 días tras PO confirmado y depósito, más el tiempo de utillaje cuando pides un molde nuevo. Una fábrica que cotiza plazos mucho más cortos que el resto está cotizando desde un folleto, no desde un calendario.',
      },
    ],
    faqs: [
      { q: '¿Cuál es el pedido mínimo para tablas SUP personalizadas?', a: 'Los mínimos por tramos son el estándar: 1–2 unidades para muestras, 5–10 unidades para co-branding, 20–50 unidades para un lote piloto y 90–100+ unidades por rollo de 150 m para volumen estándar; los moldes a medida se producen en el tramo de volumen.' },
      { q: '¿Puedo ver una muestra antes de la producción?', a: 'Sí — las muestras están listas en 7–12 días. La mayoría de fábricas descuenta el coste de la muestra y del molde del primer pedido de producción una vez confirmado.' },
      { q: '¿Cómo verifico que una fábrica de SUP es real?', a: 'Pide una visita por vídeo en directo a la planta, comprueba una dirección de fábrica operativa en Qingdao u otro polo de fabricación y solicita documentación de pedidos de exportación anteriores. El pedido de prueba es la prueba definitiva.' },
      { q: '¿Qué debe incluir una cotización de fábrica de SUP?', a: 'Precio unitario por tabla, costes de utillaje o molde, preparación de arte, embalaje, condiciones de QC e inspección y condiciones de pago.' },
    ],
    related: [
      { label: 'Nuestra fabricación OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Proceso de desarrollo de producto SUP', href: '/product-development' },
      { label: 'Capacidad de fábrica y planta', href: '/factory' },
      { label: 'Cómo controlamos la calidad — 7 puertas de inspección', href: '/quality' },
      { label: 'Guía de MOQ y marca flexible (PDF)', href: '/oem-moq-guide' },
      { label: 'Verifícanos: confianza y garantía de fábrica', href: '/oem-trust-assurance' },
      { label: 'Inicia tu proyecto SUP a medida', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP de marca privada: qué incluye de verdad una fábrica',
    intro: [
      'La marca privada es la vía más rápida para lanzar una marca de SUP: tu logotipo sobre una plataforma probada, sin el coste ni el riesgo de diseñar una tabla desde cero. Esto es lo que incluye trabajar con un fabricante de SUP personalizados.',
    ],
    sections: [
      {
        title: 'Marca privada significa plataformas probadas',
        body: 'Partes de plataformas que la fábrica ya construye y prueba — all-around, touring, yoga, race y más. La fábrica personaliza marca, gráficos y acabados, lo que mantiene costes bajos y plazos cortos. Los mínimos son por tramos: co-branding desde 5–10 unidades, lotes piloto desde 20–50 unidades y 90–100+ unidades por rollo de 150 m para el volumen estándar de marca privada.',
      },
      {
        title: 'La marca va más allá del logotipo',
        body: 'La marca privada incluye tu impresión de logotipo (digital o serigrafía), esquemas de color personalizados, alfombrillas EVA troqueladas con tu logotipo, accesorios con marca (pala, bomba, leash), diseño de caja retail e incluso expositores para punto de venta. Envía tu arte y la fábrica produce una prueba visual antes de la producción.',
      },
      {
        title: 'Qué gestiona la fábrica por ti',
        body: 'Una fábrica de servicio completo gestiona la preparación de arte, el abastecimiento de materiales, la producción de muestras, la lista de verificación de montaje de 100 puntos, las pruebas de presión y la documentación de exportación (factura, packing list, certificado de origen). Tú revisas las pruebas y apruebas la muestra — la fábrica se encarga del resto.',
      },
      {
        title: 'Lo que tú posees: marca, mercado y cliente',
        body: 'En un acuerdo de marca privada, la fábrica construye las tablas y tú posees la marca. Los fabricantes de reputación no venden tablas con su propio nombre en tu mercado ni venden tu diseño a otros. Pregunta por la exclusividad de mercado en tu cotización.',
      },
      {
        title: 'Costes: muestra, molde y preparación de arte',
        body: 'Espera tres tipos de cargos: tarifas de muestra (7–12 días), costes de utillaje cuando se requiere un molde nuevo (mínimo del tramo de volumen) y preparación de arte para la impresión. La mayoría de fábricas descuenta la muestra y el molde del primer pedido de producción.',
      },
      {
        title: 'Del PO a la tirada terminada',
        body: 'Una tirada típica de marca privada: el 30% de depósito inicia la producción, la producción en serie se completa en 25–35 días tras PO confirmado y depósito, y el saldo se liquida contra el lote aprobado. Ten en cuenta el ciclo completo en tu primer pedido.',
      },
    ],
    faqs: [
      { q: '¿Cuál es el pedido mínimo para tablas SUP de marca privada?', a: 'El co-branding va de 5–10 unidades, los lotes piloto de 20–50 unidades y el volumen estándar de marca privada de 90–100+ unidades por rollo de 150 m; los proyectos de molde totalmente a medida se producen en el tramo de volumen.' },
      { q: '¿Puedo enviar mi propio logotipo y arte?', a: 'Sí — envía tu logotipo y arte; la fábrica produce una prueba visual antes de la producción para que apruebes colores, colocación y acabado.' },
      { q: '¿Mi diseño de SUP personalizado es exclusivo de mi marca?', a: 'Sí, con condiciones estándar de marca privada. Pide una cláusula de exclusividad en tu contrato; fábricas como la nuestra no revenden diseños con tu marca.' },
      { q: '¿Cuánto tarda un pedido de SUP de marca privada?', a: 'Las muestras se envían en 7–12 días; la producción en serie se completa en 25–35 días tras PO confirmado y depósito. Calcula de 8 a 12 semanas para la primera tirada completa.' },
    ],
    related: [
      { label: 'Soluciones de marca privada', href: '/solutions/private-label-sup' },
      { label: 'Plataformas probadas', href: '/products/all-around' },
      { label: 'Fabricación OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Inicia tu proyecto SUP a medida', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Comprar flotas de SUP para alquiler, resorts y clubes',
    intro: [
      'Los compradores de flotas necesitan respuestas distintas a las de los usuarios finales: durabilidad por sesión, repuestos estandarizados, cantidades a gran escala y un proveedor que entregue temporada tras temporada. Esto es lo que hay que planificar antes de pedir tu primera flota.',
    ],
    sections: [
      {
        title: 'Estandariza una o dos especificaciones',
        body: 'Las operaciones de flota viven de la estandarización: un tamaño de tabla (normalmente 10\'6"–11\'0" × 32") para la mayoría de los huéspedes, un paquete resistente y un kit de repuestos. Simplifica reparaciones, formación del personal, almacenamiento y reposición. Resiste la tentación de comprar diez modelos distintos.',
      },
      {
        title: 'Las tablas de alto uso son un producto distinto',
        body: 'Una tabla de alquiler soporta decenas de sesiones por temporada. Especifica capas de PVC más gruesas, refuerzos de canto y accesorios de mayor resistencia que la versión retail. Pregunta a la fábrica cómo difiere la especificación de flota de la de consumo — las plantas reales tienen ambas.',
      },
      {
        title: 'Planifica cantidades según la demanda',
        body: 'Calcula el tamaño de tu flota contra la rotación diaria y la duración de la temporada: 20–30 tablas sirven a un pequeño negocio, 100+ a un resort o club con actividad. Pide a la fábrica orientación de cantidades ajustada a tu patrón de demanda.',
      },
      {
        title: 'Compra repuestos con la flota',
        body: 'Pide válvulas de repuesto, kits de reparación, bombas, leashes y palas en el mismo PO — cuestan poco por unidad ahora y son difíciles de conseguir a mitad de temporada. Pide a la fábrica una proporción de repuestos recomendada (normalmente 5–10% de la flota en consumibles).',
      },
      {
        title: 'Pide contra la temporada, no durante ella',
        body: 'La producción tarda 25–35 días tras PO confirmado y depósito. Para tener tablas en la playa en primavera, confirma los pedidos a finales de otoño para que la producción llegue antes de la temporada.',
      },
      {
        title: 'Marca la flota para valor de reventa',
        body: 'Las tablas de flota pueden llevar tu logotipo, un sistema de numeración de alquiler y códigos de color por talla. La serigrafía en tiradas de 200+ unidades es rentable, y una flota con marca funciona como publicidad en el agua.',
      },
    ],
    faqs: [
      { q: '¿Cuál es el mejor SUP para una flota de alquiler?', a: 'Una tabla polivalente de 10\'6"–11\'0" × 32" con construcción reforzada es el estándar del sector: estable para principiantes, duradera para uso diario y fácil de mantener.' },
      { q: '¿Cuántas tablas necesita una operación de alquiler?', a: 'Calcula 20–30 tablas para un negocio pequeño, escalando con la rotación: 100+ unidades para resorts y clubes con mucha actividad. Los repuestos deben ser el 5–10% del tamaño de la flota.' },
      { q: '¿Pueden las tablas de flota llevar nuestro logotipo?', a: 'Sí — serigrafía, numeración de alquiler y cubiertas con códigos de color son personalizaciones estándar, especialmente rentables desde 200 unidades.' },
      { q: '¿Cuánto tarda un pedido de flota?', a: 'Muestras en 7–12 días, producción en 25–35 días tras PO confirmado y depósito — por eso conviene pedir las flotas con mucha antelación a la temporada.' },
    ],
    related: [
      { label: 'Soluciones para resorts y clubes', href: '/solutions/resort-sup' },
      { label: 'Caso de éxito de flota de alquiler', href: '/projects/rental-fleet-multi-site' },
      { label: 'Plataformas para flotas', href: '/products/all-around' },
      { label: 'Habla con un especialista de proyectos', href: '/contact' },
    ],
  },
]

/** French variants of the guides (same slugs, translated copy). */
export const GUIDES_FR: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Comment choisir votre SUP',
    intro: [
      'Choisir son premier SUP gonflable dépend de la taille de la planche, de sa largeur, de sa construction et de ce qui est inclus dans la boîte. Voici ce qui compte, en termes clairs.',
    ],
    sections: [
      {
        title: 'Longueur et volume',
        body: 'Les planches plus longues (11–12 pieds) glissent davantage par coup de pagaie et maintiennent mieux la trajectoire — idéales pour le touring et la navigation longue distance. Les plus courtes manœuvrent plus facilement. Pour la plupart des pratiquants, une planche polyvalente de 10\'6"–11\'0" est le compromis idéal.',
      },
      {
        title: 'Largeur et stabilité',
        body: 'La largeur commande la stabilité plus que tout autre facteur. Un pont de 32 pouces est indulgent pour les débutants et suffisamment stable pour le yoga ; les planches de 30 pouces conviennent aux pratiquants plus légers ou plus expérimentés qui recherchent vitesse et agilité.',
      },
      {
        title: 'Qualité de construction',
        body: 'Recherchez un noyau PVC drop-stitch de grade militaire avec une pression nominale d\'au moins 15 PSI, un laminage PVC double couche et des bandes de rive renforcées. Ce sont ces éléments qui déterminent la rigidité de la planche et sa durée de vie en utilisation quotidienne.',
      },
      {
        title: 'Ce qui doit figurer dans la boîte',
        body: 'Un pack complet fait gagner temps et argent : planche, pagaie réglable en 3 pièces, pompe double action avec manomètre, leash en ressort, dérive(s), sac à dos de voyage et kit de réparation.',
      },
    ],
    faqs: [
      { q: 'Quelle taille de planche SUP me faut-il ?', a: 'La plupart des débutants choisissent une planche polyvalente d\'environ 11\'0" × 32" × 6" — stable, polyvalente et facile à transporter. Les pratiquants plus lourds ou ceux qui veulent couvrir de longues distances devraient opter pour une taille supérieure.' },
      { q: 'Un SUP gonflable est-il aussi rigide qu\'une planche rigide ?', a: 'Un gonflable drop-stitch moderne gonflé à 15–20 PSI offre une rigidité proche d\'une planche rigide d\'entrée de gamme, avec l\'avantage de se ranger dans un sac à dos.' },
    ],
    related: [
      { label: 'Découvrez nos plateformes SUP', href: '/products' },
      { label: 'Gonflable vs planche rigide', href: '/inflatable-vs-hardboard' },
      { label: 'Fabrication OEM', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Guide du débutant en paddle',
    intro: [
      'Tout ce dont vous avez besoin pour vos premières sessions sur l\'eau : gonflage, première mise debout, le coup de pagaie de base et comment rester en sécurité tout en gagnant en confiance.',
    ],
    sections: [
      {
        title: 'Gonflez selon la spécification, pas selon le ressenti',
        body: 'Gonflez à la pression nominale (généralement 15 PSI) en utilisant le manomètre de votre pompe. Une planche à 10 PSI paraît correcte sur l\'herbe mais se déforme fortement sur l\'eau. Vérifiez la pression les jours chauds — le soleil chauffe l\'air intérieur et augmente la pression.',
      },
      {
        title: 'Premiers pas sur la planche',
        body: 'Lancez depuis la plage ou une entrée d\'eau peu profonde, genoux d\'abord, puis debout un pied à la fois sur la ligne centrale. Gardez les pieds à la largeur des épaules, les genoux souples et le regard à l\'horizon — votre planche suit vos yeux.',
      },
      {
        title: 'Le coup de pagaie de base',
        body: 'Poussez la pagaie vers l\'avant, plantez la pale entièrement et tirez-la le long de la planche en tournant le torse. Changez de côté toutes les quelques brasses pour avancer en ligne droite ; utilisez quelques coups balayés d\'un seul côté pour tourner.',
      },
      {
        title: 'Entraînez-vous à tomber d\'abord',
        body: 'Tomber à l\'eau fait partie de l\'apprentissage. Entraînez-vous à remonter sur la planche en eau peu profonde : nagez jusqu\'à la poignée centrale, donnez des coups de jambes pour remonter à la surface et hissez-vous sur la planche en un seul mouvement.',
      },
    ],
    faqs: [
      { q: 'Combien de temps faut-il pour apprendre le SUP ?', a: 'La plupart des gens peuvent naviguer confortablement en eau calme dès leur première session d\'une heure. La maîtrise des virages, du vent et des longues distances se développe en quelques sessions.' },
      { q: 'Faut-il être en forme ?', a: 'Non — le SUP est très accessible. Vous développerez naturellement l\'équilibre, la force du tronc et l\'endurance avec une pratique régulière.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'SUP gonflable vs planche rigide',
    intro: [
      'Les deux familles de construction l\'emportent chacune dans des scénarios différents. Voici la comparaison honnête pour les pratiquants récréatifs, les clubs et les opérateurs de location.',
    ],
    sections: [
      {
        title: 'Portabilité et stockage',
        body: 'Les planches gonflables se dégonflent dans un sac à dos qui tient dans le coffre d\'une voiture, un camping-car ou un placard d\'appartement — et elles sont le choix par défaut pour le voyage. Les planches rigides nécessitent des porte-bagages, de l\'espace de stockage et une manipulation plus soigneuse.',
      },
      {
        title: 'Rigidité et performances',
        body: 'Les planches rigides haut de gamme sont plus rigides et plus réactives à haut niveau de performance. À des vitesses récréatives, un gonflable drop-stitch bien conçu gonflé à 15–20 PSI offre des performances comparables pour une fraction du coût de stockage.',
      },
      {
        title: 'Durabilité',
        body: 'Les planches gonflables en PVC résistent aux frottements contre les quais et aux impacts sur le rivage qui fendraient une coque rigide — une raison majeure pour laquelle les flottes de location et les resorts optent pour le gonflable en usage quotidien.',
      },
      {
        title: 'Coût total de possession',
        body: 'Les planches gonflables coûtent moins cher à expédier, stocker et entretenir, et supportent un usage plus intense. Pour la plupart des utilisateurs et des flottes, le gonflable représente le meilleur rapport qualité-prix global.',
      },
    ],
    faqs: [
      { q: 'Lequel est le meilleur pour les débutants ?', a: 'Le gonflable — stable, indulgent, facile à ranger et suffisamment durable pour les chocs que les débutants infligent.' },
      { q: 'Un SUP gonflable peut-il être aussi rapide qu\'une planche rigide ?', a: 'À des vitesses récréatives, la différence est faible. Les planches rigides ne l\'emportent clairement que dans les courses et les scénarios haute performance.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Conseils de sécurité sur l\'eau',
    intro: [
      'Une session sûre est une session agréable. Ces bases s\'appliquent à la navigation sur lacs, rivières et en milieu côtier.',
    ],
    sections: [
      {
        title: 'Vérifiez le vent et les prévisions',
        body: 'Le vent offshore est le piège classique du SUP : il vous éloigne du rivage plus vite que vous ne pouvez pagayer pour revenir. Consultez les prévisions et, en cas de doute, restez dans les eaux abritées.',
      },
      {
        title: 'Portez toujours le leash',
        body: 'Un leash en ressort maintient votre planche à portée de main en cas de chute — la planche est votre flotteur. Choisissez un leash adapté à vos conditions : ressort pour eau calme, droit pour le surf.',
      },
      {
        title: 'Gilet de sauvetage et sécurité personnelle',
        body: 'Portez un gilet de sauvetage quand les conditions l\'exigent ou que la réglementation l\'impose. Emportez un sifflet, prévenez quelqu\'un de votre itinéraire et de votre heure de retour, et envisagez de garder un téléphone dans une pochette étanche.',
      },
      {
        title: 'Connaissez vos limites',
        body: 'Gagnez de l\'expérience en eau calme avant d\'affronter le vent ou les courants. Méfiez-vous de l\'eau froide — elle affaiblit rapidement. Et ne naviguez jamais seul dans des zones isolées ou en eau ouverte sans un plan.',
      },
    ],
    faqs: [
      { q: 'Ai-je besoin d\'un gilet de sauvetage sur un SUP ?', a: 'Les exigences varient selon le pays et la voie navigable. Même là où c\'est optionnel, un leash plus un gilet de sauvetage constituent la base responsable, et les enfants devraient toujours porter un gilet adapté.' },
      { q: 'Est-il sûr de faire du SUP sur un lac ?', a: 'Oui — les lacs calmes sont idéaux pour apprendre. Vérifiez la direction du vent, restez visible pour la navigation et évitez les chalands fréquentés.' },
    ],
    related: [
      { label: 'Équipement de sécurité sur nos plateformes', href: '/products' },
      { label: 'Contrôle qualité en usine', href: '/quality' },
      { label: 'Choisissez votre première planche', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Comment choisir une usine OEM de SUP sur mesure',
    intro: [
      'Acheter des planches de paddle gonflables sous votre propre marque se résume à une décision : quelle usine de confiance pour votre premier lot. Voici comment évaluer un fabricant de SUP personnalisés avant d\'envoyer un PO.',
    ],
    sections: [
      {
        title: 'Commencez par une commande d\'essai, pas par une discussion sur le MOQ',
        body: 'Une usine qui ne parle que de minimums est le signe d\'un intermédiaire commercial, pas d\'une véritable usine. Les vrais fabricants proposent des minimums par paliers — co-branding à partir de 5–10 unités, lots pilotes de 20–50 unités, production en volume standard à partir de 90–100+ par rouleau de 150 m, et projets de moulage sur mesure au palier volume. Commandez d\'abord un petit lot : cela teste la communication, la rigueur des spécifications et la qualité de l\'échantillon sans miser sur l\'ensemble du lancement.',
      },
      {
        title: 'Vérifiez ce qui est réellement fait en interne',
        body: 'La production de SUP drop-stitch comprend quatre étapes clés : laminage des matériaux, soudage, impression et assemblage. Une véritable usine les réalise toutes sous le même toit et vous permet d\'auditer l\'atelier. Si le commercial ne peut pas vous montrer une ligne de production, vous achetez probablement via un intermédiaire sans contrôle sur la qualité ni les délais.',
      },
      {
        title: 'Les échantillons doivent correspondre à la production en série',
        body: 'Un échantillon fini à la main est facile ; une production en série constante est difficile. Demandez comment l\'usine contrôle la reproductibilité : registres de lots de matériaux, paramètres de soudage et une checklist de contrôle qualité appliquée à chaque planche — pas seulement à celle que vous approuvez.',
      },
      {
        title: 'Connaissez vos coûts avant le PO',
        body: 'Obtenez le tableau complet des coûts par écrit : prix unitaire par quantité, coûts d\'outillage ou de moule si vous souhaitez une nouvelle forme, préparation des fichiers graphiques et impression, et emballage.',
      },
      {
        title: 'Demandez une inspection par un tiers',
        body: 'Les usines OEM de SUP de bonne réputation acceptent les inspections avant expédition — de nombreuses marques réservent une visite QC par conteneur. Confirmez que l\'usine peut organiser des inspections sur échantillons et en production, et que les unités rejetées (par exemple, les planches qui perdent plus de 5 % de pression) sont exclues du lot.',
      },
      {
        title: 'Des délais qui tiennent',
        body: 'Pour les SUP gonflables, comptez 7–12 jours pour les échantillons et 25–35 jours de production en série après PO confirmé et acompte, plus le temps d\'outillage lors de la commande d\'un nouveau moule. Une usine qui propose des délais nettement plus courts que les autres cite d\'un catalogue, pas d\'un calendrier.',
      },
    ],
    faqs: [
      { q: 'Quel est le minimum de commande pour des planches SUP personnalisées ?', a: 'Les minimums par paliers sont la norme : 1–2 unités pour les échantillons, 5–10 unités pour le co-branding, 20–50 unités pour un lot pilote, et 90–100+ unités par rouleau de 150 m pour le volume standard ; les projets de moulage totalement sur mesure sont au palier volume.' },
      { q: 'Puis-je voir un échantillon avant la production en série ?', a: 'Oui — les échantillons sont prêts en 7–12 jours. La plupart des usines déduisent le coût de l\'échantillon et du moule de votre première commande de production une fois celle-ci confirmée.' },
      { q: 'Comment vérifier qu\'une usine de SUP est réelle ?', a: 'Demandez une visite vidéo en direct de l\'atelier de production, vérifiez l\'adresse opérationnelle de l\'usine à Qingdao ou dans un autre pôle industriel, et demandez la documentation de commandes d\'exportation précédentes. La commande d\'essai est la preuve ultime.' },
      { q: 'Que doit inclure un devis d\'usine de SUP ?', a: 'Prix unitaire par planche, coûts d\'outillage ou de moule, préparation des fichiers graphiques, emballage, conditions de QC et d\'inspection, et conditions de paiement.' },
    ],
    related: [
      { label: 'Notre fabrication OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Processus de développement de produit SUP', href: '/product-development' },
      { label: 'Capacité et site de production', href: '/factory' },
      { label: 'Notre contrôle qualité — 7 portes d\'inspection', href: '/quality' },
      { label: 'Guide MOQ et marque flexible (PDF)', href: '/oem-moq-guide' },
      { label: 'Vérifiez-nous : confiance et garantie usine', href: '/oem-trust-assurance' },
      { label: 'Lancez votre projet SUP sur mesure', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP en marque privée : ce que vous obtenez réellement d\'une usine',
    intro: [
      'La marque privée est la voie la plus rapide pour lancer une marque de SUP : votre logo sur une plateforme éprouvée, sans le coût ni le risque de concevoir une planche de zéro. Voici ce que comprend réellement la collaboration avec un fabricant de SUP personnalisés.',
    ],
    sections: [
      {
        title: 'La marque privée, c\'est des plateformes éprouvées',
        body: 'Vous partez de plateformes que l\'usine construit et teste déjà — polyvalente, touring, yoga, course et plus encore. L\'usine personnalise le branding, les graphiques et les finitions, ce qui maintient les coûts bas et les délais courts. Les minimums sont par paliers : co-branding à partir de 5–10 unités, lots pilotes de 20–50 unités et 90–100+ unités par rouleau de 150 m pour le volume standard en marque privée.',
      },
      {
        title: 'Le branding va au-delà du logo',
        body: 'La marque privée couvre l\'impression de votre logo (numérique ou sérigraphie), les combinaisons de couleurs personnalisées, les tapis de traction EVA découpés à votre logo, les accessoires brandés (pagaie, pompe, leash), la conception du coffret de vente et même les présentoirs point de vente. Envoyez vos fichiers graphiques et l\'usine produit un aperçu visuel avant la production.',
      },
      {
        title: 'Ce que l\'usine gère pour vous',
        body: 'Une usine full-service gère la préparation des fichiers graphiques, l\'approvisionnement en matériaux, la production d\'échantillons, une checklist de montage en 100 points, les tests de pression et la documentation d\'exportation (facture, liste de colisage, certificat d\'origine). Vous validez les visuels et approuvez l\'échantillon — l\'usine gère tout le reste.',
      },
      {
        title: 'Ce que vous possédez : la marque, le marché, le client',
        body: 'Dans le cadre d\'un accord de marque privée, l\'usine construit les planches et vous possédez la marque. Les fabricants de bonne réputation ne revendent pas de planches sous leur propre nom sur votre marché ni ne cèdent votre design à des tiers. Demandez l\'exclusivité territoriale dans votre devis.',
      },
      {
        title: 'Les coûts : échantillon, moule, préparation des fichiers',
        body: 'Comptez trois types de frais : frais d\'échantillon (7–12 jours de production), coûts d\'outillage lorsqu\'un nouveau moule est nécessaire (au palier volume minimum) et préparation des fichiers pour l\'impression. La plupart des usines déduisent les frais d\'échantillon et de moule de votre première commande de production.',
      },
      {
        title: 'Du PO au lot terminé',
        body: 'Une série typique en marque privée : 30 % d\'acompte lance la production, la production en série est terminée en 25–35 jours après PO confirmé et acompte, et le solde est réglé contre le lot approuvé. Prévoyez le cycle complet dès votre première commande.',
      },
    ],
    faqs: [
      { q: 'Quel est le minimum de commande pour des planches SUP en marque privée ?', a: 'Le co-branding va de 5–10 unités, les lots pilotes de 20–50 unités et le volume standard en marque privée de 90–100+ unités par rouleau de 150 m ; les projets de moulage totalement sur mesure sont au palier volume.' },
      { q: 'Puis-je envoyer mon propre logo et mes fichiers graphiques ?', a: 'Oui — envoyez votre logo et vos fichiers ; l\'usine produit un aperçu visuel avant la production afin que vous approuviez les couleurs, le positionnement et la finition.' },
      { q: 'Mon design de SUP personnalisé est-il exclusif à ma marque ?', a: 'Oui avec les conditions standard de marque privée. Demandez une clause d\'exclusivité dans votre contrat ; des usines comme la nôtre ne revendent pas votre design avec votre marque.' },
      { q: 'Combien de temps prend une commande de SUP en marque privée ?', a: 'Les échantillons sont expédiés en 7–12 jours ; la production en série est terminée en 25–35 jours après PO confirmé et acompte. Prévoyez 8 à 12 semaines pour la première série complète.' },
    ],
    related: [
      { label: 'Solutions en marque privée', href: '/solutions/private-label-sup' },
      { label: 'Plateformes éprouvées', href: '/products/all-around' },
      { label: 'Fabrication OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Lancez votre projet SUP sur mesure', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Acheter des flottes de SUP pour locations, resorts et clubs',
    intro: [
      'Les acheteurs de flottes ont besoin de réponses différentes de celles des utilisateurs finaux : durabilité par session, pièces de rechange standardisées, quantités à grande échelle et un fournisseur qui livre saison après saison. Voici ce qu\'il faut planifier avant de commander votre première flotte.',
    ],
    sections: [
      {
        title: 'Standardisez sur une ou deux spécifications',
        body: 'Les opérations de flotte vivent de la standardisation : une taille de planche (généralement 10\'6"–11\'0" × 32") pour la majorité des clients, un package résistant et un kit de pièces de rechange. Cela simplifie les réparations, la formation du personnel, le stockage et les réapprovisionnements. Résistez à la tentation d\'acheter dix modèles différents.',
      },
      {
        title: 'Les planches à usage intensif sont un produit différent',
        body: 'Une planche de location supporte des dizaines de sessions par saison. Spécifiez des couches de PVC plus épaisses, des bandes de rive renforcées et des accessoires plus résistants que pour les versions grand public. Demandez à l\'usine comment la spécification flotte diffère de la version grand public — les véritables usines ont les deux.',
      },
      {
        title: 'Adaptez les quantités à la demande',
        body: 'Calculez la taille de votre flotte en fonction de la rotation quotidienne et de la durée de la saison : 20–30 planches suffisent pour un petit stand, 100+ pour un resort ou club très fréquenté. Demandez à l\'usine des recommandations de quantités adaptées à votre volume de demande.',
      },
      {
        title: 'Commandez des pièces de rechange avec la flotte',
        body: 'Ajoutez des valves de rechange, des kits de réparation, des pompes, des leashes et des pagaies dans le même PO — le coût unitaire est faible et il est difficile de se les procurer en cours de saison. Demandez à l\'usine une proportion de pièces de rechange recommandée (généralement 5–10 % de la taille de la flotte pour les consommables).',
      },
      {
        title: 'Commandez en dehors de la saison, pas pendant',
        body: 'La production prend 25–35 jours après PO confirmé et acompte. Pour avoir des planches sur la plage au printemps, confirmez les commandes en fin d\'automne afin que la production soit livrée avant le début de la saison.',
      },
      {
        title: 'Marquez la flotte pour la valeur de revente',
        body: 'Les planches de flotte peuvent porter votre logo, un système de numérotation de location et un code couleur par taille. La sérigraphie sur des séries de 200+ unités est rentable, et une flotte brandée sert également de publicité sur l\'eau.',
      },
    ],
    faqs: [
      { q: 'Quel est le meilleur SUP pour une flotte de location ?', a: 'Une planche polyvalente de 10\'6"–11\'0" × 32" à construction renforcée est la norme du secteur : stable pour les débutants, durable en usage quotidien et facile à entretenir.' },
      { q: 'Combien de planches une opération de location nécessite-t-elle ?', a: 'Prévoyez 20–30 planches pour un petit stand, en adaptant à la rotation : 100+ unités pour les resorts et clubs à forte fréquentation. Les pièces de rechange devraient représenter 5–10 % de la taille de la flotte.' },
      { q: 'Les planches de flotte peuvent-elles porter notre logo ?', a: 'Oui — la sérigraphie, la numérotation de location et les ponts à code couleur sont des personnalisations standard, particulièrement rentables à partir de 200 unités.' },
      { q: 'Combien de temps prend une commande de flotte ?', a: 'Échantillons en 7–12 jours, production en 25–35 jours après PO confirmé et acompte — passez donc vos commandes de flotte bien avant le début de la saison.' },
    ],
    related: [
      { label: 'Solutions pour resorts et clubs', href: '/solutions/resort-sup' },
      { label: 'Étude de cas : flotte de location multi-sites', href: '/projects/rental-fleet-multi-site' },
      { label: 'Plateformes pour flottes', href: '/products/all-around' },
      { label: 'Parlez à un spécialiste projet', href: '/contact' },
    ],
  },
]

/** German variants of the guides (same slugs, translated copy). */
export const GUIDES_DE: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'So wählen Sie Ihr SUP',
    intro: [
      'Die Wahl Ihres ersten aufblasbaren SUP hängt von Boardgröße, Breite, Konstruktion und Lieferumfang ab. Hier erfahren Sie, worauf es ankommt – in klarer Sprache.',
    ],
    sections: [
      {
        title: 'Länge und Volumen',
        body: 'Längere Boards (11–12 ft) gleiten pro Paddelzug weiter und halten die Spur besser – ideal für Touren und Distanzpaddeln. Kürzere Boards wenden leichter. Für die meisten Fahrer ist ein Allround-Board von 10\'6"–11\'0" der beste Kompromiss.',
      },
      {
        title: 'Breite und Stabilität',
        body: 'Die Breite bestimmt die Stabilität mehr als alles andere. Ein 32-inch Deck ist verzeihend für Anfänger und stabil genug für Yoga; 30-inch-Boards eignen sich für leichtere oder erfahrenere Paddler, die Geschwindigkeit und Wendigkeit suchen.',
      },
      {
        title: 'Konstruktionsqualität',
        body: 'Achten Sie auf einen militärtauglichen drop-stitch PVC-Kern mit einer Nenndruckfestigkeit von mindestens 15 PSI, doppellagiger PVC-Laminierung und verstärkten Rail-Bändern. Sie bestimmen, wie steif sich das Board anfühlt und wie lange es bei täglicher Nutzung hält.',
      },
      {
        title: 'Was im Lieferumfang sein sollte',
        body: 'Ein komplettes Paket spart Geld und Ärger: Board, verstellbares 3-teiliges Paddel, Doppelhub-Pumpe mit Manometer, Spiralleash, Finne(n), Reiserucksack und Reparaturset.',
      },
    ],
    faqs: [
      { q: 'Welche SUP-Boardgröße brauche ich?', a: 'Die meisten Anfänger wählen ein Allround-Board von etwa 11\'0" × 32" × 6" – stabil, vielseitig und leicht zu transportieren. Schwerere Fahrer oder Paddler mit Distanzzielen sollten eine Nummer größer wählen.' },
      { q: 'Ist ein aufblasbares SUP genauso steif wie ein hartes Board?', a: 'Ein modernes drop-stitch Aufblasboard mit 15–20 PSI kommt einem Einstiegs-Hardboard in der Steifigkeit nahe – mit dem Vorteil, dass es in einen Rucksack passt.' },
    ],
    related: [
      { label: 'Unsere SUP-Plattformen', href: '/products' },
      { label: 'Aufblasbar vs. Hartschalen-Board', href: '/inflatable-vs-hardboard' },
      { label: 'OEM-Fertigung', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Paddel-Guide für Anfänger',
    intro: [
      'Alles, was Sie für Ihre ersten Sessions auf dem Wasser brauchen: Aufpumpen, das erste Aufstehen, der Grundschlag und wie Sie sicher bleiben, während Sie Sicherheit gewinnen.',
    ],
    sections: [
      {
        title: 'Auf den Sollwert aufpumpen, nicht nach Gefühl',
        body: 'Pumpen Sie mit dem Manometer Ihrer Pumpe auf den angegebenen Druck (in der Regel 15 PSI). Ein Board mit 10 PSI fühlt sich auf dem Rasen gut an, verformt sich auf dem Wasser aber stark. Prüfen Sie den Druck an warmen Tagen – die Sonne erhitzt die Luft im Inneren und erhöht den Druck.',
      },
      {
        title: 'Die ersten Schritte auf dem Board',
        body: 'Starten Sie vom Strand oder an einem flachen Einstieg: knien Sie zuerst, dann stellen Sie sich einen Fuß nach dem anderen über die Mittellinie. Halten Sie die Füße schulterbreit, die Knie weich und den Blick zum Horizont – Ihr Board folgt Ihren Augen.',
      },
      {
        title: 'Der Grundschlag',
        body: 'Greifen Sie mit dem Paddel weit nach vorn, tauchen Sie das Blatt vollständig ein und ziehen Sie es am Board entlang, während Sie den Oberkörper mitdrehen. Wechseln Sie alle paar Züge die Seite, um geradeaus zu fahren; zum Wenden dienen ein paar weite Züge auf einer Seite.',
      },
      {
        title: 'Üben Sie zuerst den Sturz',
        body: 'Das Hineinfallen gehört zum Lernen dazu. Üben Sie den Wiederaufstieg im flachen Wasser: schwimmen Sie zum Mittelgriff, stoßen Sie die Beine an die Oberfläche und ziehen Sie sich in einer Bewegung auf das Board.',
      },
    ],
    faqs: [
      { q: 'Wie lange dauert es, SUP zu lernen?', a: 'Die meisten Menschen können innerhalb ihrer ersten einstündigen Session bequem auf flachem Wasser paddeln. Sicherheit bei Wendungen, Wind und Distanz wächst über ein paar Sessions hinweg.' },
      { q: 'Muss ich fit sein?', a: 'Nein – SUP ist sehr zugänglich. Gleichgewicht, Rumpfkraft und Ausdauer bauen sich mit regelmäßigem Paddeln ganz natürlich auf.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Aufblasbar vs. Hartschalen-Board',
    intro: [
      'Die beiden Konstruktionsfamilien gewinnen jeweils in unterschiedlichen Szenarien. Hier ist der ehrliche Vergleich für Freizeitpaddler, Clubs und Verleihbetreiber.',
    ],
    sections: [
      {
        title: 'Portabilität und Lagerung',
        body: 'Aufblasbare Boards werden zu einem Rucksack zusammengelegt, der in einen Kofferraum, ein Wohnmobil oder einen Apartmentschrank passt – und sind bei Reisen die Standardwahl. Hartschalen-Boards benötigen Dachträger, Stauraum und eine sorgfältigere Handhabung.',
      },
      {
        title: 'Steifigkeit und Leistung',
        body: 'Premium-Hardboards sind bei hohem Leistungsniveau steifer und reagieren direkter. Bei Freizeitgeschwindigkeit leistet ein gut gebautes drop-stitch Aufblasboard mit 15–20 PSI Vergleichbares – für einen Bruchteil der Lagerkosten.',
      },
      {
        title: 'Langlebigkeit',
        body: 'Aufblasbare PVC-Boards stecken Stegkratzer und Stöße an Land weg, die eine Hartschale brechen würden – ein Hauptgrund, warum Verleihflotten und Resorts für den täglichen Gästeeinsatz aufblasbare Boards wählen.',
      },
      {
        title: 'Gesamtkosten',
        body: 'Aufblasbare Boards kosten weniger in Versand, Lagerung und Wartung und überstehen rauere Behandlung. Für die meisten Nutzer und Flotten ist ein aufblasbares Board das bessere Gesamtpaket.',
      },
    ],
    faqs: [
      { q: 'Welches ist besser für Anfänger?', a: 'Aufblasbare Boards – stabil, verzeihend, leicht zu lagern und haltbar genug für die Kratzer, die Anfänger verursachen.' },
      { q: 'Kann ein aufblasbares SUP so schnell sein wie ein Hartschalen-Board?', a: 'Bei Freizeitgeschwindigkeit ist der Unterschied gering. Hartschalen-Boards gewinnen nur im Renn- und Hochleistungsbereich eindeutig.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Sicherheitstipps auf dem Wasser',
    intro: [
      'Eine sichere Session ist eine schöne Session. Diese Grundlagen gelten für Seen, Flüsse und Küstenpaddeln gleichermaßen.',
    ],
    sections: [
      {
        title: 'Wind und Vorhersage prüfen',
        body: 'Offshore-Wind ist die klassische SUP-Falle: Er treibt Sie schneller vom Ufer weg, als Sie zurückpaddeln können. Prüfen Sie die Vorhersage und bleiben Sie im Zweifel in geschützten Gewässern.',
      },
      {
        title: 'Immer die Leash tragen',
        body: 'Eine Spiralleash hält Ihr Board bei einem Sturz in Reichweite – das Board ist Ihr Schwimmgerät. Wählen Sie eine Leash passend zu Ihren Bedingungen: Spirale für Flachwasser, gerade für Brandung.',
      },
      {
        title: 'PFD und persönliche Sicherheit',
        body: 'Tragen Sie eine Schwimmhilfe, wenn es die Bedingungen nahelegen oder Vorschriften es verlangen. Nehmen Sie eine Trillerpfeife mit, teilen Sie jemandem Ihre Route und Rückkehrzeit mit und erwägen Sie ein Telefon in einer wasserdichten Hülle.',
      },
      {
        title: 'Kennen Sie Ihre Grenzen',
        body: 'Sammeln Sie Erfahrung auf flachem Wasser, bevor Sie Wind oder Strömung angehen. Respektieren Sie kaltes Wasser – es entzieht schnell Kraft. Und paddeln Sie in abgelegenen oder offenen Gewässern nie ohne Plan allein.',
      },
    ],
    faqs: [
      { q: 'Brauche ich auf einem SUP eine Schwimmweste?', a: 'Die Anforderungen variieren je nach Land und Gewässer. Auch wo sie optional ist, sind Leash plus Schwimmhilfe die verantwortungsvolle Basis, und Kinder sollten immer eine richtig sitzende Schwimmweste tragen.' },
      { q: 'Ist SUP auf einem See sicher?', a: 'Ja – flache Seen sind ideal zum Lernen. Prüfen Sie die Windrichtung, bleiben Sie für den Bootsverkehr sichtbar und meiden Sie stark befahrene Schifffahrtslinien.' },
    ],
    related: [
      { label: 'Sicherheitsausstattung auf unseren Plattformen', href: '/products' },
      { label: 'Fertigungs-Qualitätskontrolle', href: '/quality' },
      { label: 'Wählen Sie Ihr erstes Board', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'So wählen Sie eine kundenspezifische SUP-OEM-Fabrik',
    intro: [
      'Eigene aufblasbare Paddleboards unter eigener Marke zu kaufen, läuft auf eine Entscheidung hinaus: welcher Fabrik Sie Ihre erste Charge anvertrauen. So bewerten Sie einen kundenspezifischen SUP-Hersteller, bevor Sie eine Bestellung (PO) aufgeben.',
    ],
    sections: [
      {
        title: 'Beginnen Sie mit einer Probebestellung, nicht mit einer MOQ-Diskussion',
        body: 'Eine Fabrik, die nur über Mindestmengen spricht, ist ein Anzeichen für einen Handelstisch, nicht für einen echten Hersteller. Echte Fabriken bieten abgestufte Mindestmengen – Co-Branding ab 5–10 Einheiten, Pilotchargen ab 20–50 Einheiten, Standard-Volumenläufe ab 90–100+ pro 150-m-Rolle und komplette eigene Formprojekte auf der Volumenstufe. Bestellen Sie zuerst eine kleine Charge: Sie testet Kommunikation, Spezifikationsdisziplin und Musterqualität, ohne Ihr ganzes Launch zu riskieren.',
      },
      {
        title: 'Prüfen Sie, was tatsächlich im Haus ist',
        body: 'Die drop-stitch SUP-Produktion umfasst vier Kernstufen: Materiallaminierung, Schweißen, Druck und Montage. Eine echte Fabrik erledigt alle unter einem Dach und lässt Sie die Fertigung auditieren. Wenn der Verkäufer Ihnen keine Fertigungsstraße zeigen kann, kaufen Sie wahrscheinlich über einen Zwischenhändler ohne Kontrolle über Qualität oder Lieferzeit.',
      },
      {
        title: 'Muster müssen der Serienproduktion entsprechen',
        body: 'Ein von Hand fertiggestelltes Muster ist einfach; konsistente Serienproduktion ist schwer. Fragen Sie, wie die Fabrik die Wiederholbarkeit kontrolliert: Materialchargen-Protokolle, Schweißparameter und eine QC-Checkliste, die bei jedem einzelnen Board durchläuft – nicht nur bei dem, das Sie freigeben.',
      },
      {
        title: 'Kennen Sie Ihre Kosten vor der PO',
        body: 'Holen Sie sich das vollständige Kostenbild schriftlich: Stückpreis nach Menge, Werkzeug- oder Formkosten, wenn Sie eine neue Form wünschen, Artwork- und Druckeinrichtung sowie Verpackung.',
      },
      {
        title: 'Fragen Sie nach einer Drittinspektion',
        body: 'Seriöse OEM-SUP-Fabriken begrüßen Vorab-Inspektionen vor dem Versand – viele Marken buchen einen unabhängigen QC-Besuch pro Container. Bestätigen Sie, dass die Fabrik Inspektionen bei Muster- und Produktionsläufen organisieren kann und dass abgelehnte Einheiten (z. B. Boards, die mehr als 5 % Druck verlieren) aus der Charge ausgeschlossen werden.',
      },
      {
        title: 'Lieferzeiten, die halten',
        body: 'Bei aufblasbaren SUPs rechnen Sie mit Mustern in 7–12 Tagen und Serienproduktion in 25–35 Tagen nach bestätigter PO und Anzahlung, plus Werkzeugzeit, wenn Sie eine neue Form bestellen. Eine Fabrik, die deutlich kürzere Zeiten nennt als alle anderen, zitiert aus einem Prospekt, nicht aus einem Zeitplan.',
      },
    ],
    faqs: [
      { q: 'Wie hoch ist die Mindestbestellmenge für kundenspezifische SUP-Boards?', a: 'Abgestufte Mindestmengen sind Standard: 1–2 Einheiten für Muster, 5–10 Einheiten für Co-Branding, 20–50 Einheiten für eine Pilotcharge und 90–100+ Einheiten pro 150-m-Rolle für Standard-Volumen; komplett eigene Formprojekte laufen auf der Volumenstufe.' },
      { q: 'Kann ich vor der Serienproduktion ein Muster sehen?', a: 'Ja – Muster sind in 7–12 Tagen fertig. Die meisten Fabriken verrechnen Muster- und Formkosten mit Ihrer ersten Produktionsbestellung, sobald sie bestätigt ist.' },
      { q: 'Wie verifiziere ich, dass eine SUP-Fabrik echt ist?', a: 'Fragen Sie nach einem Live-Videorundgang durch die Fertigung, prüfen Sie eine aktive Werksadresse in Qingdao oder einem anderen Fertigungsstandort und fordern Sie Dokumentation früherer Exportaufträge an. Probebestellungen sind der ultimative Beweis.' },
      { q: 'Was sollte ein Angebot einer SUP-Fabrik enthalten?', a: 'Stückpreis pro Board, Werkzeug- oder Formkosten, Artwork-Einrichtung, Verpackung, QC- und Inspektionsbedingungen sowie Zahlungsbedingungen.' },
    ],
    related: [
      { label: 'Unsere OEM-/ODM-Fertigung', href: '/oem-manufacturing' },
      { label: 'SUP-Produktentwicklungsprozess', href: '/product-development' },
      { label: 'Fabrikkapazität und Werk', href: '/factory' },
      { label: 'So kontrollieren wir Qualität – 7 Inspektionsgates', href: '/quality' },
      { label: 'MOQ- und Flexible-Branding-Leitfaden (PDF)', href: '/oem-moq-guide' },
      { label: 'Vertrauen und Werksgarantie', href: '/oem-trust-assurance' },
      { label: 'Starten Sie Ihr kundenspezifisches SUP-Projekt', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private Label SUP: Was Sie von einer Fabrik tatsächlich bekommen',
    intro: [
      'Private Label ist der schnellste Weg, eine SUP-Marke zu launchen: Ihr Logo auf einer bewährten Plattform – ohne Kosten und Risiko, ein Board von Grund auf zu entwickeln. Hier sehen Sie, was die Zusammenarbeit mit einem kundenspezifischen SUP-Hersteller tatsächlich beinhaltet.',
    ],
    sections: [
      {
        title: 'Private Label bedeutet bewährte Plattformen',
        body: 'Sie starten von Plattformen, die die Fabrik bereits baut und testet – Allround, Touring, Yoga, Race und mehr. Die Fabrik individualisiert Branding, Grafiken und Ausstattung, was Kosten niedrig und Lieferzeiten kurz hält. Die Mindestmengen sind abgestuft: Co-Branding ab 5–10 Einheiten, Pilotchargen ab 20–50 Einheiten und 90–100+ Einheiten pro 150-m-Rolle für Standard-Private-Label-Volumen.',
      },
      {
        title: 'Branding geht über das Logo hinaus',
        body: 'Private Label umfasst Ihren Logodruck (digital oder Siebdruck), individuelle Farbschemata, passgenau zugeschnittene EVA-Traction-Pads mit Ihrem Logo, Accessoire-Branding (Paddel, Pumpe, Leash), Retail-Box-Design und sogar Point-of-Sale-Displays. Senden Sie Ihre Artworks, und die Fabrik erstellt vor der Produktion einen visuellen Nachweis.',
      },
      {
        title: 'Was die Fabrik für Sie übernimmt',
        body: 'Eine Full-Service-SUP-Fabrik übernimmt Artwork-Einrichtung, Materialbeschaffung, Musterproduktion, eine 100-Punkte-Montage-QC-Checkliste, Drucktests und Exportdokumentation (Rechnung, Packliste, Ursprungszeugnis). Sie prüfen die Nachweise und geben das Muster frei – die Fabrik erledigt alles Weitere.',
      },
      {
        title: 'Was Ihnen gehört: Marke, Markt, Kunde',
        body: 'In einer Private-Label-Vereinbarung baut die Fabrik die Boards, und Ihnen gehört die Marke. Seriöse Hersteller verkaufen ihre Boards nicht unter eigenem Namen in Ihrem Markt und geben Ihr individuelles Design nicht an andere weiter. Fragen Sie in Ihrem Angebot nach Marktexklusivität.',
      },
      {
        title: 'Kosten: Muster, Form, Artwork-Einrichtung',
        body: 'Rechnen Sie mit drei Arten von Kosten: Mustergebühren (7–12 Tage Produktionszeit), Werkzeugkosten, wenn eine neue Form erforderlich ist (auf der Volumenstufe), und Artwork-Einrichtung für den Druck. Die meisten Fabriken verrechnen Muster- und Formkosten mit Ihrer ersten Produktionsbestellung.',
      },
      {
        title: 'Von der PO zur fertigen Charge',
        body: 'Ein typischer Private-Label-Lauf: 30 % Anzahlung starten die Produktion, die Serienproduktion ist in 25–35 Tagen nach bestätigter PO und Anzahlung abgeschlossen, der Restbetrag wird gegen die freigegebene Charge verrechnet. Planen Sie den kompletten Lauf in Ihre erste Bestellung ein.',
      },
    ],
    faqs: [
      { q: 'Wie hoch ist die Mindestbestellmenge für Private-Label-SUP-Boards?', a: 'Co-Branding läuft ab 5–10 Einheiten, Pilotchargen ab 20–50 Einheiten und Standard-Private-Label-Volumen ab 90–100+ Einheiten pro 150-m-Rolle; komplett eigene Formprojekte laufen auf der Volumenstufe.' },
      { q: 'Kann ich mein eigenes Logo und Artwork senden?', a: 'Ja – senden Sie Ihr Logo und Ihre Artworks; die Fabrik erstellt vor der Produktion einen visuellen Nachweis, damit Sie Farben, Platzierung und Verarbeitung freigeben.' },
      { q: 'Ist mein kundenspezifisches SUP-Design exklusiv für meine Marke?', a: 'Ja, bei standardmäßigen Private-Label-Bedingungen. Fordern Sie eine Exklusivitätsklausel in Ihrem Kaufvertrag; Fabriken wie unsere verkaufen Ihr markiertes Design nicht weiter.' },
      { q: 'Wie lange dauert eine Private-Label-SUP-Bestellung?', a: 'Muster werden in 7–12 Tagen versendet; die Serienproduktion ist in 25–35 Tagen nach bestätigter PO und Anzahlung abgeschlossen. Planen Sie für den ersten kompletten Lauf 8–12 Wochen ein.' },
    ],
    related: [
      { label: 'Private-Label-SUP-Lösungen', href: '/solutions/private-label-sup' },
      { label: 'Bewährte Plattformen', href: '/products/all-around' },
      { label: 'OEM-/ODM-Fertigung', href: '/oem-manufacturing' },
      { label: 'Starten Sie Ihr kundenspezifisches SUP-Projekt', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP-Flotten kaufen für Verleih, Resorts und Clubs',
    intro: [
      'Flottenkäufer brauchen andere Antworten als Endnutzer: Haltbarkeit pro Session, standardisierte Ersatzteile, Mengen auf Volumenebene und einen Lieferanten, der Saison für Saison liefert. Hier erfahren Sie, was Sie vor der Bestellung Ihrer ersten Flotte planen sollten.',
    ],
    sections: [
      {
        title: 'Auf eine oder zwei Spezifikationen standardisieren',
        body: 'Flottenbetrieb läuft über Standardisierung: eine Boardgröße (in der Regel 10\'6"–11\'0" × 32") für die meisten Gäste, ein strapazierfähiges Paket, ein Ersatzteil-Kit. Das vereinfacht Reparaturen, Personalschulung, Lagerung und Nachbestellung. Widerstehen Sie der Versuchung, zehn verschiedene Modelle zu kaufen.',
      },
      {
        title: 'Hochbelastete Boards sind ein anderes Produkt',
        body: 'Ein Verleihboard hält dutzende Sessions pro Saison aus. Spezifizieren Sie dickere PVC-Schichten, verstärkte Rail-Bänder und robustere Accessoires als bei Retail-Boards. Fragen Sie die Fabrik, wie sich die Flottenspezifikation von der Verbraucherversion unterscheidet – echte Werke haben beide.',
      },
      {
        title: 'Mengen an die Nachfrage anpassen',
        body: 'Berechnen Sie Ihre Flottengröße anhand der täglichen Rotation und der Saisonlänge: 20–30 Boards bedienen einen kleinen Stand, 100+ ein stark frequentiertes Resort oder einen Club. Bitten Sie die Fabrik um eine Mengenempfehlung passend zu Ihrem Nachfragemuster.',
      },
      {
        title: 'Ersatzteile gleich mit der Flotte bestellen',
        body: 'Bestellen Sie Ersatzventile, Reparatursets, Pumpen, Leashes und Paddel in derselben PO – sie kosten jetzt wenig pro Einheit und sind mitten in der Saison schwer zu beschaffen. Fragen Sie die Fabrik nach einer empfohlenen Ersatzteilquote (in der Regel 5–10 % der Flottengröße für Verbrauchsmaterial).',
      },
      {
        title: 'Gegen die Saison bestellen, nicht während',
        body: 'Die Produktion dauert 25–35 Tage nach bestätigter PO und Anzahlung. Damit die Boards im Frühjahr am Strand liegen, bestätigen Sie Bestellungen im Spätherbst, sodass die Produktion vor der Saison ankommt.',
      },
      {
        title: 'Die Flotte für den Wiederverkaufswert markieren',
        body: 'Flottenboards können Ihr Logo, ein Verleih-Nummernsystem und eine Farbcodierung nach Größe tragen. Siebdruck-Logos bei Läufen ab 200+ Einheiten sind kosteneffektiv, und eine markierte Flotte wirkt auf dem Wasser zugleich als Marketing.',
      },
    ],
    faqs: [
      { q: 'Welches ist das beste SUP für eine Verleihflotte?', a: 'Ein Allround-Board in 10\'6"–11\'0" × 32" mit verstärkter Konstruktion ist der Industriestandard – stabil für Anfänger, haltbar für den täglichen Einsatz und leicht zu warten.' },
      { q: 'Wie viele Boards braucht ein Verleihbetrieb?', a: 'Planen Sie für einen kleinen Stand 20–30 Boards, skalierend mit der Rotation: 100+ Einheiten für stark frequentierte Resorts und Clubs. Ersatzteile sollten 5–10 % der Flottengröße betragen.' },
      { q: 'Können Flottenboards mit unserem Logo versehen werden?', a: 'Ja – Siebdruck-Logos, Verleih-Nummerierung und farbcodierte Decks sind Standard-Individualisierungen, besonders kosteneffektiv ab 200 Einheiten.' },
      { q: 'Wie lange dauert eine Flottenbestellung?', a: 'Muster in 7–12 Tagen, Produktion in 25–35 Tagen nach bestätigter PO und Anzahlung – deshalb bestellen Sie Flotten deutlich vor Saisonbeginn.' },
    ],
    related: [
      { label: 'Resort- und Club-Lösungen', href: '/solutions/resort-sup' },
      { label: 'Fallstudie: Verleihflotte an mehreren Standorten', href: '/projects/rental-fleet-multi-site' },
      { label: 'Flotten-Plattformen', href: '/products/all-around' },
      { label: 'Sprechen Sie mit einem Projektspezialisten', href: '/contact' },
    ],
  },
]

/** Italian variants of the guides (same slugs, translated copy). */
export const GUIDES_IT: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Come scegliere il tuo SUP',
    intro: [
      'La scelta del tuo primo SUP gonfiabile dipende da dimensioni, larghezza, costruzione e contenuto della confezione. Ecco cosa conta, in parole semplici.',
    ],
    sections: [
      {
        title: 'Lunghezza e volume',
        body: 'Le tavole più lunghe (11–12 ft) scorrono di più a ogni colpo di pagaia e mantengono meglio la rotta — ideali per tour e pagaiate di distanza. Le tavole più corte virano più facilmente. Per la maggior parte dei rider, una tavola all-around di 10\'6"–11\'0" è il compromesso migliore.',
      },
      {
        title: 'Larghezza e stabilità',
        body: 'La larghezza determina la stabilità più di qualsiasi altro fattore. Un deck da 32 inch è indulgente con i principianti e abbastanza stabile per lo yoga; le tavole da 30 inch si adattano a pagaiatori più leggeri o più esperti che cercano velocità e agilità.',
      },
      {
        title: 'Qualità costruttiva',
        body: "Cerca un nucleo in PVC drop-stitch di grado militare con una pressione nominale di almeno 15 PSI, una laminazione in PVC a doppio strato e fasce rail rinforzate. Sono questi gli elementi che determinano quanto la tavola risulti rigida e quanto duri con l\u2019uso quotidiano.",
      },
      {
        title: 'Cosa dovrebbe essere incluso',
        body: 'Un pacchetto completo fa risparmiare denaro e fastidi: tavola, pagaia regolabile in 3 pezzi, pompa a doppia azione con manometro, leash a spirale, pinna/e, zaino da viaggio e kit di riparazione.',
      },
    ],
    faqs: [
      { q: 'Quanto deve essere grande una tavola SUP?', a: 'La maggior parte dei principianti sceglie una tavola all-around di circa 11\'0" × 32" × 6" — stabile, versatile e facile da trasportare. I rider più pesanti o chi punta alle distanze dovrebbe scegliere una taglia in più.' },
      { q: 'Un SUP gonfiabile è rigido come una tavola rigida?', a: 'Un drop-stitch gonfiabile moderno a 15–20 PSI si avvicina a una tavola rigida entry-level in termini di rigidità — con il vantaggio di stare in uno zaino.' },
    ],
    related: [
      { label: 'Le nostre piattaforme SUP', href: '/products' },
      { label: 'Gonfiabile vs tavola rigida', href: '/inflatable-vs-hardboard' },
      { label: 'Produzione OEM', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Guida alla pagaiata per principianti',
    intro: [
      'Tutto ciò che ti serve per le tue prime sessioni in acqua: gonfiaggio, il primo passo in piedi, la pagaiata di base e come restare al sicuro mentre acquisisci sicurezza.',
    ],
    sections: [
      {
        title: 'Gonfiare al valore nominale, non a sensazione',
        body: "Gonfia alla pressione indicata (di norma 15 PSI) usando il manometro della tua pompa. Una tavola a 10 PSI sembra a posto sull\u2019erba, ma si deforma parecchio in acqua. Controlla la pressione nelle giornate calde — il sole riscalda l\u2019aria all\u2019interno e fa salire la pressione.",
      },
      {
        title: 'I primi passi sulla tavola',
        body: "Parti dalla spiaggia o da un accesso poco profondo: prima in ginocchio, poi in piedi un piede alla volta sopra la linea centrale. Tieni i piedi alla larghezza delle spalle, le ginocchia morbide e lo sguardo sull\u2019orizzonte — la tua tavola segue i tuoi occhi.",
      },
      {
        title: 'La pagaiata di base',
        body: 'Allunga la pagaia ben in avanti, immergi completamente la pala e tira lungo la tavola ruotando il busto. Cambia lato ogni pochi colpi per andare dritto; per virare bastano un paio di ampie pagaiate su un lato.',
      },
      {
        title: 'Esercitati prima di tutto a cadere',
        body: "Cadere in acqua fa parte dell\u2019apprendimento. Esercita la risalita in acque basse: nuota fino alla maniglia centrale, spingi le gambe verso la superficie e tirati su sulla tavola in un solo movimento.",
      },
    ],
    faqs: [
      { q: 'Quanto tempo ci vuole per imparare il SUP?', a: "La maggior parte delle persone riesce a pagaiare comodamente su acqua calma già nella prima sessione di un\u2019ora. La sicurezza nelle virate, col vento e nella distanza cresce nel corso di poche sessioni." },
      { q: 'Devo essere in forma?', a: 'No — il SUP è molto accessibile. Equilibrio, forza del core e resistenza si sviluppano in modo del tutto naturale con la pagaiata regolare.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Gonfiabile vs tavola rigida',
    intro: [
      'Le due famiglie di costruzione vincono ognuna in scenari diversi. Ecco il confronto onesto per pagaiatori ricreativi, club e operatori di noleggio.',
    ],
    sections: [
      {
        title: 'Portabilità e stoccaggio',
        body: "Le tavole gonfiabili si piegano in uno zaino che sta nel bagagliaio, nel camper o nell\u2019armadio di casa — e sono la scelta standard per i viaggi. Le tavole rigide richiedono portapacchi, spazio di stoccaggio e una gestione più accurata.",
      },
      {
        title: 'Rigidità e prestazioni',
        body: 'Le hardboard premium sono più rigide e reagiscono in modo più diretto ad alti livelli di prestazione. A velocità ricreative, un drop-stitch gonfiabile ben costruito a 15–20 PSI offre prestazioni comparabili — a una frazione dei costi di stoccaggio.',
      },
      {
        title: 'Durata',
        body: "Le tavole gonfiabili in PVC sopportano graffi da pontile e urti sulla riva che spaccherebbero un guscio rigido — un motivo centrale per cui le flotte di noleggio e i resort scelgono i gonfiabili per l\u2019uso quotidiano degli ospiti.",
      },
      {
        title: 'Costo totale di proprietà',
        body: 'Le tavole gonfiabili costano meno in spedizione, stoccaggio e manutenzione e sopravvivono a un trattamento più rude. Per la maggior parte degli utenti e delle flotte, una tavola gonfiabile è il miglior rapporto qualità-prezzo complessivo.',
      },
    ],
    faqs: [
      { q: "Qual è il migliore per i principianti?", a: 'Le tavole gonfiabili — stabili, indulgenti, facili da stoccare e abbastanza durature per i graffi che causano i principianti.' },
      { q: 'Un SUP gonfiabile può essere veloce come una tavola rigida?', a: 'A velocità ricreative la differenza è minima. Le tavole rigide vincono chiaramente solo in gara e negli scenari ad alte prestazioni.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Consigli di sicurezza in acqua',
    intro: [
      'Una sessione sicura è una sessione piacevole. Queste basi valgono allo stesso modo per laghi, fiumi e pagaiata costiera.',
    ],
    sections: [
      {
        title: 'Controllare vento e previsioni',
        body: 'Il vento offshore è la classica trappola del SUP: ti spinge lontano dalla riva più velocemente di quanto tu possa pagaiare per tornare indietro. Controlla le previsioni e, in caso di dubbio, resta in acque riparate.',
      },
      {
        title: 'Indossare sempre il leash',
        body: 'Un leash a spirale tiene la tua tavola a portata di mano in caso di caduta — la tavola è il tuo dispositivo di galleggiamento. Scegli un leash adatto alle tue condizioni: a spirale per le acque calme, dritto per il surf.',
      },
      {
        title: 'PFD e sicurezza personale',
        body: "Indossa un dispositivo di galleggiamento quando le condizioni lo richiedono o le normative lo impongono. Porta con te un fischietto, comunica a qualcuno il tuo percorso e l\u2019orario di ritorno e valuta di tenere un telefono in una custodia impermeabile.",
      },
      {
        title: 'Conosci i tuoi limiti',
        body: "Fai esperienza su acque calme prima di affrontare vento o corrente. Rispetta l\u2019acqua fredda — sottrae forze rapidamente. E non pagaiare mai da solo in zone remote o in acque aperte senza un piano.",
      },
    ],
    faqs: [
      { q: 'Devo indossare un giubbotto di salvataggio su un SUP?', a: "I requisiti variano da paese a paese e da via d\u2019acqua a via d\u2019acqua. Anche dove è facoltativo, leash più dispositivo di galleggiamento rappresentano la base responsabile, e i bambini dovrebbero sempre indossare un giubbotto di salvataggio ben aderente." },
      { q: 'È sicuro fare SUP in un lago?', a: 'Sì — i laghi calmi sono ideali per imparare. Controlla la direzione del vento, resta visibile al traffico di barche ed evita le rotte di navigazione molto frequentate.' },
    ],
    related: [
      { label: 'Equipaggiamento di sicurezza sulle nostre piattaforme', href: '/products' },
      { label: 'Controllo qualità in produzione', href: '/quality' },
      { label: 'Scegli la tua prima tavola', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Come scegliere una fabbrica OEM di SUP personalizzati',
    intro: [
      'Acquistare paddleboard gonfiabili con il proprio marchio si riduce a una decisione: a quale fabbrica affidare la tua prima partita. Ecco come valutare un produttore di SUP personalizzati prima di emettere un ordine (PO).',
    ],
    sections: [
      {
        title: 'Inizia con un ordine di prova, non con una discussione sul MOQ',
        body: 'Una fabbrica che parla solo di quantità minime è un segnale di una scrivania commerciale, non di una vera azienda. Le vere fabbriche offrono minimi a scaglioni — co-branding da 5–10 unità, partite pilota da 20–50 unità, run di volume standard da 90–100+ per rotolo da 150 m e progetti con stampo completamente personalizzato allo scaglione volume. Ordina per prima una piccola partita: testa comunicazione, disciplina delle specifiche e qualità dei campioni senza rischiare tutto il tuo lancio.',
      },
      {
        title: 'Verifica cosa è realmente in-house',
        body: 'La produzione di un SUP drop-stitch comprende quattro fasi centrali: laminazione del materiale, saldatura, stampa e assemblaggio. Una vera fabbrica le esegue tutte sotto lo stesso tetto e ti consente di verificare il reparto. Se il venditore non può mostrarti una linea di produzione, probabilmente stai acquistando tramite un intermediario senza controllo sulla qualità o sui tempi di consegna.',
      },
      {
        title: 'I campioni devono corrispondere alla produzione di serie',
        body: 'Un campione rifinito a mano è facile; una produzione di serie costante è difficile. Chiedi come la fabbrica controlla la ripetibilità: protocolli dei lotti di materiale, parametri di saldatura e una checklist di QC che venga applicata a ogni singola tavola — non solo a quella che approvi.',
      },
      {
        title: 'Conosci i tuoi costi prima del PO',
        body: 'Ottieni per iscritto il quadro completo dei costi: prezzo unitario per quantità, costi di attrezzaggio o stampo se desideri una nuova forma, predisposizione di artwork e stampa, e imballaggio.',
      },
      {
        title: "Chiedi un\u2019ispezione di terze parti",
        body: 'Le fabbriche OEM di SUP affidabili accolgono favorevolmente le ispezioni pre-spedizione — molti marchi prenotano una visita QC indipendente per ogni container. Conferma che la fabbrica possa organizzare ispezioni su campioni e run di produzione e che le unità respinte (ad esempio tavole che perdono più del 5 % di pressione) vengano escluse dal lotto.',
      },
      {
        title: 'Tempi di consegna che reggono',
        body: 'Per i SUP gonfiabili, calcola campioni in 7–12 giorni e produzione di serie in 25–35 giorni dopo PO confermata e acconto, più il tempo di attrezzaggio quando ordini un nuovo stampo. Una fabbrica che dichiara tempi nettamente più brevi di tutti gli altri cita da un catalogo, non da una pianificazione.',
      },
    ],
    faqs: [
      { q: "Qual è la quantità minima d\u2019ordine per le tavole SUP personalizzate?", a: 'I minimi a scaglioni sono lo standard: 1–2 unità per i campioni, 5–10 unità per il co-branding, 20–50 unità per una partita pilota e 90–100+ unità per rotolo da 150 m per il volume standard; i progetti con stampo completamente personalizzato sono allo scaglione volume.' },
      { q: 'Posso vedere un campione prima della produzione di serie?', a: 'Sì — i campioni sono pronti in 7–12 giorni. La maggior parte delle fabbriche accredita i costi di campione e stampo sul tuo primo ordine di produzione, una volta confermato.' },
      { q: 'Come verifico che una fabbrica di SUP sia reale?', a: 'Chiedi una video-visita in diretta del reparto produttivo, verifica un indirizzo di stabilimento operativo a Qingdao o in un altro polo manifatturiero e richiedi la documentazione dei precedenti ordini di esportazione. Gli ordini di prova sono la prova definitiva.' },
      { q: 'Cosa deve includere un preventivo di una fabbrica di SUP?', a: "Prezzo unitario per tavola, costi di attrezzaggio o stampo, predisposizione dell\u2019artwork, imballaggio, condizioni di QC e ispezione e condizioni di pagamento." },
    ],
    related: [
      { label: 'La nostra produzione OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Processo di sviluppo del prodotto SUP', href: '/product-development' },
      { label: 'Capacità e stabilimento', href: '/factory' },
      { label: 'Come controlliamo la qualità — 7 gate di ispezione', href: '/quality' },
      { label: 'Guida a MOQ e branding flessibile (PDF)', href: '/oem-moq-guide' },
      { label: 'Fiducia e garanzia dello stabilimento', href: '/oem-trust-assurance' },
      { label: 'Avvia il tuo progetto SUP personalizzato', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP a marchio privato: cosa ottieni realmente da una fabbrica',
    intro: [
      'Il private label è il modo più rapido per lanciare un marchio SUP: il tuo logo su una piattaforma collaudata, senza i costi e i rischi di progettare una tavola da zero. Ecco cosa comprende realmente la collaborazione con un produttore di SUP personalizzati.',
    ],
    sections: [
      {
        title: 'Private label significa piattaforme collaudate',
        body: 'Si parte da piattaforme che la fabbrica costruisce e collauda già — all-around, touring, yoga, race e altro. La fabbrica personalizza branding, grafiche e finiture, mantenendo bassi i costi e brevi i tempi di consegna. I minimi sono a scaglioni: co-branding da 5–10 unità, partite pilota da 20–50 unità e 90–100+ unità per rotolo da 150 m per il volume standard di private label.',
      },
      {
        title: 'Il branding va oltre il logo',
        body: 'Il private label comprende la stampa del tuo logo (digitale o serigrafia), schemi di colore personalizzati, tappetini EVA tagliati su misura con il tuo logo, branding degli accessori (pagaia, pompa, leash), design della scatola retail e persino espositori da punto vendita. Invia le tue grafiche e la fabbrica prepara una prova visiva prima della produzione.',
      },
      {
        title: 'Cosa gestisce la fabbrica per te',
        body: "Una fabbrica SUP full-service gestisce la predisposizione dell\u2019artwork, l\u2019approvvigionamento dei materiali, la produzione dei campioni, una checklist di QC di assemblaggio a 100 punti, i test di pressione e la documentazione di esportazione (fattura, packing list, certificato di origine). Tu verifichi le prove e approvi il campione — la fabbrica fa tutto il resto.",
      },
      {
        title: 'Ciò che ti appartiene: marchio, mercato, cliente',
        body: "In un accordo di private label la fabbrica costruisce le tavole e a te appartiene il marchio. I produttori affidabili non vendono le loro tavole con il proprio nome nel tuo mercato né cedono il tuo design personalizzato ad altri. Chiedi l\u2019esclusiva di mercato nel tuo preventivo.",
      },
      {
        title: "Costi: campione, stampo, predisposizione dell\u2019artwork",
        body: "Conta su tre tipi di costi: spese per il campione (7–12 giorni di produzione), costi di attrezzaggio quando serve un nuovo stampo (minimo allo scaglione volume) e predisposizione dell\u2019artwork per la stampa. La maggior parte delle fabbriche accredita i costi di campione e stampo sul tuo primo ordine di produzione.",
      },
      {
        title: 'Dalla PO alla partita finita',
        body: "Un run di private label tipico: un acconto del 30 % avvia la produzione, la produzione di serie viene completata in 25–35 giorni dopo PO confermata e acconto e il saldo viene compensato con la partita approvata. Includi l\u2019intero run nel tuo primo ordine.",
      },
    ],
    faqs: [
      { q: "Qual è la quantità minima d\u2019ordine per tavole SUP a marchio privato?", a: 'Il co-branding parte da 5–10 unità, le partite pilota da 20–50 unità e il volume standard di private label da 90–100+ unità per rotolo da 150 m; i progetti con stampo completamente personalizzato sono allo scaglione volume.' },
      { q: 'Posso inviare il mio logo e le mie grafiche?', a: 'Sì — invia il tuo logo e le tue grafiche; la fabbrica prepara una prova visiva prima della produzione, così approvi colori, posizionamento e finitura.' },
      { q: 'Il mio design SUP personalizzato è esclusivo del mio marchio?', a: 'Sì, alle condizioni standard di private label. Richiedi una clausola di esclusività nel tuo contratto di acquisto; fabbriche come la nostra non rivendono il tuo design con il tuo marchio.' },
      { q: 'Quanto tempo richiede un ordine SUP a marchio privato?', a: 'I campioni vengono spediti in 7–12 giorni; la produzione di serie si completa in 25–35 giorni dopo PO confermata e acconto. Prevedi 8–12 settimane per il primo run completo.' },
    ],
    related: [
      { label: 'Soluzioni SUP a marchio privato', href: '/solutions/private-label-sup' },
      { label: 'Piattaforme collaudate', href: '/products/all-around' },
      { label: 'Produzione OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Avvia il tuo progetto SUP personalizzato', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Acquistare flotte SUP per il noleggio, resort e club',
    intro: [
      'Chi acquista flotte ha bisogno di risposte diverse dagli utenti finali: durata per sessione, ricambi standardizzati, quantità a livello volume e un fornitore che consegni stagione dopo stagione. Ecco cosa pianificare prima di ordinare la tua prima flotta.',
    ],
    sections: [
      {
        title: 'Standardizzare su una o due specifiche',
        body: 'Il business delle flotte si basa sulla standardizzazione: una dimensione di tavola (di norma 10\'6"–11\'0" × 32") per la maggior parte degli ospiti, un pacchetto robusto, un kit di ricambi. Semplifica riparazioni, formazione del personale, stoccaggio e riordini. Resisti alla tentazione di comprare dieci modelli diversi.',
      },
      {
        title: 'Le tavole ad alto utilizzo sono un prodotto diverso',
        body: 'Una tavola da noleggio regge decine di sessioni a stagione. Specifica strati di PVC più spessi, fasce rail rinforzate e accessori più robusti rispetto alle tavole retail. Chiedi alla fabbrica come la specifica da flotta differisce dalla versione consumer — i veri impianti hanno entrambe.',
      },
      {
        title: 'Adattare le quantità alla domanda',
        body: 'Calcola la dimensione della tua flotta in base alla rotazione giornaliera e alla durata della stagione: 20–30 tavole servono un piccolo punto vendita, 100+ un resort o un club molto frequentato. Chiedi alla fabbrica una raccomandazione sulle quantità adatta al tuo modello di domanda.',
      },
      {
        title: 'Ordinare i ricambi insieme alla flotta',
        body: 'Ordina valvole di ricambio, kit di riparazione, pompe, leash e pagaie nello stesso PO — costano poco a unità adesso e sono difficili da reperire a metà stagione. Chiedi alla fabbrica una quota di ricambi consigliata (di norma il 5–10 % della dimensione della flotta per i materiali di consumo).',
      },
      {
        title: 'Ordinare per la stagione, non durante',
        body: 'La produzione richiede 25–35 giorni dopo PO confermata e acconto. Per avere le tavole in spiaggia in primavera, conferma gli ordini nel tardo autunno, così la produzione arriva prima della stagione.',
      },
      {
        title: 'Brandizzare la flotta per il valore di rivendita',
        body: "Le tavole da flotta possono portare il tuo logo, un sistema di numerazione per il noleggio e un codice colore per dimensione. I loghi serigrafati su run da 200+ unità sono convenienti, e una flotta brandizzata funziona anche come marketing sull\u2019acqua.",
      },
    ],
    faqs: [
      { q: "Qual è il miglior SUP per una flotta di noleggio?", a: "Una tavola all-around da 10\'6\"–11\'0\" × 32\" con costruzione rinforzata è lo standard del settore — stabile per i principianti, duratura per l\u2019uso quotidiano e facile da manutenere." },
      { q: "Di quante tavole ha bisogno un\u2019attività di noleggio?", a: 'Prevedi 20–30 tavole per un piccolo punto vendita, scalando con la rotazione: 100+ unità per resort e club molto frequentati. I ricambi dovrebbero corrispondere al 5–10 % della dimensione della flotta.' },
      { q: 'Le tavole della flotta possono avere il nostro logo?', a: 'Sì — loghi serigrafati, numerazione del noleggio e deck con codici colore sono personalizzazioni standard, particolarmente convenienti da 200 unità in su.' },
      { q: 'Quanto tempo richiede un ordine di flotta?', a: "Campioni in 7–12 giorni, produzione in 25–35 giorni dopo PO confermata e acconto — quindi ordina le flotte ben prima dell\u2019inizio della stagione." },
    ],
    related: [
      { label: 'Soluzioni per resort e club', href: '/solutions/resort-sup' },
      { label: 'Case study: flotta di noleggio in più sedi', href: '/projects/rental-fleet-multi-site' },
      { label: 'Piattaforme per flotte', href: '/products/all-around' },
      { label: 'Parla con uno specialista di progetto', href: '/contact' },
    ],
  },
]

/** Portuguese variants of the guides (same slugs, translated copy). */
export const GUIDES_PT: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Como escolher o teu SUP',
    intro: [
      'A escolha da tua primeira prancha de SUP insuflável depende do tamanho, da largura, da construção e do conteúdo da embalagem. Eis o que importa, em palavras simples.',
    ],
    sections: [
      {
        title: 'Comprimento e volume',
        body: 'As pranchas mais compridas (11–12 ft) deslizam mais em cada pagaiada e mantêm melhor o rumo — ideais para passeios e pagaiadas de longa distância. As pranchas mais curtas viram com mais facilidade. Para a maioria dos praticantes, uma prancha all-round de 10\'6"–11\'0" é o melhor compromisso.',
      },
      {
        title: 'Largura e estabilidade',
        body: 'A largura determina a estabilidade mais do que qualquer outro fator. Um deck de 32 polegadas é tolerante para principiantes e suficientemente estável para ioga; as pranchas de 30 polegadas ajustam-se a pagaiadores mais leves ou mais experientes que procuram velocidade e agilidade.',
      },
      {
        title: 'Qualidade de construção',
        body: 'Procura um núcleo drop-stitch de PVC de grau militar com uma pressão nominal de pelo menos 15 PSI, uma laminação de PVC de dupla camada e fitas de borda reforçadas. São estes os elementos que determinam o quão rígida é a prancha e quanto dura com o uso diário.',
      },
      {
        title: 'O que deve estar incluído',
        body: 'Um pacote completo poupa dinheiro e chatices: prancha, pagaia ajustável em 3 peças, bomba de dupla ação com manómetro, leash em espiral, barbatanas, mochila de viagem e kit de reparação.',
      },
    ],
    faqs: [
      { q: 'De que tamanho deve ser uma prancha de SUP?', a: 'A maioria dos principiantes escolhe uma prancha all-round de cerca de 11\'0" × 32" × 6" — estável, versátil e fácil de transportar. Praticantes mais pesados ou quem aposta nas distâncias deve optar por um tamanho acima.' },
      { q: 'Um SUP insuflável é tão rígido como uma prancha rígida?', a: 'Um drop-stitch insuflável moderno a 15–20 PSI aproxima-se de uma prancha rígida de entrada em termos de rigidez — com a vantagem de caber numa mochila.' },
    ],
    related: [
      { label: 'As nossas plataformas de SUP', href: '/products' },
      { label: 'Insuflável vs prancha rígida', href: '/inflatable-vs-hardboard' },
      { label: 'Produção OEM', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Guia de pagaiada para principiantes',
    intro: [
      'Tudo o que precisas para as tuas primeiras sessões na água: insuflar, o primeiro passo em pé, a pagaiada básica e como manteres-te em segurança enquanto ganhas confiança.',
    ],
    sections: [
      {
        title: 'Insuflar até ao valor nominal, não por sensação',
        body: 'Enche até à pressão indicada (normalmente 15 PSI) usando o manómetro da tua bomba. Uma prancha a 10 PSI parece bem na relva, mas deforma-se bastante na água. Verifica a pressão em dias quentes — o sol aquece o ar no interior e faz subir a pressão.',
      },
      {
        title: 'Os primeiros passos na prancha',
        body: 'Começa na praia ou num acesso de água pouco profunda: primeiro de joelhos, depois em pé, um pé de cada vez, sobre a linha central. Mantém os pés à largura dos ombros, os joelhos soltos e o olhar no horizonte — a tua prancha segue os teus olhos.',
      },
      {
        title: 'A pagaiada básica',
        body: 'Estica a pagaia bem para a frente, mergulha a lâmina por completo e puxa ao longo da prancha rodando o tronco. Muda de lado a cada poucas pagaiadas para seguires em frente; para virar bastam duas ou três pagaiadas largas de um lado.',
      },
      {
        title: 'Pratica primeiro a cair',
        body: 'Cair à água faz parte da aprendizagem. Pratica a subida em águas baixas: nada até à pega central, empurra as pernas para a superfície e puxa-te para cima da prancha num único movimento.',
      },
    ],
    faqs: [
      { q: 'Quanto tempo demora a aprender SUP?', a: 'A maioria das pessoas consegue pagaiar confortavelmente em águas calmas já na primeira sessão de uma hora. A segurança nas viragens, com vento e nas distâncias cresce ao longo de algumas sessões.' },
      { q: 'Preciso de estar em forma?', a: 'Não — o SUP é bastante acessível. O equilíbrio, a força do core e a resistência desenvolvem-se de forma natural com a pagaiada regular.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Insuflável vs prancha rígida',
    intro: [
      'As duas famílias de construção ganham cada uma em cenários diferentes. Eis a comparação honesta para pagaiadores recreativos, clubes e operadores de aluguer.',
    ],
    sections: [
      {
        title: 'Portabilidade e armazenamento',
        body: 'As pranchas insufláveis dobram-se numa mochila que cabe na bagageira, na autocaravana ou no armário de casa — e são a escolha padrão para viagens. As pranchas rígidas exigem suportes de tejadilho, espaço de armazenamento e um cuidado maior.',
      },
      {
        title: 'Rigidez e desempenho',
        body: 'As pranchas rígidas premium são mais rígidas e reagem de forma mais direta em níveis de desempenho elevados. A velocidades recreativas, um drop-stitch insuflável bem construído a 15–20 PSI oferece um desempenho comparável — a uma fração dos custos de armazenamento.',
      },
      {
        title: 'Durabilidade',
        body: 'As pranchas insufláveis de PVC aguentam arranhões de pontão e impactos na margem que partiriam um casco rígido — uma razão central para as frotas de aluguer e os resorts escolherem insufláveis para o uso diário dos hóspedes.',
      },
      {
        title: 'Custo total de propriedade',
        body: 'As pranchas insufláveis custam menos em envio, armazenamento e manutenção e sobrevivem a um tratamento mais rude. Para a maioria dos utilizadores e frotas, uma prancha insuflável é a melhor relação qualidade-preço global.',
      },
    ],
    faqs: [
      { q: 'Qual é a melhor para principiantes?', a: 'As pranchas insufláveis — estáveis, tolerantes, fáceis de armazenar e suficientemente duráveis para os arranhões que os principiantes causam.' },
      { q: 'Um SUP insuflável pode ser tão rápido como uma prancha rígida?', a: 'A velocidades recreativas a diferença é mínima. As pranchas rígidas ganham claramente apenas em competição e em cenários de alto desempenho.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Conselhos de segurança na água',
    intro: [
      'Uma sessão segura é uma sessão agradável. Estas bases valem igualmente para lagos, rios e pagaiada costeira.',
    ],
    sections: [
      {
        title: 'Verifica o vento e a previsão',
        body: 'O vento de terra é a armadilha clássica do SUP: empurra-te para longe da margem mais depressa do que consegues pagaiar para voltar. Verifica a previsão e, em caso de dúvida, fica em águas abrigadas.',
      },
      {
        title: 'Usa sempre o leash',
        body: 'Um leash em espiral mantém a tua prancha ao alcance da mão em caso de queda — a prancha é o teu dispositivo de flutuação. Escolhe um leash adequado às tuas condições: em espiral para águas calmas, reto para o surf.',
      },
      {
        title: 'PFD e segurança pessoal',
        body: 'Usa um dispositivo de flutuação quando as condições o exigirem ou as normas o impuserem. Leva um apito, comunica a alguém o teu percurso e a hora prevista de regresso e considera levar um telemóvel numa capa estanque.',
      },
      {
        title: 'Conhece os teus limites',
        body: 'Ganha experiência em águas calmas antes de enfrentar o vento ou a corrente. Respeita a água fria — rouba forças rapidamente. E nunca pagaias sozinho em zonas remotas ou em águas abertas sem um plano.',
      },
    ],
    faqs: [
      { q: 'Preciso de usar um colete salva-vidas num SUP?', a: 'Os requisitos variam de país para país e de via navegável para via navegável. Mesmo onde é opcional, o leash mais um dispositivo de flutuação são a base responsável, e as crianças devem usar sempre um colete salva-vidas bem ajustado.' },
      { q: 'É seguro praticar SUP num lago?', a: 'Sim — os lagos calmos são ideais para aprender. Verifica a direção do vento, mantém-te visível para o tráfego de barcos e evita rotas de navegação muito movimentadas.' },
    ],
    related: [
      { label: 'Equipamento de segurança nas nossas plataformas', href: '/products' },
      { label: 'Controlo de qualidade na produção', href: '/quality' },
      { label: 'Escolhe a tua primeira prancha', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Como escolher uma fábrica OEM de SUP personalizados',
    intro: [
      'Comprar paddleboards insufláveis com a tua própria marca resume-se a uma decisão: a qual fábrica confiar o teu primeiro lote. Eis como avaliar um fabricante de SUP personalizados antes de emitir uma encomenda (PO).',
    ],
    sections: [
      {
        title: 'Começa com uma encomenda de teste, não com uma discussão sobre MOQ',
        body: 'Uma fábrica que só fala de quantidades mínimas é sinal de uma secretária comercial, não de uma verdadeira empresa. As verdadeiras fábricas oferecem mínimos escalonados — co-branding de 5–10 unidades, lotes piloto de 20–50 unidades, produção padrão de volume de 90–100+ por rolo de 150 m e projetos com molde totalmente personalizado no escalão de volume. Encomenda primeiro um lote pequeno: testa a comunicação, a disciplina das especificações e a qualidade das amostras sem arriscar todo o teu lançamento.',
      },
      {
        title: 'Verifica o que é verdadeiramente interno',
        body: 'A produção de um SUP drop-stitch compreende quatro fases centrais: laminação do material, soldadura, impressão e montagem. Uma verdadeira fábrica executa-as todas debaixo do mesmo teto e permite-te visitar o departamento. Se o vendedor não consegue mostrar-te uma linha de produção, provavelmente estás a comprar através de um intermediário sem controlo sobre a qualidade ou os prazos.',
      },
      {
        title: 'As amostras devem corresponder à produção em série',
        body: 'Uma amostra acabada à mão é fácil; uma produção em série consistente é difícil. Pergunta como a fábrica controla a repetibilidade: protocolos dos lotes de material, parâmetros de soldadura e uma checklist de QC aplicada a cada prancha individual — não apenas àquela que aprovas.',
      },
      {
        title: 'Conhece os teus custos antes do PO',
        body: 'Obtém por escrito o quadro completo de custos: preço unitário por quantidade, custos de afinação ou molde se quiseres uma nova forma, preparação de artwork e impressão, e embalagem.',
      },
      {
        title: 'Pede uma inspeção de terceiros',
        body: 'As fábricas OEM de SUP fiáveis acolhem bem as inspeções pré-envio — muitas marcas reservam uma visita de QC independente para cada contentor. Confirma que a fábrica pode organizar inspeções de amostras e de produções e que as unidades rejeitadas (por exemplo pranchas que perdem mais de 5% de pressão) sejam excluídas do lote.',
      },
      {
        title: 'Prazos que se cumprem',
        body: 'Para SUP insufláveis, conta com amostras em 7–12 dias e produção em série em 25–35 dias após PO confirmada e sinal, mais o tempo de afinação quando encomendares um molde novo. Uma fábrica que anuncia prazos bem mais curtos do que todos os outros cita de um catálogo, não de um planeamento.',
      },
    ],
    faqs: [
      { q: 'Qual é a quantidade mínima de encomenda para pranchas de SUP personalizadas?', a: 'Os mínimos escalonados são o padrão: 1–2 unidades para amostras, 5–10 unidades para co-branding, 20–50 unidades para um lote piloto e 90–100+ unidades por rolo de 150 m para volume padrão; os projetos com molde totalmente personalizado estão no escalão de volume.' },
      { q: 'Posso ver uma amostra antes da produção em série?', a: 'Sim — as amostras ficam prontas em 7–12 dias. A maioria das fábricas credita os custos de amostra e molde na tua primeira encomenda de produção, depois de confirmada.' },
      { q: 'Como verifico que uma fábrica de SUP é real?', a: 'Pede uma visita por vídeo em direto ao departamento de produção, verifica o endereço de uma fábrica operacional em Qingdao ou noutro polo industrial e pede documentação de encomendas de exportação anteriores. As encomendas de teste são a prova definitiva.' },
      { q: 'O que deve incluir um orçamento de uma fábrica de SUP?', a: 'Preço unitário por prancha, custos de afinação ou molde, preparação do artwork, embalagem, condições de QC e inspeção e condições de pagamento.' },
    ],
    related: [
      { label: 'A nossa produção OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Processo de desenvolvimento de produto de SUP', href: '/product-development' },
      { label: 'Capacidade e fábrica', href: '/factory' },
      { label: 'Como controlamos a qualidade — 7 portões de inspeção', href: '/quality' },
      { label: 'Guia de MOQ e branding flexível (PDF)', href: '/oem-moq-guide' },
      { label: 'Confiança e garantia da fábrica', href: '/oem-trust-assurance' },
      { label: 'Inicia o teu projeto de SUP personalizado', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP de marca própria: o que recebes realmente de uma fábrica',
    intro: [
      'O private label é a forma mais rápida de lançar uma marca de SUP: o teu logo numa plataforma comprovada, sem os custos e riscos de desenhar uma prancha de raiz. Eis o que inclui realmente a colaboração com um fabricante de SUP personalizados.',
    ],
    sections: [
      {
        title: 'Private label significa plataformas comprovadas',
        body: 'Parte-se de plataformas que a fábrica já constrói e testa — all-round, touring, ioga, corrida e outras. A fábrica personaliza branding, grafismos e acabamentos, mantendo os custos baixos e os prazos curtos. Os mínimos são escalonados: co-branding de 5–10 unidades, lotes piloto de 20–50 unidades e 90–100+ unidades por rolo de 150 m para o volume padrão de private label.',
      },
      {
        title: 'O branding vai além do logo',
        body: 'O private label inclui a impressão do teu logo (digital ou serigrafia), esquemas de cor personalizados, deck pads de EVA cortados à medida com o teu logo, branding dos acessórios (pagaia, bomba, leash), design da caixa de retalho e até expositores de ponto de venda. Envia as tuas gráficas e a fábrica prepara uma prova visual antes da produção.',
      },
      {
        title: 'O que a fábrica trata por ti',
        body: 'Uma fábrica de SUP full-service trata da preparação do artwork, da obtenção de materiais, da produção de amostras, da checklist de QC de montagem com 100 pontos, dos testes de pressão e da documentação de exportação (fatura, packing list, certificado de origem). Tu verificas as provas e aprovas a amostra — a fábrica faz todo o resto.',
      },
      {
        title: 'O que é teu: marca, mercado, cliente',
        body: 'Num acordo de private label a fábrica constrói as pranchas e a marca é tua. Os fabricantes fiáveis não vendem as tábuas com o próprio nome no teu mercado nem cedem o teu design personalizado a outros. Pede exclusividade de mercado no teu orçamento.',
      },
      {
        title: 'Custos: amostra, molde, preparação do artwork',
        body: 'Conta com três tipos de custos: despesas de amostra (7–12 dias de produção), custos de afinação quando for preciso um molde novo (mínimo no escalão de volume) e preparação do artwork para impressão. A maioria das fábricas credita os custos de amostra e molde na tua primeira encomenda de produção.',
      },
      {
        title: 'Da PO ao lote acabado',
        body: 'Uma produção típica de private label: um sinal de 30% começa a produção, a produção em série fica pronta em 25–35 dias após PO confirmada e sinal e o saldo é compensado com o lote aprovado. Inclui o lote completo na tua primeira encomenda.',
      },
    ],
    faqs: [
      { q: 'Qual é a quantidade mínima de encomenda para pranchas de SUP de marca própria?', a: 'O co-branding começa nas 5–10 unidades, os lotes piloto nas 20–50 unidades e o volume padrão de private label nas 90–100+ unidades por rolo de 150 m; os projetos com molde totalmente personalizado estão no escalão de volume.' },
      { q: 'Posso enviar o meu logo e as minhas gráficas?', a: 'Sim — envia o teu logo e as tuas gráficas; a fábrica prepara uma prova visual antes da produção, para aprovares cores, posicionamento e acabamento.' },
      { q: 'O meu design de SUP personalizado é exclusivo da minha marca?', a: 'Sim, nas condições padrão de private label. Pede uma cláusula de exclusividade no teu contrato de compra; fábricas como a nossa não revendem o teu design com a tua marca.' },
      { q: 'Quanto tempo demora uma encomenda de SUP de marca própria?', a: 'As amostras são enviadas em 7–12 dias; a produção em série fica pronta em 25–35 dias após PO confirmada e sinal. Conta com 8–12 semanas para o primeiro lote completo.' },
    ],
    related: [
      { label: 'Soluções de SUP de marca própria', href: '/solutions/private-label-sup' },
      { label: 'Plataformas comprovadas', href: '/products/all-around' },
      { label: 'Produção OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Inicia o teu projeto de SUP personalizado', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Comprar frotas de SUP para aluguer, resorts e clubes',
    intro: [
      'Quem compra frotas precisa de respostas diferentes dos utilizadores finais: durabilidade por sessão, peças de reposição padronizadas, quantidades ao nível do volume e um fornecedor que entregue temporada após temporada. Eis o que planear antes de encomendar a tua primeira frota.',
    ],
    sections: [
      {
        title: 'Padroniza numa ou duas especificações',
        body: 'O negócio das frotas assenta na padronização: um tamanho de prancha (normalmente 10\'6"–11\'0" × 32") para a maioria dos hóspedes, um pacote robusto, um kit de peças de reposição. Simplifica reparações, formação do pessoal, armazenamento e reencomendas. Resiste à tentação de comprar dez modelos diferentes.',
      },
      {
        title: 'As pranchas de alto uso são um produto diferente',
        body: 'Uma prancha de aluguer aguenta dezenas de sessões por temporada. Especifica camadas de PVC mais grossas, fitas de borda reforçadas e acessórios mais robustos do que as pranchas de retalho. Pergunta à fábrica como a especificação de frota difere da versão de consumo — as verdadeiras fábricas têm ambas.',
      },
      {
        title: 'Adequa as quantidades à procura',
        body: 'Calcula o tamanho da tua frota com base na rotação diária e na duração da temporada: 20–30 pranchas servem um pequeno ponto de venda, 100+ um resort ou clube muito frequentado. Pede à fábrica uma recomendação de quantidades adequada ao teu modelo de procura.',
      },
      {
        title: 'Encomenda as peças de reposição com a frota',
        body: 'Encomenda válvulas sobresselentes, kits de reparação, bombas, leashes e pagaias na mesma PO — custam pouco por unidade agora e são difíceis de encontrar a meio da temporada. Pede à fábrica uma quota de peças recomendada (normalmente 5–10% do tamanho da frota para consumíveis).',
      },
      {
        title: 'Encomenda para a temporada, não durante',
        body: 'A produção demora 25–35 dias após PO confirmada e sinal. Para teres as pranchas na praia na primavera, confirma as encomendas no fim do outono, para que a produção chegue antes da temporada.',
      },
      {
        title: 'Marca a frota para o valor de revenda',
        body: 'As pranchas de frota podem levar o teu logo, um sistema de numeração de aluguer e um código de cor por tamanho. Os logos em serigrafia em produções de 200+ unidades são económicos, e uma frota com marca funciona também como marketing na água.',
      },
    ],
    faqs: [
      { q: 'Qual é o melhor SUP para uma frota de aluguer?', a: 'Uma prancha all-round de 10\'6"–11\'0" × 32" com construção reforçada é o padrão do setor — estável para principiantes, durável para o uso diário e fácil de manter.' },
      { q: 'De quantas pranchas precisa um negócio de aluguer?', a: 'Conta com 20–30 pranchas para um pequeno ponto de venda, escalando com a rotação: 100+ unidades para resorts e clubes muito frequentados. As peças de reposição devem corresponder a 5–10% do tamanho da frota.' },
      { q: 'As pranchas da frota podem ter o nosso logo?', a: 'Sim — logos em serigrafia, numeração de aluguer e decks com códigos de cor são personalizações padrão, particularmente económicas a partir de 200 unidades.' },
      { q: 'Quanto tempo demora uma encomenda de frota?', a: 'Amostras em 7–12 dias, produção em 25–35 dias após PO confirmada e sinal — por isso encomenda as frotas bem antes do início da temporada.' },
    ],
    related: [
      { label: 'Soluções para resorts e clubes', href: '/solutions/resort-sup' },
      { label: 'Estudo de caso: frota de aluguer em vários locais', href: '/projects/rental-fleet-multi-site' },
      { label: 'Plataformas para frotas', href: '/products/all-around' },
      { label: 'Fala com um especialista de projeto', href: '/contact' },
    ],
  },
]

export const GUIDES_NL: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Hoe kies je jouw SUP',
    intro: [
      'De keuze van je eerste opblaasbare SUP-plank hangt af van de grootte, de breedte, de constructie en de inhoud van de verpakking. Dit is wat ertoe doet, in eenvoudige woorden.',
    ],
    sections: [
      {
        title: 'Lengte en volume',
        body: 'Langere planken (11–12 ft) glijden verder bij elke peddelslag en houden de koers beter vast — ideaal voor tochten en langere peddeltrips. Kortere planken zijn wendbaarder. Voor de meeste gebruikers is een allround-plank van 10\'6"–11\'0" het beste compromis.',
      },
      {
        title: 'Breedte en stabiliteit',
        body: 'De breedte bepaalt de stabiliteit meer dan welke andere factor dan ook. Een dek van 32 inch is vergevingsgezind voor beginners en stabiel genoeg voor yoga; planken van 30 inch passen bij lichtere of meer ervaren peddelaars die snelheid en wendbaarheid zoeken.',
      },
      {
        title: 'Constructiekwaliteit',
        body: 'Zoek een drop-stitch kern van militair PVC met een nominale druk van minimaal 15 PSI, een dubbellaagse PVC-laminateerlaag en verstevigde randbanden. Dit zijn de elementen die bepalen hoe stijf de plank is en hoe lang hij meegaat bij dagelijks gebruik.',
      },
      {
        title: 'Wat er in de set zit',
        body: 'Een complete set bespaart geld en gedoe: plank, verstelbare peddel in 3 delen, dubbelwerkende pomp met manometer, spiraalleash, vinnen, reistas en reparatieset.',
      },
    ],
    faqs: [
      { q: 'Welke maat moet een SUP-plank hebben?', a: 'De meeste beginners kiezen een allround-plank van ongeveer 11\'0" × 32" × 6" — stabiel, veelzijdig en makkelijk te vervoeren. Zwaardere gebruikers of wie zich richt op afstand, kiest beter een maat groter.' },
      { q: 'Is een opblaasbare SUP even stijf als een hardboard?', a: 'Een moderne opblaasbare drop-stitch op 15–20 PSI benadert qua stijfheid een instap-hardboard — met als voordeel dat hij in een tas past.' },
    ],
    related: [
      { label: 'Onze SUP-platforms', href: '/products' },
      { label: 'Opblaasbaar vs. hardboard', href: '/inflatable-vs-hardboard' },
      { label: 'OEM-productie', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Peddelgids voor beginners',
    intro: [
      'Alles wat je nodig hebt voor je eerste sessies op het water: oppompen, de eerste keer rechtop staan, de basispeddelslag en hoe je veilig blijft terwijl je vertrouwen opbouwt.',
    ],
    sections: [
      {
        title: 'Pomp tot de opgegeven druk, niet op gevoel',
        body: 'Pomp tot de voorgeschreven druk (meestal 15 PSI) met de manometer van je pomp. Een plank op 10 PSI lijkt prima op het gras, maar zakt flink door in het water. Controleer de druk op warme dagen — de zon warmt de lucht binnenin op en laat de druk stijgen.',
      },
      {
        title: 'De eerste stappen op de plank',
        body: 'Begin op het strand of bij een ondiepe instapplaats: eerst op je knieën, daarna rechtop, één been tegelijk, op de hartlijn. Houd je voeten op schouderbreedte, je knieën ontspannen en je blik op de horizon — je plank volgt je ogen.',
      },
      {
        title: 'De basispeddelslag',
        body: 'Reik de peddel ver naar voren, steek het blad volledig in het water en trek langs de plank terwijl je je romp meedraait. Wissel om de paar slagen van kant om recht vooruit te blijven; om te draaien zijn twee tot drie brede slagen aan één kant genoeg.',
      },
      {
        title: 'Oefen eerst met vallen',
        body: 'In het water vallen hoort bij het leerproces. Oefen het weer opklimmen in ondiep water: zwem naar het handvat in het midden, duw je benen naar het oppervlak en trek jezelf in één beweging terug op de plank.',
      },
    ],
    faqs: [
      { q: 'Hoe lang duurt het om SUP te leren?', a: 'De meeste mensen kunnen al in hun eerste sessie van een uur comfortabel peddelen op kalmpjes water. Wendbaarheid, varen in de wind en over afstand verbeteren in de loop van een paar sessies.' },
      { q: 'Moet ik fit zijn?', a: 'Nee — SUP is goed toegankelijk. Balans, core-kracht en uithoudingsvermogen ontwikkelen zich vanzelf door regelmatig te peddelen.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Opblaasbaar vs. hardboard',
    intro: [
      'Beide constructiefamilies winnen elk in andere scenario\'s. Dit is de eerlijke vergelijking voor recreatieve peddelaars, clubs en verhuurders.',
    ],
    sections: [
      {
        title: 'Draagbaarheid en opslag',
        body: 'Opblaasbare planken passen opgevouwen in een tas die in de kofferbak, de caravan of de huiskast past — en zijn de standaardkeuze voor op reis. Hardboards vragen dakdragers, opbergruimte en meer zorg.',
      },
      {
        title: 'Stijfheid en prestaties',
        body: 'Premium hardboards zijn stijver en reageren directer op hoog prestatieniveau. Bij recreatieve snelheid biedt een goed gebouwde opblaasbare drop-stitch op 15–20 PSI vergelijkbare prestaties — tegen een fractie van de opslagkosten.',
      },
      {
        title: 'Duurzaamheid',
        body: 'Opblaasbare PVC-planken verdragen krassen van steigers en stoten aan de oever waar een hardboard zou breken — een belangrijke reden waarom verhuurvloten en resorts voor opblaasbaar kiezen voor dagelijks gastgebruik.',
      },
      {
        title: 'Totale eigendomskosten',
        body: 'Opblaasbare planken kosten minder aan verzending, opslag en onderhoud en doorstaan een ruwere behandeling. Voor de meeste gebruikers en vloten is een opblaasbare plank over het geheel de beste prijs-kwaliteitverhouding.',
      },
    ],
    faqs: [
      { q: 'Welke is het beste voor beginners?', a: 'Opblaasbare planken — stabiel, vergevingsgezind, makkelijk op te bergen en duurzaam genoeg voor de krassen die beginners veroorzaken.' },
      { q: 'Kan een opblaasbare SUP net zo snel zijn als een hardboard?', a: 'Bij recreatieve snelheid is het verschil minimaal. Hardboards winnen pas duidelijk bij wedstrijden en in high-performance scenario\'s.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Veiligheidstips op het water',
    intro: [
      'Een veilige sessie is een leuke sessie. Deze basisregels gelden evenzeer voor meren, rivieren en kustpeddelen.',
    ],
    sections: [
      {
        title: 'Controleer de wind en de weersverwachting',
        body: 'Landwind is de klassieke SUP-valkuil: hij drijft je sneller van de oever af dan je kunt terugpeddelen. Controleer de weersverwachting en blijf bij twijfel in beschut water.',
      },
      {
        title: 'Gebruik altijd de leash',
        body: 'Een spiraalleash houdt je plank binnen handbereik als je eraf valt — de plank is je drijfmiddel. Kies een leash die past bij de omstandigheden: spiraal voor kalmpjes water, recht voor surfen.',
      },
      {
        title: 'Drijfmiddel en persoonlijke veiligheid',
        body: 'Draag een drijfmiddel wanneer de omstandigheden of de regels dat vereisen. Neem een fluitje mee, laat iemand je route en verwachte terugkomsttijd weten en overweeg een mobiele telefoon in een waterdichte hoes.',
      },
      {
        title: 'Ken je grenzen',
        body: 'Bouw ervaring op in kalmpjes water voordat je wind of stroming aangaat. Respecteer koud water — het kost je snel kracht. En peddel nooit alleen in afgelegen gebieden of open water zonder plan.',
      },
    ],
    faqs: [
      { q: 'Moet ik op een SUP een reddingsvest dragen?', a: 'De vereisten verschillen per land en per vaarwater. Zelfs waar het optioneel is, vormen leash plus drijfmiddel de verantwoorde basis, en kinderen dragen altijd een goed passend reddingsvest.' },
      { q: 'Is het veilig om op een meer te suppen?', a: 'Ja — rustige meren zijn ideaal om te leren. Controleer de windrichting, blijf zichtbaar voor het bootverkeer en vermijd drukke vaarroutes.' },
    ],
    related: [
      { label: 'Veiligheidsuitrusting op onze platforms', href: '/products' },
      { label: 'Kwaliteitscontrole in de productie', href: '/quality' },
      { label: 'Kies je eerste plank', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Zo kies je een OEM-fabriek voor op maat gemaakte SUPs',
    intro: [
      'Het kopen van opblaasbare paddleboards onder je eigen merk draait om één beslissing: aan welke fabriek vertrouw je je eerste partij toe? Zo beoordeel je een fabrikant van op maat gemaakte SUPs voordat je een bestelling (PO) plaatst.',
    ],
    sections: [
      {
        title: 'Begin met een proefbestelling, niet met een discussie over MOQ',
        body: 'Een fabriek die alleen over minimumhoeveelheden praat, verraadt een verkoopkantoor, geen echte onderneming. Echte fabrieken werken met gefaseerde minima — co-branding vanaf 5–10 stuks, proefpartijen van 20–50 stuks, standaard productievolumes van 90–100+ per rol van 150 m en projecten met een volledig eigen mal op volumeschaal. Begin met een kleine partij: test de communicatie, de discipline rond specificaties en de kwaliteit van de monsters zonder je hele lancering op het spel te zetten.',
      },
      {
        title: 'Controleer wat echt intern gebeurt',
        body: 'De productie van een drop-stitch SUP omvat vier kernfasen: het lamineren van het materiaal, lassen, printen en de eindmontage. Een echte fabriek voert alles uit onder één dak en laat je de afdeling bezoeken. Als de verkoper je geen productielijn kan laten zien, koop je waarschijnlijk via een tussenhandelaar zonder controle over kwaliteit of levertijden.',
      },
      {
        title: 'Monsters moeten overeenkomen met de serieproductie',
        body: 'Een met de hand afgewerkt monster is makkelijk; een consistente serieproductie is moeilijk. Vraag hoe de fabriek de herhaalbaarheid bewaakt: protocollen voor materiaalpartijen, lasparameters en een QC-checklist die op elke individuele plank wordt toegepast — niet alleen op degene die jij goedkeurt.',
      },
      {
        title: 'Ken je kosten vóór de PO',
        body: 'Vraag het volledige kostenoverzicht op schrift: eenheidsprijs per hoeveelheid, tooling- of matrijskosten als je een nieuwe vorm wilt, voorbereiding van het artwork en druk, en de verpakking.',
      },
      {
        title: 'Vraag om een onafhankelijke inspectie',
        body: 'Betrouwbare SUP-OEM-fabrieken verwelkomen inspecties vóór verzending — veel merken plannen voor elke container een onafhankelijke QC-controle. Bevestig dat de fabriek monster- en productie-inspecties kan regelen en dat afgekeurde exemplaren (bijvoorbeeld planken die meer dan 5% druk verliezen) uit de partij worden gehaald.',
      },
      {
        title: 'Levertijden die kloppen',
        body: 'Reken voor opblaasbare SUPs op monsters binnen 7–12 dagen en de serieproductie binnen 25–35 dagen na bevestigde PO en aanbetaling, plus de toolingtijd wanneer je een nieuwe mal bestelt. Een fabriek die veel kortere levertijden belooft dan alle anderen, citeert uit een catalogus, niet uit een planning.',
      },
    ],
    faqs: [
      { q: 'Wat is de minimale bestelhoeveelheid voor op maat gemaakte SUP-planken?', a: 'Gefaseerde minima zijn de norm: 1–2 stuks voor monsters, 5–10 stuks voor co-branding, 20–50 stuks voor een proefpartij en 90–100+ stuks per rol van 150 m voor standaard volumes; projecten met een volledig eigen mal vallen onder volumeschalen.' },
      { q: 'Kan ik een monster zien vóór de serieproductie?', a: 'Ja — monsters zijn binnen 7–12 dagen klaar. De meeste fabrieken verrekenen de monster- en matrijskosten met je eerste productiebestelling, nadat deze is bevestigd.' },
      { q: 'Hoe controleer ik of een SUP-fabriek echt is?', a: 'Vraag om een live-videobezoek aan de productieafdeling, controleer het adres van een operationele fabriek in Qingdao of een ander industrieel centrum en vraag om documentatie van eerdere exportbestellingen. Proefbestellingen zijn het definitieve bewijs.' },
      { q: 'Wat moet een offerte van een SUP-fabriek bevatten?', a: 'Eenheidsprijs per plank, tooling- of matrijskosten, voorbereiding van het artwork, verpakking, voorwaarden rond QC en inspectie en de betalingsvoorwaarden.' },
    ],
    related: [
      { label: 'Onze OEM/ODM-productie', href: '/oem-manufacturing' },
      { label: 'Het productontwikkelingsproces van SUP', href: '/product-development' },
      { label: 'Capaciteit en fabriek', href: '/factory' },
      { label: 'Hoe wij kwaliteit bewaken — 7 inspectiepoorten', href: '/quality' },
      { label: 'Handleiding MOQ en flexibele branding (PDF)', href: '/oem-moq-guide' },
      { label: 'Vertrouwen en garantie van de fabriek', href: '/oem-trust-assurance' },
      { label: 'Start jouw project voor een op maat gemaakte SUP', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Eigen-merk SUP: wat je echt van een fabriek krijgt',
    intro: [
      'Private label is de snelste manier om een SUP-merk te lanceren: je logo op een bewezen platform, zonder de kosten en risico\'s van het ontwerpen van een plank vanaf nul. Dit is wat samenwerken met een fabrikant van op maat gemaakte SUPs echt inhoudt.',
    ],
    sections: [
      {
        title: 'Private label betekent bewezen platforms',
        body: 'Je vertrekt van platforms die de fabriek al bouwt en test — allround, touring, yoga, race en meer. De fabriek personaliseert branding, graphics en afwerking, met lage kosten en korte levertijden. De minima zijn gefaseerd: co-branding vanaf 5–10 stuks, proefpartijen van 20–50 stuks en 90–100+ stuks per rol van 150 m voor het standaard private-label-volume.',
      },
      {
        title: 'Branding gaat verder dan het logo',
        body: 'Private label omvat het printen van je logo (digitaal of zeefdruk), gepersonaliseerde kleurstellingen, op maat gesneden EVA-deckpads met je logo, branding van accessoires (peddel, pomp, leash), het design van de verpakkingsdoos en zelfs displays voor het verkooppunt. Stuur je artwork op en de fabriek maakt vóór de productie een visueel bewijs.',
      },
      {
        title: 'Wat de fabriek voor jou regelt',
        body: 'Een full-service SUP-fabriek regelt de voorbereiding van het artwork, de inkoop van materialen, de productie van monsters, de montage-QC-checklist met 100 punten, de druktests en de exportdocumentatie (factuur, paklijst, oorsprongscertificaat). Jij controleert de proeven en keurt het monster goed — de fabriek doet al het andere.',
      },
      {
        title: 'Wat van jou is: merk, markt, klant',
        body: 'Bij een private-label-overeenkomst bouwt de fabriek de planken en is het merk van jou. Betrouwbare fabrikanten verkopen de planken niet onder eigen naam in jouw markt en geven jouw op maat gemaakte design ook niet door aan anderen. Vraag bij je offerte om marktexclusiviteit.',
      },
      {
        title: 'Kosten: monster, mal, voorbereiding van het artwork',
        body: 'Reken op drie soorten kosten: monsterkosten (7–12 dagen productietijd), toolingkosten wanneer een nieuwe mal nodig is (minimaal op volumeschalen) en de voorbereiding van het artwork voor de druk. De meeste fabrieken verrekenen de monster- en matrijskosten met je eerste productiebestelling.',
      },
      {
        title: 'Van PO tot afgewerkte partij',
        body: 'Een typisch private-label-traject: een aanbetaling van 30% start de productie, de serieproductie is klaar binnen 25–35 dagen na bevestigde PO en aanbetaling en het saldo wordt betaald tegen de goedgekeurde partij. Neem de volledige partij op in je eerste bestelling.',
      },
    ],
    faqs: [
      { q: 'Wat is de minimale bestelhoeveelheid voor eigen-merk SUP-planken?', a: 'Co-branding begint bij 5–10 stuks, proefpartijen bij 20–50 stuks en het standaard private-label-volume bij 90–100+ stuks per rol van 150 m; projecten met een volledig eigen mal vallen onder volumeschalen.' },
      { q: 'Kan ik mijn logo en artwork opsturen?', a: 'Ja — stuur je logo en artwork op; de fabriek maakt vóór de productie een visueel bewijs, zodat je kleuren, plaatsing en afwerking kunt goedkeuren.' },
      { q: 'Is mijn op maat gemaakte SUP-design exclusief voor mijn merk?', a: 'Ja, onder de standaardvoorwaarden van private label. Vraag om een exclusiviteitsclausule in je inkoopcontract; fabrieken zoals de onze verkopen jouw design niet door met jouw merk.' },
      { q: 'Hoe lang duurt een eigen-merk SUP-bestelling?', a: 'Monsters worden binnen 7–12 dagen verzonden; de serieproductie is klaar binnen 25–35 dagen na bevestigde PO en aanbetaling. Reken op 8–12 weken voor de eerste volledige partij.' },
    ],
    related: [
      { label: 'Eigen-merk SUP-oplossingen', href: '/solutions/private-label-sup' },
      { label: 'Bewezen platforms', href: '/products/all-around' },
      { label: 'OEM/ODM-productie', href: '/oem-manufacturing' },
      { label: 'Start jouw project voor een op maat gemaakte SUP', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP-vloten kopen voor verhuur, resorts en clubs',
    intro: [
      'Wie vloten koopt, heeft andere antwoorden nodig dan eindgebruikers: duurzaamheid per sessie, gestandaardiseerde reserveonderdelen, hoeveelheden op volumeschalen en een leverancier die seizoen na seizoen levert. Dit plan je vóórdat je je eerste vloot bestelt.',
    ],
    sections: [
      {
        title: 'Standaardiseer op één of twee specificaties',
        body: 'De vlootbusiness draait om standaardisatie: één plankmaat (meestal 10\'6"–11\'0" × 32") voor het grootste deel van je gasten, een robuuste uitvoering en een set reserveonderdelen. Dat vereenvoudigt reparaties, personeelstraining, opslag en nabestellingen. Weersta de verleiding om tien verschillende modellen te kopen.',
      },
      {
        title: 'Planken voor intensief gebruik zijn een ander product',
        body: 'Een verhuurplank doorstaat tientallen sessies per seizoen. Specificeer dikkere PVC-lagen, verstevigde randbanden en stevigere accessoires dan bij retailplanken. Vraag de fabriek hoe de vlootspecificatie verschilt van de consumentenversie — echte fabrieken hebben beide.',
      },
      {
        title: 'Stem de aantallen af op de vraag',
        body: 'Bereken de omvang van je vloot op basis van de dagelijkse omlooptijd en de lengte van het seizoen: 20–30 planken zijn voldoende voor een klein verkooppunt, 100+ voor een druk bezocht resort of club. Vraag de fabriek om een aanbeveling voor het aantal stuks die past bij jouw vraagmodel.',
      },
      {
        title: 'Bestel reserveonderdelen mee met de vloot',
        body: 'Bestel reserveventielen, reparatiesets, pompen, leashes en peddels mee in dezelfde PO — ze kosten nu weinig per stuk en zijn midden in het seizoen moeilijk te vinden. Vraag de fabriek om een aanbevolen voorraad onderdelen (meestal 5–10% van de vlootomvang voor verbruiksartikelen).',
      },
      {
        title: 'Bestel vóór het seizoen, niet er middenin',
        body: 'De productie duurt 25–35 dagen na bevestigde PO en aanbetaling. Om de planken in het voorjaar op het strand te hebben, bevestig je de bestellingen aan het einde van de herfst, zodat de productie vóór het seizoen aankomt.',
      },
      {
        title: 'Bemark je vloot voor de restwaarde',
        body: 'Vlootplanken kunnen je logo, een nummeringssysteem voor de verhuur en een kleurcode per maat dragen. Zeefdruklabels op series van 200+ stuks zijn goedkoop en een bemerkte vloot werkt ook als marketing op het water.',
      },
    ],
    faqs: [
      { q: 'Wat is de beste SUP voor een verhuurvloot?', a: 'Een allround-plank van 10\'6"–11\'0" × 32" met verstevigde constructie is de industriestandaard — stabiel voor beginners, duurzaam voor dagelijks gebruik en makkelijk te onderhouden.' },
      { q: 'Hoeveel planken heeft een verhuurbedrijf nodig?', a: 'Reken op 20–30 planken voor een klein verkooppunt, op te schalen met de omlooptijd: 100+ stuks voor druk bezochte resorts en clubs. De reserveonderdelen moeten 5–10% van de vlootomvang bedragen.' },
      { q: 'Mogen de vlootplanken ons logo dragen?', a: 'Ja — zeefdruklabels, verhuurnummers en decks met kleurcodes zijn standaard personalisaties, die bijzonder voordelig worden vanaf 200 stuks.' },
      { q: 'Hoe lang duurt een vlootbestelling?', a: 'Monsters binnen 7–12 dagen, productie binnen 25–35 dagen na bevestigde PO en aanbetaling — bestel je vloot daarom ruim vóór het begin van het seizoen.' },
    ],
    related: [
      { label: 'Oplossingen voor resorts en clubs', href: '/solutions/resort-sup' },
      { label: 'Case study: verhuurvloot op meerdere locaties', href: '/projects/rental-fleet-multi-site' },
      { label: 'Platforms voor vloten', href: '/products/all-around' },
      { label: 'Praat met een projectspecialist', href: '/contact' },
    ],
  },
]

/** Swedish variants of the guides (same slugs, translated copy). */
export const GUIDES_SV: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Så väljer du din SUP',
    intro: [
      'Ditt val av första uppblåsbara SUP handlar om brädans storlek, bredd, konstruktion och vad som ingår i paketet. Här är vad som spelar roll, i klartext.',
    ],
    sections: [
      {
        title: 'Längd och volym',
        body: 'Längre brädor (11–12 ft) glider längre per paddeltag och håller kursen bättre — idealiska för turer och långdistanspaddling. Kortare brädor svänger lättare. För de flesta förare är en allroundbräda på 10\'6"–11\'0" den bästa balansen.',
      },
      {
        title: 'Bredd och stabilitet',
        body: 'Bredden bestämmer stabiliteten mer än något annat. Ett 32-tums däck är förlåtande för nybörjare och stabilt nog för yoga; 30-tums brädor passar lättare eller mer erfarna paddlare som vill ha fart och smidighet.',
      },
      {
        title: 'Konstruktionskvalitet',
        body: 'Titta efter en drop-stitch-kärna i militärklassad PVC med ett nominellt tryck på minst 15 PSI, dubbelskiktad PVC-laminering och förstärkta railband. Det avgör hur styv brädan känns och hur länge den håller vid daglig användning.',
      },
      {
        title: 'Vad som bör ingå i paketet',
        body: 'Ett komplett paket sparar pengar och besvär: bräda, justerbar 3-delad paddel, dubbelverkande pump med manometer, spiralformad leash, fena/fenor, resebackpack och reparationssats.',
      },
    ],
    faqs: [
      { q: 'Vilken storlek på SUP-bräda behöver jag?', a: 'De flesta nybörjare väljer en allroundbräda på ungefär 11\'0" × 32" × 6" — stabil, mångsidig och lätt att transportera. Tyngre förare eller de som paddlar längre sträckor bör välja en storlek upp.' },
      { q: 'Är en uppblåsbar SUP lika styv som en hård bräda?', a: 'En modern uppblåsbar drop-stitch-bräda på 15–20 PSI närmar sig en hård nybörjarbräda i styvhet — med fördelen att den får plats i en ryggsäck.' },
    ],
    related: [
      { label: 'Utforska våra SUP-plattformar', href: '/products' },
      { label: 'Uppblåsbar vs. hård bräda', href: '/inflatable-vs-hardboard' },
      { label: 'OEM-tillverkning', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Paddelguide för nybörjare',
    intro: [
      'Allt du behöver för dina första pass på vattnet: uppblåsning, första gången i stående, grundpaddeltaget och hur du håller dig trygg medan du bygger upp vana.',
    ],
    sections: [
      {
        title: 'Pumpa till angivet tryck, inte på känn',
        body: 'Pumpa till det angivna trycket (vanligtvis 15 PSI) med pumpens manometer. En bräda på 10 PSI känns bra på gräset men viker sig rejält på vattnet. Kontrollera trycket på varma dagar — solen värmer luften inuti och trycket stiger.',
      },
      {
        title: 'Första stegen på brädan',
        body: 'Lägg i från stranden eller vid ett grunt insteg: knästå först, ställ dig sedan upp en fot i taget över mittlinjen. Håll fötterna axelbrett, knäna mjuka och blicken mot horisonten — brädan följer din blick.',
      },
      {
        title: 'Grundpaddeltaget',
        body: 'Sträck dig framåt med paddeln, fäll ner bladet helt och dra det längs brädans sida samtidigt som du roterar bålen. Växla sida med några tag mellanrum för att paddla rakt; några breda tag på ena sidan svänger brädan.',
      },
      {
        title: 'Öva på att ramla i först',
        body: 'Att ramla i är en del av inlärningen. Öva på att komma upp igen på grunt vatten: simma till handtaget i mitten, sparka benen mot ytan och dra dig upp på brädan i en enda rörelse.',
      },
    ],
    faqs: [
      { q: 'Hur lång tid tar det att lära sig SUP?', a: 'De flesta kan paddla bekvämt på lugnt vatten redan under sitt första pass på en timme. Säkerhet i svängar, vind och distans byggs upp över några pass.' },
      { q: 'Behöver jag vara vältränad?', a: 'Nej — SUP är mycket tillgängligt. Balans, bålstyrka och flås byggs naturligt av regelbunden paddling.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Uppblåsbar vs. hård bräda',
    intro: [
      'De två konstruktionsfamiljerna vinner i olika scenarier. Här är den ärliga jämförelsen för fritidspaddlare, klubbar och uthyrningsverksamheter.',
    ],
    sections: [
      {
        title: 'Bärbarhet och förvaring',
        body: 'Uppblåsbara brädor viks ihop till en ryggsäck som får plats i bilbagaget, husvagnen eller garderoben — och är standardvalet för resor. Hårda brädor kräver takräcken, förvaringsutrymme och varsammare hantering.',
      },
      {
        title: 'Styvhet och prestanda',
        body: 'Premium-hårda brädor är styvare och svarar bättre på hög prestandanivå. Vid fritidstempo presterar en välbyggd uppblåsbar drop-stitch-bräda på 15–20 PSI jämförbart — för en bråkdel av förvaringskostnaden.',
      },
      {
        title: 'Hållbarhet',
        body: 'Uppblåsbara PVC-brädor tål skrap mot bryggor och stötar mot stranden som skulle knäcka ett hårt skal — en viktig anledning till att uthyrningsflottor och resorter väljer uppblåsbart för daglig gästanvändning.',
      },
      {
        title: 'Total ägandekostnad',
        body: 'Uppblåsbara brädor kostar mindre att frakta, förvara och underhålla, och klarar rufsigare hantering. För de flesta användare och flottor är en uppblåsbar bräda det bättre helhetspaketet.',
      },
    ],
    faqs: [
      { q: 'Vilken är bäst för nybörjare?', a: 'Uppblåsbara brädor — stabila, förlåtande, lätta att förvara och hållbara nog för de repor nybörjare orsakar.' },
      { q: 'Kan en uppblåsbar SUP vara lika snabb som en hård bräda?', a: 'Vid fritidstempo är skillnaden liten. Hårda brädor vinner bara tydligt i tävling och högprestandascenarier.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Säkerhetstips på vattnet',
    intro: [
      'En säker session är en rolig session. Dessa grunder gäller lika för sjöar, floder och kustpaddling.',
    ],
    sections: [
      {
        title: 'Kolla vind och väderprognos',
        body: 'Landvind är den klassiska SUP-fällan: den för dig bort från stranden snabbare än du kan paddla tillbaka. Kolla prognosen och håll dig, vid tveksamhet, i skyddat vatten.',
      },
      {
        title: 'Ha alltid leash på',
        body: 'En spiralformad leash håller brädan inom räckhåll om du ramlar i — brädan är din flytutrustning. Välj en leash efter förhållandena: spiral för lugnt vatten, rak för surf.',
      },
      {
        title: 'Flytväst och personlig säkerhet',
        body: 'Använd en flythjälpsanordning när omständigheterna kräver det, eller när reglerna kräver det. Ha med dig en visselpipa, berätta för någon om din rutt och beräknade återkomsttid, och överväg en telefon i vattentätt fodral.',
      },
      {
        title: 'Känn dina gränser',
        body: 'Skaffa erfarenhet på lugnt vatten innan du ger dig på vind eller ström. Respektera kallt vatten — det tär snabbt på krafterna. Och paddla aldrig ensam på avlägsna platser eller i öppet vatten utan en plan.',
      },
    ],
    faqs: [
      { q: 'Behöver jag en flytväst på en SUP?', a: 'Reglerna varierar mellan länder och vattenområden. Även där det är frivilligt är leash plus flythjälpsanordning den ansvarsfulla grunden, och barn ska alltid ha en rätt passande flytväst.' },
      { q: 'Är det säkert att paddla SUP på en sjö?', a: 'Ja — lugna sjöar är idealiska för inlärning. Kolla vindriktningen, håll dig synlig för båttrafiken och undvik hårt trafikerade farleder.' },
    ],
    related: [
      { label: 'Säkerhetsutrustning på våra plattformar', href: '/products' },
      { label: 'Kvalitetskontroll i produktionen', href: '/quality' },
      { label: 'Välj din första bräda', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Så väljer du en OEM-fabrik för skräddarsydda SUPar',
    intro: [
      'Att köpa uppblåsbara paddleboards under eget varumärke handlar om ett beslut: vilken fabrik du litar på med din första batch. Så här utvärderar du en tillverkare av skräddarsydda SUPar innan du lägger en beställning (PO).',
    ],
    sections: [
      {
        title: 'Börja med en provbeställning, inte en MOQ-diskussion',
        body: 'En fabrik som bara pratar om minimikvantiteter är tecknet på ett handelskontor, inte en äkta tillverkare. Riktiga tillverkare erbjuder stegvisa minimum — co-branding från 5–10 enheter, pilotpartier från 20–50 enheter, standardproduktion från 90–100+ per rulle på 150 m och projekt med helt egen form på volymnivån. Beställ en liten batch först: den testar kommunikation, specdisciplin och provkvalitet utan att sätta hela lanseringen på spel.',
      },
      {
        title: 'Kolla vad som faktiskt sker internt',
        body: 'Produktionen av en drop-stitch-SUP omfattar fyra kärnsteg: materiallaminering, svetsning, tryck och montering. En äkta fabrik gör allt under samma tak och låter dig granska lokalerna. Om säljaren inte kan visa en produktionslinje köper du troligen genom en mellanhand utan kontroll över kvalitet eller ledtider.',
      },
      {
        title: 'Prov måste matcha serieproduktionen',
        body: 'Ett handfärdigt prov är lätt; en konsekvent serieproduktion är svår. Fråga hur fabriken säkrar repeterbarheten: journaler för materialpartier, svetsparametrar och en QC-checklista som tillämpas på varje enskild bräda — inte bara den du godkänner.',
      },
      {
        title: 'Känn dina kostnader innan PO',
        body: 'Få hela kostnadsbilden skriftligen: enhetspris per kvantitet, verktygs- eller formkostnader om du vill ha en ny form, artwork- och tryckuppsättning samt förpackning.',
      },
      {
        title: 'Begär inspektion av tredje part',
        body: 'Seriösa OEM-SUP-fabriker välkomnar inspektioner före leverans — många varumärken bokar ett oberoende QC-besök per container. Bekräfta att fabriken kan ordna inspektioner av prov- och produktionsserier, och att avvisade enheter (till exempel brädor som tappar mer än 5 % tryck) tas bort från partiet.',
      },
      {
        title: 'Ledtider som håller',
        body: 'För uppblåsbara SUPar: räkna med prov inom 7–12 dagar och serieproduktion inom 25–35 dagar efter bekräftad PO och handpenning, plus verktygstid om du beställer en ny form. En fabrik som anger betydligt kortare tider än alla andra citerar från en broschyr, inte från en plan.',
      },
    ],
    faqs: [
      { q: 'Vilken är minimibeställningen för skräddarsydda SUP-brädor?', a: 'Stegvisa minimum är standard: 1–2 enheter för prov, 5–10 enheter för co-branding, 20–50 enheter för ett pilotparti och 90–100+ enheter per rulle på 150 m för standardvolym; projekt med helt egen form ligger på volymnivån.' },
      { q: 'Kan jag se ett prov före serieproduktionen?', a: 'Ja — prov är klara inom 7–12 dagar. De flesta fabriker kvittar prov- och formkostnader mot din första produktionsbeställning när den är bekräftad.' },
      { q: 'Hur verifierar jag att en SUP-fabrik är äkta?', a: 'Be om en live-videovisning av produktionslokalen, kontrollera fabrikens aktiva adress i Qingdao eller ett annat tillverkningscentrum och begär dokumentation av tidigare exportordrar. Provbeställningar är det slutgiltiga beviset.' },
      { q: 'Vad ska en offert från en SUP-fabrik innehålla?', a: 'Enhetspris per bräda, verktygs- eller formkostnader, artwork-uppsättning, förpackning, villkor för QC och inspektion samt betalningsvillkor.' },
    ],
    related: [
      { label: 'Vår OEM/ODM-tillverkning', href: '/oem-manufacturing' },
      { label: 'SUP-produktutvecklingsprocess', href: '/product-development' },
      { label: 'Fabrikskapacitet och anläggning', href: '/factory' },
      { label: 'Så kontrollerar vi kvalitet — 7 inspektionsgrindar', href: '/quality' },
      { label: 'Guide för MOQ och flexibel branding (PDF)', href: '/oem-moq-guide' },
      { label: 'Förtroende och fabriksgaranti', href: '/oem-trust-assurance' },
      { label: 'Starta ditt skräddarsydda SUP-projekt', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Privat etikett SUP: vad du faktiskt får från en fabrik',
    intro: [
      'Privat etikett är den snabbaste vägen att lansera ett SUP-märke: din logotyp på en beprövad plattform, utan kostnader och risk för att designa en bräda från grunden. Så här ser samarbetet med en tillverkare av skräddarsydda SUPar faktiskt ut.',
    ],
    sections: [
      {
        title: 'Privat etikett innebär beprövade plattformar',
        body: 'Du utgår från plattformar som fabriken redan bygger och testar — allround, touring, yoga, race och mer. Fabriken anpassar branding, grafik och utrustning, vilket håller kostnaderna nere och ledtiderna korta. Minimum är stegvisa: co-branding från 5–10 enheter, pilotpartier från 20–50 enheter och 90–100+ enheter per rulle på 150 m för standardvolym i privat etikett.',
      },
      {
        title: 'Branding går utöver logotypen',
        body: 'Privat etikett omfattar tryck av din logotyp (digital eller screentryck), anpassade färgscheman, EVA-däckpad skurna med din logotyp, branding av tillbehör (paddel, pump, leash), design av försäljningslåda och till och med butiksdisplays. Skicka ditt artwork och fabriken tar fram ett visuellt underlag före produktion.',
      },
      {
        title: 'Vad fabriken sköter åt dig',
        body: 'En full-service SUP-fabrik sköter artwork-uppsättning, materialinköp, provproduktion, en montage-QC-checklista med 100 punkter, trycktest och exportdokumentation (faktura, packlista, ursprungsintyg). Du granskar underlagen och godkänner provet — fabriken sköter allt annat.',
      },
      {
        title: 'Det du äger: varumärke, marknad, kund',
        body: 'I ett privat etikett-avtal bygger fabriken brädorna och du äger varumärket. Seriösa tillverkare säljer inte sina egna brädor på din marknad och delar heller inte din skräddarsydda design med andra. Fråga efter marknadsexklusivitet i din offert.',
      },
      {
        title: 'Kostnader: prov, form, artwork-uppsättning',
        body: 'Räkna med tre typer av avgifter: provavgifter (7–12 dagar), verktygskostnader när en ny form krävs (minimum på volymnivån) och artwork-uppsättning för tryck. De flesta fabriker kvittar prov- och formkostnader mot din första produktionsbeställning.',
      },
      {
        title: 'Från PO till färdig batch',
        body: 'Ett typiskt privat etikett-förlopp: en handpenning på 30 % startar produktionen, serieproduktionen är klar inom 25–35 dagar efter bekräftad PO och handpenning, och saldot regleras mot den godkända batchen. Räkna med hela partiet redan i din första beställning.',
      },
    ],
    faqs: [
      { q: 'Vilken är minimibeställningen för SUP-brädor i privat etikett?', a: 'Co-branding börjar vid 5–10 enheter, pilotpartier vid 20–50 enheter och standardvolym i privat etikett vid 90–100+ enheter per rulle på 150 m; projekt med helt egen form ligger på volymnivån.' },
      { q: 'Kan jag skicka min egen logotyp och mitt artwork?', a: 'Ja — skicka din logotyp och ditt artwork; fabriken tar fram ett visuellt underlag före produktion så att du godkänner färger, placering och ytbehandling.' },
      { q: 'Är min skräddarsydda SUP-design exklusiv för mitt varumärke?', a: 'Ja, enligt standardvillkoren för privat etikett. Begär en exklusivitetsklausul i ditt köpeavtal; fabriker som vår säljer inte vidare din design med ditt varumärke.' },
      { q: 'Hur lång tid tar en privat etikett-beställning?', a: 'Prov skickas inom 7–12 dagar; serieproduktionen är klar inom 25–35 dagar efter bekräftad PO och handpenning. Räkna med 8–12 veckor för det första fulla partiet.' },
    ],
    related: [
      { label: 'Lösningar för privat etikett', href: '/solutions/private-label-sup' },
      { label: 'Beprövade plattformar', href: '/products/all-around' },
      { label: 'OEM/ODM-tillverkning', href: '/oem-manufacturing' },
      { label: 'Starta ditt skräddarsydda SUP-projekt', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Att köpa SUP-flottor för uthyrning, resorter och klubbar',
    intro: [
      'Flottköpare behöver andra svar än slutkunder: hållbarhet per pass, standardiserade reservdelar, kvantiteter på volymnivå och en leverantör som levererar säsong efter säsong. Så här planerar du innan du beställer din första flotta.',
    ],
    sections: [
      {
        title: 'Standardisera på en eller två specifikationer',
        body: 'Flottverksamhet bygger på standardisering: en brädstorlek (vanligtvis 10\'6"–11\'0" × 32") för de flesta gäster, ett tåligt paket och en reservdelsats. Det förenklar reparationer, personalutbildning, förvaring och återbeställningar. Motstå frestelsen att köpa tio olika modeller.',
      },
      {
        title: 'Högt belastade brädor är en annan produkt',
        body: 'En uthyrningsbräda tål dussintals pass per säsong. Specificera tjockare PVC-lager, förstärkta railband och kraftigare tillbehör än för konsumentversionen. Fråga fabriken hur flottspecifikationen skiljer sig från konsumentversionen — äkta anläggningar har båda.',
      },
      {
        title: 'Anpassa kvantiteterna till efterfrågan',
        body: 'Beräkna flottstorleken mot daglig rotation och säsongslängd: 20–30 brädor räcker för en liten verksamhet, 100+ för en välbesökt resort eller klubb. Be fabriken om kvantitetsrekommendationer som matchar ditt efterfrågemönster.',
      },
      {
        title: 'Beställ reservdelar tillsammans med flottan',
        body: 'Beställ reservventiler, reparationssatser, pumpar, leashes och paddlar i samma PO — de kostar lite per enhet nu och är svåra att få tag på mitt under säsongen. Be fabriken om en rekommenderad reservdelsandel (vanligtvis 5–10 % av flottstorleken för förbrukningsartiklar).',
      },
      {
        title: 'Beställ inför säsongen, inte under',
        body: 'Produktionen tar 25–35 dagar efter bekräftad PO och handpenning. För att ha brädor på stranden i vår, bekräfta beställningarna sent på hösten så att produktionen landar före säsongen.',
      },
      {
        title: 'Branda flottan för andrahandsvärde',
        body: 'Flottbrädor kan bära din logotyp, ett numreringssystem för uthyrningen och färgkodning per storlek. Screentryckta logotyper på serier om 200+ enheter är kostnadseffektiva, och en brandad flotta fungerar även som marknadsföring på vattnet.',
      },
    ],
    faqs: [
      { q: 'Vilken är den bästa SUP-brädan för en uthyrningsflotta?', a: 'En allroundbräda på 10\'6"–11\'0" × 32" med förstärkt konstruktion är industristandarden — stabil för nybörjare, hållbar för dagligt bruk och lätt att sköta.' },
      { q: 'Hur många brädor behöver en uthyrningsverksamhet?', a: 'Räkna med 20–30 brädor för en liten verksamhet, skalat efter rotation: 100+ enheter för välbesökta resorter och klubbar. Reservdelar bör vara 5–10 % av flottstorleken.' },
      { q: 'Kan flottbrädorna bära vår logotyp?', a: 'Ja — screentryckta logotyper, uthyrningsnummer och färgkodade däck är standardanpassningar, särskilt kostnadseffektiva från 200 enheter.' },
      { q: 'Hur lång tid tar en flottbeställning?', a: 'Prov inom 7–12 dagar, produktion inom 25–35 dagar efter bekräftad PO och handpenning — beställ därför flottan i god tid före säsongsstarten.' },
    ],
    related: [
      { label: 'Lösningar för resorter och klubbar', href: '/solutions/resort-sup' },
      { label: 'Fallstudie: uthyrningsflotta på flera platser', href: '/projects/rental-fleet-multi-site' },
      { label: 'Plattformar för flottor', href: '/products/all-around' },
      { label: 'Prata med en projektspecialist', href: '/contact' },
    ],
  },
]

export const GUIDES_NO: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Hvordan velge din SUP',
    intro: [
      'Valget av din første oppblåsbare SUP handler om brettets størrelse, bredde, konstruksjon og hva som følger med i esken. Her er det som betyr noe, i klartekst.',
    ],
    sections: [
      {
        title: 'Lengde og volum',
        body: 'Lengre brett (11–12 ft) glir lengre per padletak og holder kursen bedre — ideelle for turer og langdistanspadling. Kortere brett svinger lettere. For de fleste padlere er et allroundbrett på 10\'6"–11\'0" den beste balansen.',
      },
      {
        title: 'Bredde og stabilitet',
        body: 'Bredden avgjør stabiliteten mer enn noe annet. Et 32-tommers dek er tilgivende for nybegynnere og stabilt nok til yoga; 30-tommers brett passer lettere eller mer erfarne padlere som vil ha fart og smidighet.',
      },
      {
        title: 'Konstruksjonskvalitet',
        body: 'Se etter en drop-stitch-kjerne i PVC av militærkvalitet med et nominelt trykk på minst 15 PSI, tosidig PVC-laminering og forsterkede railbånd. Det avgjør hvor stivt brettet føles og hvor lenge det holder ved daglig bruk.',
      },
      {
        title: 'Hva som bør være med i pakken',
        body: 'En komplett pakke sparer penger og boks: brett, justerbar 3-delt paddle, dobbelvirkende pumpe med manometer, spiralformet leash, finne/finner, reiseveske og reparasjonssett.',
      },
    ],
    faqs: [
      { q: 'Hvilken størrelse på SUP-brett trenger jeg?', a: 'De fleste nybegynnere velger et allroundbrett på rundt 11\'0" × 32" × 6" — stabilt, allsidig og lett å transportere. Tyngre padlere eller dem som padler lengre distanser bør velge en størrelse opp.' },
      { q: 'Er en oppblåsbar SUP like stiv som et hardt brett?', a: 'En moderne oppblåsbar drop-stitch på 15–20 PSI er nesten like stiv som et hardt nybegynnerbrett — med fordelen at den får plass i en ryggsekk.' },
    ],
    related: [
      { label: 'Utforsk våre SUP-plattformer', href: '/products' },
      { label: 'Oppblåsbar vs. hardt brett', href: '/inflatable-vs-hardboard' },
      { label: 'OEM-produksjon', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Padleguide for nybegynnere',
    intro: [
      'Alt du trenger for de første turene på vannet: oppblåsing, din første stående tur, grunnslaget i padling og hvordan du holder deg trygg mens du bygger opp ferdigheter.',
    ],
    sections: [
      {
        title: 'Pump til angitt trykk, ikke på følelse',
        body: 'Pump til angitt trykk (vanligvis 15 PSI) ved hjelp av pumpens manometer. Et brett på 10 PSI føles bra på gresset men bøyer seg kraftig på vannet. Kontroller trykket på varme dager — solen varmer luften inni, og trykket stiger.',
      },
      {
        title: 'De første stegene på brettet',
        body: 'Legg ut fra stranden eller ved et grunt inngang: knærstå først, og reis deg så én fot i gang på tvers av midtlinjen. Hold føttene skulderbrede, knærne myke og blikket mot horisonten — brettet følger blikket ditt.',
      },
      {
        title: 'Grunntaket i padling',
        body: 'Stikk deg fremover med padlen, senk bladet helt ned og dra det langs brettets side mens du roterer overkroppen. Bytt side etter noen tak for å padle rett; noen brede tak på én side svinger brettet.',
      },
      {
        title: 'Øv på å falle i først',
        body: 'Å falle i er en del av læringen. Øv på å komme opp igjen på grunt vann: svøm til håndtaket midt på brettet, spark bena mot overflaten og dra deg opp i én bevegelse.',
      },
    ],
    faqs: [
      { q: 'Hvor lang tid tar det å lære SUP?', a: 'De fleste kan padle behagelig på rolig vann allerede på den første turen, etter en time. Trygghet i svinger, vind og distanse bygges opp over noen turer.' },
      { q: 'Må jeg være i god form?', a: 'Nei — SUP er svært tilgjengelig. Balanse, styrke i kroppssjakten og pust bygges naturlig opp av regelmessig padling.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Oppblåsbar vs. hardt brett',
    intro: [
      'De to konstruksjonsfamiliene vinner i ulike scenarier. Her er den ærlige sammenligningen for fritidspadlere, klubber og utleievirksomheter.',
    ],
    sections: [
      {
        title: 'Bærbarhet og oppbevaring',
        body: 'Oppblåsbare brett folder sammen til en ryggsekk som får plass i bagasjen, campingvogna eller garderoben — og er standardvalet for reiser. Harde brett krever takstativ, lagerplass og mer varsom håndtering.',
      },
      {
        title: 'Stivhet og ytelse',
        body: 'Premium-harde brett er stivere og reagerer bedre på høy ytelse. I fritidstempo presterer en godt bygd oppblåsbar drop-stitch på 15–20 PSI sammenlignbart — til en brøkdel av lagringskostnaden.',
      },
      {
        title: 'Holdbarhet',
        body: 'Oppblåsbare PVC-brett tåler skrap mot brygger og støt mot stranden som ville knekket et hardt skall — en viktig grunn til at utleieflåter og resorts velger oppblåsbart til daglig gjesteutleie.',
      },
      {
        title: 'Totale eierskapskostnader',
        body: 'Oppblåsbare brett koster mindre å frakte, lagre og vedlikeholde, og tåler mer slitasje. For de fleste brukere og flåter er et oppblåsbart brett det bedre totalpakket.',
      },
    ],
    faqs: [
      { q: 'Hvilken er best for nybegynnere?', a: 'Oppblåsbare brett — stabile, tilgivende, enkle å lagre og holdbare nok for skadene nybegynnere påfører.' },
      { q: 'Kan en oppblåsbar SUP være like rask som et hardt brett?', a: 'I fritidstempo er forskjellen liten. Harde brett vinner bare tydelig i konkurranse og høyytelsesscenarier.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Sikkerhetstips på vannet',
    intro: [
      'En trygg tur er en morsom tur. Disse grunnpillene gjelder like godt for innsjøer, elver og kystpadling.',
    ],
    sections: [
      {
        title: 'Sjekk vind og værvarsel',
        body: 'Landvind er den klassiske SUP-fellen: den frakter deg raskere bort fra stranden enn du kan padle tilbake. Sjekk varselet, og hold deg i beskyttet vann når du er i tvil.',
      },
      {
        title: 'Bruk alltid leash',
        body: 'Et spiralformet leash holder brettet innen rekkevidde hvis du faller i — brettet er flyteutstyret ditt. Velg leash etter forholdene: spiral for rolig vann, rett for surf.',
      },
      {
        title: 'Redningsvest og personlig sikkerhet',
        body: 'Bruk en redningsanordning når forholdene krever det, eller når reglene krever det. Ha med deg en fløyte, fortell noen om ruten din og beregnet tidspunkt for retur, og vurder en telefon i vanntett etui.',
      },
      {
        title: 'Kjenn grensene dine',
        body: 'Skaff deg erfaring på rolig vann før du gir deg i gang med vind eller strøm. Respekter kaldt vann — det tærer raskt på kreftene. Og padle aldri alene på avsides steder eller i åpent vann uten en plan.',
      },
    ],
    faqs: [
      { q: 'Trenger jeg redningsvest på en SUP?', a: 'Reglene varierer mellom land og vannområder. Selv der det er frivillig, er leash pluss redningsanordning det ansvarlige grunnlaget, og barn skal alltid ha en redningsvest som passer.' },
      { q: 'Er det trygt å padle SUP på en innsjø?', a: 'Ja — rolige innsjøer er ideelle for læring. Sjekk vindretningen, hold deg synlig for båttrafikken og unngå tungt trafikkerte leder.' },
    ],
    related: [
      { label: 'Sikkerhetsutstyr på plattformene våre', href: '/products' },
      { label: 'Kvalitetskontroll i produksjonen', href: '/quality' },
      { label: 'Velg ditt første brett', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Hvordan velge en OEM-fabrikk for skreddersydde SUPar',
    intro: [
      'Å kjøpe oppblåsbare paddleboards under eget merkenavn handler om én beslutning: hvilken fabrikk du stoler på med din første batch. Slik vurderer du en produsent av skreddersydde SUPar før du legger inn en bestilling (PO).',
    ],
    sections: [
      {
        title: 'Start med en prøvebestilling, ikke en MOQ-diskusjon',
        body: 'En fabrikk som bare snakker om minimumskvantum, er tegnet på et handelskontor, ikke en ekte produsent. Ekte produsenter tilbyr trinnvise minimum — co-branding fra 5–10 enheter, pilotpartier fra 20–50 enheter, standardproduksjon fra 90–100+ per rulle på 150 m og prosjekter med helt egen form på volumnivå. Bestill en liten batch først: den tester kommunikasjon, spesifikasjonsdisiplin og prøvekvalitet uten å sette hele lanseringen på spill.',
      },
      {
        title: 'Sjekk hva som faktisk skjer internt',
        body: 'Produksjonen av en drop-stitch-SUP består av fire kjernetopp: laminering av material, sveising, trykk og montering. En ekte fabrikk gjør alt under samme tak og lar deg inspisere lokalene. Hvis selgeren ikke kan vise en produksjonslinje, kjøper du trolig gjennom et mellomledd uten kontroll over kvalitet eller ledetider.',
      },
      {
        title: 'Prøver må matche serieproduksjonen',
        body: 'En håndlaget prøve er lett; en konsistent serieproduksjon er vanskelig. Spør hvordan fabrikken sikrer repeterbarhet: logger for materialpartier, sveiseparametere og en QC-sjekkliste som brukes på hvert enkelt brett — ikke bare det du godkjenner.',
      },
      {
        title: 'Kjenn kostnadene før PO',
        body: 'Få helheten i kostnadene skriftlig: enhetspris per kvantitet, verktøy- eller formkostnader dersom du vil ha en ny form, artwork- og trykkoppsett samt emballasje.',
      },
      {
        title: 'Be om inspeksjon fra tredjepart',
        body: 'Seriøse OEM-SUP-fabrikker ønsker inspeksjoner før levering velkommen — mange merker bestiller et uavhengig QC-besøk per container. Bekreft at fabrikken kan ordne inspeksjoner av prøve- og produksjonsserier, og at avviste enheter (for eksempel brett som mister mer enn 5 % trykk) fjernes fra partiet.',
      },
      {
        title: 'Ledetider som holder',
        body: 'For oppblåsbare SUPar: regn med prøver innen 7–12 dager og serieproduksjon innen 25–35 dager etter bekreftet PO og depositum, pluss verktøytid dersom du bestiller en ny form. En fabrikk som oppgir langt kortere tider enn alle andre siterer fra en brosjyre, ikke fra en plan.',
      },
    ],
    faqs: [
      { q: 'Hva er minste bestilling for skreddersydde SUP-brett?', a: 'Trinnvise minimum er standard: 1–2 enheter for prøver, 5–10 enheter for co-branding, 20–50 enheter for et pilotparti og 90–100+ enheter per rulle på 150 m for standardvolum; prosjekter med helt egen form ligger på volumnivå.' },
      { q: 'Kan jeg se et prøve før serieproduksjonen?', a: 'Ja — prøver er klare innen 7–12 dager. De fleste fabrikker trekker prøve- og formkostnader fra din første produksjonsbestilling når den er bekreftet.' },
      { q: 'Hvordan verifiserer jeg at en SUP-fabrikk er ekte?', a: 'Be om en direkte videovisning av produksjonslokalet, sjekk fabrikkens aktive adresse i Qingdao eller et annet produksjonssenter, og be om dokumentasjon på tidligere eksportordrer. Prøvebestillinger er det endelige beviset.' },
      { q: 'Hva bør et tilbud fra en SUP-fabrikk inneholde?', a: 'Enhetspris per brett, verktøy- eller formkostnader, artwork-oppsett, emballasje, vilkår for QC og inspeksjon samt betalingsvilkår.' },
    ],
    related: [
      { label: 'Vår OEM/ODM-produksjon', href: '/oem-manufacturing' },
      { label: 'Prosessen for produktutvikling av SUP', href: '/product-development' },
      { label: 'Fabrikkkapasitet og anlegg', href: '/factory' },
      { label: 'Slik kontrollerer vi kvalitet — 7 inspeksjonsporter', href: '/quality' },
      { label: 'Guide til MOQ og fleksibel branding (PDF)', href: '/oem-moq-guide' },
      { label: 'Tillit og fabrikkgaranti', href: '/oem-trust-assurance' },
      { label: 'Start ditt skreddersydde SUP-prosjekt', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private label SUP: hva du faktisk får fra en fabrikk',
    intro: [
      'Private label er den raskeste veien til å lansere et SUP-merke: din logo på en utprøvd plattform, uten kostnader og risiko for å designe et brett fra bunnen av. Slik ser samarbeidet med en produsent av skreddersydde SUPar faktisk ut.',
    ],
    sections: [
      {
        title: 'Private label innebærer utprøvde plattformer',
        body: 'Du tar utgangspunkt i plattformer som fabrikken allerede bygger og tester — allround, touring, yoga, race og mer. Fabrikken tilpasser branding, grafikk og utstyr, noe som holder kostnadene nede og ledetidene korte. Minimum er trinnvis: co-branding fra 5–10 enheter, pilotpartier fra 20–50 enheter og 90–100+ enheter per rulle på 150 m for standardvolum i private label.',
      },
      {
        title: 'Branding går utover logoen',
        body: 'Private label omfatter trykk av logoen din (digitalt eller silketrykk), tilpassede fargeskjemaer, EVA-dekkputer skåret med logoen din, branding av tilbehør (paddle, pumpe, leash), design av salgsbokser og til og med butikkdisplayer. Send inn artworket ditt, og fabrikken lager et visuelt underlag før produksjonen.',
      },
      {
        title: 'Hva fabrikken tar seg av for deg',
        body: 'En fullservice-SUP-fabrikk tar seg av artwork-oppsett, materialinnkjøp, prøveproduksjon, en monterings-QC-sjekkliste med 100 punkter, trykktesting og eksportdokumentasjon (faktura, pakkeliste, opprinnelseserklæring). Du vurderer underlagene og godkjenner prøven — fabrikken tar seg av alt annet.',
      },
      {
        title: 'Det du eier: merke, marked, kunde',
        body: 'I en private label-avtale bygger fabrikken brettene, og du eier merkenavnet. Seriøse produsenter selger ikke sine egne brett i ditt marked og deler heller ikke den skreddersydde designen din med andre. Be om markedseksklusivitet i tilbudet ditt.',
      },
      {
        title: 'Kostnader: prøver, form, artwork-oppsett',
        body: 'Regn med tre typer gebyrer: prøvegebyrer (7–12 dager), verktøykostnader når en ny form kreves (minimum på volumnivå) og artwork-oppsett for trykk. De fleste fabrikker trekker prøve- og formkostnader fra din første produksjonsbestilling.',
      },
      {
        title: 'Fra PO til ferdig batch',
        body: 'Et typisk private label-forløp: et depositum på 30 % starter produksjonen, serieproduksjonen er ferdig innen 25–35 dager etter bekreftet PO og depositum, og restbeløpet avregnes mot den godkjente batchen. Regn med hele partiet allerede i din første bestilling.',
      },
    ],
    faqs: [
      { q: 'Hva er minste bestilling for private label SUP-brett?', a: 'Co-branding starter ved 5–10 enheter, pilotpartier ved 20–50 enheter og standardvolum i private label ved 90–100+ enheter per rulle på 150 m; prosjekter med helt egen form ligger på volumnivå.' },
      { q: 'Kan jeg sende inn min egen logo og mitt artwork?', a: 'Ja — send inn logoen og artworket ditt; fabrikken lager et visuelt underlag før produksjonen, slik at du godkjenner farger, plassering og overflatebehandling.' },
      { q: 'Er den skreddersydde SUP-designen min eksklusiv for mitt merke?', a: 'Ja, i henhold til standardvilkårene for private label. Be om en eksklusivitetsklausul i kjøpsavtalen; fabrikker som vår selger ikke videre designen din med ditt merkenavn.' },
      { q: 'Hvor lang tid tar en private label-bestilling?', a: 'Prøver sendes innen 7–12 dager; serieproduksjonen er ferdig innen 25–35 dager etter bekreftet PO og depositum. Regn med 8–12 uker for det første fulle partiet.' },
    ],
    related: [
      { label: 'Løsninger for private label', href: '/solutions/private-label-sup' },
      { label: 'Utprøvde plattformer', href: '/products/all-around' },
      { label: 'OEM/ODM-produksjon', href: '/oem-manufacturing' },
      { label: 'Start ditt skreddersydde SUP-prosjekt', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Å kjøpe SUP-flåter for utleie, resorts og klubber',
    intro: [
      'Flåtekjøpere trenger andre svar enn sluttkunder: holdbarhet per tur, standardiserte reservedeler, kvantiteter på volumnivå og en leverandør som leverer sesong etter sesong. Slik planlegger du før du bestiller din første flåte.',
    ],
    sections: [
      {
        title: 'Standardiser på én eller to spesifikasjoner',
        body: 'Utleievirksomhet bygger på standardisering: én brettstørrelse (vanligvis 10\'6"–11\'0" × 32") for de fleste gjester, en holdbar pakke og et reservedelssett. Det forenkler reparasjoner, opplæring av personale, lagring og gjenbestillinger. Motstå fristelsen til å kjøpe ti ulike modeller.',
      },
      {
        title: 'Brett med høy belastning er et annet produkt',
        body: 'Et utleiebrett tåler dusinvis av turer per sesong. Spesifiser tykkere PVC-lag, forsterkede railbånd og kraftigere tilbehør enn for forbrukermodellen. Spør fabrikken hvordan flåtespesifikasjonen skiller seg fra forbrukermodellen — ekte anlegg har begge deler.',
      },
      {
        title: 'Tilpass kvantitetene til etterspørselen',
        body: 'Beregn flåtestørrelsen ut fra daglig rotasjon og sesonglengde: 20–30 brett holder for en liten virksomhet, 100+ for et godt besøkt resort eller klubb. Be fabrikken om kvantitetsanbefalinger som passer etterspørselmønsteret ditt.',
      },
      {
        title: 'Bestill reservedeler sammen med flåten',
        body: 'Bestill reserveventiler, reparasjonssett, pumper, leashes og padler i samme PO — de koster lite per enhet nå, og er vanskelige å få tak på i løpet av sesongen. Be fabrikken om en anbefalt andel reservedeler (vanligvis 5–10 % av flåtestørrelsen for forbruksvarer).',
      },
      {
        title: 'Bestill før sesongen, ikke under',
        body: 'Produksjonen tar 25–35 dager etter bekreftet PO og depositum. For å ha brett på stranden til våren, bekreft bestillingene sent på høsten, slik at produksjonen er ferdig før sesongen.',
      },
      {
        title: 'Brand flåten for merverdi ved videresalg',
        body: 'Flåtebrett kan bære logoen din, et nummereringssystem for utleien og fargekoding per størrelse. Silketrykkede logoer på serier på 200+ enheter er kostnadseffektive, og en brandet flåte fungerer også som markedsføring på vannet.',
      },
    ],
    faqs: [
      { q: 'Hvilket er det beste SUP-brettet for en utleieflåte?', a: 'Et allroundbrett på 10\'6"–11\'0" × 32" med forsterket konstruksjon er bransjestandarden — stabilt for nybegynnere, holdbart til daglig bruk og lett å stelle.' },
      { q: 'Hvor mange brett trenger en utleievirksomhet?', a: 'Regn med 20–30 brett for en liten virksomhet, skalert etter rotasjon: 100+ enheter for godt besøkte resorts og klubber. Reservedeler bør være 5–10 % av flåtestørrelsen.' },
      { q: 'Kan flåtebrettene bære logoen vår?', a: 'Ja — silketrykkede logoer, utleienummer og fargekodedekk er standardtilpasninger, spesielt kostnadseffektive fra 200 enheter.' },
      { q: 'Hvor lang tid tar en flåtebestilling?', a: 'Prøver innen 7–12 dager, produksjon innen 25–35 dager etter bekreftet PO og depositum — bestill derfor flåten i god tid før sesongen starter.' },
    ],
    related: [
      { label: 'Løsninger for resorts og klubber', href: '/solutions/resort-sup' },
      { label: 'Case study: utleieflåte på flere steder', href: '/projects/rental-fleet-multi-site' },
      { label: 'Plattformer for flåter', href: '/products/all-around' },
      { label: 'Snakk med en prosjektspesialist', href: '/contact' },
    ],
  },
]

export const GUIDES_PL: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Jak wybrać deskę SUP',
    intro: [
      'Wybór pierwszej nadmuchiwanej deski SUP zależy od rozmiaru deski, szerokości, konstrukcji i tego, co znajduje się w zestawie. Oto, co naprawdę ma znaczenie — po prostu.',
    ],
    sections: [
      {
        title: 'Długość i objętość',
        body: 'Dłuższe deski (11–12 ft) przemieszczają się dalej na jedno uderzenie wiosła i lepiej utrzymują kurs — idealne do tur i wiosłowania na dalszych dystansach. Krótsze deski łatwiej skręcają. Dla większości osób najlepszym wyborem jest deska allround o długości 10\'6"–11\'0".',
      },
      {
        title: 'Szerokość i stabilność',
        body: 'Szerokość ma większy wpływ na stabilność niż cokolwiek innego. Pokład o szerokości 32 cali jest wyrozumiały dla początkujących i wystarczająco stabilny do jogi; deski 30-calowe sprawdzą się lżejszym lub bardziej doświadczonym wiosłującym, którzy cenią prędkość i zwinność.',
      },
      {
        title: 'Jakość konstrukcji',
        body: 'Szukaj rdzenia drop-stitch z PVC w klasie wojskowej o ciśnieniu roboczym co najmniej 15 PSI, laminowania PVC w dwóch warstwach oraz wzmocnionych listew krawędziowych. To one decydują o sztywności deski i o tym, jak długo wytrzyma przy codziennym użytkowaniu.',
      },
      {
        title: 'Co powinno być w zestawie',
        body: 'Kompletny zestaw oszczędza pieniądze i kłopot: deska, 3-częściowe regulowane wiosło, dwukierunkowa pompka z manometrem, spiralna smycz, płetwa lub płetwy, plecak podróżny i zestaw naprawczy.',
      },
    ],
    faqs: [
      { q: 'Jaki rozmiar deski SUP potrzebuję?', a: 'Większość początkujących wybiera deskę allround o wymiarach około 11\'0" × 32" × 6" — stabilną, wszechstronną i łatwą w transporcie. Ciężsi użytkownicy lub osoby planujące dalsze wyprawy powinny wybrać rozmiar większy.' },
      { q: 'Czy nadmuchiwana deska SUP jest tak sztywna jak deska twarda?', a: 'Nowoczesna nadmuchiwana deska drop-stitch przy 15–20 PSI jest niemal tak sztywna jak twarda deska dla początkujących — z tą zaletą, że mieści się w plecaku.' },
    ],
    related: [
      { label: 'Poznaj nasze platformy SUP', href: '/products' },
      { label: 'Nadmuchiwana vs deska twarda', href: '/inflatable-vs-hardboard' },
      { label: 'Produkcja OEM', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Przewodnik początkującego',
    intro: [
      'Wszystko, czego potrzebujesz na pierwsze wypady na wodzie: pompowanie, pierwsze wstanie na deskę, podstawowy styl wiosłowania i jak zachować bezpieczeństwo, budując pewność siebie.',
    ],
    sections: [
      {
        title: 'Pompuj do wartości zadanej, nie na wyczucie',
        body: 'Pompuj do zadanego ciśnienia (zwykle 15 PSI), korzystając z manometru przy pompce. Deska przy 10 PSI dobrze wygląda na trawie, ale mocno się ugina na wodzie. W ciepłe dni sprawdzaj ciśnienie — słońce ogrzewa powietrze w środku i ciśnienie rośnie.',
      },
      {
        title: 'Pierwsze kroki na desce',
        body: 'Wyrusz z plaży lub płycizny: zacznij od klęku, a potem wstań, stawiając razem po jednej stopie po obu stronach osi deski. Stopy ustaw na szerokość barków, kolana trzymaj miękko i patrz na horyzont — deska podąża za Twoim wzrokiem.',
      },
      {
        title: 'Podstawowy ruch wiosła',
        body: 'Sięgnij wiosłem do przodu, całkowicie zanurz łopatkę i przeciągnij ją wzdłuż deski, jednocześnie obracając tułów. Co kilka uderzeń zmieniaj stronę, żeby płynąć prosto; kilka pociągnięć po jednej stronie pozwala skręcić.',
      },
      {
        title: 'Najpierw ćwicz upadek',
        body: 'Wpadnięcie do wody jest częścią nauki. Ćwicz wsiadanie na płytkiej wodzie: dopłyń do uchwytu w środku deski, kopnij nogami do powierzchni i jednym ruchem wciągnij się na deskę.',
      },
    ],
    faqs: [
      { q: 'Ile czasu zajmuje nauka SUP?', a: 'Większość osób wiosłuje komfortowo już podczas pierwszej godzinnej sesji. Pewność siebie w zakrętach, przy wietrze i na dalszych dystansach buduje się przez kilka wypraw.' },
      { q: 'Czy muszę być w dobrej formie?', a: 'Nie — SUP jest bardzo dostępny. Równowagę, siłę mięśniową i wytrzymałość budujesz naturalnie podczas regularnego wiosłowania.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Nadmuchiwana vs deska twarda',
    intro: [
      'Te dwie rodziny konstrukcji wygrywają w różnych scenariuszach. Oto uczciwe porównanie dla osób pływających rekreacyjnie, klubów i wypożyczalni.',
    ],
    sections: [
      {
        title: 'Przenośność i przechowywanie',
        body: 'Deski nadmuchiwane schodzą do plecaka, który zmieści się w bagażniku samochodu, kamperze lub szafie w mieszkaniu — i są domyślnym wyborem na podróże. Deski twarde wymagają bagażnika dachowego, miejsca do przechowywania i ostrożniejszego obchodzenia się.',
      },
      {
        title: 'Sztywność i osiągi',
        body: 'Deski twarde klasy premium są sztywniejsze i bardziej responsywne przy wysokich osiągach. Przy rekreacyjnych prędkościach dobrze wykonana nadmuchiwana deska drop-stitch przy 15–20 PSI daje porównywalne wyniki przy ułamku kosztów przechowywania.',
      },
      {
        title: 'Trwałość',
        body: 'Nadmuchiwane deski z PVC zniosą otarcia o pomosty i uderzenia o brzeg, które pęknęłyby twardą powłokę — to jeden z głównych powodów, dla których wypożyczalnie i resorty wybierają deski nadmuchiwane do codziennego użytku przez gości.',
      },
      {
        title: 'Całkowity koszt posiadania',
        body: 'Deski nadmuchiwane są tańsze w transporcie, przechowywaniu i serwisowaniu oraz znoszą trudniejsze warunki. Dla większości użytkowników i flot deska nadmuchiwana jest lepszym wyborem w każdym aspekcie.',
      },
    ],
    faqs: [
      { q: 'Która jest lepsza dla początkujących?', a: 'Deski nadmuchiwane — stabilne, wyrozumiałe, łatwe w przechowywaniu i wystarczająco trwałe na otarcia, które generują początkujący.' },
      { q: 'Czy nadmuchiwana deska SUP może być tak szybka jak deska twarda?', a: 'Przy prędkościach rekreacyjnych różnica jest niewielka. Deski twarde wyraźnie przeważają tylko w wyścigach i scenariuszach maksymalnych osiągów.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Bezpieczeństwo na wodzie',
    intro: [
      'Bezpieczny wypad to udany wypad. Te podstawowe zasady dotyczą tak samo jezior, rzek, jak i wiosłowania przybrzeżnego.',
    ],
    sections: [
      {
        title: 'Sprawdź wiatr i prognozę',
        body: 'Wiatr od lądu to klasyczna pułapka na SUP: znosi Cię od brzegu szybciej, niż jesteś w stanie wiosłować z powrotem. Sprawdź prognozę, a w razie wątpliwości zostań na wodzie osłoniętej.',
      },
      {
        title: 'Zawsze noś smycz',
        body: 'Spiralna smycz trzyma deskę w zasięgu, gdy wpadniesz do wody — deska jest Twoim sprzętem ratunkowym. Dobierz smycz do warunków: spiralna na spokojną wodę, prosta na surfing.',
      },
      {
        title: 'Kamizelka i bezpieczeństwo osobiste',
        body: 'Noś kamizelkę ratowniczą, gdy warunki tego wymagają lub gdy nakazują to przepisy. Zabierz gwizdek, poinformuj kogoś o trasie i planowanym czasie powrotu oraz rozważ telefon w wodoodpornym etui.',
      },
      {
        title: 'Znaj swoje możliwości',
        body: 'Nabierz doświadczenia na spokojnej wodzie, zanim wyruszysz na wiatr albo prąd. Szanuj zimną wodę — szybko odbiera siły. I nigdy nie wiosłuj sam w odległych lub otwartych akwenach bez planu.',
      },
    ],
    faqs: [
      { q: 'Czy na desce SUP potrzebuję kamizelki ratowniczej?', a: 'Wymagania różnią się w zależności od kraju i akwenów wodnych. Nawet tam, gdzie jest opcjonalna, smycz wraz z kamizelką to odpowiedzialne minimum, a dzieci zawsze powinny mieć poprawnie dopasowaną kamizelkę.' },
      { q: 'Czy wiosłowanie na SUP na jeziorze jest bezpieczne?', a: 'Tak — spokojne jeziora są idealne do nauki. Sprawdź kierunek wiatru, bądź widoczny dla łodzi i omijaj zatłoczone szlaki żeglugowe.' },
    ],
    related: [
      { label: 'Wyposażenie bezpieczeństwa na naszych platformach', href: '/products' },
      { label: 'Kontrola jakości w produkcji', href: '/quality' },
      { label: 'Wybierz swoją pierwszą deskę', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Jak wybrać fabrykę OEM desek SUP na zamówienie',
    intro: [
      'Zakup nadmuchiwanych desek SUP pod własną marką sprowadza się do jednej decyzji: którą fabryce powierzysz pierwszą partię. Oto jak ocenić producenta desek SUP na zamówienie, zanim wyślesz zamówienie (PO).',
    ],
    sections: [
      {
        title: 'Zacznij od zamówienia próbnego, a nie od rozmów o MOQ',
        body: 'Fabryka, która mówi tylko o wielkościach minimalnych, to znak biura handlowego, a nie zakładu. Prawdziwi producenci oferują progi minimalne — współbranding od 5–10 sztuk, serie pilotażowe od 20–50 sztuk, produkcję seryjną od 90–100+ sztuk na rolce 150 m, a projekty z w pełni własną formą realizowane są w wolumenie seryjnym. Najpierw zamów małą partię: sprawdzi komunikację, rygorystyczność specyfikacji i jakość próbek, nie stawiając na szansę całego debiutu.',
      },
      {
        title: 'Sprawdź, co naprawdę dzieje się na miejscu',
        body: 'Produkcja drop-stitch SUP ma cztery rdzenione etapy: laminowanie materiału, zgrzewanie, nadruk i montaż. Prawdziwa fabryka robi wszystko pod jednym dachem i pozwala Ci zajrzeć na halę. Jeśli handlowiec nie potrafi pokazać linii produkcyjnej, z dużym prawdopodobieństwem kupujesz przez pośrednika bez kontroli nad jakością ani terminami.',
      },
      {
        title: 'Próbka musi odpowiadać produkcji seryjnej',
        body: 'Ręcznie wykończona próbka to łatwość; powtarzalna produkcja seryjna to trudność. Zapytaj, jak fabryka kontroluje powtarzalność: zapisy partii materiałowych, parametry zgrzewania i listę kontrolną QC stosowaną przy każdej pojedynczej desce — nie tylko przy tej, którą zatwierdzasz.',
      },
      {
        title: 'Poznaj koszty przed wysłaniem PO',
        body: 'Uzyskaj pełny obraz kosztów na piśmie: cenę jednostkową zależną od ilości, koszty narzędzi lub formy, jeśli chcesz nowy kształt, przygotowanie plików graficznych i nadruku oraz opakowanie.',
      },
      {
        title: 'Poproś o inspekcję zewnętrzną',
        body: 'Porządne fabryki OEM SUP z zadowoleniem przyjmują inspekcje przedwysyłkowe — wiele marek rezerwuje niezależną inspekcję QC na każdy kontener. Potwierdź, że fabryka może zorganizować inspekcje próbek i serii produkcyjnych oraz że jednostki odrzucone (na przykład deski tracące ponad 5% ciśnienia) są wyłączane z partii.',
      },
      {
        title: 'Terminy, które się dotrzymują',
        body: 'W przypadku nadmuchiwanych desek SUP planuj próbki w 7–12 dni, a produkcję seryjną w 25–35 dni od potwierdzonego PO i zaliczki, plus czas na narzędzia przy zamawianiu nowej formy. Fabryka podająca znacznie krótsze terminy niż wszyscy inni cytuje z broszury, a nie z harmonogramu.',
      },
    ],
    faqs: [
      { q: 'Jaka jest minimalna ilość zamówienia desek SUP na zamówienie?', a: 'Progi minimalne są standardem: 1–2 szt. na próbki, 5–10 szt. przy współbrandingu, 20–50 szt. na serię pilotażową oraz 90–100+ szt. na rolce 150 m dla standardowego wolumenu; projekty z w pełni własną formą realizowane są w wolumenie seryjnym.' },
      { q: 'Czy mogę zobaczyć próbkę przed produkcją seryjną?', a: 'Tak — próbki są gotowe w 7–12 dni. Większość fabryk zalicza koszty próbek i formy na poczet pierwszego zamówienia produkcyjnego, gdy zostanie ono potwierdzone.' },
      { q: 'Jak zweryfikować, że fabryka SUP jest prawdziwa?', a: 'Poproś o transmisję na żywo z hali produkcyjnej, sprawdź, czy fabryka ma czynny adres w Qingdao lub innym centrum przemysłowym, i poproś o dokumentację wcześniejszych zamówień eksportowych. Zamówienie próbne jest ostatecznym dowodem.' },
      { q: 'Co powinna zawierać wycena od fabryki SUP?', a: 'Cenę jednostkową za deskę, koszty narzędzi lub formy, przygotowanie plików graficznych, opakowanie, warunki QC i inspekcji oraz warunki płatności.' },
    ],
    related: [
      { label: 'Nasza produkcja OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Proces rozwoju produktu SUP', href: '/product-development' },
      { label: 'Możliwości fabryki i zakład', href: '/factory' },
      { label: 'Jak kontrolujemy jakość — 7 punktów kontroli', href: '/quality' },
      { label: 'Przewodnik po MOQ i elastycznym brandingu (PDF)', href: '/oem-moq-guide' },
      { label: 'Zweryfikuj nas: zaufanie i gwarancje fabryki', href: '/oem-trust-assurance' },
      { label: 'Rozpocznij projekt SUP na zamówienie', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP pod własną marką: co naprawdę dostajesz od fabryki',
    intro: [
      'Własna marka to najszybsza droga do uruchomienia marki SUP: Twoje logo na sprawdzonej platformie, bez kosztów i ryzyka projektowania deski od zera. Oto, co naprawdę obejmuje współpraca z producentem desek SUP na zamówienie.',
    ],
    sections: [
      {
        title: 'Własna marka oznacza sprawdzone platformy',
        body: 'Wychodzisz z platform, które fabryka już buduje i testuje — allround, touring, yoga, wyścigowe i inne. Fabryka dostosowuje branding, grafikę i wykończenie, co utrzymuje koszty niskie, a terminy krótkie. Progi minimalne są stopniowe: współbranding od 5–10 sztuk, serie pilotażowe od 20–50 sztuk oraz 90–100+ sztuk na rolce 150 m dla standardowego wolumenu pod własną marką.',
      },
      {
        title: 'Branding wykracza poza logo',
        body: 'Własna marka obejmuje nadruk Twojego logo (cyfrowy lub sitowy), dedykowane kolory, dywany EVA o wykroju z Twoim logo, branding akcesoriów (wiosło, pompka, smycz), projekt opakowań detalicznych, a nawet ekspozytory punktów sprzedaży. Prześlij pliki, a fabryka przygotuje próbę wizualną przed produkcją.',
      },
      {
        title: 'Co robi fabryka za Ciebie',
        body: 'Fabryka SUP oferująca pełny zakres obsługuje przygotowanie plików graficznych, zakup materiałów, produkcję próbek, 100-punktową listę kontrolną QC montażu, próby ciśnieniowe i dokumentację eksportową (faktura, lista pakunkowa, świadectwo pochodzenia). Ty oceniasz wzory i zatwierdzasz próbkę — resztą zajmuje się fabryka.',
      },
      {
        title: 'Co jest Twoje: marka, rynek, klient',
        body: 'W modelu pod własną marką fabryka buduje deski, a marka należy do Ciebie. Poważni producenci nie sprzedają własnych desk na Twoim rynku ani nie odsprzedają Twojego projektu innym. Poproś o wyłączność rynkową w wycenie.',
      },
      {
        title: 'Koszty: próbka, forma, przygotowanie plików',
        body: 'Licz się z trzema rodzajami opłat: opłatą za próbkę (7–12 dni), kosztem narzędzi, gdy potrzebna jest nowa forma (próg minimalny zależny od wolumenu), oraz przygotowaniem plików graficznych do druku. Większość fabryk zalicza koszty próbek i formy na poczet pierwszego zamówienia produkcyjnego.',
      },
      {
        title: 'Od PO do gotowej partii',
        body: 'Typowy przebieg produkcji pod własną marką: 30% zaliczki uruchamia produkcję, produkcja partii trwa 25–35 dni od potwierdzonego PO i zaliczki, a rozliczenie salda następuje po odbiorze zatwierdzonej partii. Zaplanuj budżet na cały przebieg już w pierwszym zamówieniu.',
      },
    ],
    faqs: [
      { q: 'Jaka jest minimalna ilość zamówienia desek SUP pod własną marką?', a: 'Współbranding zaczyna się od 5–10 sztuk, serie pilotażowe od 20–50 sztuk, a standardowy wolumen pod własną marką od 90–100+ sztuk na rolce 150 m; projekty z w pełni własną formą realizowane są w wolumenie seryjnym.' },
      { q: 'Czy mogę przesłać własne logo i pliki graficzne?', a: 'Tak — prześlij logo i pliki; fabryka przygotuje próbę wizualną przed produkcją, abyś zatwierdził kolory, rozmieszczenie i wykończenie.' },
      { q: 'Czy mój projekt SUP na zamówienie jest wyłączny dla mojej marki?', a: 'Tak, przy standardowych warunkach własnej marki. Poproś o klauzulę wyłączności w umowie zakupu; fabryki takie jak nasza nie odsprzedają projektu z Twoją marką.' },
      { q: 'Ile trwa zamówienie desek SUP pod własną marką?', a: 'Próbki wysyłane są w 7–12 dni; produkcja partii trwa 25–35 dni od potwierdzonego PO i zaliczki. Zaplanuj 8–12 tygodni na pierwszy pełny przebieg.' },
    ],
    related: [
      { label: 'Rozwiązania SUP pod własną marką', href: '/solutions/private-label-sup' },
      { label: 'Poznaj sprawdzone platformy', href: '/products/all-around' },
      { label: 'Produkcja OEM / ODM', href: '/oem-manufacturing' },
      { label: 'Rozpocznij projekt SUP na zamówienie', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Zakup flot desek SUP dla wypożyczalni, resortów i klubów',
    intro: [
      'Nabywcy flot potrzebują innych odpowiedzi niż użytkownicy końcowi: trwałości na jeden wypad, standaryzowanych części zamiennych, ilości w skali wolumenowej i dostawcy, który realizuje dostawy sezon po sezonie. Oto, co zaplanować przed zamówieniem pierwszej floty.',
    ],
    sections: [
      {
        title: 'Standaryzuj na jedną lub dwie specyfikacje',
        body: 'Floty działają dzięki standaryzacji: jeden rozmiar deski (zwykle 10\'6"–11\'0" × 32") dla większości gości, jeden trwały pakiet wyposażenia i jeden zestaw części zamiennych. Upraszcza to naprawy, szkolenie personelu, przechowywanie i zamówienia uzupełniające. Powstrzymaj się przed kupowaniem dziesięciu różnych modeli.',
      },
      {
        title: 'Deski o podwyższonym obciążeniu to inny produkt',
        body: 'Deska do wypożyczalni pracuje przez dziesiątki wypraw w sezonie. Określ grubsze warstwy PVC, wzmocnione listwy krawędziowe i cięższe akcesoria w porównaniu z deskami detalicznymi. Zapytaj fabrykę, jak specyfikacja flotowa różni się od wersji konsumenckiej — prawdziwe zakłady mają obie.',
      },
      {
        title: 'Dostosuj ilości do popytu',
        body: 'Oblicz wielkość floty na podstawie dziennej rotacji i długości sezonu: 20–30 desek obsługuje małą wypożyczalnię, ponad 100 — zajęty resort lub klub. Poproś fabrykę o zalecenia ilościowe dopasowane do Twojego wzorca popytu.',
      },
      {
        title: 'Kup części zamienne razem z flotą',
        body: 'Zamów zawory zapasowe, zestawy naprawcze, pompki, smycze i wiosła w ramach tego samego PO — teraz kosztują niewiele za sztukę, a w trakcie sezonu trudno je zdobyć. Poproś fabrykę o zalecany udział części zamiennych (zwykle 5–10% wielkości floty przy materiałach eksploatacyjnych).',
      },
      {
        title: 'Zamawiaj przed sezonem, nie w jego trakcie',
        body: 'Produkcja trwa 25–35 dni od potwierdzonego PO i zaliczki. Aby deski znalazły się na plaży do wiosny, potwierdź zamówienia późną jesienią, tak aby produkcja zakończyła się przed sezonem.',
      },
      {
        title: 'Oznacz flotę pod kątem wartości odsprzedaży',
        body: 'Deski flotowe mogą nieść Twoje logo, system numeracji wynajmów i kodowanie kolorami ze względu na rozmiar. Sitowe nadruki logo przy seriach od 200+ sztuk są opłacalne, a oznakowana flota działa jednocześnie jako marketing na wodzie.',
      },
    ],
    faqs: [
      { q: 'Jaka jest najlepsza deska SUP do floty wypożyczalni?', a: 'Deska allround 10\'6"–11\'0" × 32" o wzmocnionej konstrukcji to branżowy standard — stabilna dla początkujących, trwała przy codziennym użytkowaniu i łatwa w serwisie.' },
      { q: 'Ile desek potrzebuje wypożyczalnia?', a: 'Dla małej wypożyczalni planuj 20–30 desek, skalując zależnie od rotacji: ponad 100 sztuk dla zajętych resortów i klubów. Części zamienne powinny stanowić 5–10% wielkości floty.' },
      { q: 'Czy deski flotowe mogą mieć nasze logo?', a: 'Tak — nadruki sitowe logo, numeracja wynajmów i pokłady w różnych kolorach to standardowe opcje dostosowania, szczególnie opłacalne od 200 sztuk.' },
      { q: 'Ile trwa zamówienie floty?', a: 'Próbki w 7–12 dni, produkcja w 25–35 dni od potwierdzonego PO i zaliczki — dlatego zamówienia flotowe składaj znacznie przed rozpoczęciem sezonu.' },
    ],
    related: [
      { label: 'Rozwiązania dla resortów i klubów', href: '/solutions/resort-sup' },
      { label: 'Studium przypadku: flota wypożyczalni w wielu lokalizacjach', href: '/projects/rental-fleet-multi-site' },
      { label: 'Platformy dla flot', href: '/products/all-around' },
      { label: 'Porozmawiaj ze specjalistą ds. projektów', href: '/contact' },
    ],
  },
]

export const GUIDES_DA: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Sådan vælger du dit SUP-bræt',
    intro: [
      'Valget af dit første oppustelige SUP-bræt handler om størrelse, bredde, konstruktion og hvad der er i kassen. Her er det, der betyder noget, i klare ord.',
    ],
    sections: [
      {
        title: 'Længde og volumen',
        body: 'Længere bræt (11–12 ft) glider længere pr. tag og holder kursen bedre — ideelle til touring og padling over længere distancer. Kortere bræt er nemmere at dreje. For de fleste ryttere er et allround-bræt på 10\'6"–11\'0" det bedste valg.',
      },
      {
        title: 'Bredde og stabilitet',
        body: 'Bredden påvirker stabiliteten mere end alt andet. Et dæk på 32 tommer er tilgivende for begyndere og stabilt nok til yoga; 30-tommers bræt passer til lettere eller mere erfarne pagajere, der værdsætter fart og smidighed.',
      },
      {
        title: 'Konstruktionskvalitet',
        body: 'Se efter en drop-stitch-kerne i PVC i militærkvalitet med et arbejdstryk på mindst 15 PSI, dobbeltlamineret PVC og forstærkede kantlister. Det er dem, der afgør brættets stivhed, og hvor længe det holder ved daglig brug.',
      },
      {
        title: 'Hvad der skal være med i kassen',
        body: 'Et komplet sæt sparer både penge og besvær: bræt, 3-delt justerbart pagaj, tovejs pumpe med manometer, spiral-leash, finne eller finner, rygsæk og reparationssæt.',
      },
    ],
    faqs: [
      { q: 'Hvilken størrelse SUP-bræt har jeg brug for?', a: 'De fleste begyndere vælger et allround-bræt på cirka 11\'0" × 32" × 6" — stabilt, alsidigt og nemt at transportere. Tungere brugere eller planer om længere ture bør vælge en større størrelse.' },
      { q: 'Er et oppusteligt SUP-bræt lige så stift som et hårdt bræt?', a: 'Et moderne drop-stitch-bræt ved 15–20 PSI er næsten lige så stift som et hårdt bræt på begynderniveau — med den fordel, at det passer i en rygsæk.' },
    ],
    related: [
      { label: 'Se vores SUP-platforme', href: '/products' },
      { label: 'Oppusteligt vs. hårdt bræt', href: '/inflatable-vs-hardboard' },
      { label: 'OEM-produktion', href: '/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Begynderguide i padling',
    intro: [
      'Alt du skal bruge til dine første ture på vandet: oppustning, den første gang du står op, det grundlæggende pagajtag, og hvordan du holder dig sikker, mens du bliver tryg.',
    ],
    sections: [
      {
        title: 'Pump til den angivne værdi, ikke til følelsen',
        body: 'Pump til det angivne tryk (normalt 15 PSI) med manometeret på pumpen. Et bræt på 10 PSI føles fint på græsset, men bøjer kraftigt på vandet. Tjek trykket på varme dage — solen opvarmer luften indeni, og trykket stiger.',
      },
      {
        title: 'De første skridt på brættet',
        body: 'Start fra stranden eller et lavt indgangspunkt: begiv med at knæle og rejst dig så med en fod ad gangen over brættets midtlinje. Sæt fødderne i skulderbredde, hold knæene bløde, og se mod horisonten — brættet følger dit blik.',
      },
      {
        title: 'Det grundlæggende pagajtag',
        body: 'Ræk pagajet frem, sænk bladet helt under og træk det langs brættets kant, mens du roterer overkroppen. Skift side efter nogle få tag for at holde kursen; nogle få tag på en side får dig til at dreje.',
      },
      {
        title: 'Træn på at falde først',
        body: 'At lande i vandet er en del af indlæringen. Øv dig i at komme op på brættet i lavt vand: svøm til håndtaget midt på brættet, spark med fødderne til overfladen, og træk dig op med et greb.',
      },
    ],
    faqs: [
      { q: 'Hvor lang tid tager det at lære SUP?', a: 'De fleste kan pagaje komfortabelt på fladt vand inden for den første time. Tryghed i sving, vind og på længere distancer bygger du op gennem flere ture.' },
      { q: 'Skal jeg være i god form?', a: 'Nej — SUP er meget tilgængeligt. Balance, kernekræfter og udholdenhed bygger du naturligt gennem regelmæssig padling.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Oppusteligt vs. hårdt bræt',
    intro: [
      'De to konstruktionsfamilier vinder i hver deres situation. Her er den ærlige sammenligning til rekreative pagajere, klubber og udlejningsvirksomheder.',
    ],
    sections: [
      {
        title: 'Portabilitet og opbevaring',
        body: 'Oppustelige bræt tømmes for luft og pakkes i en rygsæk, der passer i bilens bagagekurv, en campingvogn eller et skab derhjemme — og er standardvalget på rejser. Hårde bræt kræver tagboks, opbevaringsplads og forsigtigere håndtering.',
      },
      {
        title: 'Stivhed og ydeevne',
        body: 'Premium-hårde bræt er stivere og mere responsive på højt ydeevneniveau. Ved rekreative hastigheder giver et velbygget drop-stitch-bræt ved 15–20 PSI sammenlignelige resultater til en brøkdel af opbevaringsomkostningerne.',
      },
      {
        title: 'Holdbarhed',
        body: 'Oppustelige PVC-bræt tåler skrab mod broer og stød mod kanten, der ville sprænge en hård overflade — en vigtig grund til, at udlejningsflåder og resorter vælger oppustelige bræt til dagligt gæstebrug.',
      },
      {
        title: 'Samlet ejeromkostning',
        body: 'Oppustelige bræt er billigere at sende, opbevare og vedligeholde, og de tåler hårdere håndtering. For de fleste brugere og flåder er et oppusteligt bræt det bedre allround-valg.',
      },
    ],
    faqs: [
      { q: 'Hvad er bedst til begyndere?', a: 'Oppustelige bræt — stabile, tilgivende, nemme at opbevare og holdbare nok til de skrab, begyndere får.' },
      { q: 'Kan et oppusteligt SUP være lige så hurtigt som et hårdt bræt?', a: 'Ved rekreative hastigheder er forskellen lille. Hårde bræt vinder tydeligt kun i kap og krævende ydeevnescenarier.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Sikkerhed på vandet',
    intro: [
      'En sikker tur er en god tur. Denne grundviden gælder lige så vel søer, åer som kystpadling.',
    ],
    sections: [
      {
        title: 'Tjek vind og vejrudsigt',
        body: 'Vind fra land er den klassiske SUP-fælde: den fører dig hurtigere væk fra kysten, end du kan ro tilbage. Tjek vejrudsigten, og bliv på vandet i læ, når du er i tvivl.',
      },
      {
        title: 'Bær altid leash',
        body: 'En spiral-leash holder brættet inden for rækkevidde, hvis du falder i vandet — brættet er din redningsflåde. Vælg leash efter forholdene: spiral på stille vand, lige leash til surfing.',
      },
      {
        title: 'Redningsvest og personlig sikkerhed',
        body: 'Bær redningsvest, når forholdene kræver det, eller når reglerne påbyder det. Tag en fløjte med, fortæl nogen din rute og planlagte hjemkomsttid, og overvej en telefon i en vandtæt holder.',
      },
      {
        title: 'Kend dine evner',
        body: 'Få erfaring på fladt vand, inden du sejler ud i vind eller strøm. Respekter koldt vand — det tager hurtigt kræfter. Og pagaj aldrig alene i afsides eller åbent vand uden en plan.',
      },
    ],
    faqs: [
      { q: 'Skal jeg have redningsvest på et SUP-bræt?', a: 'Kravene varierer fra land til land og fra vandområde til vandområde. Selv hvor vesten er valgfri, er leash plus vest det ansvarlige minimum, og børn bør altid have en korrekt tilpasset vest.' },
      { q: 'Er det sikkert at pagaje på en sø?', a: 'Ja — stille søer er ideelle til at lære. Tjek vindretningen, vær synlig for bådtrafik, og undgå trafikerede sejlruter.' },
    ],
    related: [
      { label: 'Sikkerhedsudstyr på vores platforme', href: '/products' },
      { label: 'Kvalitetskontrol i fabrikken', href: '/quality' },
      { label: 'Vælg dit første bræt', href: '/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Sådan vælger du en OEM-fabrik til specialfremstillede SUP-bræt',
    intro: [
      'At købe oppustelige SUP-bræt under dit eget mærke handler om en beslutning: hvilken fabrik betror du din første batch til. Her er vurderingen af en leverandør af specialfremstillede SUP-bræt, før du sender din ordre.',
    ],
    sections: [
      {
        title: 'Start med en prøveordre, ikke med en diskussion om minimumsordre',
        body: 'En fabrik, der kun taler om minimumsordrer, er et tegn på et salgskontor, ikke en fabrik. Reelle producenter arbejder med trinstyrede minimumsordrer — co-branding fra 5–10 stk, pilotpartier fra 20–50 stk, standardvolumen fra 90–100+ stk pr. 150 m rulle, og projekter med en helt egen form kører i serieproduktion. Bestil en lille batch først: den afprøver kommunikation, specifikationstolerancer og prøvekvalitet, uden at du satser hele din lancering.',
      },
      {
        title: 'Se, hvad der faktisk sker på stedet',
        body: 'Drop-stitch-produktion af SUP har fire kernetrin: laminering af materialet, højfrekvenssvejsning, tryk og montering. En rigtig fabrik laverer det hele under et tag og giver dig adgang til hallen. Hvis sælgeren ikke kan vise produktionslinjen, køber du med stor sandsynlighed gennem en mellemand uden kontrol over kvalitet eller leveringstid.',
      },
      {
        title: 'Prøven skal svare til serieproduktionen',
        body: 'En håndlavet prøve er let; ensartet serieproduktion er svært. Spørg, hvordan fabrikken sikrer repeterbarhed: registrering af materialebatcher, svejseparametre og den QC-kontrolliste, der kører på hvert enkelt bræt — ikke kun på det, du godkender.',
      },
      {
        title: 'Kend omkostningerne, før du sender ordren',
        body: 'Få det fulde omkostningsbillede skriftligt: enhedspris afhængigt af antal, værktøjs- eller formomkostninger, hvis du vil have en ny form, klargøring af grafiske filer og tryk samt emballage.',
      },
      {
        title: 'Bed om en tredjepartsinspektion',
        body: 'Seriøse OEM-fabrikker for SUP modtager gerne inspektion før afsendelse — mange mærker reserverer en uafhængig QC-inspektion pr. container. Bekræft, at fabrikken kan arrangere inspektion af prøver og serier, og at kasserede enheder (for eksempel bræt, der mister over 5 % af trykket) sorteres fra partiet.',
      },
      {
        title: 'Leveringstider, der holder',
        body: 'Planlæg prøver på 7–12 dage og serieproduktion på 25–35 dage fra bekræftet ordre og depositum, plus værktøjstid ved bestilling af en ny form. En fabrik, der oplyser markant kortere leveringstider end alle andre, citerer en brochure og ikke en tidsplan.',
      },
    ],
    faqs: [
      { q: 'Hvad er minimumsordren for specialfremstillede SUP-bræt?', a: 'Trinstyrede minimumsordrer er standarden: 1–2 stk til prøver, 5–10 stk ved co-branding, 20–50 stk til et pilotparti og 90–100+ stk pr. 150 m rulle til standardvolumen; projekter med en helt egen form kører i serieproduktion.' },
      { q: 'Kan jeg se en prøve før serieproduktionen?', a: 'Ja — prøver er klar på 7–12 dage. De fleste fabrikker trækker prøve- og formomkostningerne fra din første produktionsordre, når den bekræftes.' },
      { q: 'Hvordan verificerer jeg, at en SUP-fabrik er reel?', a: 'Bed om en live-visning af produktionshallen, kontroller, at fabrikken har en aktiv adresse i Qingdao eller et andet industrielt centrum, og bed om dokumentation fra tidligere eksportordrer. En prøveordre er det endelige bevis.' },
      { q: 'Hvad skal et tilbud fra en SUP-fabrik indeholde?', a: 'Enhedspris pr. bræt, værktøjs- eller formomkostninger, klargøring af grafiske filer, emballage, vilkår for QC og inspektion samt betalingsbetingelser.' },
    ],
    related: [
      { label: 'Vores OEM-/ODM-produktion', href: '/oem-manufacturing' },
      { label: 'Processen for udvikling af SUP-produkter', href: '/product-development' },
      { label: 'Fabrikkens kapacitet og faciliteter', href: '/factory' },
      { label: 'Sådan kontrollerer vi kvaliteten — 7 kontrolpunkter', href: '/quality' },
      { label: 'Guide til minimumsordre og fleksibelt branding (PDF)', href: '/oem-moq-guide' },
      { label: 'Verificer os: tillid og fabrikgarantier', href: '/oem-trust-assurance' },
      { label: 'Start et specialfremstillet SUP-projekt', href: '/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP under eget mærke: hvad du reelt får hos fabrikken',
    intro: [
      'Eget mærke er den hurtigste vej til at lancere et SUP-mærke: dit logo på en afprøvet platform, uden omkostningerne og risikoen ved at designe et bræt fra bunden. Her er, hvad et samarbejde med en leverandør af specialfremstillede SUP-bræt reelt indebærer.',
    ],
    sections: [
      {
        title: 'Eget mærke betyder afprøvede platforme',
        body: 'Du bygger videre på platforme, som fabrikken allerede bygger og tester — allround, touring, yoga, racing med mere. Fabrikken tilpasser branding, grafik og finish, hvilket holder omkostningerne lave og leveringstiderne korte. Minimumsordrerne er trinstyrede: co-branding fra 5–10 stk, pilotpartier fra 20–50 stk og 90–100+ stk pr. 150 m rulle til standardvolumen under eget mærke.',
      },
      {
        title: 'Branding går længere end logoet',
        body: 'Eget mærke omfatter tryk af dit logo (digitalt eller silketryk), egne farver, EVA-måtter i dit logo, branding af tilbehør (pagaj, pumpe, leash), design af detailemballage og endda salgsstånd. Send filerne, så udarbejder fabrikken en visuel korrektur før produktionen.',
      },
      {
        title: 'Hvad fabrikken håndterer for dig',
        body: 'En fuldservice-SUP-fabrik står for klargøring af grafiske filer, materialindkøb, prøveproduktion, en QC-kontrolliste på 100 punkter for montagen, trykprøvninger og eksportdokumentation (faktura, pakliste, oprindelsesbevis). Du vurderer korrekturerne og godkender prøven — resten kører fabrikken.',
      },
      {
        title: 'Hvad der er dit: mærke, marked, kunde',
        body: 'I modellen med eget mærke bygger fabrikken brættet, men mærket er dit. Seriøse producenter sælger ikke deres egne bræt på dit marked eller videresælger dit design til andre. Bed om markeds eksklusivitet i tilbuddet.',
      },
      {
        title: 'Omkostninger: prøve, form, klargøring af filer',
        body: 'Regn med tre typer gebyrer: prøvegebyret (7–12 dage), værktøjsomkostningen, når der skal bruges en ny form (minimumsordren afhænger af volumen), samt klargøring af grafiske filer til tryk. De fleste fabrikker trækker prøve- og formomkostningerne fra den første produktionsordre.',
      },
      {
        title: 'Fra ordre til færdig batch',
        body: 'Det typiske forløb under eget mærke: 30 % depositum sætter produktionen i gang, batchproduktionen afsluttes på 25–35 dage fra bekræftet ordre og depositum, og restbeløbet afregnes, når den godkendte batch er modtaget. Budgetter hele forløbet allerede ved din første ordre.',
      },
    ],
    faqs: [
      { q: 'Hvad er minimumsordren for SUP-bræt under eget mærke?', a: 'Co-branding kører fra 5–10 stk, pilotpartier fra 20–50 stk og standardvolumen under eget mærke fra 90–100+ stk pr. 150 m rulle; projekter med en helt egen form kører i serieproduktion.' },
      { q: 'Kan jeg sende mit eget logo og mine egne grafiske filer?', a: 'Ja — send logo og filer; fabrikken udarbejder en visuel korrektur før produktionen, så du kan godkende farver, placering og finish.' },
      { q: 'Er mit specialfremstillede SUP-design eksklusivt for mit mærke?', a: 'Ja, under standardbetingelser for eget mærke. Bed om en eksklusivitetsklausul i din købsaftale; fabrikker som vores videresælger ikke et design med dit mærke.' },
      { q: 'Hvor lang tid tager en ordre af SUP-bræt under eget mærke?', a: 'Prøver sendes på 7–12 dage; batchproduktionen afsluttes på 25–35 dage fra bekræftet ordre og depositum. Budgetter 8–12 uger til det første fulde forløb.' },
    ],
    related: [
      { label: 'Løsninger for SUP under eget mærke', href: '/solutions/private-label-sup' },
      { label: 'Se de afprøvede platforme', href: '/products/all-around' },
      { label: 'OEM-/ODM-produktion', href: '/oem-manufacturing' },
      { label: 'Start et specialfremstillet SUP-projekt', href: '/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Køb af SUP-flåder til udlejning, resorter og klubber',
    intro: [
      'Flådekøbere har brug for andre svar end slutbrugere: holdbarhed pr. tur, standardiserede reservedele, mængder i størrelsesordenen og en leverandør, der leverer sæson efter sæson. Her er, hvad du skal planlægge, før du bestiller din første flåde.',
    ],
    sections: [
      {
        title: 'Standardiser på en eller to specifikationer',
        body: 'Flådedrift bygger på standardisering: en brætstørrelse (normalt 10\'6"–11\'0" × 32") til de fleste gæster, en holdbar udstyrspakke og et sæt reservedele. Det gør reparationer, oplæring af personale, opbevaring og genbestilling enklere. Hold dig fra at købe ti forskellige modeller.',
      },
      {
        title: 'Bræt til tungt brug er et andet produkt',
        body: 'Et udlejringsbræt arbejder gennem snesevis af ture pr. sæson. Angiv tykkere PVC-lag, forstærkede kantlister og tungere tilbehør sammenlignet med detailbræt. Spørg fabrikken, hvordan flådespecifikationen adskiller sig fra forbrugerudgaven — en reel fabrik har begge dele.',
      },
      {
        title: 'Tilpas antallet til efterspørgslen',
        body: 'Beregn flådens størrelse ud fra den daglige omsætning og sæsonens længde: 20–30 bræt dækker en mindre udlejning, over 100 et travlt resort eller en klub. Bed fabrikken om anbefalinger tilpasset dit efterspørgselsmønster.',
      },
      {
        title: 'Køb reservedele sammen med flåden',
        body: 'Bestil reserveventiler, reparationssæt, pumper, leash og pagaj inden for samme ordre — nu koster de næsten intet pr. stk, og i løbet af sæsonen er de svære at få fat i. Bed fabrikken om en anbefalet andel reservedele (normalt 5–10 % af flådens størrelse til forbrugsvarer).',
      },
      {
        title: 'Bestil mod sæsonen, ikke under den',
        body: 'Produktionen kører 25–35 dage fra bekræftet ordre og depositum. For at brættene skal ligge på stranden til foråret, bekræfter du ordrerne i det sene efterår, så produktionen lander før sæsonen.',
      },
      {
        title: 'Mærk flåden for værdi ved videresalg',
        body: 'Flådebræt kan bære dit logo, et nummereringssystem til udlejning og farvekode efter størrelse. Silketryk af logo på serier fra 200+ stk er omkostningseffektivt, og en mærket flåde er samtidig markedsføring på vandet.',
      },
    ],
    faqs: [
      { q: 'Hvad er det bedste SUP til en udlejningsflåde?', a: 'Et forstærket allround-bræt på 10\'6"–11\'0" × 32" er branchestandarden — stabilt for begyndere, holdbart ved daglig brug og let at servicere.' },
      { q: 'Hvor mange bræt har en udlejningsvirksomhed brug for?', a: 'Planlæg 20–30 bræt til en mindre udlejning, og skaler efter omsætningen: over 100 stk til travle resorter og klubber. Reservedele bør udgøre 5–10 % af flådens størrelse.' },
      { q: 'Kan flådebræt have vores logo?', a: 'Ja — silketryk af logo, udlejningsnumre og farvekodede dæk er almindelige tilpasninger, især omkostningseffektive fra 200 stk.' },
      { q: 'Hvor lang tid tager en flådeordre?', a: 'Prøver på 7–12 dage, produktion på 25–35 dage fra bekræftet ordre og depositum — derfor skal flådeordrer afgives lang tid før sæsonen starter.' },
    ],
    related: [
      { label: 'Løsninger til resorter og klubber', href: '/solutions/resort-sup' },
      { label: 'Case study: udlejningsflåde på flere lokationer', href: '/projects/rental-fleet-multi-site' },
      { label: 'Platforme til flåder', href: '/products/all-around' },
      { label: 'Tal med en projektspecialist', href: '/contact' },
    ],
  },
]

export const GUIDES_FI: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Näin valitset SUP-lautasi',
    intro: [
      'Ensimmäisen puhallettavan SUP-lautasi valinta ratkeaa laudan koon, leveyden, rakenteen ja pakkaussisällön kautta. Tässä on, millä on oikeasti merkitystä — selkein sanoin.',
    ],
    sections: [
      {
        title: 'Pituus ja tilavuus',
        body: 'Pidemmät laudat (11–12 jalkaa) liukuvat kauemmas yhdellä veto-iskulla ja kulkevat suoremmin — ihanteellisia touring-melontaan ja pitkille matkoille. Lyhyemmät laudat kääntyvät helpommin. Useimmille melojille paras valinta on allround-lauta noin 10′6″–11′0″.',
      },
      {
        title: 'Leveys ja vakaus',
        body: 'Leveys vaikuttaa vakauteen enemmän kuin mikään muu tekijä. 32 tuuman kansi on anteeksiantava aloittelijalle ja tarpeeksi vakaa joogaan; 30 tuuman laudat sopivat kevyemmille tai kokeneemmille melojille, jotka arvostavat nopeutta ja ketteryyttä.',
      },
      {
        title: 'Rakenteen laatu',
        body: 'Etsi sotilaskäyttöön tarkoitettua drop-stitch-PVC-ydintä, jonka työpaine on vähintään 15 PSI, kaksoislaminoitua PVC:tä ja vahvistettuja kantisapsoja. Nämä määrittävät laudan jäykkyyden tunteen ja sen, kuinka kauan se kestää päivittäisessä käytössä.',
      },
      {
        title: 'Mitä laatikossa pitää olla',
        body: 'Täydellinen paketti säästää sekä rahaa että vaivaa: lauta, 3-osainen säädettävä mela, kaksitoiminen painemittarilla varustettu pumppu, kela-hihna, evä tai evät, reppute ja korjaussarja.',
      },
    ],
    faqs: [
      { q: 'Minkä kokoinen SUP-lauta minä tarvitsen?', a: 'Useimmat aloittelijat valitsevat allround-laudan, joka on noin 11′0″ × 32″ × 6″ — vakaa, monikäyttöinen ja helppo kuljettaa. Raskaammat melojat tai pidemmän matkan tavoittelijat kannattaa valita isompi koko.' },
      { q: 'Onko puhallettava SUP-lauta yhtä jäykkä kuin kovalauta?', a: 'Moderni drop-stitch-lauta 15–20 PSI:n paineella on lähes yhtä jäykkä kuin aloittelutason kovalauta — ja se mahtuu repputeun.' },
    ],
    related: [
      { label: 'Selaa SUP-alustojamme', href: '/fi/products' },
      { label: 'Puhallettava vai kovalauta', href: '/fi/inflatable-vs-hardboard' },
      { label: 'OEM-tuotanto', href: '/fi/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Aloittelijan opas melontaan',
    intro: [
      'Kaikki, mitä tarvitset ensimmäisiin vetoihisi vedellä: täyttäminen, ensimmäinen koho kantaan, perusmelontateko ja se, miten pidät huolta turvallisuudesta rohentuessasi.',
    ],
    sections: [
      {
        title: 'Täytä ilma paineeseen, ei tunteeseen',
        body: 'Täytä lauta ilmoitettuun paineeseen (normaalisti 15 PSI) pumpun painemittarilla. 10 PSI:n paineessa lauta tuntuu hyvältä nurmikolla, mutta taipuu voimakkaasti vedellä. Tarkista paine lämpiminä päivinä — aurinko lämmittää sisällä olevaa ilmaa ja paine nousee.',
      },
      {
        title: 'Ensimmäiset askeleet laudalla',
        body: 'Lähde liikkeelle rannalta tai matalasta lähtöpaikasta: aloita polvistuen ja nouse jalat toinen kerrallaan laudan keskilinjan yli. Pidä jalat hartian levyisinä, polvet rentoina ja katso horisonttiin — lauta seuraa katsetasi.',
      },
      {
        title: 'Perusmelontateko',
        body: 'Ojenna mela eteenpäin, upota kärki kokonaan veteen ja vedä se laudan reunaa pitkin samalla kun käännät vartaloasi. Vaihda puolta muutaman vedon välein, jotta kulkusuunta säilyy; muutama veto yhdellä puolella kääntää suuntaa.',
      },
      {
        title: 'Harjoittele putoamista ensin',
        body: 'Veteen kaatuminen kuuluu oppimiseen. Harjoittele uudelleen nousua matalassa vedessä: uinu keskikkahvaan, potkaise jalkasi pinnalle ja vedä itsesi laudalle yhdellä liikkeellä.',
      },
    ],
    faqs: [
      { q: 'Minkä kauan SUP-melonnan opiskelu kestää?', a: 'Useimmat voivat meloa miellyttävästi tasaisella vedellä jo ensimmäisen tunnin aikana. Varmuus käänteissä, tuulessa ja pitemmillä matkoilla syntyy muutaman harjoittelukerran myötä.' },
      { q: 'Täytyykö minun olla hyväkuntoinen?', a: 'Ei — SUP on erittäin helposti lähestettävä laji. Tasapaino, keskivartalon voima ja kestävyys kehittyvät luonnostaan säännöllisen melonnan myötä.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Puhallettava vai kovalauta',
    intro: [
      'Nämä kaksi rakennetyyppää voittavat kummallakin omassa tilanteessaan. Tässä on rehellinen vertailu virkistymelajille, seuroille ja vuokrausyrityksille.',
    ],
    sections: [
      {
        title: 'Kuljetettavuus ja säilytys',
        body: 'Puhallettavat laudat tyhjennetään ilmasta ja pakataan repputeun, joka sopii auton tavaratilaan, matkailuautoon tai kotikaappiin — ja ne ovat oletusvalinta matkailuun. Kovalaudat vaativat kattotelineen, säilytystilaa ja huolellisempaa käsittelyä.',
      },
      {
        title: 'Jäykkyys ja suorituskyky',
        body: 'Premium-kovalaudat ovat jäykempiä ja reagoivampia korkealla suorituskykytasolla. Virkistysnopeuksilla hyvin valmistettu drop-stitch-lauta 15–20 PSI:n paineella antaa vastaavan tuloksen murto-osalla säilytyskustannuksista.',
      },
      {
        title: 'Kestävyys',
        body: 'Puhallettavat PVC-laudat sietävät laiturin aiheuttamia naarmuja ja rantaan iskeytymiä, jotka halkaisisivat kovan kuoren — tärkeä syy sille, että vuokrauslaivat ja resortit valitsevat puhallettavat laudat päivittäiseen asiakaskäyttöön.',
      },
      {
        title: 'Omistamisen kokonaiskustannus',
        body: 'Puhallettavien lautojen lähetys, säilytys ja ylläpito maksavat vähemmän, ja ne kestävät kovempaa käsittelyä. Useimmille käyttäjille ja laivoille puhallettava lauta on parempi allround-valinta.',
      },
    ],
    faqs: [
      { q: 'Mikä on parempi aloittelijalle?', a: 'Puhallettavat laudat — vakaita, anteeksiantavia, helposti säilytettäviä ja tarpeeksi kestäviä aloittelijoiden aiheuttamiin naarmuihin.' },
      { q: 'Ollako puhallettava SUP yhtä nopea kuin kovalauta?', a: 'Virkistysnopeuksilla ero on pieni. Kovalaudat voittavat selvästi vain kilpailu- ja suorituskykytilanteissa.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Turvallisuus vedellä',
    intro: [
      'Turvallinen veto on hauska veto. Nämä perusjutut koskevat yhtä hyvin järviä, jokia kuin rannikkovesiäkin.',
    ],
    sections: [
      {
        title: 'Tarkista tuuli ja sääennuste',
        body: 'Tuuli mereltä on klassinen SUP-ansa: se vie sinut kauemmas rannasta kuin pystyt meloen päälle takaisin. Tarkista sääennuste, ja kun olet epävarma, jää suojattuihin vesiin.',
      },
      {
        title: 'Käytä aina hihnaa',
        body: 'Kela-hihna pitää laudan ulottuvilla, jos putoat veteen — lauta on kelluvuusvälineesi. Valitse olosuhteisiin sopiva hihna: kela tyynelle vedelle, suora hihna aalloille.',
      },
      {
        title: 'Pelastusliive ja henkilökohtainen turvallisuus',
        body: 'Käytä kelluntavälinettä, kun olosuhteet tai sääntö sitä vaativat. Ota mukaan puhallin, kerro jollekin reittisi ja suunnittelemaasi paluuaika sekä harkitse puhelinta vedenpitävässä pussissa.',
      },
      {
        title: 'Tunne rajoitteesi',
        body: 'Kerää kokemusta tasaisella vedellä ennen tuulta tai virtaa. Kunnioita kylmää vettä — se syö voimat nopeasti. Älä koskaan melo yksin syrjäisillä tai avoimilla vesialueilla ilman suunnitelmaa.',
      },
    ],
    faqs: [
      { q: 'Tarvitseeko SUP-laudalle pelastusliivin?', a: 'Vaatimukset vaihtelevat maan ja vesialueen mukaan. Vaikka liivi olisi vapaaehtoinen, hihna liivin kanssa on vastuullinen vähimmäisvarustus, ja lasten on aina käytettävä oikean kokoinen liivi.' },
      { q: 'Onko järvellä turvallista meloa SUP:lla?', a: 'On — tyynet järvet ovat ihanteellisia oppimiseen. Tarkista tuulen suunta, pysy näkyvissä veneliikenteelle ja vältä vilkkaita laivaväyliä.' },
    ],
    related: [
      { label: 'Turvallisuusvälineet alustoillamme', href: '/fi/products' },
      { label: 'Laadunvalvonta tehtaalla', href: '/fi/quality' },
      { label: 'Valitse ensimmäinen lauttasi', href: '/fi/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Näin valitset räätälöityjen SUP-lautojen OEM-tehtaan',
    intro: [
      'Puhallettavien SUP-lautojen ostaminen omalla merkilläsi on yksi päätös: mille tehtaalle luotat ensimmäisen eräsi. Tässä on, miten arvioit räätälöityjen SUP-lautojen valmistajan ennen kuin lähetät tilauksen.',
    ],
    sections: [
      {
        title: 'Aloita koetilauksella, älä MOQ-keskustelulla',
        body: 'Tehdas, joka puhuu vain minimitilauksista, on merkki kauppapisteestä, ei tehtaasta. Todelliset valmistajat tarjoavat porrastetut minimimäärät — yhteisbrändiys 5–10 kpl:stä, pilottierät 20–50 kpl:stä, vakiomäärät 90–100+ kpl 150 m rullaa kohti, ja täysin oman muodon projektit vakiomäärissä. Tilaa ensin pieni erä: se testaa viestinnän, spesifikaation noudattamisen ja näytteen laadun ilman että panostat koko lanseeraukseesi.',
      },
      {
        title: 'Katso, mitä oikeasti tehdään omassa talossa',
        body: 'Drop-stitch-SUP-tuotannossa on neljä ydintä vaihetta: materiaalin laminointi, hitsaus, painatus ja kokoonpano. Aito tehdas tekee kaiken saman katon alla ja antaa sinun tarkastaa tuotantohallin. Jos myyjä ei voi näyttää tuotantolinjaa, ostat todennäköisesti välittäjän kautta ilman laatua tai toimitusaikaa koskevaa kontrollia.',
      },
      {
        title: 'Näytteen on vastattava massatuotantoa',
        body: 'Käsin viimeistelty näyte on helppo; yhdenmukainen massatuotanto on vaikeaa. Kysy, miten tehdas varmistaa toistettavuuden: materiaalierien kirjaukset, hitsausparametrit ja QC-tarkistuslista, joka ajetaan jokaiselle yksittäiselle laudalle — ei vain hyväksymillesi näytteelle.',
      },
      {
        title: 'Tiedä kustannukset ennen tilausta',
        body: 'Pyydä koko kustannuskuva kirjallisesti: yksikköhinta määrän mukaan, työkalukustannukset tai muotin kustannukset, jos haluat uuden muodon, grafiikan valmistelu ja painatus sekä pakkaus.',
      },
      {
        title: 'Pyydä kolmannen osapuolen tarkastus',
        body: 'Hyvämaineiset OEM-SUP-tehtaat suostuvat ennen lähetystä tehtäviin tarkastuksiin — monet merkit varaavat riippumattoman QC-käynnin per kontti. Varmista, että tehdas voi järjestää tarkastukset näyte- ja tuotantoerille ja että hylätyt yksiköt (esimerkiksi laudat, jotka menettävät yli 5 % paineesta) poistetaan erästä.',
      },
      {
        title: 'Toimitusajat, jotka pitävät',
        body: 'Puhallettavissa SUP-lautoissa odota näytteet 7–12 päivään ja erätuotanto 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen, plus työkaluaika, kun tilaat uuden muodon. Tehdas, joka lupaa selvästi lyhyemmät ajat kuin kaikki muut, lukee arvot esitteestä eikä aikataulusta.',
      },
    ],
    faqs: [
      { q: 'Mikä on räätälöityjen SUP-lautojen minimitilaus (MOQ)?', a: 'Porrastetut minimimäärät ovat standardi: 1–2 kpl näytteisiin, 5–10 kpl yhteisbrändiykseen, 20–50 kpl pilottierään ja 90–100+ kpl 150 m rullaa kohti vakiomääriä; täysin oman muodon projektit ajetaan vakiomäärissä.' },
      { q: 'Voinko nähdä näytteen ennen massatuotantoa?', a: 'Kyllä — näytteet ovat valmiit 7–12 päivässä. Useimmat tehtaat hyvittävät näyte- ja muottikustannukset ensimmäisestä tuotantotilauksestasi, kun se on vahvistettu.' },
      { q: 'Miten varmistan, että SUP-tehdas on aito?', a: 'Pyydä reaaliaikainen videokatsaus tuotantohallista, tarkista että tehtaalla on toimiva osoite Qingdaossa tai muussa teollisuuskeskuksessa, ja pyydä dokumentteja aiemmista vientitilauksista. Koetilaus on lopullinen todiste.' },
      { q: 'Mitä SUP-tehtaan tarjouksen pitää sisältää?', a: 'Yksikköhinta laudalta, työkalukustannukset tai muottikustannukset, grafiikan valmistelu, pakkaus, QC- ja tarkastusehdot sekä maksuehdot.' },
    ],
    related: [
      { label: 'OEM-/ODM-tuotantomme', href: '/fi/oem-manufacturing' },
      { label: 'SUP-tuotteen kehitysprosessi', href: '/fi/product-development' },
      { label: 'Tehtaan kapasiteetti ja laitos', href: '/fi/factory' },
      { label: 'Näin valvomme laatua — 7 tarkastusporttia', href: '/fi/quality' },
      { label: 'Minimitilaus (MOQ) ja joustava brändäys -opas (PDF)', href: '/fi/oem-moq-guide' },
      { label: 'Varmista meidät: luottamus ja tehtaan takeet', href: '/fi/oem-trust-assurance' },
      { label: 'Käynnistä räätälöity SUP-projekti', href: '/fi/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Oma brändi SUP: mitä tehtaalta oikeasti saat',
    intro: [
      'Oma brändi on nopein tie SUP-merkin lanseeraukseen: logosi todennetulla alustalla, ilman laudan suunnittelusta aiheutuvia kustannuksia ja riskejä. Tässä on, mitä yhteistyö räätälöityjen SUP-lautojen valmistajan kanssa oikeasti sisältää.',
    ],
    sections: [
      {
        title: 'Oma brändi tarkoittaa todennettuja alustoja',
        body: 'Aloitat alustoista, joita tehdas jo valmistaa ja testaa — allround, touring, yoga, race ja niin edelleen. Tehdas räätälöi brändäyksen, grafiikat ja viimeistelyn, mikä pitää kustannukset alhaisina ja toimitusajat lyhyinä. Minimimäärät ovat porrastettuja: yhteisbrändiys 5–10 kpl:stä, pilottierät 20–50 kpl:stä ja 90–100+ kpl 150 m rullaa kohti oman brändin vakiomääriä.',
      },
      {
        title: 'Brändäys ulottuu logon ulkopuolelle',
        body: 'Oma brändi kattaa logosi painatuksen (digitaalisesti tai silkkipainona), omat väriryhmät, muotoon leikatut EVA-liukumatot logollasi, lisävarusteiden brändäyksen (mela, pumppu, hihna), vähittäispakkauksen suunnittelun ja jopa myyntipisteiden näyttelypisteet. Lähetä aineistosi, niin tehdas tekee visuaalisen vedoksen ennen tuotantoa.',
      },
      {
        title: 'Mitä tehdas hoitaa puolestasi',
        body: 'Täyden palvelun SUP-tehdas hoitaa grafiikan valmistelun, materiaalien hankinnan, näytetuotannon, 100 pisteen kokoonpanon QC-tarkistuslistan, painetestin ja vienti-asiakirjat (lasku, pakkausluettelo, alkuperätodistus). Sinä tarkastat vedokset ja hyväksyt näytteen — tehdas hoitaa kaiken muun.',
      },
      {
        title: 'Mitä sinulle kuuluu: brändi, markkina, asiakas',
        body: 'Oman brändin mallissa tehdas valmistaa laudat ja brändi on sinun. Vakavaraiset valmistajat eivät myy omia lautojaan markkinoillesi eivätkä myy räätälöityä suunnittelua muille. Pyydä tarjoukseen markkinaeksklusiivisuus.',
      },
      {
        title: 'Kustannukset: näyte, muotti, grafiikan valmistelu',
        body: 'Odota kolmenlaisia maksuja: näytemaksu (7–12 päivää tuotantoon), työkalukustannukset, kun tarvitaan uusi muotti (vakiomäärän minimitilaus), sekä painatuksen grafiikan valmistelu. Useimmat tehtaat hyvittävät näyte- ja muottikustannukset ensimmäisestä tuotantotilauksestasi.',
      },
      {
        title: 'Tilauksesta valmiiseen erään',
        body: 'Tyypillinen oman brändin tuotanto: 30 % käsiraha käynnistää tuotannon, erätuotanto valmistuu 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen, ja loppusumma selvitetaan hyväksytyn erän vastaanottamista vastaan. Budettoi koko prosessi jo ensimmäiseen tilaukseesi.',
      },
    ],
    faqs: [
      { q: 'Mikä on oman brändin SUP-lautojen minimitilaus (MOQ)?', a: 'Yhteisbrändiys alkaa 5–10 kpl:stä, pilottierät 20–50 kpl:stä ja oman brändin vakiomäärät 90–100+ kpl 150 m rullaa kohti; täysin oman muodon projektit ajetaan vakiomäärissä.' },
      { q: 'Voinko lähettää oman logoni ja omat grafiikkani?', a: 'Kyllä — lähetä logo ja aineistot; tehdas tekee visuaalisen vedoksen ennen tuotantoa, joten voit hyväksyä värit, sijainnin ja viimeistelyn.' },
      { q: 'Onko räätälöity SUP-suunnitelmani yksinomainen brändilleni?', a: 'Kyllä, oman brändin vakioehtojen mukaisesti. Pyydä ostosopimukseen eksklusiivisuuslause; meidän kaltaisemme tehtaat eivät myy brändattua suunnittelua eteenpäin.' },
      { q: 'Minkä kauan oman brändin SUP-tilaus kestää?', a: 'Näytteet lähetetään 7–12 päivässä; erätuotanto valmistuu 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen. Budettoi ensimmäiseen täyteen tuotantoon 8–12 viikkoa.' },
    ],
    related: [
      { label: 'Oman brändin SUP-ratkaisut', href: '/fi/solutions/private-label-sup' },
      { label: 'Selaa todennettuja alustoja', href: '/fi/products/all-around' },
      { label: 'OEM-/ODM-tuotanto', href: '/fi/oem-manufacturing' },
      { label: 'Käynnistä räätälöity SUP-projekti', href: '/fi/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP-laivojen hankinta vuokraukseen, resorteille ja seuroille',
    intro: [
      'Laivaston ostajat tarvitsevat erilaiset vastaukset kuin loppukäyttäjät: kestävyys vetoa kohden, standardoidut varaosat, volyymimäärät ja toimittaja, joka toimittaa kausi kauden jälkeen. Tässä on, mitä suunnitella ennen ensimmäisen laivaston tilaamista.',
    ],
    sections: [
      {
        title: 'Standardoi yhteen tai kahteen spesifikaatioon',
        body: 'Laivastotoiminta perustuu standardointiin: yksi lauta koko (yleensä 10′6″–11′0″ × 32″) useimmille asiakkaille, yksi kulutuskestävä paketti ja yksi varaosasetti. Se yksinkertaistaa korjaukset, henkilökunnan koulutuksen, säilytyksen ja uudelleentilaukset. Vältä kymmenen eri mallin ostamista.',
      },
      {
        title: 'Raskaan käytön laudat ovat eri tuote',
        body: 'Vuokrauslaudan kestää kymmeniä vetoja kaudessa. Määrittele paksummat PVC-kerrokset, vahvistetut kantisapsot ja raskaammat lisävarusteet verrattuna vähittäislautaan. Kysy tehtaalta, miten laivastospesifikaatio eroaa kuluttajaversiosta — aidolla tehtaalla on molemmat.',
      },
      {
        title: 'Sovelluta määrät kysyntään',
        body: 'Laske laivaston koko päivittäisen vaihtuvuuden ja kauden pituuden perusteella: 20–30 lautaa riittää pieneen pisteeseen, yli 100 vilkkaaseen resortiin tai seuraan. Pyydä tehtaalta määräsuositus, joka vastaa kysymänttäsi.',
      },
      {
        title: 'Osta varaosat laivaston mukana',
        body: 'Tilaa varaventtiilit, korjaussarjat, pumput, hihnat ja melat samassa tilauksessa — ne maksavat nyt vähän per kpl, mutta niiden hankinta kauden aikana on hankalaa. Pyydä tehtaalta suositeltu varaosasuhde (kulutustavaroissa yleensä 5–10 % laivaston koosta).',
      },
      {
        title: 'Tilaa ennen kautta, ei sen aikana',
        body: 'Tuotanto kestää 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen. Jotta laudat olisivat rannalla keväällä, vahvista tilaukset myöhään syksyllä, niin tuotanto valmistuu ennen kautta.',
      },
      {
        title: 'Brändää laivasto jälleenmyynnin arvoa varten',
        body: 'Laivastolaudat voivat kantaa logosi, vuokrausnumeroinnin ja värikoodauksen koon mukaan. Silkkipainetut logot 200+ kpl:n erissä ovat kustannustehokkaita, ja brändätty laivasto toimii samalla markkinointina vedellä.',
      },
    ],
    faqs: [
      { q: 'Mikä on paras SUP vuokrauslaivastoon?', a: 'Vahvistetun rakenteen allround-lauta 10′6″–11′0″ × 32″ on alan standardi — vakaa aloittelijalle, kestävä päivittäiseen käyttöön ja helppo huollettavaksi.' },
      { q: 'Kuinka monta lautaa vuokrausyritys tarvitsee?', a: 'Suunnittele pieneen vuokrauspisteeseen 20–30 lautaa ja skaalaa vaihtuvuuden mukaan: yli 100 kpl vilkkaisiin resorteihin ja seuroihin. Varaosien osuuden tulisi olla 5–10 % laivaston koosta.' },
      { q: 'Voiko laivastolaudoissa olla logomme?', a: 'Kyllä — silkkipainetut logot, vuokrausnumerointi ja värikoodatut kannet ovat tavallisia räätälöintejä ja erityisen kustannustehokkaita 200 kpl:stä alkaen.' },
      { q: 'Minkä kauan laivastotilaus kestää?', a: 'Näytteet 7–12 päivässä, tuotanto 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen — joten tee laivastotilaukset hyvissä ajoin ennen kauden alkua.' },
    ],
    related: [
      { label: 'Ratkaisut resorteille ja seuroille', href: '/fi/solutions/resort-sup' },
      { label: 'Tapaus: vuokrauslaivasto useilla paikoilla', href: '/fi/projects/rental-fleet-multi-site' },
      { label: 'Laivastoluokan alustat', href: '/fi/products/all-around' },
      { label: 'Puhu projektispecialistille', href: '/fi/contact' },
    ],
  },
]

export const GUIDES_RU: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Как выбрать SUP-доску',
    intro: [
      'Выбор первой надувной SUP-доски сводится к размеру доски, ширине, конструкции и комплектации. Вот что действительно важно — простым языком.',
    ],
    sections: [
      {
        title: 'Длина и объём',
        body: 'Более длинные доски (11–12 ft) уходят дальше с одного гребка весла и держат курс — идеальны для туринга и дальних переходов. Короткие доски легче поворачивают. Для большинства гребцов оптимальна универсальная доска примерно 10′6″–11′0″.',
      },
      {
        title: 'Ширина и устойчивость',
        body: 'Ширина влияет на устойчивость сильнее любого другого фактора. Палуба шириной 32 дюйма прощает ошибки новичку и достаточно устойчива для йоги; доски шириной 30 дюймов подходят более лёгким или опытным гребцам, которым нужны скорость и манёвренность.',
      },
      {
        title: 'Качество конструкции',
        body: 'Ищите сердцевину из ПВХ-ткани drop-stitch военного класса с рабочим давлением не менее 15 PSI, двойное ламинирование ПВХ и усиленную кромку. Именно они определяют жёсткость доски и срок её службы при ежедневной эксплуатации.',
      },
      {
        title: 'Что должно быть в комплекте',
        body: 'Полный комплект экономит деньги и нервы: доска, разборное весло с регулировкой, двусторонний насос с манометром, спиральный поводок, плавник(и), дорожный рюкзак и ремонтный комплект.',
      },
    ],
    faqs: [
      { q: 'Какого размера SUP-доска мне нужна?', a: 'Большинство новичков выбирают универсальную доску примерно 11′0″ × 32″ × 6″ — стабильную, универсальную и лёгкую в перевозке. Более тяжёлым гребцам или тем, кто идёт в дальние переходы, стоит взять размер больше.' },
      { q: 'Надувная SUP-доска такая же жёсткая, как жёсткая доска?', a: 'Современная надувная доска drop-stitch при 15–20 PSI по жёсткости близка к жёсткой доске начального уровня — и при этом складывается в рюкзак.' },
    ],
    related: [
      { label: 'Наши SUP-платформы', href: '/ru/products' },
      { label: 'Надувная или жёсткая доска', href: '/ru/inflatable-vs-hardboard' },
      { label: 'OEM-производство', href: '/ru/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Руководство по гребле для начинающих',
    intro: [
      'Всё, что нужно для первых выходов на воду: накачивание, первое вставание на доску, базовый гребок и правила безопасности, пока вы набираете уверенность.',
    ],
    sections: [
      {
        title: 'Накачивайте по спецификации, а не «на глаз»',
        body: 'Накачивайте доску до указанного рабочего давления (обычно 15 PSI) по манометру насоса. При 10 PSI доска кажется хорошей на траве, но на воде сильно прогибается. В тёплые дни проверяйте давление: солнце нагревает воздух внутри, и давление растёт.',
      },
      {
        title: 'Первые шаги на доске',
        body: 'Выходите на воду с берега или из мелководья: сначала встаньте на колени, затем поднимайтесь по одной ноге вдоль центральной линии доски. Стопы — на ширине плеч, колени слегка согнуты, взгляд — на горизонт: доска следует за глазами.',
      },
      {
        title: 'Базовый гребок',
        body: 'Протяните весло вперёд, полностью опустите лопасть в воду и проведите его вдоль борта, одновременно поворачивая корпус. Меняйте сторону каждые несколько гребков, чтобы плыть прямо; несколько гребков с одной стороны — чтобы повернуть.',
      },
      {
        title: 'Сначала отработайте падение',
        body: 'Падение в воду — часть обучения. Отработайте повторное высаживание на мелководье: доплывите до центральной ручки, оттолкнитесь ногами от поверхности и за одно движение втяните себя на доску.',
      },
    ],
    faqs: [
      { q: 'Сколько времени нужно, чтобы научиться грести на SUP?', a: 'Большинство людей уверенно гребут на спокойной воде уже во время первого часового занятия. Уверенность в поворотах, при ветре и на длинных дистанциях накапливается за несколько занятий.' },
      { q: 'Нужно ли мне быть в хорошей форме?', a: 'Нет — SUP очень доступен. При регулярной гребе вы естественным образом развиваете баланс, силу корпуса и выносливость.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Надувная доска или жёсткая',
    intro: [
      'У каждого из двух типов конструкции есть свои преимущества. Вот честное сравнение для отдыхающих гребцов, клубов и прокатных операторов.',
    ],
    sections: [
      {
        title: 'Переносимость и хранение',
        body: 'Надувные доски сдуваются и складываются в рюкзак, который помещается в багажник автомобиля, автодом или шкаф в квартире, и по умолчанию используются для поездок. Жёстким доскам нужны багажные рейлинги, место для хранения и более бережное обращение.',
      },
      {
        title: 'Жёсткость и характеристики',
        body: 'Премиальные жёсткие доски жёстче и отзывчивее на высоких скоростях. На прогулочных скоростях хорошо собранная надувная доска drop-stitch при 15–20 PSI даёт сопоставимый результат при несравнимо меньших затратах на хранение.',
      },
      {
        title: 'Долговечность',
        body: 'Надувные доски из ПВХ выдерживают удары о причалы и берег, которые треснули бы жёсткий корпус, — именно поэтому прокатные парки и курорты выбирают надувные доски для ежедневной эксплуатации гостями.',
      },
      {
        title: 'Совокупная стоимость владения',
        body: 'Надувные доски дешевле в доставке, хранении и обслуживании и выдерживают более грубое обращение. Для большинства пользователей и парков надувная доска — более выгодный универсальный вариант.',
      },
    ],
    faqs: [
      { q: 'Что лучше для начинающих?', a: 'Надувные доски — стабильные, прощающие ошибки, легко хранимые и достаточно прочные для тех повреждений, которые возникают у новичков.' },
      { q: 'Может ли надувная SUP быть такой же быстрой, как жёсткая доска?', a: 'На прогулочных скоростях разница невелика. Жёсткие доски заметно выигрывают только в гоночных и высокопроизводительных сценариях.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Техника безопасности на воде',
    intro: [
      'Безопасный выход — это удачный выход. Эти базовые правила одинаково применимы к озёрам, рекам и прибрежным маршрутам.',
    ],
    sections: [
      {
        title: 'Проверяйте ветер и прогноз',
        body: 'Наветренный ветер — классическая ловушка на SUP: он сносит вас от берега быстрее, чем вы успеваете грести обратно. Проверяйте прогноз, а если сомневаетесь, оставайтесь в защищённой воде.',
      },
      {
        title: 'Всегда используйте поводок',
        body: 'Спиральный поводок удерживает доску на расстоянии вытянутой руки, если вы упали, — доска служит вашим плавучим средством. Выбирайте поводок под условия: спиральный для спокойной воды, прямой для серфинга.',
      },
      {
        title: 'Спасательный жилет и личная безопасность',
        body: 'Используйте плавучий страховочный жилет, когда этого требуют условия или правила. Возьмите свисток, сообщите кому-нибудь свой маршрут и время возвращения и подумайте о телефоне в водонепроницаемом чехле.',
      },
      {
        title: 'Знайте свои пределы',
        body: 'Набирайте опыт на спокойной воде, прежде чем выходить на ветер или течение. Уважайте холодную воду — она быстро забирает силы. И никогда не гребдите в одиночку в удалённых или открытых акваториях без плана.',
      },
    ],
    faqs: [
      { q: 'Нужен ли спасательный жилет на SUP?', a: 'Требования различаются по странам и водным объектам. Даже там, где жилет необязателен, поводок вместе с плавучим жилетом — ответственный минимум, а дети всегда должны быть в правильно подогнанном спасательном жилете.' },
      { q: 'Безопасно ли гребсти на SUP на озере?', a: 'Да — спокойные озёра идеальны для обучения. Проверьте направление ветра, оставайтесь заметными для судоходства и избегайте оживлённых судовых путей.' },
    ],
    related: [
      { label: 'Средства безопасности на наших платформах', href: '/ru/products' },
      { label: 'Контроль качества на фабрике', href: '/ru/quality' },
      { label: 'Выберите свою первую доску', href: '/ru/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Как выбрать OEM-фабрику индивидуальных SUP-досок',
    intro: [
      'Покупка надувных SUP-досок под собственной маркой сводится к одному решению: какой фабрике вы доверите первую партию. Вот как оценить производителя индивидуальных SUP-досок до отправки заказа.',
    ],
    sections: [
      {
        title: 'Начните с пробного заказа, а не с разговора о MOQ',
        body: 'Фабрика, которая говорит только о минимальных партиях, — признак торгового офиса, а не производства. Настоящие производители предлагают ступенчатые минимальные объёмы: совместное брендирование от 5–10 шт, пилотные партии от 20–50 шт, стандартные объёмы от 90–100+ шт на 150 м рулона, а проекты с полностью индивидуальной пресс-формой — на объёмном уровне. Сначала закажите небольшую партию: это проверяет коммуникацию, дисциплину по спецификации и качество образца, не ставя на карту весь запуск.',
      },
      {
        title: 'Посмотрите, что действительно делается внутри',
        body: 'Производство SUP-досок drop-stitch включает четыре ключевых этапа: ламинирование материала, сварку, печать и сборку. Настоящая фабрика выполняет их все под одной крышей и позволяет вам проверить цех. Если продавец не может показать производственную линию, вы, скорее всего, покупаете через посредника без контроля над качеством и сроками поставки.',
      },
      {
        title: 'Образец должен совпадать с серийным производством',
        body: 'Образец, доведённый вручную, изготовить легко; стабильное серийное производство — сложно. Спросите, как фабрика обеспечивает повторяемость: журналы партий материалов, параметры сварки и контрольный лист контроля качества, который проходит по каждой отдельной доске, а не только по одобренному вами образцу.',
      },
      {
        title: 'Узнайте стоимость до отправки заказа',
        body: 'Получите полную картину затрат в письменном виде: цена за единицу в зависимости от количества, стоимость оснастки или пресс-формы, если нужна новая форма, подготовка графики и печать, а также упаковка.',
      },
      {
        title: 'Требуйте инспекцию третьей стороны',
        body: 'Надёжные OEM-фабрики SUP приветствуют предотгрузочные инспекции — многие бренды заказывают независимую проверку контроля качества на каждый контейнер. Убедитесь, что фабрика может организовать инспекцию образцов и серийных партий и что забракованные изделия (например, доски, теряющие более 5 % давления) исключаются из партии.',
      },
      {
        title: 'Сроки поставки, которые держатся',
        body: 'Для надувных SUP образцы готовы за 7–12 дней, а серийное производство занимает 25–35 дней после подтверждения заказа и аванса, плюс время на оснастку, если вы заказываете новую пресс-форму. Фабрика, которая называет заметно более короткие сроки, чем все остальные, берёт цифры из брошюры, а не из графика.',
      },
    ],
    faqs: [
      { q: 'Каков минимальный заказ (MOQ) индивидуальных SUP-досок?', a: 'Ступенчатые минимальные объёмы — стандарт: 1–2 шт для образцов, 5–10 шт для совместного брендирования, 20–50 шт для пилотной партии и 90–100+ шт на 150 м рулона для стандартных объёмов; проекты с полностью индивидуальной пресс-формой выполняются на объёмном уровне.' },
      { q: 'Можно ли увидеть образец до серийного производства?', a: 'Да — образцы готовы за 7–12 дней. Большинство фабрик засчитывают стоимость образца и пресс-формы в счёт первого производственного заказа после его подтверждения.' },
      { q: 'Как проверить, что SUP-фабрика настоящая?', a: 'Запросите видеообзор производственной площадки в реальном времени, проверьте наличие действующего адреса производства в Циндао или другом промышленном центре и запросите документы по предыдущим экспортным заказам. Пробный заказ — окончательное доказательство.' },
      { q: 'Что должно входить в оферту SUP-фабрики?', a: 'Цена за доску, стоимость оснастки или пресс-формы, подготовка графики, упаковка, условия контроля качества и инспекции, а также условия оплаты.' },
    ],
    related: [
      { label: 'Наше OEM / ODM производство', href: '/ru/oem-manufacturing' },
      { label: 'Процесс разработки продукта SUP', href: '/ru/product-development' },
      { label: 'Мощности и производственная площадка фабрики', href: '/ru/factory' },
      { label: 'Как мы контролируем качество — 7 контрольных точек', href: '/ru/quality' },
      { label: 'Руководство по MOQ и гибкому брендированию (PDF)', href: '/ru/oem-moq-guide' },
      { label: 'Проверьте нас: доверие и гарантии фабрики', href: '/ru/oem-trust-assurance' },
      { label: 'Запустите индивидуальный проект SUP', href: '/ru/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP под собственной маркой: что вы реально получаете от фабрики',
    intro: [
      'Private label — самый быстрый путь к запуску бренда SUP: ваш логотип на проверенной платформе, без затрат и рисков разработки доски с нуля. Вот что на самом деле включает работа с производителем индивидуальных SUP-досок.',
    ],
    sections: [
      {
        title: 'Private label — это проверенные платформы',
        body: 'Вы начинаете с платформ, которые фабрика уже производит и тестирует: универсальные, туринговые, для йоги, гонки и другие. Фабрика адаптирует брендирование, графику и отделку, что удерживает затраты на низком уровне и сокращает сроки. Минимальные объёмы ступенчатые: совместное брендирование от 5–10 шт, пилотные партии от 20–50 шт и 90–100+ шт на 150 м рулона для стандартного объёма под собственной маркой.',
      },
      {
        title: 'Брендирование не ограничивается логотипом',
        body: 'Private label включает нанесение вашего логотипа (цифровая или трафаретная печать), собственные цветовые сочетания, EVA-коврики, вырезанные по форме доски и с вашим логотипом, брендирование аксессуаров (весло, насос, поводок), дизайн розничной коробки и даже стенды для точек продаж. Пришлите макеты, и фабрика изготовит визуальный образец до начала производства.',
      },
      {
        title: 'Что фабрика берёт на себя',
        body: 'Фабрика полного цикла берёт на себя подготовку графики, закупку материалов, изготовление образцов, контрольный лист проверки сборки из 100 пунктов, испытание под давлением и экспортную документацию (счёт, упаковочный лист, сертификат происхождения). Вы согласуете макеты и утверждаете образец — всё остальное делает фабрика.',
      },
      {
        title: 'Что принадлежит вам: бренд, рынок, клиент',
        body: 'При схеме private label фабрика производит доски, а бренд принадлежит вам. Надёжные производители не продают собственные доски на вашем рынке и не передают ваш индивидуальный дизайн другим. Запросите в оферте эксклюзивность по рынку.',
      },
      {
        title: 'Затраты: образец, пресс-форма, подготовка графики',
        body: 'Предусмотрите три вида платежей: стоимость образца (7–12 дней на изготовление), стоимость оснастки, когда требуется новая пресс-форма (минимальный заказ объёмного уровня), и подготовка графики к печати. Большинство фабрик засчитывают стоимость образца и пресс-формы в счёт первого производственного заказа.',
      },
      {
        title: 'От заказа до готовой партии',
        body: 'Типичный запуск под собственной маркой: аванс 30 % запускает производство, серийная партия готова через 25–35 дней после подтверждения заказа и аванса, а остаток оплачивается по приёмке одобренной партии. Заложите бюджет на весь цикл уже в первый заказ.',
      },
    ],
    faqs: [
      { q: 'Каков минимальный заказ (MOQ) SUP-досок под собственной маркой?', a: 'Совместное брендирование начинается с 5–10 шт, пилотные партии — с 20–50 шт, стандартный объём под собственной маркой — 90–100+ шт на 150 м рулона; проекты с полностью индивидуальной пресс-формой выполняются на объёмном уровне.' },
      { q: 'Можно ли прислать свой логотип и свою графику?', a: 'Да — пришлите логотип и макеты; фабрика делает визуальный образец до производства, чтобы вы утвердили цвета, расположение и отделку.' },
      { q: 'Эксклюзивен ли мой индивидуальный дизайн SUP для моего бренда?', a: 'Да, в рамках стандартных условий private label. Попросите включить пункт об эксклюзивности в договор купли-продажи; такие фабрики, как наша, не перепродают брендированный дизайн.' },
      { q: 'Сколько занимает заказ SUP под собственной маркой?', a: 'Образцы отправляются за 7–12 дней; серийное производство завершается через 25–35 дней после подтверждения заказа и аванса. На первый полный цикл заложите 8–12 недель.' },
    ],
    related: [
      { label: 'Решения для SUP под собственной маркой', href: '/ru/solutions/private-label-sup' },
      { label: 'Посмотрите проверенные платформы', href: '/ru/products/all-around' },
      { label: 'OEM / ODM производство', href: '/ru/oem-manufacturing' },
      { label: 'Запустите индивидуальный проект SUP', href: '/ru/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Закупка парка SUP-досок для проката, курортов и клубов',
    intro: [
      'Покупателям парков нужны другие ответы, чем конечным пользователям: ресурс доски на одну сессию, стандартизированные запчасти, объёмные количества и поставщик, который работает сезон за сезоном. Вот что нужно спланировать до заказа первого парка.',
    ],
    sections: [
      {
        title: 'Стандартизируйте на одну-две спецификации',
        body: 'Парковая работа строится на стандартизации: один размер доски (обычно 10′6″–11′0″ × 32″) для большинства гостей, один износостойкий комплект и один набор запчастей. Это упрощает ремонт, обучение персонала, хранение и повторные заказы. Не поддавайтесь соблазну купить десять разных моделей.',
      },
      {
        title: 'Доски для интенсивной эксплуатации — другой продукт',
        body: 'Прокатная доска выдерживает десятки сессий за сезон. Задайте более толстые слои ПВХ, усиленную кромку и более надёжные аксессуары по сравнению с розничными досками. Спросите у фабрики, чем парковая спецификация отличается от потребительской версии: у настоящего производства есть обе.',
      },
      {
        title: 'Рассчитывайте количество под спрос',
        body: 'Определите размер парка по ежедневной ротации и длительности сезона: 20–30 досок достаточно небольшой точке проката, более 100 — загруженному курорту или клубу. Запросите у фабрики рекомендации по количеству под ваш профиль спроса.',
      },
      {
        title: 'Покупайте запчасти вместе с парком',
        body: 'Заказывайте запасные клапаны, ремонтные комплекты, насосы, поводки и весла в том же заказе — сейчас они стоят немного за штуку, а в середине сезона их заказать сложно. Запросите у фабрики рекомендуемую долю запчастей (обычно 5–10 % от размера парка для расходных материалов).',
      },
      {
        title: 'Заказывайте до сезона, а не во время',
        body: 'Производство занимает 25–35 дней после подтверждения заказа и аванса. Чтобы к весне доски были на пляже, подтверждайте заказы поздней осенью, чтобы производство завершилось до начала сезона.',
      },
      {
        title: 'Брендируйте парк для остаточной стоимости',
        body: 'На парковых досках могут быть ваш логотип, сквозная нумерация проката и цветовая кодировка по размерам. Логотипы трафаретной печатью в тиражах от 200+ шт экономически выгодны, а брендированный парк служит ещё и рекламой на воде.',
      },
    ],
    faqs: [
      { q: 'Какая SUP-доска лучше всего подходит для прокатного парка?', a: 'Универсальная доска усиленной конструкции 10′6″–11′0″ × 32″ — отраслевой стандарт: стабильна для новичков, долговечна для ежедневной эксплуатации и проста в обслуживании.' },
      { q: 'Сколько досок нужно прокатной компании?', a: 'Запланируйте 20–30 досок для небольшой точки проката и масштабируйте по ротации: более 100 шт для загруженных курортов и клубов. Доля запчастей должна составлять 5–10 % от размера парка.' },
      { q: 'Могут ли на парковых досках быть наш логотип?', a: 'Да — логотипы трафаретной печатью, нумерация проката и цветовые коды на палубе — стандартные индивидуальные опции, особенно экономичные от 200 шт.' },
      { q: 'Сколько занимает заказ парка досок?', a: 'Образцы — 7–12 дней, производство — 25–35 дней после подтверждения заказа и аванса, поэтому размещайте заказы парка задолго до начала сезона.' },
    ],
    related: [
      { label: 'Решения для курортов и клубов', href: '/ru/solutions/resort-sup' },
      { label: 'Пример: прокатный парк на нескольких площадках', href: '/ru/projects/rental-fleet-multi-site' },
      { label: 'Платформы паркового класса', href: '/ru/products/all-around' },
      { label: 'Поговорите со специалистом по проектам', href: '/ru/contact' },
    ],
  },
]

export const GUIDES_CS: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Jak vybrat správnou SUP desku',
    intro: [
      'Výběr první nafukovací SUP desky se odvíjí od velikosti desky, šířky, konstrukce a vybavení v balíku. Zde je jednoduchým jazykem to, na čem opravdu záleží.',
    ],
    sections: [
      {
        title: 'Délka a objem',
        body: 'Delší desky (11–12 ft) ujedou na jeden záběr pádla dále a lépe drží směr — jsou ideální pro turistické plavby a dlouhé přeplutí. Kratší desky se snáze otočí. Pro většinu pádlářů je optimální univerzální deska přibližně 10′6″–11′0″.',
      },
      {
        title: 'Šířka a stabilita',
        body: 'Šířka ovlivňuje stabilitu víc než cokoliv jiného. Paluba o šířce 32 palců odpouští začátečníkovi chyby a je dostatečně stabilní i pro jógu; desky o šířce 30 palců vyhovují lehčím nebo zkušenějším pádlářům, kteří chtějí rychlost a hbitost.',
      },
      {
        title: 'Kvalita konstrukce',
        body: 'Hledejte jádro z PVC tkaniny typu drop-stitch vojenské třídy s pracovním tlakem nejméně 15 PSI, dvojité laminování PVC a zpevněný okraj. Právě tyto parametry určují tuhost desky a její životnost při každodenním používání.',
      },
      {
        title: 'Co má být v balíku',
        body: 'Kompletní sestava šetří peníze i nervy: deska, rozložitelné pádlo s nastavením délky, oboustranná pumpa s manometrem, vinuté vodítko, ploutev (ploutve), cestovní batoh a opravná sada.',
      },
    ],
    faqs: [
      { q: 'Jakou velikost SUP desky potřebuji?', a: 'Většina začátečníků volí univerzální desku přibližně 11′0″ × 32″ × 6″ — stabilní, univerzální a snadno přenosnou. Těžším pádlářům nebo těm, kdo plánují dlouhé přeplutí, doporučujeme o kus větší.' },
      { q: 'Je nafukovací SUP deska stejně tuhá jako pevná deska?', a: 'Současná nafukovací deska drop-stitch při 15–20 PSI je tuhostí blízká začáteční pevné desce — a přitom se složí do batohu.' },
    ],
    related: [
      { label: 'Naše SUP platformy', href: '/cs/products' },
      { label: 'Nafukovací nebo pevná deska', href: '/cs/inflatable-vs-hardboard' },
      { label: 'OEM výroba', href: '/cs/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Průvodce pádlováním pro začátečníky',
    intro: [
      'Vše, co potřebujete pro první výjezdy na vodu: nafouknutí, první nasednutí na desku, základní záběr pádla a pravidla bezpečnosti, dokud si budujete jistotu.',
    ],
    sections: [
      {
        title: 'Dofukujte podle specifikace, ne „na oko“',
        body: 'Nafoďte desku na předepsaný pracovní tlak (obvykle 15 PSI) podle manometru pumpy. Při 10 PSI se deska na trávníku jeví dobrá, ale na vodě se výrazně prohýbá. V teplých dnech tlak kontrolujte: slunce zahřívá vzduch uvnitř a tlak roste.',
      },
      {
        title: 'První kroky na desce',
        body: 'Na vodu vstupujte z břehu nebo z mělké vody: nejprve klekněte na jedno koleno, potom vstávejte nohu po noze podél středové osy desky. Chodidla na šířku ramen, kolena mírně pokrčená, pohled na obzoru — deska sleduje Vaše oči.',
      },
      {
        title: 'Základní záběr pádla',
        body: 'Pádlo vysuňte dopředu, list celý ponořte do vody a přetáhněte ho podél boku desky, přitom otáčejte trupem. Každých pár záběrů přehodte stranu, abyste pluli rovně; několik záběrů pouze na jedné straně vás otočí.',
      },
      {
        title: 'Nejdřív nacvičte pád do vody',
        body: 'Pád do vody je součástí učení. Na mělké vodě nacvičte opětovné nasednutí: doplavte k centrálnímu madlu, odrazte se nohama od hladiny a jedním pohybem se vytáhněte na desku.',
      },
    ],
    faqs: [
      { q: 'Jak dlouho trvá naučit se pádlovat na SUP?', a: 'Většina lidí pádluje na klidné vodě sebevědomě už při první hodinové lekci. Sebevědomí v zatáčení, proti větru a na dlouhých vzdálenostech se získává během několika lekcí.' },
      { q: 'Musím být v dobré kondici?', a: 'Ne — SUP je dostupný pro každého. Při pravidelném pádlování přirozeně rozvíjíte rovnováhu, sílu trupu a vytrvalost.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Nafukovací nebo pevná deska',
    intro: [
      'Každý z obou typů konstrukce má své výhody — zde je čestné porovnání pro rekreační pádláře, kluby a půjčovny.',
    ],
    sections: [
      {
        title: 'Přenosnost a skladování',
        body: 'Nafukovací desky se vyfukují a složí do batohu, který se vejde do zavazadlového prostoru auta, do obytného vozu nebo do skříně v bytě, a pro cestování jsou proto volbou předem. Pevné desky potřebují střešní nosič, místo pro skladování a šetrnější zacházení.',
      },
      {
        title: 'Tuhost a vlastnosti',
        body: 'Prémiové pevné desky jsou tuhší a citlivější ve vysokých rychlostech. Při rekreačních rychlostech dává dobře sestavená nafukovací deska drop-stitch při 15–20 PSI srovnatelný výsledek při nesrovnatelně nižších nákladech na skladování.',
      },
      {
        title: 'Životnost',
        body: 'Nafukovací desky z PVC vydrží nárazy o přístaviště a břeh, které by pevný korpus praskl — právě proto půjčovny a letoviska volí nafukovací desky pro každodenní používání hosty.',
      },
      {
        title: 'Celkové náklady na vlastnictví',
        body: 'Nafukovací desky jsou levnější z hlediska dopravy, skladování i údržby a snese hrubší zacházení. Pro většinu uživatelů i flot je nafukovací deska výhodnější univerzální volbou.',
      },
    ],
    faqs: [
      { q: 'Co je lepší pro začátečníky?', a: 'Nafukovací desky jsou stabilní, odpouštějí chyby, snadno se skladují a jsou dostatečně odolné proti poškozením, ke kterým dochází u začátečníků.' },
      { q: 'Může být nafukovací SUP stejně rychlá jako pevná deska?', a: 'Při rekreačních rychlostech je rozdíl malý. Pevné desky výrazně vyhrávají pouze v závodních a výkonnostních scénářích.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Bezpečnost na vodě',
    intro: [
      'Bezpečný výjezd je dobrý výjezd — tato základní pravidla platí stejně pro jezera, řeky i pobřežní trasy.',
    ],
    sections: [
      {
        title: 'Kontrolujte vítr a předpověď',
        body: 'Protivítr je klasická past na SUP: odnáší Vás od břehu rychleji, než stíháte pádlovat zpět. Předpověď si ověřte a pokud si nejste jisti, zůstaňte na chráněné vodě.',
      },
      {
        title: 'Vždy používejte vodítko',
        body: 'Vinuté vodítko vás po pádu drží na délku natažené ruky — deska se stane vaším plovoucím prostředkem. Vodítko vybírejte podle podmínek: vinuté pro klidnou vodu, přímé pro surfování.',
      },
      {
        title: 'Zachraňovací vesta a osobní bezpečnost',
        body: 'Používejte plovoucí záchrannou vestu, když to vyžadují podmínky nebo pravidla. Vezměte si píšťalku, sdělte někomu svou trasu a čas návratu a uvažujte telefon ve vodotěsném obalu.',
      },
      {
        title: 'Znáte své meze',
        body: 'Získávejte zkušenosti na klidné vodě, teprve potom vyrazte do větru nebo do proudu. Respektujte studenou vodu — rychle Vám odebírá síly. A nikdy nepadlujte sami na odlehlých nebo otevřených vodách bez plánu.',
      },
    ],
    faqs: [
      { q: 'Je na SUP povinná záchranná vesta?', a: 'Požadavky se liší podle zemí a vodních ploch. I tam, kde vesta není povinná, je vodítko společně s plovoucí vestou zodpovědným minimem, a děti by vždy měly být v řádně padnoucí záchranné vestě.' },
      { q: 'Je bezpečné pádlovat na SUP na jezeře?', a: 'Ano — klidná jezera jsou ideální pro výcvik. Zkontrolujte směr větru, zůstaňte viditelní pro plavební provoz a vyhýbejte se frekventovaným lodním trasám.' },
    ],
    related: [
      { label: 'Bezpečnostní vybavení na našich platformách', href: '/cs/products' },
      { label: 'Kontrola kvality v továrně', href: '/cs/quality' },
      { label: 'Vyberte si svou první desku', href: '/cs/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Jak vybrat OEM továrnu pro SUP desky na míru',
    intro: [
      'Nákup nafukovacích SUP desek pod vlastní značkou se scvrká na jedno rozhodnutí: které továrně svěříte první dávku. Zde je postup, jak posoudit výrobce SUP desek na míru před odesláním objednávky.',
    ],
    sections: [
      {
        title: 'Začněte zkušební objednávkou, ne hovorem o MOQ',
        body: 'Továrna, která mluví pouze o minimálních dávkách, je znamení obchodní kanceláře, ne výroby. Skuteční výrobci nabízejí stupňovité minimální objemy: společné značení od 5–10 ks, pilotní dávky od 20–50 ks, standardní objemy od 90–100+ ks na 150 m role a projekty se zcela vlastní lisovací formou až na objemovém stupni. Nejprve objednejte malou dávku: tím ověříte komunikaci, disciplínu dodržování specifikace a kvalitu vzorku, aniž byste vsadili celý start.',
      },
      {
        title: 'Podívejte se, co se opravdu dělá uvnitř',
        body: 'Výroba SUP desek drop-stitch zahrnuje čtyři zásadní kroky: laminování materiálu, svařování, potisk a montáž. Skutečná továrna zvládne všechny pod jednou střechou a nechá vás si výrobní linku projít. Pokud prodejce neukáže výrobní linku, nejspíš nakupujete přes zprostředkovatele bez kontroly nad kvalitou a dodacími lhůtami.',
      },
      {
        title: 'Vzorek musí odpovídat sériové výrobě',
        body: 'Ručně doladěný vzorek vyrobíte snadno, stabilní sériovou výrobu už obtížně. Zeptejte se, jak továrna zajišťuje opakovatelnost: záznamy o šaržích materiálu, parametry svařování a kontrolní list kontroly kvality, který projde každou jednotlivou deskou, ne jen Vaším schváleným vzorkem.',
      },
      {
        title: 'Zjistěte náklady před odesláním objednávky',
        body: 'Získejte úplný přehled nákladů písemně: cena za kus podle množství, cena nástrojů či lisovací formy, pokud je potřeba nová forma, příprava grafiky a potisk a také balení.',
      },
      {
        title: 'Vyžadujte inspekci třetí strany',
        body: 'Spolehlivé OEM továrny na SUP inspekce před odesláním přivítají — řada značek objednává nezávislou kontrolu kvality pro každý kontejner. Ujistěte se, že továrna dokáže zorganizovat inspekci vzorků i sériových dávek a že vyřazené výrobky (například desky, které ztrácejí více než 5 % tlaku) se do dávky nedostanou.',
      },
      {
        title: 'Dodací lhůty, které se drží',
        body: 'U nafukovacích SUP jsou vzorky hotové za 7–12 dní a sériová výroba trvá 25–35 dní po potvrzení objednávky a záloze, plus čas na nástroje, pokud objednáváte novou lisovací formu. Továrna, která uvádí výrazně kratší lhůty než všichni ostatní, bere čísla z brožury, ne z výrobního plánu.',
      },
    ],
    faqs: [
      { q: 'Jaké je minimální objednací množství (MOQ) SUP desek na míru?', a: 'Stupňovité minimální objemy jsou standardem: 1–2 ks na vzorky, 5–10 ks na společné značení, 20–50 ks na pilotní dávku a 90–100+ ks na 150 m role pro standardní objemy; projekty se zcela vlastní lisovací formou se realizují na objemovém stupni.' },
      { q: 'Lze vidět vzorek před sériovou výrobou?', a: 'Ano — vzorky jsou hotové za 7–12 dní. Většina továren započítává cenu vzorku a lisovací formy do první výrobní objednávky po jejím potvrzení.' },
      { q: 'Jak ověřit, že je SUP továrna skutečná?', a: 'Vyžádejte si živý video přenos z výrobního areálu, ověřte existující výrobní adresu v Čching-tseu nebo v jiném průmyslovém centru a vyžádejte si dokumentaci k předchozím exportním objednávkám. Zkušební objednávka je konečným důkazem.' },
      { q: 'Co musí obsahovat cenová nabídka SUP továrny?', a: 'Cena za desku, náklady na nástroje nebo lisovací formu, příprava grafiky, balení, podmínky kontroly kvality a inspekce a také platební podmínky.' },
    ],
    related: [
      { label: 'Naše výroba OEM / ODM', href: '/cs/oem-manufacturing' },
      { label: 'Proces vývoje produktu SUP', href: '/cs/product-development' },
      { label: 'Kapacity a výrobní areál továrny', href: '/cs/factory' },
      { label: 'Jak kontrolujeme kvalitu — 7 kontrolních bodů', href: '/cs/quality' },
      { label: 'Průvodce MOQ a flexibilním značením (PDF)', href: '/cs/oem-moq-guide' },
      { label: 'Ověřte nás: důvěra a záruky továrny', href: '/cs/oem-trust-assurance' },
      { label: 'Spusťte vlastní projekt SUP', href: '/cs/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP pod vlastní značkou: co vám továrna opravdu poskytne',
    intro: [
      'Private label je nejrychlejší cesta k uvedení značky SUP na trh: Vaše logo na ověřené platformě, bez nákladů a rizik vývoje desky od nuly. Zde je to, co skutečně zahrnuje spolupráce s výrobcem SUP desek na míru.',
    ],
    sections: [
      {
        title: 'Private label znamená ověřené platformy',
        body: 'Začínáte na platformách, které továrna už vyrábí a testuje: univerzální, turistické, pro jógu, závodní a další. Továrna upraví značení, grafiku a povrchové zpracování, což drží náklady nízko a zkracuje lhůty. Minimální objemy jsou stupňovité: společné značení od 5–10 ks, pilotní dávky od 20–50 ks a 90–100+ ks na 150 m role pro standardní objem pod vlastní značkou.',
      },
      {
        title: 'Značení se neomezuje na logo',
        body: 'Private label zahrnuje aplikaci Vašeho loga (digitální tisk nebo sítotisk), vlastní barevné kombinace, EVA podložky vystřižené podle tvaru desky a s Vašim logem, značení příslušenství (pádlo, pumpa, vodítko), design prodejní krabice a dokonce stojany pro prodejní místa. Pošlete podklady a továrna vyrobí vizuální vzorek před zahájením výroby.',
      },
      {
        title: 'Co přebírá továrna',
        body: 'Továrna s kompletním cyklem přebírá přípravu grafiky, nákup materiálu, výrobu vzorků, 100bodový kontrolní list kontroly montáže, tlakovou zkoušku a vývozní dokumentaci (fakturu, balicí list a certifikát původu). Vy schvalujete podklady a vzorek — vše ostatní dělá továrna.',
      },
      {
        title: 'Co patří Vám: značka, trh, zákazník',
        body: 'U modelu private label továrna vyrábí desky, ale značka patří Vám. Spolehliví výrobci neprodávají vlastní desky na Vašem trhu ani nepředávají Vaše individuální řešení dalším. Vyžádejte si v cenové nabídce výslovnou exkluzivitu pro daný trh.',
      },
      {
        title: 'Náklady: vzorek, lisovací forma, příprava grafiky',
        body: 'Počítejte se třemi položkami: cenou vzorku (výroba 7–12 dní), cenou nástrojů, pokud je potřeba nová lisovací forma (minimální objednací množství na objemovém stupni), a přípravou grafiky pro tisk. Většina továren započítává cenu vzorku a lisovací formy do první výrobní objednávky.',
      },
      {
        title: 'Od objednávky po hotovou dávku',
        body: 'Typický start pod vlastní značkou: záloha 30 % spustí výrobu, sériová dávka je hotová za 25–35 dní po potvrzení objednávky a záloze a zbytek se platí po převzetí schválené dávky. Rozpočet na celý cyklus zahrňte už do první objednávky.',
      },
    ],
    faqs: [
      { q: 'Jaké je minimální objednací množství (MOQ) SUP desek pod vlastní značkou?', a: 'Společné značení začíná na 5–10 ks, pilotní dávky na 20–50 ks a standardní objem pod vlastní značkou představuje 90–100+ ks na 150 m role; projekty se zcela vlastní lisovací formou se realizují na objemovém stupni.' },
      { q: 'Mohu poslat vlastní logo a grafiku?', a: 'Ano — pošlete logo a podklady; továrna před výrobou připraví vizuální vzorek, abyste schválili barvy, umístění a povrchové zpracování.' },
      { q: 'Je můj individuální design SUP exkluzivní pro moji značku?', a: 'Ano, v rámci standardních podmínek private label. Požádejte o zahrnutí bodu o exkluzivitě do kupní smlouvy; továrny jako naše nepřeprodávají značené řešení jiným.' },
      { q: 'Jak dlouho trvá objednávka SUP pod vlastní značkou?', a: 'Vzorky se zhotoví za 7–12 dní; sériová výroba dokončí za 25–35 dní po potvrzení objednávky a záloze. Na první kompletní cyklus počítejte 8–12 týdnů.' },
    ],
    related: [
      { label: 'Řešení pro SUP pod vlastní značkou', href: '/cs/solutions/private-label-sup' },
      { label: 'Prohlédněte si ověřené platformy', href: '/cs/products/all-around' },
      { label: 'Výroba OEM / ODM', href: '/cs/oem-manufacturing' },
      { label: 'Spusťte vlastní projekt SUP', href: '/cs/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Nákup SUP floty pro půjčovny, letoviska a kluby',
    intro: [
      'Nákupčím flot jsou potřeba jiné odpovědi než koncovým uživatelům: jak dlouho deska vydrží jednu sezi, standardizované náhradní díly, velkoobjemová množství a dodavatel, který pracuje sezónu po sezóně. Zde je to, co je nutné naplánovat před objednáním první floty.',
    ],
    sections: [
      {
        title: 'Standardizujte na jednu až dvě specifikace',
        body: 'Provoz floty stojí na standardizaci: jedna velikost desky (obvykle 10′6″–11′0″ × 32″) pro většinu hostů, jedna odolná sestava a jedna sada náhradních dílů. To zjednodušuje opravy, školení personálu, skladování a opakované objednávky. Nechte se přesvědčit a koupit deset různých modelů.',
      },
      {
        title: 'Desky pro intenzivní provoz jsou jiný produkt',
        body: 'Deska do půjčovny vydrží desítky sezení za sezónu. Nastavte silnější vrstvy PVC, zpevněný okraj a spolehlivější příslušenství oproti maloobchodním deskám. Zeptejte se továrny, čím se flotová specifikace liší od spotřebitelské verze: skutečná výroba má obě.',
      },
      {
        title: 'Počítejte množství podle poptávky',
        body: 'Velikost floty určete podle denní rotace a délky sezóny: 20–30 desek stačí malému půjčovacímu místu, více než 100 obslouží vytížené letovisko nebo klub. Vyžádejte si od továrny doporučení na množství odpovídající Vašemu profilu poptávky.',
      },
      {
        title: 'Náhradní díly kupujte spolu s flotou',
        body: 'Náhradní ventily, opravné sady, pumpy, vodítka a paddle objednejte v téže objednávce — teď vás stojí pár korun za kus, uprostřed sezóny je objednat obtížné. Vyžádejte si od továrny doporučený podíl náhradních dílů (u spotřebního materiálu obvykle 5–10 % velikosti floty).',
      },
      {
        title: 'Objednávejte před sezónou, ne během ní',
        body: 'Výroba trvá 25–35 dní po potvrzení objednávky a záloze. Aby byly desky na pláži na jaře, potvrzujte objednávky na konci podzimu, aby výroba skončila před startem sezóny.',
      },
      {
        title: 'Označte flotu pro výtěžek z dalšího prodeje',
        body: 'Na deskách floty může být Vaše logo, průběžné číslování výpůjček a barevné kódování podle velikostí. Loga tištěná sítotiskem jsou od sérií 200+ ks ekonomicky výhodná a označená flota je zároveň reklamou na vodě.',
      },
    ],
    faqs: [
      { q: 'Jaká SUP deska nejlépe vyhovuje pro půjčovací flotu?', a: 'Univerzální deska se zesílenou konstrukcí 10′6″–11′0″ × 32″ je oborovým standardem: stabilní pro začátečníky, odolná pro každodenní provoz a snadno se udržuje.' },
      { q: 'Kolik desek potřebuje půjčovací společnost?', a: 'Pro malé půjčovací místo naplánujte 20–30 desek a roste podle rotace: více než 100 ks pro vytížená letoviska a kluby. Podíl náhradních dílů má činit 5–10 % velikosti floty.' },
      { q: 'Mohou být na deskách floty naše loga?', a: 'Ano — loga tištěná sítotiskem, číslování výpůjček a barevné kódy na palubě jsou standardní možnosti přizpůsobení, zvlášť hospodárné od 200 ks.' },
      { q: 'Jak dlouho trvá objednávka floty desek?', a: 'Vzorky 7–12 dní, výroba 25–35 dní po potvrzení objednávky a záloze, proto flotu objednávejte dlouho před startem sezóny.' },
    ],
    related: [
      { label: 'Řešení pro letoviska a kluby', href: '/cs/solutions/resort-sup' },
      { label: 'Příklad: půjčovací flota na více místech', href: '/cs/projects/rental-fleet-multi-site' },
      { label: 'Platformy pro provozní floty', href: '/cs/products/all-around' },
      { label: 'Promluvte si s projektovým specialistou', href: '/cs/contact' },
    ],
  },
]

export const GUIDES_TR: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: "SUP'nizi Nasıl Seçmelisiniz",
    intro: [
      "İlk şişirilebilir SUP'nizi seçerken belirleyici olan levha boyutu, genişliği, yapısı ve kutunun içinde ne olduğudur. Gerçekten önemli olanları sade bir dille anlatıyoruz.",
    ],
    sections: [
      {
        title: 'Uzunluk ve Hacim',
        body: 'Daha uzun levhalar (11–12 ft) her kürek vuruşunda daha uzağa gider ve daha düz ilerler; tur ve uzun mesafe için idealdir. Kısa levhalar daha kolay döner. Çoğu kullanıcı için 10\'6"–11\'0" arası her yönlü bir levha ideal denge noktasıdır.',
      },
      {
        title: 'Genişlik ve Dengelilik',
        body: "Dengeliği en çok belirleyen etken genişliktir. 32 inç genişliğindeki bir güverte başlangıç için cömerttir ve yoga için yeterince dengelidir; 30 inç levhalar ise hız ve çeviklik isteyen daha hafif ya da daha deneyimli paddle'çılara uygundur.",
      },
      {
        title: 'Yapı Kalitesi',
        body: 'En az 15 PSI basınç dayanımına sahip, askeri sınıf drop-stitch PVC çekirdek, çift katmanlı PVC laminasyon ve takviyeli kenar bantları arayın. Bunlar levhanın ne kadar sert hissedildiğini ve günlük kullanımda ne kadar dayandığını belirler.',
      },
      {
        title: 'Kutuda Neler Olmalı',
        body: 'Tam bir paket hem para hem de uğraş tasarrufu sağlar: levha, 3 parçalı ayarlanabilir paddle, göstergeli çift yönlü pompa, kangal halat, finler, taşıma sırt çantası ve onarım kiti.',
      },
    ],
    faqs: [
      { q: 'Hangi boyutta SUP levhasına ihtiyacım var?', a: 'Çoğu başlangıççı yaklaşık 11\'0" × 32" × 6" ölçülerinde bir her yönlü levha seçer: dengeli, çok yönlü ve kolay taşınır. Daha ağır kullanıcılar ya da uzun mesafe hedefleyenler daha büyük ölçüyü tercih etmelidir.' },
      { q: 'Şişirilebilir bir SUP, sert levha kadar sert mi?', a: 'Modern bir drop-stitch şişirilebilir levha 15–20 PSI basınçta sertlik açısından giriş seviyesi sert levhalara yakın sonuç verir; üstelik sırt çantasına sığma avantajı sunar.' },
    ],
    related: [
      { label: 'SUP platformlarımıza göz atın', href: '/tr/products' },
      { label: 'Şişirilebilir mi, sert mi?', href: '/tr/inflatable-vs-hardboard' },
      { label: 'OEM üretim', href: '/tr/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Paddle Etmeye Başlangıç Rehberi',
    intro: [
      'Sudaki ilk seanslarınız için gereken her şey: şişirme, ilk kez ayakta kalkma, temel kürek tekniği ve güveniniz oluşana kadar kendinizi nasıl koruyacağınız.',
    ],
    sections: [
      {
        title: 'Hissiye Göre Değil, Ölçüye Göre Şişirin',
        body: 'Pompanızdaki göstergeyi kullanarak levhayı belirtilen basınca (genellikle 15 PSI) şişirin. 10 PSI basınçtaki bir levha çimende gayet iyi görünür, ama suda fazla esner. Sıcak günlerde basıncı kontrol edin: güneş levha içindeki havayı ısıtır ve basıncı yükseltir.',
      },
      {
        title: 'Levhada İlk Adımlar',
        body: 'Sahilden ya da sığ bir noktadan kalkın: önce diz çömelin, sonra orta eksen üzerinde birer ayağa kalkın. Ayaklarınızı omuz genişliğinde tutun, dizleri hafif bükülü bırakın ve ufka bakın; levha gözünüzü takip eder.',
      },
      {
        title: 'Temel Kürek Tekniği',
        body: "Paddle'ı öne uzatın, küreği tamamen suya batırın ve gövdenizi döndürerek paddle'ı levhanın yanından çekin. Düz gitmek için her birkaç kürekte taraf değiştirin; dönmek için aynı tarafta birkaç çekiş yapın.",
      },
      {
        title: 'Önce Düşmeyi Pratik Edin',
        body: 'Suyun içine düşmek öğrenmenin bir parçasıdır. Sığ suda tekrar kalkmayı pratik yapın: ortadaki tutamağa kadar yüzün, ayaklarınızla yüzeye çıkın ve tek bir hareketle kendinizi levhanın üzerine çekin.',
      },
    ],
    faqs: [
      { q: 'SUP öğrenmek ne kadar sürer?', a: 'Çoğu kişi ilk bir saatlik seansında sakin suda rahatlıkla paddle edebilir. Dönüşlerde, rüzgarda ve uzun mesafede güven birkaç seans boyunca gelişir.' },
      { q: 'Fit olmam gerekir mi?', a: 'Hayır; SUP herkesin kolayca erişebildiği bir aktivitedir. Düzenli paddle ettiğinizde doğal olarak denge, gövde gücü ve dayanıklılık kazanırsınız.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Şişirilebilir mi, Sert mi?',
    intro: [
      "İki farklı yapı ailesi farklı senaryolarda öne çıkar. Rekreasyonel paddle'çılar, kulüpler ve kiralama işletmeleri için dürüst karşılaştırma burada.",
    ],
    sections: [
      {
        title: 'Taşınabilirlik ve Saklama',
        body: 'Şişirilebilir levhalar sönüp bir sırt çantasına sığar; arabanın bagajına, karavana ya da apartman dolabına rahat sığar ve seyahat için varsayılan seçimdir. Sert levhalar ise bagaj taşıyıcı, depolama alanı ve daha özenli taşıma gerektirir.',
      },
      {
        title: 'Sertlik ve Performans',
        body: 'Üst segment sert levhalar daha rijit ve yüksek performans seviyelerinde daha duyarlıdır. Rekreasyonel hızlarda, iyi üretilmiş bir drop-stitch şişirilebilir levha 15–20 PSI basınçta çok daha düşük depolama maliyetiyle benzer bir performans verir.',
      },
      {
        title: 'Dayanıklılık',
        body: 'Şişirilebilir PVC levhalar, sert gövdeyi çatlatabilecek iskele çiziklerine ve kıyı darbelerine kolayca dayanır; kiralama filolarının ve resortların misafirler için günlük kullanımda şişirilebilir levhaları tercih etmesinin başlıca nedeni de budur.',
      },
      {
        title: 'Toplam Sahip Olma Maliyeti',
        body: 'Şişirilebilir levhaların taşıma, depolama ve bakım maliyeti daha düşüktür, ayrıca daha sert kullanımlara dayanır. Çoğu kullanıcı ve çoğu filo için şişirilebilir levha daha avantajlı bir genel tercihtir.',
      },
    ],
    faqs: [
      { q: 'Başlangıççılar için hangisi daha iyi?', a: 'Şişirilebilir levhalar: dengeli, hata affedici, kolayca saklanır ve başlangıççıların oluşturduğu çizik ve darbelere yeterince dayanıklıdır.' },
      { q: 'Şişirilebilir bir SUP, sert levha kadar hızlı olabilir mi?', a: 'Rekreasyonel hızlarda fark küçüktür. Sert levhalar yalnızca yarışma ve yüksek performans senaryolarında açıkça öne çıkar.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Sudaki Güvenlik Önerileri',
    intro: [
      'Güvenli bir seans, aynı zamanda eğlenceli bir seanstır. Bu temel kurallar göllerde, nehirlerde ve kıyı bölgelerinde de aynı şekilde geçerlidir.',
    ],
    sections: [
      {
        title: 'Rüzgarı ve Hava Durumunu Kontrol Edin',
        body: 'Kara yönünden esen rüzgar, SUP için klasik bir tuzaktır: sizi kıyıdan geri dönebildiğinizden daha hızlı uzaklaştırır. Hava durumunu kontrol edin ve emin değilseniz korunaklı suların içinde kalın.',
      },
      {
        title: 'Her Zaman Halatı Kullanın',
        body: 'Kangal halat, düşme durumunda levhanın ulaşabildiğiniz mesafede kalmasını sağlar; levha aynı zamanda yüzdürme aracınızdır. Koşullarınıza uygun halat seçin: sakin suda kangal, sörfte düz halat.',
      },
      {
        title: 'Can Yeleği ve Kişisel Güvenlik',
        body: 'Koşullar gerektirdiğinde ya da yönetmelikler öyle şart koştuğunda yüzdürme yeleği kullanın. Düdük taşıyın, rotanızı ve dönüş saatinizi birine bildirin ve su geçirmez kılıf içinde bir telefon bulundurun.',
      },
      {
        title: 'Sınırlarınızı Bilin',
        body: 'Deneyimi önce sakin suda kazanın; rüzgar ya da akıntı için acele etmeyin. Soğuk suya saygı gösterin, çünkü gücü hızla tüketir. Ve hiçbir zaman uzak ya da açık su alanlarında, bir plan olmadan tek başına paddle etmeyin.',
      },
    ],
    faqs: [
      { q: 'SUP için can yeleği gerekli mi?', a: 'Gereklilikler ülkeye ve su alanına göre değişir. Yeleğin zorunlu olmadığı yerlerde bile, halat ve yüzdürme yeleği sorumlu bir asgari standarttır; çocuklar her zaman doğru oturan bir can yeleği takmalıdır.' },
      { q: 'Gölde SUP yapmak güvenli mi?', a: 'Evet; sakin göllar öğrenmek için idealdir. Rüzgarın yönünü kontrol edin, tekne trafiğine görünür kalın ve yoğun geçiş hatlarından kaçının.' },
    ],
    related: [
      { label: 'Platformlarımızdaki güvenlik ekipmanları', href: '/tr/products' },
      { label: 'Fabrika kalite kontrolü', href: '/tr/quality' },
      { label: 'İlk levhanızı seçin', href: '/tr/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Özel Üretim SUP Fabrikası Nasıl Seçilir',
    intro: [
      'Kendi markanız altında şişirilebilir paddle tahtası satın almak tek bir karara dayanır: ilk partiyi hangi fabrikaya emanet edeceksiniz. Bir sipariş formu göndermeden önce özel üretim SUP üreticisini nasıl değerlendireceğiniz burada.',
    ],
    sections: [
      {
        title: 'Asgari Adet Tartışmasıyla Değil, Deneme Siparişiyle Başlayın',
        body: 'Yalnızca asgari adetlerden söz eden fabrika, üretim tesisi değil, ticari ofis işaretidir. Gerçek üreticiler kademeli asgari adetler sunar: eş marka çalışmaları 5–10 adetten, pilot partiler 20–50 adetten, standart hacimli üretim 150 m rulo başına 90–100+ adetten başlar; tamamen özel kalıp projeleri ise hacim kademesinde yürür. Önce küçük bir parti sipariş edin: bu, tüm lansmanınızı riske atmadan iletişimi, şartnameye uyumu ve numune kalitesini test eder.',
      },
      {
        title: 'Nelerin Gerçekten Fabrika İçinde Olduğunu Kontrol Edin',
        body: 'Drop-stitch SUP üretiminin dört temel aşaması vardır: malzeme laminasyonu, kaynak, baskı ve montaj. Gerçek bir fabrika bunların hepsini tek çatı altında yapar ve üretim alanını gezmenize izin verir. Satış temsilcisi size bir üretim hattı gösteremiyorsa, büyük olasılıkla kalite ve teslim süresi üzerinde hiçbir kontrolü olmayan bir aracıdan satın alıyorsunuzdur.',
      },
      {
        title: 'Numuneler Seri Üretimle Örtüşmek Zorundadır',
        body: 'Elle tamamlanmış bir numune kolaydır; tutarlı seri üretim zordur. Fabrikaya tekrar edilebilirliği nasıl kontrol ettiğini sorun: malzeme parti kayıtları, kaynak parametreleri ve yalnızca onayladığınız numune için değil, her tek levhada uygulanan bir kalite kontrol listesi.',
      },
      {
        title: 'Sipariş Formundan Önce Maliyetleri Öğrenin',
        body: 'Maliyet tablosunu yazılı olarak isteyin: miktara göre birim fiyat, yeni bir şekil istiyorsanız kalıp maliyetleri, tasarım ve baskı hazırlığı ile ambalajlama.',
      },
      {
        title: 'Üçüncü Taraf Denetimi İsteyin',
        body: "Saygın OEM SUP fabrikaları sevkiyat öncesi denetimleri memnuniyetle karşılar; birçok marka her konteyner için bağımsız bir kalite kontrol ziyareti organize eder. Fabrikanın hem numune hem de seri üretim partileri için denetim organize edebildiğinden ve reddedilen ünitelerin (örneğin basıncın yüzde 5'inden fazlasını kaybeden levhalar gibi) partiden çıkarıldığından emin olun.",
      },
      {
        title: 'Gerçekçi ve Tutan Teslim Süreleri',
        body: 'Şişirilebilir SUP\'lerde numuneler 7–12 günde, seri üretim ise sipariş formu ve depozito onaylandıktan sonra 25–35 günde tamamlanır; yeni kalıp sipariş ettiğinizde kalıp süresi eklenir. Herkesten belirgin şekilde daha kısa süreler veren fabrika, üretim programından değil, broşürden fiyat vermektedir.',
      },
    ],
    faqs: [
      { q: 'Özel üretim SUP levhaları için asgari sipariş nedir?', a: 'Kademeli asgari adetler standarttır: numuneler için 1–2 adet, eş marka için 5–10 adet, pilot parti için 20–50 adet ve standart hacim için 150 m rulo başına 90–100+ adet; tamamen özel kalıp projeleri hacim kademesinde yürür.' },
      { q: 'Seri üretimden önce numune görebilir miyim?', a: 'Evet; numuneler 7–12 günde hazır olur. Çoğu fabrika, ilk üretim siparişi onaylandıktan sonra numune ve kalıp maliyetlerini bu siparişten mahsup eder.' },
      { q: 'Bir SUP fabrikasının gerçek olduğunu nasıl doğrularım?', a: 'Üretim alanının canlı video turu isteyin, Qingdao ya da başka bir üretim merkezinde faal bir tesis adresini doğrulayın ve önceki ihracat siparişlerine ilişkin belgeleri talep edin. Deneme siparişi nihai kanıttır.' },
      { q: 'Bir SUP fabrikasının teklifi neleri içermelidir?', a: 'Levha başına birim fiyat, kalıp maliyetleri, tasarım hazırlığı, ambalajlama, kalite kontrol ve denetim koşulları ile ödeme koşulları.' },
    ],
    related: [
      { label: 'OEM / ODM üretimimiz', href: '/tr/oem-manufacturing' },
      { label: 'SUP ürün geliştirme süreci', href: '/tr/product-development' },
      { label: 'Fabrika kapasitesi ve üretim tesisi', href: '/tr/factory' },
      { label: 'Kaliteyi nasıl kontrol ediyoruz — 7 kontrol noktası', href: '/tr/quality' },
      { label: 'MOQ ve esnek markalama rehberi (PDF)', href: '/tr/oem-moq-guide' },
      { label: 'Bizi doğrulayın: güven ve fabrika garantileri', href: '/tr/oem-trust-assurance' },
      { label: 'Özel SUP projenizi başlatın', href: '/tr/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Özel Markalı SUP: Fabrikadan Gerçekte Ne Alırsınız',
    intro: [
      'Özel marka, bir SUP markasını piyasaya çıkarmanın en hızlı yoludur: sıfırdan levha tasarlamanın maliyeti ve riski olmadan, kendi logonuzu kanıtlanmış bir platforma koyarsınız. Özel üretim SUP üreticisiyle çalışmanın gerçekte neler içerdiğini burada bulabilirsiniz.',
    ],
    sections: [
      {
        title: 'Özel Marka, Kanıtlanmış Platformlar Anlamına Gelir',
        body: 'Fabrikanın zaten üretip test ettiği platformlarla başlarsınız: her yönlü, tur, yoga, yarış ve daha fazlası. Fabrika markalama, grafik ve kaplama detaylarını özelleştirir; bu da maliyetleri düşük, teslim sürelerini kısa tutar. Asgari adetler kademelidir: eş marka çalışmaları 5–10 adetten, pilot partiler 20–50 adetten, standart özel marka hacmi ise 150 m rulo başına 90–100+ adetten başlar.',
      },
      {
        title: 'Markalama Logodan Fazlasıdır',
        body: 'Özel marka çalışması; logonuzun basılmasını (dijital veya serigrafi baskı), özel renk kombinasyonlarını, levha formuna göre kesilmiş ve logonuzlu EVA kaymaz padleri, aksesuar markalamasını (paddle, pompa, halat), perakende kutu tasarımını ve hatta satış noktası standlarını kapsar. Tasarım dosyanızı gönderin; fabrika üretim öncesi bir görsel numara hazırlar.',
      },
      {
        title: 'Fabrika Sizin Adınıza Neleri Yapar',
        body: 'Tam donanımlı bir SUP fabrikası tasarım hazırlığını, malzeme tedariki, numune üretimini, 100 maddelik montaj kalite kontrol listesini, basınç testini ve ihracat belgelerini (fatura, paketleme listesi, menşe şahadetnamesi) yönetir. Siz numuneleri inceler ve onaylarsınız; geri kalan her şeyi fabrika yürütür.',
      },
      {
        title: 'Sizin Sahip Olduklarınız: Marka, Pazar, Müşteri',
        body: 'Özel marka modelinde levhaları fabrika üretir, marka ise sizindir. Güvenilir üreticiler kendi levhalarını sizin pazarınızda perakende olarak satmaz ve sizin özel tasarımınızı başkalarına satmaz. Teklifinizde pazar münhasırlığı isteyin.',
      },
      {
        title: 'Maliyetler: Numune, Kalıp, Tasarım Hazırlığı',
        body: 'Üç tür ücret bekleyin: numune ücretleri (üretimi 7–12 gün), yeni kalıp gerektiğinde kalıp maliyetleri (hacim kademesinde asgari adet) ve baskı için tasarım hazırlığı. Çoğu fabrika numune ve kalıp maliyetlerini ilk üretim siparişinize mahsup eder.',
      },
      {
        title: 'Sipariş Formundan Tamamlanan Partiye',
        body: 'Tipik bir özel marka üretimi: %30 depoziton üretimi başlatır, seri üretim sipariş formu ve depozito onaylandıktan sonra 25–35 günde tamamlanır ve bakiye onaylanan partinin kabulüne karşı ödenir. İlk siparişinizde tüm süreci kapsayan bir bütçe ayırın.',
      },
    ],
    faqs: [
      { q: 'Özel markalı SUP levhaları için asgari sipariş nedir?', a: 'Eş marka çalışmaları 5–10 adetten, pilot partiler 20–50 adetten, standart özel marka hacmi ise 150 m rulo başına 90–100+ adetten başlar; tamamen özel kalıp projeleri hacim kademesinde yürür.' },
      { q: 'Kendi logomu ve tasarım dosyamı gönderebilir miyim?', a: 'Evet; logonuzu ve tasarım dosyanızı gönderin. Fabrika üretim öncesi bir görsel numara hazırlar, böylece renkleri, yerleşimi ve kaplama detaylarını onaylarsınız.' },
      { q: 'Özel SUP tasarımım yalnızca kendi markama mı ait?', a: 'Standart özel marka koşullarıyla evet. Satın alma sözleşmenize münhasırlık maddesi ekletilmesini isteyin; bizim gibi fabrikalar markalı tasarımınızı yeniden satmaz.' },
      { q: 'Özel markalı bir SUP siparişi ne kadar sürer?', a: 'Numuneler 7–12 günde kargolanır; seri üretim sipariş formu ve depozito onaylandıktan sonra 25–35 günde tamamlanır. İlk tam üretim için 8–12 hafta ayırın.' },
    ],
    related: [
      { label: 'Özel marka SUP çözümleri', href: '/tr/solutions/private-label-sup' },
      { label: 'Kanıtlanmış platformlara göz atın', href: '/tr/products/all-around' },
      { label: 'OEM / ODM üretim', href: '/tr/oem-manufacturing' },
      { label: 'Özel SUP projenizi başlatın', href: '/tr/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Kiralama, Resort ve Kulüpler için SUP Filosu Satın Alma',
    intro: [
      'Filo alıcılarının nihai kullanıcılardan farklı soruları vardır: bir seansta ne kadar dayandığı, standartlaştırılmış yedek parçalar, hacim seviyesinde miktarlar ve sezon sezon teslimat yapan bir tedarikçi. İlk filonuzu sipariş etmeden önce planlamanız gerekenler burada.',
    ],
    sections: [
      {
        title: 'Bir veya İki Şartnameye Standardize Edin',
        body: 'Filo operasyonu standardizasyonla yürür: çoğu misafir için tek levha boyutu (genellikle 10\'6"–11\'0" × 32"), dayanıklı tek bir paket ve tek bir yedek parça kiti. Bu, onarımları, personel eğitimini, depolamayı ve yeniden siparişleri kolaylaştırır. On farklı model satın alma dürtüsüne karşı koyun.',
      },
      {
        title: 'Ağır Kullanım Levhaları Farklı Bir Üründür',
        body: 'Kiralama levhası sezon başına onlarca seansa dayanır. Perakende levhalara kıyasla daha kalın PVC katmanları, takviyeli kenar bantları ve daha sağlam aksesuarlar belirtin. Fabrikadan filo şartnamesinin tüketici sürümünden nasıl farklılaştığını sorun; gerçek tesislerde her ikisi de vardır.',
      },
      {
        title: 'Miktarları Talebe Göre Belirleyin',
        body: 'Filo büyüklüğünüzü günlük devir ve sezon uzunluğuna göre hesaplayın: 20–30 levha küçük bir kiralama noktasına yeter, 100+ levka ise yoğun bir resort ya da kulüp. Fabrikadan talep profilinize uygun miktar önerisi isteyin.',
      },
      {
        title: 'Yedek Parçaları Filo ile Birlikte Alın',
        body: "Yedek supapları, onarım kitlerini, pompaları, halatları ve paddle'ları aynı sipariş formunda verin; şimdi birim başına maliyetleri düşüktür, ama sezon ortasında temin etmek zordur. Fabrikadan önerilen yedek parça oranını isteyin (sarf malzemelerinde tipik olarak filo büyüklüğünün %5–10'u kadar).",
      },
      {
        title: 'Sezon Sırasında Değil, Sezon Öncesinde Sipariş Verin',
        body: 'Üretim sipariş formu ve depozito onaylandıktan sonra 25–35 gün sürer. Levhaların ilkbaharda sahilde hazır olması için siparişleri sonbaharın sonunda onaylayın; böylece üretim sezon başlamadan tamamlanır.',
      },
      {
        title: 'Filoyu Yeniden Satış Değeri İçin Markalayın',
        body: 'Filo levhalarına logonuz, kiralama numaralandırma sistemi ve boyuta göre renk kodlaması eklenebilir. 200+ adetlik üretimlerde serigrafi baskı logolar maliyet açısından avantajlıdır ve markalı filo aynı zamanda su üzerinde bir pazarlama aracı olur.',
      },
    ],
    faqs: [
      { q: 'Kiralama filosu için en iyi SUP nedir?', a: 'Takviyeli yapıya sahip 10\'6"–11\'0" × 32" her yönlü levha sektör standardıdır: başlangıççılar için dengeli, günlük kullanıma dayanıklı ve bakımı kolay.' },
      { q: 'Bir kiralama işletmesi kaç levhaya ihtiyaç duyar?', a: 'Küçük bir kiralama noktası için 20–30 levha planlayın ve devir oranına göre büyütün: yoğun resortlar ve kulüpler için 100+ adet. Yedek parçalar filo büyüklüğünün %5–10 kadarı olmalıdır.' },
      { q: 'Filo levhaları logomuzla markalanabilir mi?', a: 'Evet; serigrafi baskı logolar, kiralama numaralandırması ve renk kodlu güverteler standart özelleştirmelerdir ve özellikle 200 adetten itibaren maliyet avantajı sağlar.' },
      { q: 'Filo siparişi ne kadar sürer?', a: 'Numuneler 7–12 gün, üretim sipariş formu ve depozito onaylandıktan sonra 25–35 gün sürer; bu nedenle filo siparişlerini sezon başlamadan epey önce verin.' },
    ],
    related: [
      { label: 'Resort ve kulüp çözümleri', href: '/tr/solutions/resort-sup' },
      { label: 'Örnek: çok noktalı kiralama filosu', href: '/tr/projects/rental-fleet-multi-site' },
      { label: 'Filo sınıfı platformlar', href: '/tr/products/all-around' },
      { label: 'Proje uzmanıyla görüşün', href: '/tr/contact' },
    ],
  },
]

/** Romanian variants of the guides (same slugs and ordering as GUIDES, translated copy). */
export const GUIDES_RO: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Cum să vă alegeți SUP-ul',
    intro: [
      'Alegerea primului SUP umflabil ține de dimensiunea plăcii, lățime, construcție și de conținutul cutiei. Iată ce contează cu adevărat, în cuvinte simple.',
    ],
    sections: [
      {
        title: 'Lungime și volum',
        body: 'Plăcile mai lungi (11–12 ft) parcurg mai mult la fiecare lovitură de vâslă și își păstrează direcția mai bine — ideale pentru croaziere și pentru vâslit pe distanțe lungi. Plăcile mai scurte virează mai ușor. Pentru majoritatea utilizatorilor, o placă all-around de 10\'6"–11\'0" este alegerea optimă.',
      },
      {
        title: 'Lățime și stabilitate',
        body: 'Lățimea influențează stabilitatea mai mult decât orice alt factor. O platformă de 32 de inch este tolerantă pentru începători și suficient de stabilă pentru yoga; plăcile de 30 de inch se potrivesc utilizatorilor mai ușori sau mai expertenți care caută viteză și agilitate.',
      },
      {
        title: 'Calitatea construcției',
        body: 'Căutați un miez drop-stitch din PVC de grad militar, rezistent la cel puțin 15 PSI, laminare PVC în strat dublu și benzi de bordură întărite. Acestea determină cât de rigidă pare placa și cât rezistă la utilizare zilnică.',
      },
      {
        title: 'Ce ar trebui să conțină cutia',
        body: 'Un pachet complet economisește bani și efort: placă, vâslă reglabilă din 3 părți, pompă bidirecțională cu manometru, leash în spirală, aripioară, rucsac de transport și kit de reparații.',
      },
    ],
    faqs: [
      { q: 'De ce dimensiune de placă SUP am nevoie?', a: 'Majoritatea începătorilor aleg o placă all-around de aproximativ 11\'0" × 32" × 6" — stabilă, versatilă și ușor de transportat. Utilizatorii mai grei sau cei care vor să parcurgă distanțe mari ar trebui să aleagă o dimensiune mai mare.' },
      { q: 'Un SUP umflabil este la fel de rigid ca o placă rigidă?', a: 'Un drop-stitch umflabil modern, umflat la 15–20 PSI, este apropiat ca rigiditate de o placă rigidă de nivel începător, cu avantajul că încape într-un rucsac.' },
    ],
    related: [
      { label: 'Vizitați platformele noastre SUP', href: '/ro/products' },
      { label: 'Umflabil sau placă rigidă', href: '/ro/inflatable-vs-hardboard' },
      { label: 'Producție OEM', href: '/ro/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Ghid pentru începători la vâslit',
    intro: [
      'Tot ce aveți nevoie pentru primele sesiuni pe apă: umflarea, prima ridicare în picioare, trăsătura de bază a vâslei și cum să rămâneți în siguranță cât vă formați încredere.',
    ],
    sections: [
      {
        title: 'Umflați conform specificației, nu după senzații',
        body: 'Umflați la presiunea nominală (de regulă 15 PSI) folosind manometrul pompei. O placă umflată la 10 PSI pare corespunzătoare pe iarbă, dar se îndoaie mult pe apă. Verificați presiunea în zilele calde — soarele încălzește aerul din interior și crește presiunea.',
      },
      {
        title: 'Primii pași pe placă',
        body: 'Porniți de pe o plajă sau dintr-un punct cu apă mică: îngenuncheați mai întâi, apoi ridicați-vă câte un picior pe rând, pe centrul plăcii. Păstrați picioarele la lățimea umerilor, genunchii flexați și priviți spre orizont — placa urmează direcția în care privești.',
      },
      {
        title: 'Trăsătura de bază a vâslei',
        body: 'Întindeți vâsla în față, ancorați complet paleta în apă și trageți lama de o parte a plăcii, rotind simultan trunchiul. Schimbați partea la fiecare câteva lovituri pentru a merge drept; pentru viraj, executați câteva lovituri succesive de aceeași parte.',
      },
      {
        title: 'Practicați mai întâi căderea',
        body: 'Căderea în apă face parte din învățare. Exersați remontarea în apă mică: înotați până la mânerul central, împingeți picioarele spre suprafață și trageți-vă pe placă într-o singură mișcare.',
      },
    ],
    faqs: [
      { q: 'Cât durează până învăț să vâslesc pe SUP?', a: 'Majoritatea persoanelor pot vâsli confortabil pe ape liniștite încă din prima ședință de o oră. Încrederea în viraje, în vânt și pe distanțe se construiește pe parcursul mai multor ședințe.' },
      { q: 'Trebuie să fiu în formă?', a: 'Nu — SUP-ul este o activitate foarte accesibilă. Vâslind regulat, veți dobândi în mod natural echilibru, forță a corpului și rezistență.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Umflabil sau placă rigidă',
    intro: [
      'Cele două familii de construcție câștigă în scenarii diferite. Iată comparația onestă pentru utilizatorii de recreație, cluburile și operatorii de închiriere.',
    ],
    sections: [
      {
        title: 'Portabilitate și depozitare',
        body: 'Plăcile umflabile se dezumflă și încap într-un rucsac, care încape în portbagajul unei mașini, într-o rulotă sau în dulapul unui apartament — și reprezintă alegerea implicită pentru călătorii. Plăcile rigide necesită suporturi de bagaje, spațiu de depozitare și o manipulare mai atentă.',
      },
      {
        title: 'Rigiditate și performanță',
        body: 'Plăcile rigide premium sunt mai rigide și mai receptive la niveluri de performanță ridicate. La vitezele de recreație, o placă umflabilă drop-stitch bine construită, umflată la 15–20 PSI, oferă o performanță comparabilă la o fracție din costul de depozitare.',
      },
      {
        title: 'Durabilitate',
        body: 'Plăcile umflabile din PVC rezistă la zgârieturi de la pontoane și la loviturile de mal care ar fisura un înveliș rigid — unul dintre motivele principale pentru care flotele de închiriere și resorturile aleg plăci umflabile pentru utilizarea zilnică de către oaspeți.',
      },
      {
        title: 'Cost total de proprietate',
        body: 'Plăcile umflabile costă mai puțin la transport, depozitare și întreținere și rezistă mai bine la o manipulare dură. Pentru majoritatea utilizatorilor și a flotelor, o placă umflabilă oferă cea mai bună valoare generală.',
      },
    ],
    faqs: [
      { q: 'Ce este mai bun pentru începători?', a: 'Plăcile umflabile — stabile, tolerante, ușor de depozitat și suficient de durabile pentru zgârieturile pe care le produc începătorii.' },
      { q: 'Poate un SUP umflabil să fie la fel de rapid ca o placă rigidă?', a: 'La vitezele de recreație diferența este mică. Plăcile rigide câștigă clar doar în scenariile de competiție și de înaltă performanță.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Recomandări de siguranță pe apă',
    intro: [
      'O ședință sigură este o ședință plăcută. Aceste noțiuni de bază se aplică la fel pe lacuri, râuri și în paddlingul de coastă.',
    ],
    sections: [
      {
        title: 'Verificați vântul și prognoza',
        body: 'Vântul dinspre uscat este capcana clasică a SUP-ului: vă îndepărtează de țărm mai repede decât puteți vâsli înapoi. Verificați prognoza și, la îndoială, rămâneți în ape adăpostite.',
      },
      {
        title: 'Purtați întotdeauna leash-ul',
        body: 'Un leash în spirală ține placa la îndemână dacă cădeți — placa este chiar dispozitivul dumneavoastră de flotabilitate. Alegeți un leash potrivit condițiilor: în spirală pentru ape liniștite, drept pentru surf.',
      },
      {
        title: 'Vesta de salvare și siguranța personală',
        body: 'Purtați un mijloc de flotabilitate atunci când condițiile o impun sau când reglementările o cer. Aveți la îndemână un fluier, anunțați pe cineva traseul și ora de întoarcere și aveți în vedere un telefon într-un compartiment impermeabil.',
      },
      {
        title: 'Cunoașteți-vă limitele',
        body: 'Câștigați experiență pe ape liniștite înainte de a vă expune vântului sau curentului. Respectați apa rece — vă golește rapid de putere. Și nu vâsliți niciodată singuri în zone izolate sau în larg, fără un plan.',
      },
    ],
    faqs: [
      { q: 'Am nevoie de vestă de salvare pe un SUP?', a: 'Cerințele variază în funcție de țară și de cursul apei. Chiar și acolo unde este opțională, un leash și un mijloc de flotabilitate reprezintă baza responsabilă, iar copiii trebuie să poarte mereu o vestă de salvare corect dimensionată.' },
      { q: 'Este sigur să vâslesc pe un lac?', a: 'Da — lacurile liniștite sunt ideale pentru învățare. Verificați direcția vântului, păstrați-vă vizibil pentru traficul de ambarcațiuni și evitați benzile de circulație aglomerate.' },
    ],
    related: [
      { label: 'Echipament de siguranță pe platformele noastre', href: '/ro/products' },
      { label: 'Controlul calității în fabrică', href: '/ro/quality' },
      { label: 'Alegeți-vă prima placă', href: '/ro/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Cum să alegeți o fabrică OEM de SUP personalizate',
    intro: [
      'Achiziția de plăci SUP umflabile sub marca dumneavoastră se reduce la o singură decizie: cui îi încredințați primul lot. Iată cum evaluați un producător de SUP personalizate înainte de a trimite o PO.',
    ],
    sections: [
      {
        title: 'Începeți cu o comandă de probă, nu cu o discuție despre MOQ',
        body: 'O fabrică care vorbește doar despre cantități minime este semn că este un birou de comerț, nu o uzină. Producătorii reali oferă minime pe niveluri — co-branding de la 5–10 bucăți, loturi pilot de la 20–50 bucăți, serii standard de la 90–100+ bucăți pe rolă de 150 m, iar proiectele cu matriță complet personalizată la nivelul de volum. Comandați mai întâi un lot mic: acesta verifică comunicarea, disciplina specificațiilor și calitatea mostrelor fără a vă pune în joc toată lansarea.',
      },
      {
        title: 'Verificați ce se produce efectiv în fabrică',
        body: 'Producția de SUP drop-stitch are patru etape de bază: laminarea materialelor, sudarea, imprimarea și asamblarea. O fabrică autentică le realizează pe toate sub același acoperiș și vă permite să vizitați sala de producție. Dacă reprezentantul de vânzări nu vă poate arăta o linie de producție, cel mai probabil cumpărați printr-un intermediar, fără niciun control asupra calității sau al termenelor.',
      },
      {
        title: 'Mostrele trebuie să corespundă producției de serie',
        body: 'O mostră finisată manual este ușoară; producția de serie constantă este grea. Întrebați cum controlează fabrica repetabilitatea: înregistrări de lot de material, parametri de sudare și o listă de control al calității aplicată fiecărei plăci, nu doar celei pe care o aprobați.',
      },
      {
        title: 'Cunoașteți costurile înainte de PO',
        body: 'Solicitați în scris imaginea completă a costurilor: preț unitar în funcție de cantitate, costuri de unelte sau de matriță dacă doriți o formă nouă, pregătirea graficii și a imprimării și ambalajul.',
      },
      {
        title: 'Solicitați inspecție terță parte',
        body: 'Fabricile OEM de SUP de reputație acceptă inspecțiile înainte de livrare — multe mărci rezervă o vizită de control al calității terț pentru fiecare container. Confirmați că fabrica poate organiza inspecții atât pentru mostre, cât și pentru serii și că unitățile respinse (de exemplu plăcile care pierd mai mult de 5% din presiune) sunt excluse din lot.',
      },
      {
        title: 'Termene de livrare respectate',
        body: 'Pentru SUP-urile umflabile, așteptați mostre în 7–12 zile și producție de serie în 25–35 de zile după confirmarea PO-ului și a avansului, plus timpul de execuție al matriței atunci când comandați o formă nouă. O fabrică care oferă termene semnificativ mai scurte decât restul pieței citește dintr-o broșură, nu dintr-un grafic de producție.',
      },
    ],
    faqs: [
      { q: 'Care este comanda minimă pentru plăci SUP personalizate?', a: 'Minimele pe niveluri sunt standard: 1–2 bucăți pentru mostre, 5–10 bucăți pentru co-branding, 20–50 bucăți pentru un lot pilot și 90–100+ bucăți pe rolă de 150 m pentru volumul standard; proiectele cu matriță complet personalizată se rulează la nivelul de volum.' },
      { q: 'Pot vedea o mostră înainte de producția de serie?', a: 'Da — mostrele sunt gata în 7–12 zile. Majoritatea fabricilor scad costurile mostrelor și ale matriței din prima comandă de producție, după confirmarea acesteia.' },
      { q: 'Cum verific dacă o fabrică de SUP este reală?', a: 'Solicitați un tur video live al halei de producție, verificați existența unei adrese de uzină în funcțiune la Qingdao sau într-un alt centru industrial și cereți documentația comenzilor anterioare de export. Comanda de probă rămâne dovada finală.' },
      { q: 'Ce ar trebui să conțină oferta unei fabrici de SUP?', a: 'Prețul unitar pe placă, costurile de unelte sau de matriță, pregătirea graficii, ambalajul, condițiile de control al calității și de inspecție și condițiile de plată.' },
    ],
    related: [
      { label: 'Producția noastră OEM / ODM', href: '/ro/oem-manufacturing' },
      { label: 'Procesul de dezvoltare a produsului SUP', href: '/ro/product-development' },
      { label: 'Capacitatea fabricii și unitatea de producție', href: '/ro/factory' },
      { label: 'Cum controlăm calitatea — 7 etape de inspecție', href: '/ro/quality' },
      { label: 'Ghid MOQ și branding flexibil (PDF)', href: '/ro/oem-moq-guide' },
      { label: 'Verificați-ne: încredere și garanții de fabrică', href: '/ro/oem-trust-assurance' },
      { label: 'Începeți un proiect SUP personalizat', href: '/ro/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP cu marca proprie: ce primiți cu adevărat de la o fabrică',
    intro: [
      'Marca proprie este cel mai rapid mod de a lansa un brand de SUP: logo-ul dumneavoastră pe o platformă dovedită, fără costul și riscul proiectării unei plăci de la zero. Iată ce presupune în realitate lucrul cu un producător de SUP personalizate.',
    ],
    sections: [
      {
        title: 'Marca proprie înseamnă platforme dovedite',
        body: 'Porniți de la platforme pe care fabrica le construiește și le testează deja — all-around, touring, yoga, race și altele. Fabrica personalizează brandingul, grafica și detaliile de finisare, ceea ce menține costurile mici și termenele scurte. Minimele sunt pe niveluri: co-branding de la 5–10 bucăți, loturi pilot de la 20–50 bucăți și 90–100+ bucăți pe rolă de 150 m pentru volumul standard de marcă proprie.',
      },
      {
        title: 'Brandingul depășește logo-ul',
        body: 'Marca proprie include tipărirea logo-ului (digitală sau serigrafică), scheme de culori proprii, tampoane de tracțiune EVA tăiate la forma plăcii, cu logo-ul dumneavoastră, brandingul accesoriilor (vâslă, pompă, leash), designul cutiei de retail și chiar rafturile de expunere din punctele de vânzare. Trimiteți fișierele grafice, iar fabrica produce o dovadă vizuală înainte de producție.',
      },
      {
        title: 'Ce gestionează fabrica pentru dumneavoastră',
        body: 'O fabrică de SUP cu servicii complete se ocupă de pregătirea graficii, de achiziția materialelor, de producerea mostrelor, de lista de control a calității de asamblare în 100 de puncte, de testul de presiune și de documentația de export (factură, listă de ambalare, certificat de origine). Dumneavoastră verificați mostrele și le aprobați — fabrica conduce tot restul.',
      },
      {
        title: 'Ce dețineți: marca, piața, clientul',
        body: 'Într-un acord de marcă proprie, fabrica construiește plăcile, iar marca vă aparține. Producătorii serioși nu își vând propriile plăci cu amănuntul pe piața dumneavoastră și nu vând altora designul personalizat făcut pentru voi. Cereți în ofertă o clauză de exclusivitate teritorială.',
      },
      {
        title: 'Costuri: mostră, matriță, pregătirea graficii',
        body: 'Așteptați trei tipuri de costuri: taxa pentru mostre (7–12 zile până la producere), costurile matriței atunci când este necesară o formă nouă (minim la nivelul de volum) și pregătirea graficii pentru imprimare. Majoritatea fabricilor scad costurile mostrelor și ale matriței din prima comandă de producție.',
      },
      {
        title: 'De la PO la lotul finalizat',
        body: 'O serie tipică de marcă proprie: un avans de 30% declanșează producția, seria se finalizează în 25–35 de zile după confirmarea PO-ului și a avansului, iar soldul se reglează la acceptarea lotului aprobat. Bugetați întreaga serie în prima comandă.',
      },
    ],
    faqs: [
      { q: 'Care este comanda minimă pentru plăci SUP cu marcă proprie?', a: 'Co-branding de la 5–10 bucăți, loturi pilot de la 20–50 bucăți și volum standard de marcă proprie de la 90–100+ bucăți pe rolă de 150 m; proiectele cu matriță complet personalizată se rulează la nivelul de volum.' },
      { q: 'Pot trimite propriul logo și propria grafică?', a: 'Da — trimiteți logo-ul și fișierele grafice; fabrica produce o dovadă vizuală înainte de producție, astfel încât să aprobați culorile, poziționarea și finisajele.' },
      { q: 'Designul meu personalizat de SUP este exclusiv pentru marca mea?', a: 'Da, în condițiile standard de marcă proprie. Cereți o clauză de exclusivitate în contractul de achiziție; fabricile precum a noastră nu revând designul cu marca dumneavoastră.' },
      { q: 'Cât durează o comandă de SUP cu marcă proprie?', a: 'Mostrele se expediază în 7–12 zile; producția de serie se finalizează în 25–35 de zile după confirmarea PO-ului și a avansului. Bugetați 8–12 săptămâni pentru prima serie completă.' },
    ],
    related: [
      { label: 'Soluții SUP cu marcă proprie', href: '/ro/solutions/private-label-sup' },
      { label: 'Vizitați platformele dovedite', href: '/ro/products/all-around' },
      { label: 'Producție OEM / ODM', href: '/ro/oem-manufacturing' },
      { label: 'Începeți un proiect SUP personalizat', href: '/ro/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Achiziția flotelor de SUP pentru închirieri, resorturi și cluburi',
    intro: [
      'Cumpărătorii de flote au nevoie de alte răspunsuri decât utilizatorii finali: durabilitatea la o ședință, piesele de rezervă standardizate, cantitățile la nivel de volum și un furnizor care livrează sezon după sezon. Iată ce trebuie să planificați înainte de a comanda prima flotă.',
    ],
    sections: [
      {
        title: 'Standardizați pe una sau două specificații',
        body: 'Operațiunile de flotă se bazează pe standardizare: o singură dimensiune de placă (de regulă 10\'6"–11\'0" × 32") pentru majoritatea oaspeților, un singur pachet rezistent la uzură și un singur kit de rezervă. Astfel se simplifică reparațiile, trainingul personalului, depozitarea și re-comandarea. Rezistați tentației de a cumpăra zece modele diferite.',
      },
      {
        title: 'Plăcile pentru utilizare intensă sunt un alt produs',
        body: 'O placă de închiriere rezistă la zeci de ședințe pe sezon. Specificați straturi PVC mai groase, benzi de bordură întărite și accesorii mai rezistente decât la plăcile de retail. Întrebați fabrica cum diferă specificația de flotă față de versiunea de consum — uzinele reale au ambele variante.',
      },
      {
        title: 'Dimensionați cantitățile în funcție de cerere',
        body: 'Calculați dimensiunea flotei raportat la rotația zilnică și la durata sezonului: 20–30 de plăci deservesc un punct mic de închiriere, iar 100+ un resort sau un club aglomerat. Cereți fabricii o recomandare de cantitate potrivită tipului dumneavoastră de cerere.',
      },
      {
        title: 'Comandați piesele de rezervă împreună cu flota',
        body: 'Includeți supape de rezervă, kituri de reparații, pompe, leash-uri și vâsle în aceeași PO — acum costă puțin pe bucată, iar la mijlocul sezonului sunt greu de procurat. Cereți fabricii raportul recomandat de rezervă (de regulă 5–10% din dimensiunea flotei pentru consumabile).',
      },
      {
        title: 'Comandați înainte de sezon, nu în timpul lui',
        body: 'Producția durează 25–35 de zile după confirmarea PO-ului și a avansului. Pentru a avea plăcile pe plajă până în primăvară, confirmați comenzile la sfârșitul toamnei, astfel încât producția să se încheie înainte de începerea sezonului.',
      },
      {
        title: 'Branded flotă pentru valoare de revânzare',
        body: 'Plăcile de flotă pot purta logo-ul dumneavoastră, un sistem de numerotare pentru închirieri și o codificare cromatică după dimensiune. Logo-urile serigrafice sunt rentabile la serii de 200+ bucăți, iar o flotă cu marcă face, în același timp, și rol de marketing pe apă.',
      },
    ],
    faqs: [
      { q: 'Care este cel mai bun SUP pentru o flotă de închiriere?', a: 'O placă all-around de 10\'6"–11\'0" × 32", cu construcție întărită, este standardul industriei — stabilă pentru începători, rezistentă la utilizare zilnică și ușor de întreținut.' },
      { q: 'Câte plăci are nevoie de o operațiune de închiriere?', a: 'Planificați 20–30 de plăci pentru un punct mic de închiriere și scalați în funcție de rotație: 100+ bucăți pentru resorturi și cluburi aglomerate. Piesele de rezervă ar trebui să reprezinte 5–10% din dimensiunea flotei.' },
      { q: 'Pot fi marcată plăcile de flotă cu logo-ul nostru?', a: 'Da — logo-urile serigrafice, numerotarea pentru închirieri și deck-urile cu cod cromatic sunt personalizări standard, deosebit de rentabile începând de la 200 de bucăți.' },
      { q: 'Cât durează o comandă de flotă?', a: 'Mostre în 7–12 zile și producție în 25–35 de zile după confirmarea PO-ului și a avansului — așadar, plasați comenzile de flotă cu mult înainte de începerea sezonului.' },
    ],
    related: [
      { label: 'Soluții pentru resorturi și cluburi', href: '/ro/solutions/resort-sup' },
      { label: 'Studiu de caz: flotă de închiriere multi-site', href: '/ro/projects/rental-fleet-multi-site' },
      { label: 'Platforme pentru flote', href: '/ro/products/all-around' },
      { label: 'Vorbiți cu un specialist de proiect', href: '/ro/contact' },
    ],
  },
]

export const GUIDES_HU: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Hogyan válassza ki a SUP deszkáját',
    intro: [
      'Az első felfújható SUP kiválasztása a deszka méretétől, szélességétől, felépítésétől és a csomag tartalmától függ. Íme, mi számít valójában, egyszerű szavakkal.',
    ],
    sections: [
      {
        title: 'Hossz és térfogat',
        body: 'A hosszabb deszkák (11–12 ft) egy-egy evezésre nagyobb utat tesznek meg, és jobban tartják az irányt — ideálisak a túrázáshoz és a hosszabb távokhoz. A rövidebb deszkák könnyebben fordulnak. A legtöbb felhasználó számára egy 10\'6"–11\'0"-es all-around deszka az optimális választás.',
      },
      {
        title: 'Szélesség és stabilitás',
        body: 'A szélesség minden más tényezőnél jobban befolyásolja a stabilitást. Egy 32 hüvelykes platform a kezdők számára toleráns, és a jógához is elég stabil; a 30 hüvelykes deszkák a könnyebb vagy gyakorlottabb felhasználóknak valók, akik sebességet és fordulékonyságot keresnek.',
      },
      {
        title: 'A felépítés minősége',
        body: 'Keresen katonai minőségű PVC drop-stitch magot, amely legalább 15 PSI nyomást bír el, kétrétegű PVC laminálást és megerősített élszalagokat. Ezektől függ, hogy a deszka mennyire tűnik merevnek, és mennyire bírja a napi használatot.',
      },
      {
        title: 'Mit tartalmazzon a doboz',
        body: 'A teljes csomag pénzt és fáradságot takarít meg: deszka, háromrészes állítható evező, manométeres kétirányú pumpa, tekercses póráz, uszony, hordtáska és javítókészlet.',
      },
    ],
    faqs: [
      { q: 'Milyen SUP méretre van szükségem?', a: 'A legtöbb kezdő körülbelül 11\'0" × 32" × 6"-os all-around deszkát választ — stabil, sokoldalú és könnyen szállítható. A nehezebb felhasználóknak vagy azoknak, akik hosszú távra készülnek, nagyobb méret ajánlott.' },
      { q: 'Egy felfújható SUP ugyanolyan merev, mint egy merev deszka?', a: 'Egy modern drop-stitch felfújható, 15–20 PSI-ra felfújva merevségben megközelíti a kezdő szintű merev deszkát, azzal az előnnyel, hogy elfér egy háttáskában.' },
    ],
    related: [
      { label: 'Tekintse meg SUP platformjainkat', href: '/hu/products' },
      { label: 'Felfújható vagy merev deszka', href: '/hu/inflatable-vs-hardboard' },
      { label: 'OEM gyártás', href: '/hu/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Kezdő útmutató az evezéshez',
    intro: [
      'Minden, amire az első vízi edzésekhez szüksége van: a felfújás, az első felállás a deszkán, az evezés alaptechnikája és a biztonság megőrzése, amíg magabiztosságot szerez.',
    ],
    sections: [
      {
        title: 'Fújja fel a specifikáció szerint, ne érzésre',
        body: 'Fújja fel a névleges nyomásra (általában 15 PSI) a pumpa manométerét használva. A 10 PSI-ra felfújt deszka a füvön rendben mutat, de a vízen erősen behajlik. Meleg napokon ellenőrizze a nyomást — a nap felmelegíti a belső levegőt, és növeli a nyomást.',
      },
      {
        title: 'Az első lépések a deszkán',
        body: 'Kezdje strandról vagy sekély vízből: először térdeljen fel, majd lábbal egyesével a deszka közepére állítva egyenesedjen fel. A lábakat vállszélességben, a térdet hajlítsa, és a horizontra nézzen — a deszka azt az irányt követi, amerre néz.',
      },
      {
        title: 'Az evezés alapütése',
        body: 'Nyújtsa előre az evezőt, merítse teljesen a lapátot a vízbe, és húzza végig a deszka egyik oldalán, miközben a törzsét is forgatja. Néhány ütésenként váltson oldalt, hogy egyenesen haladjon; a forduláshoz egymás után többször evezzen ugyanazon az oldalon.',
      },
      {
        title: 'Előbb a esést gyakorolja',
        body: 'A vízbe esés a tanulás része. Gyakorolja a visszamászást sekély vízben: ússzon a középső fogantyúhoz, húzza a lábait a felszín felé, és egyetlen mozdulattal húzza fel magát a deszkára.',
      },
    ],
    faqs: [
      { q: 'Mennyi idő, amíg megtanulok SUP-on evezni?', a: 'A legtöbb ember már az első egyórás edzésen kényelmesen evez a nyugodt vizeken. A fordulás, a szél és a hosszabb távok iránti bizalom néhány edzés alatt alakul ki.' },
      { q: 'Jó állapotban kell lennem?', a: 'Nem — a SUP nagyon könnyen megközelíthető tevékenység. Rendszeres evezéssel természetesen fejlődik az egyensúly, a törzserő és az állóképesség.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Felfújható vagy merev deszka',
    intro: [
      'A két szerkezeti család különböző helyzetekben mutatja meg az előnyeit. Íme az őszinte összehasonlítás a hobbifelhasználók, az egyesületek és a kölcsönzők számára.',
    ],
    sections: [
      {
        title: 'Hordozhatóság és tárolás',
        body: 'A felfújható deszkák leeresztve háttáskába férnek, amely befér az autó csomagtartójába, egy lakókocsiba vagy a lakás szekrényébe — ez az utazók természetes választása. A merev deszkák tetőcsomagtartót, tárolóhelyet és gondosabb kezelést igényelnek.',
      },
      {
        title: 'Merevség és teljesítmény',
        body: 'A prémium merev deszkák magasabb teljesítményszinteken merevebbek és érzékenyebbek. Hobbitempóban egy jól felépített drop-stitch felfújható, 15–20 PSI-ra felfújva hasonló teljesítményt nyújt a tárolási költség töredékéért.',
      },
      {
        title: 'Tartósság',
        body: 'A PVC felfújható deszkák ellenállnak a kikötői karcolásoknak és a partra futás ütéseinek, amelyek megrepesztenék a merev héjat — ez az egyik fő oka annak, hogy a kölcsönzők és a szállodák napi vendéghasználatra felfújható deszkákat választanak.',
      },
      {
        title: 'Teljes tulajdonlási költség',
        body: 'A felfújható deszkák szállítása, tárolása és karbantartása olcsóbb, és jobban viselik a durva bánásmódot. A legtöbb felhasználó és flotta számára a felfújható deszka a legjobb ár-érték arányt kínálja.',
      },
    ],
    faqs: [
      { q: 'Melyik a jobb a kezdőknek?', a: 'A felfújható deszkák — stabilak, toleránsak, könnyen tárolhatók, és elég tartósak a kezdők karcolásaihoz.' },
      { q: 'Lehet egy felfújható SUP olyan gyors, mint egy merev deszka?', a: 'Hobbitempóban a különbség kicsi. A merev deszkák csak versenyhelyzetben és csúcsteljesítmény-szcenáriókban nyernek egyértelműen.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Biztonsági ajánlások a vízen',
    intro: [
      'A biztonságos edzés egyben kellemes élmény is. Ezek az alapelvek a tavakon, a folyókon és a parti vizeken ugyanúgy érvényesek.',
    ],
    sections: [
      {
        title: 'Ellenőrizze a szelet és az előrejelzést',
        body: 'A parttól fújó szél a SUP klasszikus csapdája: gyorsabban sodor el a parttól, mint ahogy vissza tudna evezni. Ellenőrizze az előrejelzést, és kétség esetén maradjon védett vizeken.',
      },
      {
        title: 'Mindig viseljen pórázt',
        body: 'A tekercses póráz a deszka mellett tart, ha elesik — a deszka maga az úszást segítő eszköz. A körülményekhez illő pórázt válasszon: tekercseset nyugodt vizekre, egyeneset a hullámzáshoz.',
      },
      {
        title: 'Mentőmellény és személyi biztonság',
        body: 'Viseljen felhajtóerőt adó eszközt, amikor a körülmények indokolják vagy a szabályok előírják. Legyen kéznél síp, mondja el valakinek az útvonalat és a visszaérés időpontját, és használjon vízálló tokban telefont.',
      },
      {
        title: 'Ismerje a határait',
        body: 'Előbb szerezzen tapasztalatot nyugodt vizeken, mielőtt szélnek vagy áramlatnak tenné ki magát. Tartsa tiszteletben a hideg vizet — gyorsan elveszi az erőt. És elszigetelt vagy nyílt vízi területeken soha ne evezzen egyedül, terv nélkül.',
      },
    ],
    faqs: [
      { q: 'Kell-e mentőmellény a SUP-on?', a: 'Az előírások országonként és vízterületenként eltérőek. Még ott is, ahol nem kötelező, a póráz és a felhajtóerőt adó eszköz a felelős alap, a gyerekek pedig mindig viseljenek megfelelő méretű mentőmellényt.' },
      { q: 'Biztonságos tavon evezni?', a: 'Igen — a nyugodt tavak ideálisak a tanuláshoz. Ellenőrizze a szélirányt, maradjon látható a hajóforgalom számára, és kerülje a forgalmas hajósávokat.' },
    ],
    related: [
      { label: 'Biztonsági felszerelés platformjainkon', href: '/hu/products' },
      { label: 'A gyári minőségellenőrzés', href: '/hu/quality' },
      { label: 'Válassza ki az első deszkáját', href: '/hu/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Hogyan válasszon saját márkájú SUP gyárat',
    intro: [
      'A saját márkája alatt felfújható SUP deszkákat vásárolni gyakorlatilag egyetlen döntésre vezethető vissza: kire bízza az első tételt. Íme, hogyan értékelheti ki a saját márkájú SUP gyártóját, mielőtt megrendelést küldene.',
    ],
    sections: [
      {
        title: 'Kezdje próbarendeléssel, ne MOQ-beszélgetéssel',
        body: 'Az a gyár, amely csak minimális mennyiségekről beszél, valószínűleg kereskedői iroda, nem pedig üzem. A valódi gyártók szintenkénti minimumokat kínálnak — társszárgy 5–10 darabtól, próbatételek 20–50 darabtól, standard sorozatok 90–100+ darabtól 150 m-es anyaghengerre, a teljesen egyedi formájú projektek pedig volumenszinten futnak. Először kis tételt rendeljen: ez igazolja a kommunikációt, a specifikációs fegyelmet és a minták minőségét anélkül, hogy az egész bevezetést kockáztatná.',
      },
      {
        title: 'Ellenőrizze, hogy ténylegesen mi készül a gyárban',
        body: 'A drop-stitch SUP gyártás négy alapvető lépésből áll: anyaglaminálás, hegesztés, nyomtatás és összeszerelés. Egy hiteles gyár ezeket mind egy fedél alatt végzi, és engedi, hogy meglátogassa a gyártócsarnokot. Ha az értékesítési képviselő nem tud termelési sort mutatni, legnagyobb valószínűséggel közvetítőn keresztül vásárol, minőségi és határidő-ellenőrzés nélkül.',
      },
      {
        title: 'A mintáknak egyezniük kell a sorozatgyártással',
        body: 'Egy kézzel kidolgozott minta könnyű; az állandó sorozatgyártás nehéz. Kérdezze meg, hogyan biztosítja a gyár az ismételhetőséget: anyagtétel-nyilvántartások, hegesztési paraméterek és minden deszkára alkalmazott minőségi ellenőrző lista, nem csak azokra, amelyeket jóváhagy.',
      },
      {
        title: 'Ismerje a költségeket a megrendelés előtt',
        body: 'Kérje írásban a teljes költségképet: darabár a mennyiség függvényében, szerszám- vagy formaköltségek, ha új formát szeretne, a grafika és a nyomtatás előkészítése, valamint a csomagolás.',
      },
      {
        title: 'Kérjen harmadik féltől származó ellenőrzést',
        body: 'A jó hírű OEM SUP gyárak elfogadják a szállítás előtti ellenőrzéseket — sok márka konténerenként foglal harmadik féltől származó minőségellenőrzési látogatást. Győződjön meg róla, hogy a gyár mind a mintákra, mind a sorozatokra tud ellenőrzést szervezni, és hogy az elutasított egységeket (például az 5%-nál nagyobb nyomásveszteségű deszkákat) kizárják a tételből.',
      },
      {
        title: 'Tartott szállítási határidők',
        body: 'Felfújható SUP-oknál 7–12 napos mintahatáridőre és 25–35 napos sorozatgyártásra számítson a megrendelés és az előleg megerősítése után, plusz a formagyártási idő, ha új formát rendel. Az a gyár, amely a piaci átlagnál lényegesen rövidebb határidőt kínál, brosúrából, nem pedig gyártási ütemezésből dolgozik.',
      },
    ],
    faqs: [
      { q: 'Mennyi a minimális rendelés egyedi SUP deszkákhoz?', a: 'A szintenkénti minimumok standardok: 1–2 darab mintákhoz, 5–10 darab társszárgyhoz, 20–50 darab próbatételhez és 90–100+ darab 150 m-es anyaghengerre a standard volumenhez; a teljesen egyedi formájú projektek volumenszinten futnak.' },
      { q: 'Láthatok mintát a sorozatgyártás előtt?', a: 'Igen — a minták 7–12 nap alatt elkészülnek. A legtöbb gyár a minta- és formaköltségeket a megerősített első gyártási megrendelésből levonja.' },
      { q: 'Hogyan ellenőrizhetem, hogy egy SUP gyár valódi?', a: 'Kérjen élő videotúrát a gyártócsarnokba, ellenőrizze a működő üzemi címet Qingdao városában vagy más ipari központban, és kérje a korábbi exportmegrendelések dokumentációját. A próbarendelés marad a végső bizonyíték.' },
      { q: 'Mit tartalmazzon egy SUP gyár ajánlata?', a: 'Darabárat, szerszám- vagy formaköltségeket, a grafika előkészítését, a csomagolást, a minőségellenőrzési és vizsgálati feltételeket, valamint a fizetési feltételeket.' },
    ],
    related: [
      { label: 'OEM / ODM gyártásunk', href: '/hu/oem-manufacturing' },
      { label: 'A SUP termékfejlesztés folyamata', href: '/hu/product-development' },
      { label: 'Gyári kapacitás és gyártásegység', href: '/hu/factory' },
      { label: 'Hogyan ellenőrizzük a minőséget — 7 vizsgálati lépés', href: '/hu/quality' },
      { label: 'MOQ-útmutató és rugalmas márkázás (PDF)', href: '/hu/oem-moq-guide' },
      { label: 'Ellenőrizze minket: bizalom és gyári garanciák', href: '/hu/oem-trust-assurance' },
      { label: 'Indítson saját márkájú SUP-projektet', href: '/hu/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Saját márkás SUP',
    intro: [
      'A saját márka a leggyorsabb módja a SUP-márka bevezetésének: az Ön logója egy bevált platformon, a nulláról tervezett deszka költsége és kockázata nélkül. Íme, mit jelent valójában egy saját márkájú SUP gyártóval dolgozni.',
    ],
    sections: [
      {
        title: 'A saját márka bevált platformokat jelent',
        body: 'Olyan platformokról indul, amelyeket a gyár már gyárt és tesztel — all-around, touring, jóga, race és mások. A gyár személyre szabja a márkázást, a grafikát és a kivitelezési részleteket, ami alacsonyan tartja a költségeket és a határidőket. A minimumok szintenkéntiek: társszárgy 5–10 darabtól, próbatételek 20–50 darabtól, és 90–100+ darab 150 m-es anyaghengerre a standard saját márkás volumenhez.',
      },
      {
        title: 'A márkázás túlmutat a logón',
        body: 'A saját márka tartalmazza a logó nyomtatását (digitálisan vagy szitasajtóval), saját színvilágot, a deszka formájára vágott, logóval ellátott EVA taposófelületeket, a kiegészítők (evező, pumpa, póráz) márkázását, a kiskereskedelmi doboz tervezését, sőt a bolti polcon megjelenő displayeket is. Küldje el a grafikai fájlokat, és a gyár a gyártás előtt vizuális próbatervet készít.',
      },
      {
        title: 'Mit intéz a gyár Ön helyett',
        body: 'Egy teljes körű SUP-gyár a grafika előkészítésétől az anyagbeszerzésen át a mintagyártásig, a 100 pontból álló összeszerelési minőségellenőrzési listáig, a nyomáspróbáig és az exportdokumentációig (számla, csomagolási lista, származási bizonyítvány) mindent kezel. Ön a mintákat ellenőrzi és hagyja jóvá — a többi a gyár feladata.',
      },
      {
        title: 'Amit birtokol: a márka, a piac, az ügyfél',
        body: 'Saját márkás megállapodásban a gyár a deszkákat gyártja, a márka az Öné. A komoly gyártók nem értékesítik saját deszkáikat kiskereskedelmi szinten az Ön piacán, és nem adják el másoknak az Önnek készült egyedi dizájnt. Kérjen területi kizárólagossági záradékot az ajánlatba.',
      },
      {
        title: 'Költségek: minta, forma, grafika előkészítés',
        body: 'Háromféle költségre számítson: mintadíj (7–12 nap alatt elkészül), formaköltség, ha új formára van szükség (volumenszinten minimum), és a nyomtatáshoz készülő grafika előkészítése. A legtöbb gyár a minta- és formaköltségeket az első gyártási megrendelésből levonja.',
      },
      {
        title: 'A megrendeléstől a kész tételig',
        body: 'Egy tipikus saját márkás sorozat: 30% előleg indítja a gyártást, a sorozat a megrendelés és az előleg megerősítése után 25–35 nappal készül el, az egyenleg pedig a jóváhagyott tétel elfogadásakor kerül elszámolásra. Az első rendelésbe tervezze bele a teljes sorozatot.',
      },
    ],
    faqs: [
      { q: 'Mennyi a minimális rendelés saját márkás SUP deszkákhoz?', a: 'Társszárgy 5–10 darabtól, próbatételek 20–50 darabtól, és standard saját márkás volumen 90–100+ darabtól 150 m-es anyaghengerre; a teljesen egyedi formájú projektek volumenszinten futnak.' },
      { q: 'Küldhetek saját logót és grafikát?', a: 'Igen — küldje el a logót és a grafikai fájlokat; a gyár a gyártás előtt vizuális próbatervet készít, így a színeket, az elhelyezést és a kivitelezést jóváhagyhatja.' },
      { q: 'Az egyedi SUP-dizájnom kizárólagos a márkám számára?', a: 'Igen, a standard saját márkás feltételek mellett. Kérjen kizárólagossági záradékot a beszerzési szerződésbe; a hozzánk hasonló gyárak nem értékesítik tovább az Ön márkájával ellátott dizájnt.' },
      { q: 'Mennyi időbe telik egy saját márkás SUP-megrendelés?', a: 'A minták 7–12 nap alatt elhagyják a gyárat; a sorozatgyártás a megrendelés és az előleg megerősítése után 25–35 nappal készül el. Az első teljes sorozatra 8–12 hetet tervezzen.' },
    ],
    related: [
      { label: 'Saját márkás SUP megoldások', href: '/hu/solutions/private-label-sup' },
      { label: 'Tekintse meg a bevált platformokat', href: '/hu/products/all-around' },
      { label: 'OEM / ODM gyártás', href: '/hu/oem-manufacturing' },
      { label: 'Indítson saját márkájú SUP-projektet', href: '/hu/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP flotta vásárlása',
    intro: [
      'A flottavásárlóknak más kérdésekre van szükségük, mint a végfelhasználóknak: az egyes edzések tartósságára, szabványosított pótalkatrészekre, volumenszintű mennyiségekre és olyan beszállítóra, aki szezonról szezonra szállít. Íme, mit kell megterveznie az első flotta megrendelése előtt.',
    ],
    sections: [
      {
        title: 'Szabványosítson egy vagy két specifikációra',
        body: 'A flottaüzemeltetés a szabványosításra épül: egy deszkaméret (általában 10\'6"–11\'0" × 32") a vendégek többségének, egy kopásálló felszereltség és egy tartalékkészlet. Ez egyszerűsíti a javításokat, a személyzet betanítását, a tárolást és az újrarendelést. Álljon ellen a kísértésnek, hogy tíz különböző modellt vásároljon.',
      },
      {
        title: 'A nagy igénybevételű deszkák más termékek',
        body: 'Egy bérleti deszka szezononként több tucat edzést bír el. Specifikáljon vastagabb PVC rétegeket, megerősített élszalagokat és a kiskereskedelmi deszkáknál tartósabb kiegészítőket. Kérdezze meg a gyárat, miben különbözik a flotta-specifikáció a fogyasztói változattól — a valódi üzemek mindkét változatot kínálják.',
      },
      {
        title: 'Méretezze a mennyiségeket az igényhez',
        body: 'A flotta méretét a napi forgalom és a szezon hossza alapján számolja: 20–30 deszka egy kis kölcsönzőpontot lát el, 100+ egy forgalmas szállodát vagy klubot. Kérje a gyár ajánlását a keresleti típusának megfelelő mennyiségre.',
      },
      {
        title: 'A pótalkatrészeket a flottával együtt rendelje',
        body: 'Tartalék szelepek, javítókészletek, pumpák, pórázy és evezők ugyanabba a megrendelésbe kerüljenek — darabonként most olcsók, szezon közben pedig nehezen beszerezhetők. Kérje a gyár ajánlott tartalékarányát (a fogyóeszközökhöz a flotta méretének általában 5–10%-a).',
      },
      {
        title: 'Rendeljen idény előtt, ne közben',
        body: 'A gyártás a megrendelés és az előleg megerősítése után 25–35 napot vesz igénybe. Ahhoz, hogy a deszkák tavaszra a parton legyenek, az ősz végén erősítse meg a rendeléseket, hogy a gyártás a szezon kezdete előtt befejeződjön.',
      },
      {
        title: 'Márkázott flotta a viszonteladói értékért',
        body: 'A flottadeszkák hordozhatják a logóját, bérleti számozási rendszert és méret szerinti színkódolást. A szitanyomásos logók 200+ darabos sorozatoknál költséghatékonyak, a márkás flotta pedig a vízen reklámként is működik.',
      },
    ],
    faqs: [
      { q: 'Melyik a legjobb SUP bérleti flottához?', a: 'Egy 10\'6"–11\'0" × 32"-os all-around deszka megerősített szerkezettel az iparági standard — stabil a kezdőknek, ellenáll a napi használatnak és könnyen karbantartható.' },
      { q: 'Hány deszkára van szüksége egy kölcsönzőnek?', a: 'Egy kis kölcsönzőpontra 20–30 deszkát tervezzen, és a forgalom függvényében skálázzon: forgalmas szállodákhoz és klubokhoz 100+ darab. A pótalkatrészek a flotta méretének 5–10%-át tegyék ki.' },
      { q: 'Lehet a flottadeszkákat a logónkkal jelölni?', a: 'Igen — a szitanyomásos logók, a bérleti számozás és a színkódolt deszka teteje standard testreszabások, amelyek 200 darabtól különösen költséghatékonyak.' },
      { q: 'Mennyi idő egy flottamegrendelés?', a: 'Minták 7–12 nap alatt, gyártás a megrendelés és az előleg megerősítése után 25–35 nap alatt — ezért a flottamegrendeléseket jócskán a szezon kezdete előtt adja le.' },
    ],
    related: [
      { label: 'Megoldások szállodáknak és kluboknak', href: '/hu/solutions/resort-sup' },
      { label: 'Esettanulmány: több telephelyes bérleti flotta', href: '/hu/projects/rental-fleet-multi-site' },
      { label: 'Flották platformjai', href: '/hu/products/all-around' },
      { label: 'Beszéljen projekt szakértőnkkel', href: '/hu/contact' },
    ],
  },
]

export const GUIDES_JA: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'SUPの選び方',
    intro: [
      '初めてのインフレータブルSUP選びは、ボードのサイズ、幅、構造、そしてパッケージの内容で決まります。ここでは、何が重要なのかをわかりやすく解説します。',
    ],
    sections: [
      {
        title: '長さと体積',
        body: '長いボード（11–12 ft）は1ストロークあたりの滑走距離が長く、直進性に優れています — ツーリングや長距離パドリングに最適です。短いボードはより小回りが利きます。ほとんどのライダーにとって、10\'6"–11\'0"のオールラウンドボードがベストバランスです。',
      },
      {
        title: '幅と安定性',
        body: '安定性を左右する最大の要素は幅です。32インチのデッキは初心者に寛容で、ヨガにも十分な安定性を発揮します。30インチのボードは、スピードと機動性を求める軽量のライダーや経験豊富なパドラーに適しています。',
      },
      {
        title: '構造の品質',
        body: '最低15 PSIの定格に対応したミリタリーグレードのdrop-stitch PVCコア、2層PVCラミネート、補強されたレールバンドを備えた製品を選んでください。これらが、ボードの剛性感と日常使用への耐久性を決定します。',
      },
      {
        title: 'パッケージに含まれるべきもの',
        body: '完全なパッケージは費用と手間を節約します: ボード、3ピース式調節パドル、圧力計付き双方向ポンプ、コイルリーシュ、フィン、旅行用バックパック、修理キット。',
      },
    ],
    faqs: [
      { q: 'どのサイズのSUPボードが必要ですか？', a: 'ほとんどの初心者は11\'0" × 32" × 6"前後のオールラウンドボードを選びます — 安定していて多用途で、運びやすいボードです。体重が重いライダーや長距離を楽しみたいパドラーは、ひとまわり大きいサイズを選んでください。' },
      { q: 'インフレータブルSUPはハードボードと同じ剛性がありますか？', a: '15–20 PSIに加圧した現代のdrop-stitchインフレータブルは、剛性においてエントリーレベルのハードボードに近い性能を持ち、バックパックに収納できる利点があります。' },
    ],
    related: [
      { label: '当社のSUPプラットフォームを見る', href: '/ja/products' },
      { label: 'インフレータブル vs ハードボード', href: '/ja/inflatable-vs-hardboard' },
      { label: 'OEM製造', href: '/ja/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'パドリング入門ガイド',
    intro: [
      '初めての水上セッションに必要なすべて: 空気の入れ方、最初のスタンドアップ、基本的なストローク、そして自信が育つまで安全を保つ方法。',
    ],
    sections: [
      {
        title: '感覚ではなく規定圧まで加圧する',
        body: 'ポンプの圧力計を使い、規定圧力（通常は15 PSI）まで空気を入れてください。10 PSIのボードは芝生の上では問題なく感じても、水上では大きくたわみます。暖かい日は圧力を確認してください — 日差しが内部の空気を暖め、圧力を上昇させます。',
      },
      {
        title: 'ボードに乗る最初のステップ',
        body: 'ビーチや浅瀬から漕ぎ出し、まず膝立ちになり、次にセンターライン上で片足ずつ立ち上がります。足は肩幅に開き、膝は柔らかく保ち、水平線を見てください — ボードは視線の先に従います。',
      },
      {
        title: '基本的なストローク',
        body: 'パドルを前方に伸ばしてブレードを完全に水に入れ、体幹を回転させながらボードの側面に沿って引きます。まっすぐ進むには数ストロークごとに左右を交代し、旋回するときは片側で連続してすくい漕ぎします。',
      },
      {
        title: 'まず落水を練習する',
        body: '落水は学習プロセスの一部です。浅瀬で再乗板を練習してください: センターハンドルまで泳ぎ、脚を水面に蹴り上げ、一連の動作でボードに上がります。',
      },
    ],
    faqs: [
      { q: 'SUPを習得するにはどれくらいかかりますか？', a: 'ほとんどの方は最初の1時間のセッションで、平水を快適にパドリングできるようになります。旋回、風、距離への自信は、数回のセッションを重ねるうちに培われます。' },
      { q: '体力は必要ですか？', a: 'いいえ — SUPは非常に始めやすいスポーツです。定期的にパドリングを続けると、バランス感覚、体幹の強さ、持久力が自然に身につきます。' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'インフレータブル vs ハードボード',
    intro: [
      '2つの構造ファミリーは、それぞれ異なるシーンで強みを発揮します。レジャーパドラー、クラブ、レンタル事業者のための率直な比較をご紹介します。',
    ],
    sections: [
      {
        title: '携帯性と収納',
        body: 'インフレータブルボードは空気を抜けばバックパックに収まり、車のトランク、RV、マンションのクローゼットにも入ります — 旅行では定番の選択です。ハードボードはルーフラックと保管スペースが必要で、より丁寧な取り扱いが求められます。',
      },
      {
        title: '剛性とパフォーマンス',
        body: 'プレミアムなハードボードは、高いパフォーマンス域でより剛性が高く反応も鋭いです。レジャースピードでは、15–20 PSIに加圧された良質なdrop-stitchインフレータブルが、収納コストの数分の一で同等の性能を発揮します。',
      },
      {
        title: '耐久性',
        body: 'インフレータブルPVCボードは、ハードシェルならひび割れるドックとの擦れや岸への衝撃にも耐えます — レンタルフリートやリゾートが日常のゲスト用途にインフレータブルを選ぶ大きな理由です。',
      },
      {
        title: '総所有コスト',
        body: 'インフレータブルボードは輸送・保管・メンテナンスのコストが低く、乱暴な取り扱いにも耐えます。ほとんどのユーザーとフリートにとって、インフレータブルは総合的に最良の価値を提供します。',
      },
    ],
    faqs: [
      { q: '初心者にはどちらが適していますか？', a: 'インフレータブルボードです — 安定していて寛容で、保管が容易でありながら、初心者が起こしがちな擦れにも耐える耐久性があります。' },
      { q: 'インフレータブルSUPはハードボード並みの速さを出せますか？', a: 'レジャースピードでは差は小さいです。ハードボードが明確に勝るのは、レースやハイパフォーマンスのシーンだけです。' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'ウォーターセーフティのヒント',
    intro: [
      '安全なセッションは楽しいセッションです。これらの基本は、湖、川、海でのパドリングに共通して当てはまります。',
    ],
    sections: [
      {
        title: '風と予報を確認する',
        body: '沖向きの風はSUPの古典的な罠です: 帰漕できる速度よりも速く岸から遠ざかるよう押し流されます。予報を確認し、少しでも不安があるときは風の遮られた水域にとどまってください。',
      },
      {
        title: '必ずリーシュを着用する',
        body: 'コイルリーシュは、落水してもボードを手の届く範囲に留めておきます — ボードこそがあなたの浮力具です。条件に合ったリーシュを選んでください: 平水にはコイル、サーフにはストレートです。',
      },
      {
        title: 'PFDと個人の安全',
        body: '条件が必要とする場合、または規制で義務付けられている場合は救命胴衣を着用してください。ホイッスルを携行し、コースと帰着予定時刻を誰かに伝え、防水ポーチに入れた携帯電話の携行も検討してください。',
      },
      {
        title: '自分の限界を知る',
        body: '風や流れに挑む前に、平水で経験を積みましょう。冷水を決して軽視しないでください — 冷水は短期間で体力を奪います。そして、計画なしに人里離れた水域や沖合を一人でパドリングしないでください。',
      },
    ],
    faqs: [
      { q: 'SUPにライフジャケットは必要ですか？', a: '要件は国や水域によって異なります。着用が任意の場所でも、リーシュと救命胴衣の併用が責任ある基本線であり、子どもには必ず体格に合ったPFDを着用させてください。' },
      { q: '湖でのSUPは安全ですか？', a: 'はい — 波の穏やかな湖は学習に最適です。風向きを確認し、船舶から見える位置を保ち、船舶の通行の多い航路を避けてください。' },
    ],
    related: [
      { label: '当社プラットフォームの安全装備', href: '/ja/products' },
      { label: '工場の品質管理', href: '/ja/quality' },
      { label: '最初のボードの選び方', href: '/ja/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'カスタムSUP OEM工場の選び方',
    intro: [
      '自社ブランドでインフレータブルパドルボードを購入することは、最終的に一つの決断に集約されます: 最初のロットをどの工場に託すか。ここでは、POを送る前にカスタムSUPメーカーを評価する方法を解説します。',
    ],
    sections: [
      {
        title: 'MOQの協議ではなく、トライアル注文から始める',
        body: '最小数量の話しかしない工場は、製造現場ではなく商事デスクの兆候です。本物のメーカーは段階的な最小数量を提示します — コーブランディングは5〜10台、パイロットバッチは20〜50台、標準的な量産ロットは150 mロールあたり90〜100+台、完全カスタム金型プロジェクトは量産ティアで製造されます。まず少量を注文してください: コミュニケーション、仕様順守、サンプル品質を、ローンチ全体を賭けることなく検証できます。',
      },
      {
        title: '実際に社内で何をしているか確認する',
        body: 'drop-stitch SUPの生産には中核の4工程があります: 材料ラミネート、溶着、印刷、組立です。本物の工場はこれらすべてを一つの屋根の下で行い、現場の監査を受け入れます。営業担当が生産ラインを見せられないなら、品質もリードタイムも管理できない仲介業者経由で購入している可能性が高いです。',
      },
      {
        title: 'サンプルは量産と一致している必要がある',
        body: '手仕上げのサンプルを作るのは簡単で、一貫性のある量産は困難です。工場が再現性をどう管理しているかを確認してください: 材料ロット記録、溶着パラメータ、そして承認する1台だけではなく1台ごとに適用されるQCチェックリスト。',
      },
      {
        title: 'PO前にコストを把握する',
        body: '完全なコスト構成を書面で入手してください: 数量別の単価、新しいシェイプが必要な場合の金型費用、アートワークと印刷のセットアップ、そして包装。',
      },
      {
        title: '第三者検査を要求する',
        body: '信頼できるOEM SUP工場は出荷前検査を歓迎します — 多くのブランドがコンテナごとに第三者QCの訪問を予約しています。工場がサンプルと量産ロットの両方で検査を手配できること、そして不合格ユニット（例: 圧力低下が5%を超えるボード）がロットから除外されることを確認してください。',
      },
      {
        title: '守られるリードタイム',
        body: 'インフレータブルSUPでは、サンプルは7〜12日、確定POとデポジット後のロット生産は25〜35日を見込み、新しい金型を発注する場合は金型製作期間が加算されます。どこよりも大幅に短い納期を提示する工場は、生産スケジュールではなくパンフレットから見積もっています。',
      },
    ],
    faqs: [
      { q: 'カスタムSUPボードの最小注文数はいくつですか？', a: '段階的な最小数量が標準です: サンプルは1〜2台、コーブランディングは5〜10台、パイロットバッチは20〜50台、標準的な量産は150 mロールあたり90〜100+台。完全カスタム金型プロジェクトは量産ティアで製造されます。' },
      { q: '量産前にサンプルを確認できますか？', a: 'はい — サンプルは7〜12日で完成します。ほとんどの工場は、最初の生産注文が確定した時点でサンプル費用と金型費用を充当します。' },
      { q: 'SUP工場が実在するかどうかを確認するには？', a: '生産現場のライブビデオツアーを依頼し、青島などの製造拠点に稼働中の工場住所があることを確認し、過去の輸出注文の書類を請求してください。トライアル注文こそが最終的な証明です。' },
      { q: 'SUP工場の見積書には何を含めるべきですか？', a: 'ボードごとの単価、金型費用、アートワークのセットアップ、包装、QC・検査条件、支払条件です。' },
    ],
    related: [
      { label: '当社のOEM / ODM製造', href: '/ja/oem-manufacturing' },
      { label: 'SUP製品開発プロセス', href: '/ja/product-development' },
      { label: '工場の生産能力と施設', href: '/ja/factory' },
      { label: '品質の管理方法 — 7つの検査ゲート', href: '/ja/quality' },
      { label: 'MOQ・柔軟なブランディングガイド（PDF）', href: '/ja/oem-moq-guide' },
      { label: '当社を検証する: 信頼性・工場保証', href: '/ja/oem-trust-assurance' },
      { label: 'カスタムSUPプロジェクトを開始', href: '/ja/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'プライベートラベルSUP: 工場から実際に得られるもの',
    intro: [
      'プライベートラベルはSUPブランドを立ち上げる最速の道です: 実証済みプラットフォームに貴社のロゴを載せ、ゼロからボードを設計するコストとリスクを回避できます。カスタムSUPメーカーとの協業に実際に含まれるものをご紹介します。',
    ],
    sections: [
      {
        title: 'プライベートラベルとは実証済みプラットフォームのこと',
        body: '工場がすでに製造し試験しているプラットフォームから始められます — オールラウンド、ツーリング、ヨガ、レースなど。工場がブランディング、グラフィック、トリムをカスタマイズするため、コストとリードタイムは低く抑えられます。最小数量は段階制です: コーブランディングは5〜10台、パイロットバッチは20〜50台、標準的なプライベートラベル量産は150 mロールあたり90〜100+台。',
      },
      {
        title: 'ブランディングはロゴにとどまらない',
        body: 'プライベートラベルの対象には、ロゴ印刷（デジタルまたはスクリーン）、カスタムカラースキーム、ロゴ入りのシェイプカットEVAトラクションパッド、アクセサリーのブランディング（パドル、ポンプ、リーシュ）、小売ボックスのデザイン、さらには店頭ディスプレイまで含まれます。アートワークを送付すると、工場は生産前にビジュアルプルーフを作成します。',
      },
      {
        title: '工場が代行する業務',
        body: 'フルサービスのSUP工場は、アートワークのセットアップ、材料調達、サンプル生産、100項目の組立QCチェックリスト、耐圧試験、輸出書類（インボイス、パッキングリスト、原産地証明書）をすべて管理します。お客様はプルーフを確認してサンプルを承認する — それ以外はすべて工場が担います。',
      },
      {
        title: 'お客様のもの: ブランド、市場、顧客',
        body: 'プライベートラベル契約では、ボードを製造するのは工場で、ブランドはお客様のものです。信頼できるメーカーは、お客様の市場で自社ボードを小売したり、お客様のカスタムデザインを他社に販売したりしません。見積もり時に市場の排他性について確認してください。',
      },
      {
        title: 'コスト: サンプル、金型、アートワークセットアップ',
        body: '3種類の費用を見込んでください: サンプル費用（製造に7〜12日）、新しい金型が必要な場合の金型費用（量産ティアの最小数量）、そして印刷用のアートワークセットアップ。ほとんどの工場は、最初の生産注文にサンプル費用と金型費用を充当します。',
      },
      {
        title: 'POから完成ロットまで',
        body: '典型的なプライベートラベルの流れ: デポジット30%で生産が開始され、確定POとデポジット後25〜35日でロット生産が完了し、承認済みロットに対して残金が決済されます。初回注文にはロット全体の予算を組み込んでください。',
      },
    ],
    faqs: [
      { q: 'プライベートラベルSUPボードの最小注文数はいくつですか？', a: 'コーブランディングは5〜10台、パイロットバッチは20〜50台、標準的なプライベートラベル量産は150 mロールあたり90〜100+台からです。完全カスタム金型プロジェクトは量産ティアで製造されます。' },
      { q: '自社のロゴとアートワークを送ることができますか？', a: 'はい — ロゴとアートワークをお送りください。工場は生産前にビジュアルプルーフを作成するため、色、配置、仕上げを承認していただけます。' },
      { q: 'カスタムSUPデザインは自社ブランド専用になりますか？', a: '標準的なプライベートラベル条件では、そのとおりです。購買契約書に排他条項を加えてください。当社のような工場は、貴社ブランドのデザインを転売しません。' },
      { q: 'プライベートラベルSUPの注文にはどれくらいかかりますか？', a: 'サンプルは7〜12日で出荷され、ロット生産は確定POとデポジット後25〜35日で完了します。初回のフルロットには8〜12週間を見込んでください。' },
    ],
    related: [
      { label: 'プライベートラベルSUPソリューション', href: '/ja/solutions/private-label-sup' },
      { label: '実証済みプラットフォームを見る', href: '/ja/products/all-around' },
      { label: 'OEM / ODM製造', href: '/ja/oem-manufacturing' },
      { label: 'カスタムSUPプロジェクトを開始', href: '/ja/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'レンタル・リゾート・クラブ向けSUPフリートの購入',
    intro: [
      'フリートを購入されるバイヤーには、エンドユーザーとは異なる観点が必要です: セッションあたりの耐久性、標準化された予備部品、ボリュームレベルの数量、そしてシーズンごとに確実に納品を続けるサプライヤー。最初のフリートを発注する前に計画すべきポイントをご紹介します。',
    ],
    sections: [
      {
        title: '1つか2つの仕様に標準化する',
        body: 'フリートの運営は標準化の上に成り立ちます: 大半のゲストには1つのボードサイズ（通常10\'6"–11\'0" × 32"）、1つの耐久パッケージ、1つの予備キットです。これにより修理、スタッフ研修、保管、再発注が簡素化されます。10種類のモデルを購入しようとする誘惑には抵抗してください。',
      },
      {
        title: '高耐久ボードは別の製品である',
        body: 'レンタルボードは、シーズンあたり数十回のセッションに耐えます。小売向けボードと比較して、より厚いPVC層、補強レールバンド、より頑丈なアクセサリーを指定してください。フリート仕様が消費者向け仕様とどう異なるかを工場に尋ねてください — 本物の工場は両方の仕様を持っています。',
      },
      {
        title: '需要に合わせて数量を算出する',
        body: 'フリートサイズは、1日の回転数とシーズン長から算出してください: 小規模なスタンドには20〜30台、繁忙するリゾートやクラブには100台以上です。需要パターンに合わせた数量のガイダンスを工場に求めてください。',
      },
      {
        title: '予備部品はフリートと一緒に発注する',
        body: '予備バルブ、修理キット、ポンプ、リーシュ、パドルは同じPOに含めてください — 今は1個あたりわずかなコストですが、シーズン中に調達するのは困難です。工場推奨の予備比率（消耗品は通常フリートサイズの5〜10%）を確認してください。',
      },
      {
        title: 'シーズン中ではなく、シーズンに合わせて発注する',
        body: '生産は確定POとデポジット後25〜35日かかります。春までにボードをビーチに揃えるには、秋遅くに注文を確定し、生産がシーズン開始前に完了するようにしてください。',
      },
      {
        title: 'リセールバリューのためにフリートをブランド化する',
        body: 'フリートボードには、貴社のロゴ、レンタル用のナンバリングシステム、サイズ別のカラーコーディングを施せます。200台以上のロットでのスクリーン印刷ロゴはコスト効率が高く、ブランド化されたフリートは水上でマーケティングの役割も果たします。',
      },
    ],
    faqs: [
      { q: 'レンタルフリートに最適なSUPはどれですか？', a: '補強構造の10\'6"–11\'0" × 32"オールラウンドボードが業界標準です — 初心者には安定し、日常使用に耐え、メンテナンスも容易です。' },
      { q: 'レンタル事業には何台のボードが必要ですか？', a: '小規模なスタンドには20〜30台を計画し、回転に応じてスケールしてください: 繁忙するリゾートやクラブには100台以上です。予備部品はフリートサイズの5〜10%が目安です。' },
      { q: 'フリートボードに自社ロゴを付けることはできますか？', a: 'はい — スクリーン印刷ロゴ、レンタルナンバリング、カラーコード化されたデッキは標準的なカスタマイズであり、200台からは特にコスト効率が高くなります。' },
      { q: 'フリートの注文にはどれくらいかかりますか？', a: 'サンプルは7〜12日、生産は確定POとデポジット後25〜35日です — フリートの注文はシーズン開始前に十分な余裕を持って発注してください。' },
    ],
    related: [
      { label: 'リゾート・クラブ向けソリューション', href: '/ja/solutions/resort-sup' },
      { label: 'レンタルフリートの導入事例', href: '/ja/projects/rental-fleet-multi-site' },
      { label: 'フリート向けプラットフォーム', href: '/ja/products/all-around' },
      { label: 'プロジェクトスペシャリストに相談する', href: '/ja/contact' },
    ],
  },
]

export const GUIDES_KO: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'SUP 선택 방법',
    intro: [
      '첫 인플래터블 SUP 선택은 보드 사이즈, 폭, 구조, 그리고 패키지 구성으로 귀결됩니다. 무엇이 중요한지 쉬운 언어로 설명해 드립니다.',
    ],
    sections: [
      {
        title: '길이와 부피',
        body: '긴 보드(11–12 ft)는 한 번의 스트로크로 더 멀리 나아가고 직진성이 더 뛰어납니다 — 투어링과 장거리 패들링에 이상적입니다. 짧은 보드는 회전이 더 쉽습니다. 대부분의 라이더에게 10\'6"–11\'0" 올라운드 보드가 최적의 균형점입니다.',
      },
      {
        title: '폭과 안정성',
        body: '안정성을 좌우하는 가장 큰 요소는 폭입니다. 32인치 데크는 초보자에게 너그럽고 요가에도 충분히 안정적입니다. 30인치 보드는 속도와 민첩성을 원하는 체격이 가볍거나 경험이 많은 패들러에게 적합합니다.',
      },
      {
        title: '구조 품질',
        body: '최소 15 PSI 정격의 밀리터리 그레이드 드롭스티치 PVC 코어, 2층 PVC 라미네이션, 보강 레일 밴드를 갖춘 제품을 선택하세요. 이 요소들이 보드의 강성 느낌과 일상 사용 하에서의 수명을 결정합니다.',
      },
      {
        title: '박스에 포함되어야 할 것들',
        body: '완전한 패키지는 비용과 번거로움을 줄여줍니다: 보드, 3피스 조절식 패들, 게이지 장착 듀얼액션 펌프, 코일 리시, 핀, 여행용 백팩, 수리 키트.',
      },
    ],
    faqs: [
      { q: '어떤 사이즈의 SUP 보드가 필요합니까?', a: '대부분의 초보자는 11\'0" × 32" × 6" 전후의 올라운드 보드를 선택합니다 — 안정적이고 다용도이며 운반이 쉽습니다. 체격이 큰 라이더나 장거리를 원하는 패들러는 한 단계 큰 사이즈를 선택해야 합니다.' },
      { q: '인플래터블 SUP는 하드보드만큼 강성이 있습니까?', a: '15–20 PSI로 가압된 현대의 드롭스티치 인플래터블은 강성 면에서 엔트리급 하드보드에 가까우며, 백팩에 담을 수 있는 장점이 있습니다.' },
    ],
    related: [
      { label: '당사의 SUP 플랫폼 보기', href: '/ko/products' },
      { label: '인플래터블 vs 하드보드', href: '/ko/inflatable-vs-hardboard' },
      { label: 'OEM 제조', href: '/ko/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: '패들링 입문 가이드',
    intro: [
      '첫 수상 세션에 필요한 모든 것: 공기 주입 방법, 첫 스탠드업, 기본 스트로크, 그리고 자신감이 쌓이는 동안 안전을 유지하는 방법.',
    ],
    sections: [
      {
        title: '감각이 아닌 규정 압력까지 주입',
        body: '펌프의 게이지를 사용해 정격 압력(일반적으로 15 PSI)까지 공기를 주입하세요. 10 PSI의 보드는 잔디 위에서는 괜찮게 느껴져도 물 위에서는 심하게 휩니다. 따뜻한 날에는 압력을 확인하세요 — 햇빛이 내부 공기를 데워 압력을 높입니다.',
      },
      {
        title: '보드에 오르는 첫 단계',
        body: '비치나 얕은 진입 지점에서 출발하여 먼저 무릎을 꿇고, 그다음 센터 라인 위에서 한 발씩 일어서세요. 발은 어깨너비로, 무릎은 부드럽게 유지하고 수평선을 바라보세요 — 보드는 시선을 따라갑니다.',
      },
      {
        title: '기본 스트로크',
        body: '패들을 앞으로 뻗어 블레이드를 완전히 물에 넣고, 몸통을 회전하면서 보드 옆을 따라 당기세요. 직진하려면 몇 스트로크마다 좌우를 번갈아 가고, 회전할 때는 한쪽에서 몇 번의 스윕을 사용하세요.',
      },
      {
        title: '먼저 낙수를 연습',
        body: '물에 빠지는 것은 배움의 일부입니다. 얕은 물에서 재승선을 연습하세요: 센터 핸들까지 헤엄쳐 가 다리를 수면으로 차올리고, 한 번의 동작으로 보드 위로 올라갑니다.',
      },
    ],
    faqs: [
      { q: 'SUP를 배우는 데 얼마나 걸립니까?', a: '대부분의 사람은 첫 1시간 세션 안에 평온한 물에서 편안하게 패들링할 수 있습니다. 회전, 바람, 거리에 대한 자신감은 몇 번의 세션에 걸쳐 쌓입니다.' },
      { q: '체력이 좋아야 합니까?', a: '아니요 — SUP는 매우 시작하기 쉬운 활동입니다. 규칙적으로 패들링하면 균형 감각, 코어 근력, 지구력이 자연스럽게 길러집니다.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: '인플래터블 vs 하드보드',
    intro: [
      '두 구조 계열은 각각 다른 상황에서 강점을 발휘합니다. 레저 패들러, 클럽, 렌탈 사업자를 위한 솔직한 비교를 소개합니다.',
    ],
    sections: [
      {
        title: '휴대성과 보관',
        body: '인플래터블 보드는 공기를 빼면 백팩에 들어가 차량 트렁크, RV, 아파트 벽장에 맞습니다 — 여행에서는 기본 선택입니다. 하드보드는 루프랙과 보관 공간이 필요하며 더 조심스러운 취급이 요구됩니다.',
      },
      {
        title: '강성과 성능',
        body: '프리미엄 하드보드는 높은 성능 수준에서 더 단단하고 반응성이 뛰어납니다. 레저 속도에서는 15–20 PSI로 가압된 잘 만들어진 드롭스티치 인플래터블이 보관 비용의 일부로도 비슷한 성능을 냅니다.',
      },
      {
        title: '내구성',
        body: '인플래터블 PVC 보드는 하드 셸이라면 금이 갈 도크 마찰과 해안 충격을 털어냅니다 — 렌탈 함대와 리조트가 일상적인 이용객 용도로 인플래터블을 선택하는 핵심 이유입니다.',
      },
      {
        title: '총 소유 비용',
        body: '인플래터블 보드는 운송, 보관, 유지관리 비용이 적고 거친 취급에도 버팁니다. 대부분의 사용자와 대부분의 함대에 인플래터블이 종합적으로 더 나은 가치입니다.',
      },
    ],
    faqs: [
      { q: '초보자에게는 어느 쪽이 더 좋습니까?', a: '인플래터블 보드입니다 — 안정적이고 너그러우며 보관이 쉽고, 초보자가 만들어내는 긁힘에도 충분히 견디는 내구성을 갖추고 있습니다.' },
      { q: '인플래터블 SUP가 하드보드만큼 빠를 수 있습니까?', a: '레저 속도에서는 차이가 작습니다. 하드보드가 명확히 앞서는 것은 레이싱과 고성능 시나리오뿐입니다.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: '수상 안전 팁',
    intro: [
      '안전한 세션은 즐거운 세션입니다. 이 기본 사항은 호수, 강, 해안 패들링 모두에 똑같이 적용됩니다.',
    ],
    sections: [
      {
        title: '바람과 예보 확인',
        body: '오프쇼어 바람은 SUP의 전형적인 함정입니다: 되돌아 패들링할 수 있는 속도보다 빠르게 육지에서 멀어지도록 밀어냅니다. 예보를 확인하고, 의심스러울 때는 바람이 막힌 수역 안에 머무르세요.',
      },
      {
        title: '반드시 리시를 착용',
        body: '코일 리시는 낙수 시 보드를 손이 닿는 범위 안에 유지해 줍니다 — 보드가 곧 부력 장치입니다. 조건에 맞는 리시를 선택하세요: 평온한 물에는 코일, 서프에는 스트레이트입니다.',
      },
      {
        title: 'PFD와 개인 안전',
        body: '조건상 필요하거나 규정상 요구되는 경우 구명조끼를 착용하세요. 휘슬을 휴대하고, 경로와 귀가 시간을 누군가에게 알리고, 방수 파우치에 넣은 휴대폰 휴대도 고려하세요.',
      },
      {
        title: '자신의 한계 알기',
        body: '바람이나 조류에 나서기 전에 평온한 물에서 경험을 쌓으세요. 찬물을 얕보지 마세요 — 찬물은 빠르게 체력을 앗아갑니다. 그리고 계획 없이 외지나 외해 구역에서 혼자 패들링하지 마세요.',
      },
    ],
    faqs: [
      { q: 'SUP에서 구명조끼가 필요합니까?', a: '요건은 국가와 수역에 따라 다릅니다. 착용이 선택 사항인 곳에서도 리시와 구명조끼의 병행이 책임 있는 기본선이며, 아동에게는 항상 몸에 맞는 PFD를 착용시켜야 합니다.' },
      { q: '호수에서 SUP는 안전합니까?', a: '그렇습니다 — 잔잔한 호수는 배우기에 이상적입니다. 풍향을 확인하고, 선박 통행에 잘 보이는 위치를 유지하며, 선박이 붐비는 항로를 피하세요.' },
    ],
    related: [
      { label: '당사 플랫폼의 안전 장비', href: '/ko/products' },
      { label: '공장 품질 관리', href: '/ko/quality' },
      { label: '첫 보드 선택하기', href: '/ko/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: '커스텀 SUP OEM 공장 선택 방법',
    intro: [
      '자체 브랜드로 인플래터블 패들보드를 구매하는 일은 하나의 결정으로 귀결됩니다: 첫 배치를 어느 공장에 맡길 것인가입니다. PO를 보내기 전에 커스텀 SUP 제조업체를 평가하는 방법을 소개합니다.',
    ],
    sections: [
      {
        title: 'MOQ 협의가 아닌 트라이얼 주문부터 시작',
        body: '최소 수량 이야기만 하는 공장은 제조 설비가 아니라 무역 데스크의 신호입니다. 진짜 제조업체는 단계별 최소 수량을 제시합니다 — 공동 브랜딩은 5–10대, 파일럿 배치는 20–50대, 표준 물량은 150 m 롤당 90–100+대, 완전 커스텀 금형 프로젝트는 물량 등급에서 진행됩니다. 먼저 소량 배치를 주문하세요: 커뮤니케이션, 사양 준수, 샘플 품질을 론칭 전체를 걸지 않고 검증할 수 있습니다.',
      },
      {
        title: '실제로 자체 수행하는 공정 확인',
        body: '드롭스티치 SUP 생산에는 재료 라미네이션, 용접, 인쇄, 조립이라는 4개의 핵심 공정이 있습니다. 진짜 공장은 이 모든 공정을 한 지붕 아래에서 수행하며 현장 감사를 허용합니다. 영업 담당자가 생산 라인을 보여줄 수 없다면 품질이나 리드타임을 통제할 수 없는 중개자를 통해 구매하고 있을 가능성이 높습니다.',
      },
      {
        title: '샘플은 양산과 일치해야 함',
        body: '수작업으로 마감된 샘플은 만들기 쉽고, 일관된 양산은 어렵습니다. 공장이 재현성을 어떻게 관리하는지 확인하세요: 재료 배치 기록, 용접 파라미터, 그리고 승인하는 한 대가 아니라 한 대 한 대 모두에 적용되는 QC 체크리스트.',
      },
      {
        title: 'PO 전에 비용 파악',
        body: '전체 비용 구조를 서면으로 받으세요: 수량별 단가, 새로운 셰이프를 원할 경우 금형 비용, 아트워크 및 인쇄 셋업, 포장.',
      },
      {
        title: '제3자 검사 요청',
        body: '평판 좋은 OEM SUP 공장은 선적 전 검사를 환영합니다 — 많은 브랜드가 컨테이너당 제3자 QC 방문을 예약합니다. 공장이 샘플과 양산 배치 모두에서 검사를 주선할 수 있는지, 그리고 부적합 제품(예: 압력이 5% 이상 감소한 보드)이 배치에서 제외되는지 확인하세요.',
      },
      {
        title: '지켜지는 리드타임',
        body: '인플래터블 SUP는 샘플 7–12일, 확정 PO 및 계약금 후 배치 생산 25–35일을 기대하며, 새 금형을 주문할 때는 금형 제작 기간이 추가됩니다. 다른 곳보다 현저히 짧은 납기를 제시하는 공장은 생산 일정이 아니라 브로슈어에서 견적을 말하고 있는 것입니다.',
      },
    ],
    faqs: [
      { q: '커스텀 SUP 보드의 최소 주문 수량은 얼마입니까?', a: '단계별 최소 수량이 표준입니다: 샘플은 1–2대, 공동 브랜딩은 5–10대, 파일럿 배치는 20–50대, 표준 물량은 150 m 롤당 90–100+대이며, 완전 커스텀 금형 프로젝트는 물량 등급에서 진행됩니다.' },
      { q: '양산 전에 샘플을 볼 수 있습니까?', a: '그렇습니다 — 샘플은 7–12일 안에 준비됩니다. 대부분의 공장은 첫 생산 주문이 확정되면 샘플 비용과 금형 비용을 생산 대금에서 공제해 줍니다.' },
      { q: 'SUP 공장이 실재하는지 어떻게 확인합니까?', a: '생산 현장의 라이브 비디오 투어를 요청하고, 칭다오 등 제조 허브에 가동 중인 공장 주소가 있는지 확인하고, 과거 수출 주문 서류를 요청하세요. 트라이얼 주문이야말로 최종적인 증거입니다.' },
      { q: 'SUP 공장 견적서에는 무엇이 포함되어야 합니까?', a: '보드당 단가, 금형 비용, 아트워크 셋업, 포장, QC 및 검사 조건, 지불 조건입니다.' },
    ],
    related: [
      { label: '당사의 OEM / ODM 제조', href: '/ko/oem-manufacturing' },
      { label: 'SUP 제품 개발 프로세스', href: '/ko/product-development' },
      { label: '공장 생산 능력 및 시설', href: '/ko/factory' },
      { label: '당사의 품질 관리 방식 — 7개 검사 게이트', href: '/ko/quality' },
      { label: 'MOQ 및 유연한 브랜딩 가이드(PDF)', href: '/ko/oem-moq-guide' },
      { label: '당사 검증: 신뢰 및 공장 보증', href: '/ko/oem-trust-assurance' },
      { label: '커스텀 SUP 프로젝트 시작', href: '/ko/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: '프라이빗 레이블 SUP: 공장에서 실제로 얻는 것',
    intro: [
      '프라이빗 레이블은 SUP 브랜드를 론칭하는 가장 빠른 방법입니다: 검증된 플랫폼에 고객의 로고를 얹고, 보드를 처음부터 설계하는 비용과 위험은 피할 수 있습니다. 커스텀 SUP 제조업체와의 작업에 실제로 포함되는 것을 소개합니다.',
    ],
    sections: [
      {
        title: '프라이빗 레이블은 곧 검증된 플랫폼',
        body: '공장이 이미 제조하고 시험하는 플랫폼에서 시작합니다 — 올라운드, 투어링, 요가, 레이스 등. 공장이 브랜딩, 그래픽, 트림을 커스터마이징하므로 비용은 낮고 리드타임은 짧습니다. 최소 수량은 단계별입니다: 공동 브랜딩은 5–10대, 파일럿 배치는 20–50대, 표준 프라이빗 레이블 물량은 150 m 롤당 90–100+대입니다.',
      },
      {
        title: '브랜딩은 로고에서 멈추지 않음',
        body: '프라이빗 레이블에는 로고 인쇄(디지털 또는 스크린), 커스텀 컬러 구성, 로고가 들어간 셰이프 재단 EVA 데크패드, 액세서리 브랜딩(패들, 펌프, 리시), 리테일 박스 디자인, 나아가 판매 시점 디스플레이까지 포함됩니다. 아트워크를 보내면 공장은 생산 전에 비주얼 프루프를 제작합니다.',
      },
      {
        title: '공장이 대행하는 업무',
        body: '풀서비스 SUP 공장은 아트워크 셋업, 재료 조달, 샘플 생산, 100점 조립 QC 체크리스트, 내압 시험, 수출 서류(인보이스, 패킹리스트, 원산지 증명서)를 모두 관리합니다. 고객은 프루프를 검토하고 샘플을 승인하면 됩니다 — 나머지는 모두 공장이 진행합니다.',
      },
      {
        title: '고객의 소유물: 브랜드, 시장, 고객',
        body: '프라이빗 레이블 계약에서 보드를 제조하는 것은 공장이지만 브랜드는 고객의 것입니다. 신뢰할 수 있는 제조업체는 고객의 시장에서 자체 보드를 리테일하지 않고, 고객의 커스텀 디자인을 다른 곳에 판매하지도 않습니다. 견적 시 시장 독점성을 확인하세요.',
      },
      {
        title: '비용: 샘플, 금형, 아트워크 셋업',
        body: '세 가지 유형의 비용을 예상하세요: 샘플 비용(제작 7–12일), 새 금형이 필요할 때의 금형 비용(물량 등급 최소 수량), 인쇄를 위한 아트워크 셋업. 대부분의 공장은 첫 생산 주문에 샘플 비용과 금형 비용을 공제해 줍니다.',
      },
      {
        title: 'PO에서 완성 배치까지',
        body: '일반적인 프라이빗 레이블 진행: 계약금 30%로 생산이 시작되고, 확정 PO 및 계약금 후 25–35일 안에 배치 생산이 완료되며, 승인된 배치에 대해 잔금이 정산됩니다. 첫 주문에는 전체 물량에 대한 예산을 반영하세요.',
      },
    ],
    faqs: [
      { q: '프라이빗 레이블 SUP 보드의 최소 주문 수량은 얼마입니까?', a: '공동 브랜딩은 5–10대, 파일럿 배치는 20–50대, 표준 프라이빗 레이블 물량은 150 m 롤당 90–100+대부터이며, 완전 커스텀 금형 프로젝트는 물량 등급에서 진행됩니다.' },
      { q: '자체 로고와 아트워크를 보낼 수 있습니까?', a: '그렇습니다 — 로고와 아트워크를 보내주시면 공장이 생산 전에 비주얼 프루프를 제작하여 색상, 배치, 마감을 승인하실 수 있습니다.' },
      { q: '커스텀 SUP 디자인은 저희 브랜드 전용입니까?', a: '표준 프라이빗 레이블 조건이라면 그렇습니다. 구매 계약서에 독점 조항을 요청하세요. 당사 같은 공장은 고객의 브랜드 디자인을 재판매하지 않습니다.' },
      { q: '프라이빗 레이블 SUP 주문은 얼마나 걸립니까?', a: '샘플은 7–12일 안에 출하되고, 배치 생산은 확정 PO 및 계약금 후 25–35일 안에 완료됩니다. 첫 전체 물량에는 8–12주를 예산하세요.' },
    ],
    related: [
      { label: '프라이빗 레이블 SUP 솔루션', href: '/ko/solutions/private-label-sup' },
      { label: '검증된 플랫폼 보기', href: '/ko/products/all-around' },
      { label: 'OEM / ODM 제조', href: '/ko/oem-manufacturing' },
      { label: '커스텀 SUP 프로젝트 시작', href: '/ko/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: '렌탈·리조트·클럽을 위한 SUP 함대 구매',
    intro: [
      '함대 구매자에게는 최종 사용자와 다른 답변이 필요합니다: 세션당 내구성, 표준화된 예비 부품, 볼륨 수준의 수량, 그리고 시즌마다 확실히 납품하는 공급업체. 첫 함대를 주문하기 전에 계획해야 할 사항을 소개합니다.',
    ],
    sections: [
      {
        title: '하나 또는 두 개의 사양으로 표준화',
        body: '함대 운영은 표준화 위에서 돌아갑니다: 대부분의 이용객을 위한 하나의 보드 사이즈(보통 10\'6"–11\'0" × 32"), 하나의 내구성 패키지, 하나의 예비 부품 키트. 이는 수리, 직원 교육, 보관, 재주문을 단순화합니다. 열 가지 다른 모델을 구매하려는 유혹을 참으세요.',
      },
      {
        title: '고내구 보드는 별개의 제품',
        body: '렌탈 보드는 시즌당 수십 번의 세션을 견딥니다. 리테일 보드와 비교하여 더 두꺼운 PVC 층, 보강 레일 밴드, 더 튼튼한 액세서리를 지정하세요. 함대 사양이 소비자용 버전과 어떻게 다른지 공장에 문의하세요 — 진짜 공장은 두 사양을 모두 갖추고 있습니다.',
      },
      {
        title: '수요에 맞춘 수량 산출',
        body: '일일 회전율과 시즌 길이에 맞춰 함대 규모를 산출하세요: 20–30대는 소규모 스탠드에, 100대 이상은 붐비는 리조트나 클럽에 적합합니다. 수요 패턴에 맞는 수량 가이드를 공장에 요청하세요.',
      },
      {
        title: '예비 부품은 함대와 함께 구매',
        body: '예비 밸브, 수리 키트, 펌프, 리시, 패들은 같은 PO에 포함하여 주문하세요 — 지금은 대당 비용이 얼마 되지 않지만 시즌 중에 조달하기는 어렵습니다. 공장 추천 예비 비율(소모품은 보통 함대 규모의 5–10%)을 확인하세요.',
      },
      {
        title: '시즌 중이 아니라 시즌에 맞춰 주문',
        body: '생산은 확정 PO 및 계약금 후 25–35일 걸립니다. 봄까지 해변에 보드를 갖추려면 늦가을에 주문을 확정하여 생산이 시즌에 앞서 끝나도록 하세요.',
      },
      {
        title: '리세일 가치를 위한 함대 브랜딩',
        body: '함대 보드에는 고객의 로고, 렌탈 넘버링 시스템, 사이즈별 컬러 코딩을 적용할 수 있습니다. 200대 이상 물량에서 스크린 인쇄 로고는 비용 효율적이며, 브랜딩된 함대는 물 위에서 마케팅 역할도 합니다.',
      },
    ],
    faqs: [
      { q: '렌탈 함대에 가장 적합한 SUP는 무엇입니까?', a: '보강 구조의 10\'6"–11\'0" × 32" 올라운드 보드가 업계 표준입니다 — 초보자에게 안정적이고 일상 사용에 내구성이 있으며 유지보수도 쉽습니다.' },
      { q: '렌탈 사업에는 몇 대의 보드가 필요합니까?', a: '소규모 스탠드는 20–30대로 계획하고 회전율에 따라 확장하세요: 붐비는 리조트와 클럽은 100대 이상입니다. 예비 부품은 함대 규모의 5–10%여야 합니다.' },
      { q: '함대 보드에 저희 로고를 넣을 수 있습니까?', a: '그렇습니다 — 스크린 인쇄 로고, 렌탈 넘버링, 컬러 코딩된 데크는 표준 커스터마이징이며, 200대부터 특히 비용 효율적입니다.' },
      { q: '함대 주문은 얼마나 걸립니까?', a: '샘플은 7–12일, 생산은 확정 PO 및 계약금 후 25–35일입니다 — 함대 주문은 시즌이 시작되기 전에 충분한 여유를 두고 발주하세요.' },
    ],
    related: [
      { label: '리조트 및 클럽 솔루션', href: '/ko/solutions/resort-sup' },
      { label: '렌탈 함대 고객 사례', href: '/ko/projects/rental-fleet-multi-site' },
      { label: '함대용 플랫폼', href: '/ko/products/all-around' },
      { label: '프로젝트 전문가와 상담', href: '/ko/contact' },
    ],
  },
]

export const GUIDES_ID: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Cara Memilih SUP Anda',
    intro: [
      'Memilih SUP inflatable pertama Anda pada akhirnya berkaitan dengan ukuran papan, lebar, konstruksi, dan isi paket. Berikut hal-hal yang penting, dalam bahasa yang sederhana.',
    ],
    sections: [
      {
        title: 'Panjang dan Volume',
        body: 'Papan yang lebih panjang (11–12 ft) meluncur lebih jauh per dayungan dan jalurnya lebih lurus — ideal untuk touring dan paddle jarak jauh. Papan yang lebih pendek lebih mudah berbelok. Bagi sebagian besar pemain, papan all-around 10′6″–11′0″ adalah pilihan paling ideal.',
      },
      {
        title: 'Lebar dan Stabilitas',
        body: 'Lebar menentukan stabilitas lebih dari faktor lainnya. Deck 32 inci bersifat memaafkan bagi pemula dan cukup stabil untuk yoga; papan 30 inci cocok untuk pemain yang lebih ringan atau lebih berpengalaman yang menginginkan kecepatan dan kelincahan.',
      },
      {
        title: 'Kualitas Konstruksi',
        body: 'Carilah inti PVC drop-stitch kelas militer dengan rating minimal 15 PSI, laminasi PVC lapis ganda, dan rail band yang diperkuat. Ketiganya menentukan seberapa kaku papan terasa dan berapa lama papan bertahan dalam penggunaan harian.',
      },
      {
        title: 'Apa yang Harus Ada di dalam Paket',
        body: 'Paket lengkap menghemat biaya dan kerumitan: papan, paddle adjustable 3 bagian, pompa dual-action dengan pengukur tekanan, leash coiled, fin, travel backpack, dan repair kit.',
      },
    ],
    faqs: [
      { q: 'Ukuran papan SUP apa yang saya butuhkan?', a: 'Sebagian besar pemula memilih papan all-around sekitar 11′0″ × 32″ × 6″ — stabil, serbaguna, dan mudah diangkut. Pemain yang lebih berat atau yang ingin menempuh jarak jauh sebaiknya memilih ukuran lebih besar.' },
      { q: 'Apakah SUP inflatable sekaku papan keras?', a: 'Papan inflatable drop-stitch modern pada tekanan 15–20 PSI mendekati kekakuan papan keras kelas pemula, dengan keunggulan dapat dilipat ke dalam backpack.' },
    ],
    related: [
      { label: 'Jelajahi platform SUP kami', href: '/id/products' },
      { label: 'Inflatable vs papan keras', href: '/id/inflatable-vs-hardboard' },
      { label: 'Manufaktur OEM', href: '/id/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Panduan Pemula untuk Paddle',
    intro: [
      'Semua yang Anda butuhkan untuk sesi pertama Anda di air: inflasi, berdiri pertama kali, dayungan dasar, dan cara tetap aman sambil membangun kepercayaan diri.',
    ],
    sections: [
      {
        title: 'Inflasi Sesuai Spesifikasi, Bukan Perasaan',
        body: 'Inflasi hingga tekanan yang ditentukan (biasanya 15 PSI) menggunakan pengukur pada pompa Anda. Papan pada 10 PSI terasa baik-baik saja di rumput tetapi melengkung parah di air. Periksa tekanan pada hari yang hangat — matahari memanaskan udara di dalam dan menaikkan tekanan.',
      },
      {
        title: 'Langkah Pertama di Atas Papan',
        body: 'Mulai dari pantai atau area dangkal, berlutut dahulu, lalu berdiri satu kaki demi satu kaki di atas garis tengah. Jaga kaki selebar bahu, tekuk lutut sedikit, dan pandanglah horizon — papan Anda mengikuti arah pandangan Anda.',
      },
      {
        title: 'Dayungan Dasar',
        body: 'Jangkau ke depan dengan paddle, tanam bilah sepenuhnya, lalu tarik di samping papan sambil memutar torso. Ganti sisi setiap beberapa dayungan untuk bergerak lurus; gunakan beberapa sapuan di satu sisi untuk berbelok.',
      },
      {
        title: 'Latih Jatuh Terlebih Dahulu',
        body: 'Jatuh ke air adalah bagian dari pembelajaran. Latih naik kembali di air dangkal: berenang ke pegangan tengah, tendakan kaki ke permukaan, lalu tarik diri Anda ke atas papan dalam satu gerakan.',
      },
    ],
    faqs: [
      { q: 'Berapa lama waktu yang dibutuhkan untuk belajar SUP?', a: 'Sebagian besar orang dapat paddle dengan nyaman di air tenang dalam sesi pertama mereka yang berdurasi satu jam. Kepercayaan diri dalam berbelok, menghadapi angin, dan menempuh jarak terbangun dalam beberapa sesi.' },
      { q: 'Apakah saya harus bugar?', a: 'Tidak — SUP sangat mudah diakses. Keseimbangan, kekuatan inti, dan stamina Anda akan terbangun secara alami dengan paddle rutin.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Inflatable vs Papan Keras',
    intro: [
      'Kedua keluarga konstruksi masing-masing unggul dalam skenario berbeda. Berikut perbandingan jujur untuk pemain rekreasional, klub, dan operator rental.',
    ],
    sections: [
      {
        title: 'Portabilitas dan Penyimpanan',
        body: 'Papan inflatable dikempiskan ke dalam backpack yang muat di bagasi mobil, RV, atau lemari apartemen — dan merupakan pilihan utama untuk perjalanan. Papan keras membutuhkan roof rack, ruang penyimpanan, dan penanganan yang lebih hati-hati.',
      },
      {
        title: 'Kekakuan dan Performa',
        body: 'Papan keras premium lebih kaku dan lebih responsif pada tingkat performa tinggi. Pada kecepatan rekreasional, inflatable drop-stitch berkualitas baik pada tekanan 15–20 PSI tampil sepadan dengan biaya penyimpanan yang jauh lebih rendah.',
      },
      {
        title: 'Daya Tahan',
        body: 'Papan PVC inflatable tahan terhadap gesekan dermaga dan benturan tepi pantai yang akan meretakkan cangkang keras — alasan utama armada rental dan resor memilih inflatable untuk penggunaan tamu harian.',
      },
      {
        title: 'Total Biaya Kepemilikan',
        body: 'Papan inflatable lebih murah untuk dikirim, disimpan, dan dirawat, serta tahan terhadap penanganan yang lebih kasar. Bagi sebagian besar pengguna dan armada, inflatable adalah nilai keseluruhan yang lebih baik.',
      },
    ],
    faqs: [
      { q: 'Mana yang lebih baik untuk pemula?', a: 'Papan inflatable — stabil, memaafkan, mudah disimpan, dan cukup tahan terhadap gesekan yang dibuat pemula.' },
      { q: 'Apakah SUP inflatable bisa secepat papan keras?', a: 'Pada kecepatan rekreasional perbedaannya kecil. Papan keras hanya menang jelas dalam balapan dan skenario performa tinggi.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Tips Keselamatan di Air',
    intro: [
      'Sesi yang aman adalah sesi yang menyenangkan. Dasar-dasar ini berlaku untuk paddle di danau, sungai, maupun pesisir.',
    ],
    sections: [
      {
        title: 'Periksa Angin dan Prakiraan',
        body: 'Angin offshore adalah jebakan klasik SUP: angin mendorong Anda menjauh dari pantai lebih cepat daripada kemampuan Anda mendayung kembali. Periksa prakiraan, dan jika ragu, tetaplah di perairan yang terlindung.',
      },
      {
        title: 'Selalu Gunakan Leash',
        body: 'Leash coiled menjaga papan tetap dalam jangkauan jika Anda jatuh — papan adalah alat apung Anda. Pilih leash yang sesuai dengan kondisi Anda: coiled untuk air tenang, lurus untuk surf.',
      },
      {
        title: 'PFD dan Keselamatan Pribadi',
        body: 'Gunakan bantuan apung ketika kondisi memerlukannya, atau ketika peraturan mewajibkannya. Bawa peluit, beri tahu seseorang rute dan waktu kembali Anda, dan pertimbangkan membawa ponsel dalam kantong tahan air.',
      },
      {
        title: 'Ketahui Batas Anda',
        body: 'Bangun pengalaman di air tenang sebelum menghadapi angin atau arus. Hormati air dingin — air dingin cepat menguras tenaga. Dan jangan pernah paddle sendirian di area terpencil atau perairan terbuka tanpa rencana.',
      },
    ],
    faqs: [
      { q: 'Apakah saya membutuhkan pelampung di SUP?', a: 'Persyaratan berbeda tiap negara dan perairan. Meski bersifat opsional, leash ditambah bantuan apung adalah dasar yang bertanggung jawab, dan anak-anak selalu harus mengenakan PFD yang pas.' },
      { q: 'Apakah aman ber-SUP di danau?', a: 'Ya — danau yang tenang ideal untuk belajar. Periksa arah angin, tetap terlihat oleh lalu lintas perahu, dan hindari jalur perahu yang sibuk.' },
    ],
    related: [
      { label: 'Peralatan keselamatan pada platform kami', href: '/id/products' },
      { label: 'Kontrol kualitas pabrik', href: '/id/quality' },
      { label: 'Pilih papan pertama Anda', href: '/id/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Cara Memilih Pabrik OEM SUP Kustom',
    intro: [
      'Membeli papan paddle inflatable dengan merek Anda sendiri pada akhirnya bermuara pada satu keputusan: pabrik mana yang Anda percaya untuk batch pertama Anda. Berikut cara mengevaluasi produsen SUP kustom sebelum Anda mengirim PO.',
    ],
    sections: [
      {
        title: 'Mulai dari Pesanan Uji Coba, Bukan Diskusi MOQ',
        body: 'Pabrik yang hanya membicarakan minimum adalah tanda meja perdagangan, bukan pabrik sungguhan. Produsen nyata menawarkan minimum bertingkat — co-branding mulai 5–10 unit, batch pilot mulai 20–50 unit, produksi volume standar 90–100+ per roll 150 m, dan proyek custom-mould penuh di tingkat volume. Pesan batch kecil dahulu: ini menguji komunikasi, disiplin spesifikasi, dan kualitas sampel tanpa mempertaruhkan seluruh peluncuran Anda.',
      },
      {
        title: 'Periksa Mana yang Benar-benar In-House',
        body: 'Produksi SUP drop-stitch memiliki empat tahap inti: laminasi material, pengelasan, pencetakan, dan perakitan. Pabrik sungguhan mengerjakan semuanya di bawah satu atap dan mengizinkan Anda mengaudit lantai produksi. Jika sales tidak dapat menunjukkan lini produksi, kemungkinan Anda membeli melalui perantara tanpa kendali atas kualitas atau lead time.',
      },
      {
        title: 'Sampel Harus Sesuai Produksi Massal',
        body: 'Sampel yang dikerjakan manual itu mudah; produksi massal yang konsisten itu sulit. Tanyakan bagaimana pabrik mengendalikan repeatability: catatan batch material, parameter pengelasan, dan checklist QC yang dijalankan pada setiap papan — bukan hanya pada papan yang Anda setujui.',
      },
      {
        title: 'Ketahui Biaya Anda Sebelum PO',
        body: 'Dapatkan gambaran biaya lengkap secara tertulis: harga satuan per kuantitas, biaya tooling atau mould jika Anda menginginkan bentuk baru, setup artwork dan pencetakan, serta pengemasan.',
      },
      {
        title: 'Minta Inspeksi Pihak Ketiga',
        body: 'Pabrik OEM SUP yang bereputasi menyambut baik inspeksi pra-pengiriman — banyak merek memesan kunjungan QC pihak ketiga per kontainer. Pastikan pabrik dapat mengatur inspeksi pada batch sampel dan produksi, dan bahwa unit yang ditolak (misalnya, papan yang kehilangan tekanan lebih dari 5%) dikeluarkan dari batch.',
      },
      {
        title: 'Lead Time yang Ditepati',
        body: 'Untuk SUP inflatable, perkirakan sampel dalam 7–12 hari dan produksi batch dalam 25–35 hari setelah PO dikonfirmasi dan deposit dibayar, ditambah waktu tooling saat Anda memesan mould baru. Pabrik yang mengutip waktu jauh lebih singkat dari semua orang lain mengutip dari brosur, bukan dari jadwal.',
      },
    ],
    faqs: [
      { q: 'Berapa minimum pesanan untuk papan SUP kustom?', a: 'Minimum bertingkat adalah standar: 1–2 unit untuk sampel, 5–10 unit untuk co-branding, 20–50 unit untuk batch pilot, dan 90–100+ unit per roll 150 m untuk volume standar; proyek custom-mould penuh berjalan di tingkat volume.' },
      { q: 'Apakah saya bisa melihat sampel sebelum produksi massal?', a: 'Ya — sampel siap dalam 7–12 hari. Sebagian besar pabrik mengkreditkan biaya sampel dan mould ke pesanan produksi pertama Anda setelah pesanan dikonfirmasi.' },
      { q: 'Bagaimana memverifikasi bahwa pabrik SUP itu nyata?', a: 'Minta video tur langsung lantai produksi, periksa alamat pabrik yang beroperasi di Qingdao atau hub manufaktur lainnya, dan minta dokumentasi pesanan ekspor sebelumnya. Pesanan uji coba adalah bukti paling utuh.' },
      { q: 'Apa yang harus termasuk dalam kutipan pabrik SUP?', a: 'Harga satuan per papan, biaya tooling atau mould, setup artwork, pengemasan, ketentuan QC dan inspeksi, serta ketentuan pembayaran.' },
    ],
    related: [
      { label: 'Manufaktur OEM / ODM kami', href: '/id/oem-manufacturing' },
      { label: 'Proses pengembangan produk SUP', href: '/id/product-development' },
      { label: 'Kapasitas pabrik dan fasilitas', href: '/id/factory' },
      { label: 'Cara kami mengendalikan kualitas — 7 gerbang inspeksi', href: '/id/quality' },
      { label: 'Panduan MOQ & branding fleksibel (PDF)', href: '/id/oem-moq-guide' },
      { label: 'Verifikasi kami: kepercayaan & jaminan pabrik', href: '/id/oem-trust-assurance' },
      { label: 'Mulai proyek SUP kustom', href: '/id/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private Label SUP: Apa yang Sebenarnya Anda Dapatkan dari Pabrik',
    intro: [
      'Private label adalah cara tercepat meluncurkan merek SUP: logo Anda pada platform yang telah teruji, tanpa biaya dan risiko mendesain papan dari nol. Berikut yang sebenarnya termasuk saat bekerja dengan produsen SUP kustom.',
    ],
    sections: [
      {
        title: 'Private Label Berarti Platform yang Teruji',
        body: 'Anda mulai dari platform yang sudah dibangun dan diuji pabrik — all-around, touring, yoga, race, dan lainnya. Pabrik mengkustomisasi branding, grafis, dan trim, yang menjaga biaya tetap rendah dan lead time tetap pendek. Minimum bertingkat: co-branding mulai 5–10 unit, batch pilot mulai 20–50 unit, dan 90–100+ unit per roll 150 m untuk volume private label standar.',
      },
      {
        title: 'Branding Tidak Berhenti pada Logo',
        body: 'Private label mencakup pencetakan logo Anda (digital atau screen), skema warna kustom, EVA traction pad terpotong bentuk dengan logo Anda, branding aksesori (paddle, pompa, leash), desain kotak retail, hingga point-of-sale display. Kirimkan artwork Anda dan pabrik akan membuat visual proof sebelum produksi.',
      },
      {
        title: 'Yang Ditangani Pabrik untuk Anda',
        body: 'Pabrik SUP full-service mengelola setup artwork, pengadaan material, produksi sampel, checklist QC perakitan 100 titik, pengujian tekanan, dan dokumen ekspor (invoice, packing list, certificate of origin). Anda meninjau proof dan menyetujui sampel — pabrik menjalankan semuanya yang lain.',
      },
      {
        title: 'Milik Anda: Merek, Pasar, Pelanggan',
        body: 'Dalam skema private label, pabrik membangun papan dan Andalah pemilik mereknya. Produsen bereputasi tidak menjual retail papan mereka sendiri di pasar Anda atau menjual desain kustom Anda ke pihak lain. Tanyakan tentang eksklusivitas pasar dalam kutipan Anda.',
      },
      {
        title: 'Biaya: Sampel, Mould, Setup Artwork',
        body: 'Perkirakan tiga jenis biaya: biaya sampel (7–12 hari pembuatan), biaya tooling ketika mould baru diperlukan (minimum tingkat volume), dan setup artwork untuk pencetakan. Sebagian besar pabrik mengkreditkan biaya sampel dan mould ke pesanan produksi pertama Anda.',
      },
      {
        title: 'Dari PO hingga Batch Jadi',
        body: 'Alur private label tipikal: deposit 30% memulai produksi, produksi batch selesai dalam 25–35 hari setelah PO dikonfirmasi dan deposit dibayar, dengan pelunasan terhadap batch yang disetujui. Anggarkan biaya untuk seluruh batch dalam pesanan pertama Anda.',
      },
    ],
    faqs: [
      { q: 'Berapa minimum pesanan untuk papan SUP private label?', a: 'Co-branding mulai 5–10 unit, batch pilot mulai 20–50 unit, dan volume private label standar mulai 90–100+ unit per roll 150 m; proyek custom-mould penuh berjalan di tingkat volume.' },
      { q: 'Apakah saya bisa mengirim logo dan artwork saya sendiri?', a: 'Ya — kirimkan logo dan artwork Anda; pabrik membuat visual proof sebelum produksi sehingga Anda dapat menyetujui warna, penempatan, dan finishing.' },
      { q: 'Apakah desain SUP kustom saya eksklusif untuk merek saya?', a: 'Ya, dengan ketentuan private label standar. Minta klausul eksklusivitas dalam perjanjian pembelian Anda; pabrik seperti kami tidak menjual kembali desain bermerek Anda.' },
      { q: 'Berapa lama waktu yang dibutuhkan untuk pesanan SUP private label?', a: 'Sampel dikirim dalam 7–12 hari; produksi batch selesai dalam 25–35 hari setelah PO dikonfirmasi dan deposit dibayar. Anggarkan 8–12 minggu untuk batch penuh pertama Anda.' },
    ],
    related: [
      { label: 'Solusi SUP private label', href: '/id/solutions/private-label-sup' },
      { label: 'Jelajahi platform teruji', href: '/id/products/all-around' },
      { label: 'Manufaktur OEM / ODM', href: '/id/oem-manufacturing' },
      { label: 'Mulai proyek SUP kustom', href: '/id/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Membeli Armada SUP untuk Rental, Resor & Klub',
    intro: [
      'Pembeli armada membutuhkan jawaban yang berbeda dari pengguna akhir: daya tahan per sesi, suku cadang terstandarisasi, kuantitas tingkat volume, dan pemasok yang mengirim musim demi musim. Berikut yang perlu direncanakan sebelum memesan armada pertama Anda.',
    ],
    sections: [
      {
        title: 'Standarisasi pada Satu atau Dua Spesifikasi',
        body: 'Operasional armada berjalan di atas standarisasi: satu ukuran papan (biasanya 10′6″–11′0″ × 32″) untuk sebagian besar tamu, satu paket tahan pemakaian, satu kit suku cadang. Ini menyederhanakan perbaikan, pelatihan staf, penyimpanan, dan pemesanan ulang. Tahan godaan untuk membeli sepuluh model berbeda.',
      },
      {
        title: 'Papan Tugas Berat adalah Produk yang Berbeda',
        body: 'Papan rental menanggung lusinan sesi per musim. Spesifikasikan lapisan PVC lebih tebal, rail band yang diperkuat, dan aksesori yang lebih kuat dibandingkan papan retail. Tanyakan kepada pabrik bagaimana spesifikasi armada berbeda dari versi konsumen — pabrik sungguhan memiliki keduanya.',
      },
      {
        title: 'Sesuaikan Kuantitas dengan Permintaan',
        body: 'Hitung ukuran armada Anda terhadap rotasi harian dan panjang musim: 20–30 papan melayani stan kecil, 100+ untuk resor atau klub yang sibuk. Minta pabrik memberikan panduan kuantitas yang sesuai dengan pola permintaan Anda.',
      },
      {
        title: 'Beli Suku Cadang Bersama Armada',
        body: 'Pesan valve cadangan, repair kit, pompa, leash, dan paddle dalam PO yang sama — biayanya kecil per unit sekarang dan sulit dicari di tengah musim. Tanyakan rasio suku cadang yang direkomendasikan pabrik (biasanya 5–10% dari ukuran armada untuk barang habis pakai).',
      },
      {
        title: 'Pesan Menjelang Musim, Bukan di Tengah Musim',
        body: 'Produksi berjalan 25–35 hari setelah PO dikonfirmasi dan deposit dibayar. Agar papan tersedia di pantai saat musim semi, konfirmasikan pesanan pada akhir musim gugur agar produksi selesai sebelum musim tiba.',
      },
      {
        title: 'Branding Armada untuk Nilai Jual Kembali',
        body: 'Papan armada dapat memuat logo Anda, sistem penomoran rental, dan pengodean warna per ukuran. Logo screen print pada pesanan 200+ unit sangat efisien secara biaya, dan armada bermerek juga berfungsi sebagai pemasaran di atas air.',
      },
    ],
    faqs: [
      { q: 'SUP apa yang terbaik untuk armada rental?', a: 'Papan all-around 10′6″–11′0″ × 32″ dengan konstruksi diperkuat adalah standar industri — stabil untuk pemula, tahan untuk penggunaan harian, dan mudah dirawat.' },
      { q: 'Berapa banyak papan yang dibutuhkan operasi rental?', a: 'Rencanakan 20–30 papan untuk stan kecil, sesuaikan dengan rotasi: 100+ unit untuk resor dan klub yang sibuk. Suku cadang sebaiknya 5–10% dari ukuran armada.' },
      { q: 'Apakah papan armada bisa diberi logo kami?', a: 'Ya — logo screen print, penomoran rental, dan deck berkode warna adalah kustomisasi standar, sangat efisien secara biaya mulai dari 200 unit.' },
      { q: 'Berapa lama waktu yang dibutuhkan untuk pesanan armada?', a: 'Sampel dalam 7–12 hari, produksi dalam 25–35 hari setelah PO dikonfirmasi dan deposit dibayar — jadi tempatkan pesanan armada jauh sebelum musim Anda dimulai.' },
    ],
    related: [
      { label: 'Solusi resor dan klub', href: '/id/solutions/resort-sup' },
      { label: 'Studi kasus armada rental', href: '/id/projects/rental-fleet-multi-site' },
      { label: 'Platform kelas armada', href: '/id/products/all-around' },
      { label: 'Konsultasikan dengan spesialis proyek', href: '/id/contact' },
    ],
  },
]

export const GUIDES_TH: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'วิธีเลือก SUP ของคุณ',
    intro: [
      'การเลือก SUP เปิดปีกลำแรกของคุณลดลงเหลือเรื่องขนาดบอร์ด ความกว้าง โครงสร้าง และสิ่งที่อยู่ในกล่อง นี่คือสิ่งที่สำคัญ อธิบายด้วยภาษาที่เข้าใจง่าย',
    ],
    sections: [
      {
        title: 'ความยาวและปริมาตร',
        body: 'บอร์ดที่ยาวกว่า (11–12 ft) ร่อนไปได้ไกลกว่าต่อการพายหนึ่งครั้งและรักษาทิศทางตรงกว่า — เหมาะกับการท่องเที่ยวและการพายระยะไกล บอร์ดที่สั้นกว่าเลี้ยวง่ายกว่า สำหรับผู้พายส่วนใหญ่ บอร์ด all-around ขนาด 10′6″–11′0″ คือจุดที่กำลังดี',
      },
      {
        title: 'ความกว้างและความเสถียร',
        body: 'ความกว้างกำหนดความเสถียรมากกว่าปัจจัยอื่นใด พื้นบอร์ดกว้าง 32 นิ้วให้อภัยกับมือใหม่และเสถียรพอสำหรับโยคะ บอร์ด 30 นิ้วเหมาะกับผู้พายที่ตัวเบากว่าหรือชำนาญกว่าซึ่งต้องการความเร็วและความคล่องตัว',
      },
      {
        title: 'คุณภาพโครงสร้าง',
        body: 'มองหาแกน PVC ดรอปสติตช์ระดับทหารที่รองรับแรงดันอย่างน้อย 15 PSI การลามิเนต PVC สองชั้น และแถบรางข้างแบบเสริมแรง สิ่งเหล่านี้กำหนดว่าบอร์ดจะแน่นหนาเพียงใดและอยู่ทนนานแค่ไหนภายใต้การใช้งานทุกวัน',
      },
      {
        title: 'สิ่งที่ควรอยู่ในกล่อง',
        body: 'ชุดครบถ้วนช่วยประหยัดทั้งเงินและความยุ่งยาก: บอร์ด ใบพายปรับระดับได้แยก 3 ท่อน ปั๊ม dual-action พร้อมมาตรวัดแรงดัน สายคล้องแบบม้วน (coiled leash) ครีบ เป๋าเป้เดินทาง และชุดซ่อมแซม',
      },
    ],
    faqs: [
      { q: 'ต้องการบอร์ด SUP ขนาดเท่าไร?', a: 'มือใหม่ส่วนใหญ่เลือกบอร์ด all-around ขนาดประมาณ 11′0″ × 32″ × 6″ — เสถียร ใช้งานได้หลากหลาย และขนย้ายง่าย ผู้พายที่น้ำหนักมากกว่าหรือต้องการพายระยะไกลควรเลือกขนาดที่ใหญ่ขึ้น' },
      { q: 'SUP เปิดปีกแข็งเท่ากับบอร์ดแข็งหรือไม่?', a: 'บอร์ดเปิดปีกดรอปสติตช์รุ่นใหม่ที่แรงดัน 15–20 PSI มีความแข็งใกล้เคียงกับบอร์ดแข็งระดับเริ่มต้น พร้อมข้อได้เปรียบที่พับเก็บใส่เป๋าเป้ได้' },
    ],
    related: [
      { label: 'ดูแพลตฟอร์ม SUP ของเรา', href: '/th/products' },
      { label: 'เปิดปีก vs บอร์ดแข็ง', href: '/th/inflatable-vs-hardboard' },
      { label: 'การผลิต OEM', href: '/th/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'คู่มือการพายสำหรับมือใหม่',
    intro: [
      'ทุกสิ่งที่คุณต้องรู้สำหรับการลงเล่นน้ำครั้งแรก: การสูบลม การยืนครั้งแรก การพายพื้นฐาน และวิธีรักษาความปลอดภัยขณะสร้างความมั่นใจ',
    ],
    sections: [
      {
        title: 'สูบลมตามสเปก ไม่ใช่ตามความรู้สึก',
        body: 'สูบลมถึงแรงดันที่กำหนด (โดยทั่วไป 15 PSI) โดยใช้มาตรวัดบนปั๊มของคุณ บอร์ดที่ 10 PSI รู้สึกดีบนพื้นหญ้าแต่จะยืดหยุ่นมากเกินไปในน้ำ ตรวจเช็กแรงดันในวันที่อากาศอบอุ่น — แดดทำให้อากาศภายในร้อนขึ้นและแรงดันสูงตาม',
      },
      {
        title: 'ก้าวแรกบนบอร์ด',
        body: 'ลงจากชายหาดหรือจุดน้ำตื้น คุกเข่าก่อน แล้วค่อยยืนทีละเท้าบนเส้นกึ่งกลางบอร์ด วางเท้ากว้างเท่าช่วงไหล่ ย่อเข่าเล็กน้อย และมองไปที่เส้นขอบฟ้า — บอร์ดของคุณจะไปตามสายตาของคุณ',
      },
      {
        title: 'การพายพื้นฐาน',
        body: 'เอื้อมใบพายไปข้างหน้า กดใบพายให้จมพ้นน้ำ แล้วดึงมาตามแนวข้างบอร์ดพร้อมหมุนลำตัว สลับข้างทุกไม่กี่ครั้งเพื่อไปให้ตรง ใช้การกวาดไม่กี่ครั้งบนข้างเดียวเพื่อเลี้ยว',
      },
      {
        title: 'ฝึกการตกน้ำให้เป็นก่อน',
        body: 'การตกน้ำเป็นส่วนหนึ่งของการเรียนรู้ ฝึกการขึ้นบอร์ดใหม่ในน้ำตื้น: ว่ายไปที่ที่จับกึ่งกลาง กระดิกขาขึ้นสู่ผิวน้ำ แล้วดึงตัวขึ้นบนบอร์ดในครั้งเดียว',
      },
    ],
    faqs: [
      { q: 'ใช้เวลานานเท่าไรในการเรียนรู้ SUP?', a: 'คนส่วนใหญ่พายได้อย่างสบายบนน้ำนิ่งภายในการลงเล่นครั้งแรกที่ยาวประมาณหนึ่งชั่วโมง ความมั่นใจเรื่องการเลี้ยว ลม และระยะทางจะเพิ่มขึ้นในอีกไม่กี่ครั้ง' },
      { q: 'จำเป็นต้องมีรูปร่างที่ฟิตหรือไม่?', a: 'ไม่จำเป็น — SUP เข้าถึงง่ายมาก ความสมดุล ความแข็งแรงของกล้ามเนื้อแกนกลาง และความอึดจะเพิ่มขึ้นเองตามการพายสม่ำเสมอ' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'บอร์ดเปิดปีก vs บอร์ดแข็ง',
    intro: [
      'ตระกูลโครงสร้างทั้งสองแบบต่างมีจุดเด่นในสถานการณ์ที่ต่างกัน นี่คือการเปรียบเทียบตรงไปตรงมาสำหรับผู้พายเพื่อความบันเทิง คลับ และผู้ประกอบการให้เช่า',
    ],
    sections: [
      {
        title: 'ความสะดวกในการพกพาและจัดเก็บ',
        body: 'บอร์ดเปิดปีกรีดลมเก็บใส่เป๋าเป้ที่วางในกระเป๋ารถ รถ RV หรือตู้เสื้อผ้าในบ้านได้ — และเป็นตัวเลือกมาตรฐานสำหรับการเดินทาง บอร์ดแข็งต้องใช้แครี่หลังคารถ พื้นที่จัดเก็บ และการจัดการที่ระมัดระวังมากกว่า',
      },
      {
        title: 'ความแข็งแรงและสมรรถนะ',
        body: 'บอร์ดแข็งระดับพรีเมียมแข็งกว่าและตอบสนองดีกว่าในระดับสมรรถนะสูง ที่ความเร็วระดับพักผ่อน บอร์ดเปิดปีกดรอปสติตช์ที่ผลิตมาดีและสูบที่แรงดัน 15–20 PSI ทำงานได้เทียบเท่าโดยมีต้นทุนการจัดเก็บเพียงเศษเสี้ยว',
      },
      {
        title: 'ความทนทาน',
        body: 'บอร์ด PVC เปิดปีกทนต่อรอยขูดขีดจากท่าเรือและการกระแทกที่ฝั่งซึ่งจะทำให้เปลือกบอร์ดแข็งร้าว — เป็นเหตุผลหลักที่กองเรือให้เช่าและรีสอร์ทเลือกบอร์ดเปิดปีกสำหรับให้แขกใช้ทุกวัน',
      },
      {
        title: 'ต้นทุนการถือครองโดยรวม',
        body: 'บอร์ดเปิดปีกมีต้นทุนการขนส่ง การจัดเก็บ และการดูแลรักษาต่ำกว่า และทนต่อการใช้งานที่หยาบกร้านกว่า สำหรับผู้ใช้ส่วนใหญ่และกองเรือส่วนใหญ่ บอร์ดเปิดปีกให้คุณค่ารอบด้านที่ดีกว่า',
      },
    ],
    faqs: [
      { q: 'แบบไหนดีกว่าสำหรับมือใหม่?', a: 'บอร์ดเปิดปีก — เสถียร ให้อภัยกับความผิดพลาด จัดเก็บง่าย และทนพอสำหรับรอยขูดขีดที่มือใหม่สร้างขึ้น' },
      { q: 'SUP เปิดปีกเร็วเท่าบอร์ดแข็งได้หรือไม่?', a: 'ที่ความเร็วระดับพักผ่อนความต่างมีน้อยมาก บอร์ดแข็งชนะอย่างชัดเจนเฉพาะในการแข่งขันและสถานการณ์สมรรถนะสูงเท่านั้น' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'เคล็ดลับความปลอดภัยในน้ำ',
    intro: [
      'การลงเล่นที่ปลอดภัยคือการลงเล่นที่สนุก พื้นฐานเหล่านี้ใช้ได้ทั้งกับการพายในทะเลสาบ แม่น้ำ และชายฝั่ง',
    ],
    sections: [
      {
        title: 'เช็กลมและพยากรณ์อากาศ',
        body: 'ลมพัดออกจากฝั่งเป็นกับดักคลาสสิกของ SUP: ลมพัดคุณออกห่างฝั่งเร็วกว่าที่คุณจะพายกลับเข้าฝั่งได้ เช็กพยากรณ์อากาศทุกครั้ง และหากไม่แน่ใจ ให้อยู่ในบริเวณน้ำที่มีบังลม',
      },
      {
        title: 'คล้องสายกันหลุดเสมอ',
        body: 'สายคล้องแบบม้วนช่วยให้บอร์ดอยู่ใกล้มือหากคุณตกน้ำ — บอร์ดคืออุปกรณ์ช่วยลอยตัวของคุณ เลือกสายคล้องให้เหมาะกับสภาพน้ำ: แบบม้วนสำหรับน้ำนิ่ง แบบตรงสำหรับโต้คลื่น',
      },
      {
        title: 'เสื้อชูชีพและความปลอดภัยส่วนบุคคล',
        body: 'สวมอุปกรณ์ช่วยลอยเมื่อสภาพน้ำจำเป็น หรือเมื่อกฎระเบียบกำหนด พกนกหวีด บอกเส้นทางและเวลากลับแก่คนรอบตัว และพิจารณาพกโทรศัพท์ในถุงกันน้ำ',
      },
      {
        title: 'รู้ขีดจำกัดของตัวเอง',
        body: 'สะสมประสบการณ์ในน้ำนิ่งก่อนเผชิญลมหรือกระแสน้ำ ให้ความเคารพต่อน้ำเย็น — น้ำเย็นทำให้หมดแรงอย่างรวดเร็ว และอย่าพายคนเดียวในพื้นที่ห่างไกลหรือน้ำกลางแจ้งโดยไม่มีแผน',
      },
    ],
    faqs: [
      { q: 'ต้องใส่เสื้อชูชีพเมื่อเล่น SUP หรือไม่?', a: 'ข้อกำหนดต่างกันไปในแต่ละประเทศและแหล่งน้ำ แม้จะเป็นทางเลือก สายคล้องพร้อมอุปกรณ์ช่วยลอยคือมาตรฐานขั้นต่ำที่รับผิดชอบ และเด็กควรสวมเสื้อชูชีพ (PFD) ที่พอดีตัวเสมอ' },
      { q: 'ปลอดภัยหรือไม่ที่จะเล่น SUP ในทะเลสาบ?', a: 'ปลอดภัย — ทะเลสาบน้ำนิ่งเหมาะกับการเรียนรู้ที่สุด เช็กทิศทางลม อยู่ในตำแหน่งที่เรือมองเห็นได้ และหลีกเลี่ยงเลนเรือที่พลุกพล่าน' },
    ],
    related: [
      { label: 'อุปกรณ์ความปลอดภัยบนแพลตฟอร์มของเรา', href: '/th/products' },
      { label: 'การควบคุมคุณภาพโรงงาน', href: '/th/quality' },
      { label: 'เลือกบอร์ดลำแรกของคุณ', href: '/th/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'วิธีเลือกโรงงาน OEM SUP ปรับแต่ง',
    intro: [
      'การซื้อบอร์ดพาเดิลเปิดปีกภายใต้แบรนด์ของคุณเองลดลงเหลือการตัดสินใจข้อเดียว: คุณจะไว้วางใจโรงงานใดกับล็อตแรกของคุณ นี่คือวิธีประเมินผู้ผลิต SUP ปรับแต่งก่อนที่คุณจะส่ง PO',
    ],
    sections: [
      {
        title: 'เริ่มจากคำสั่งซื้อทดลอง ไม่ใช่การเจรจาเรื่อง MOQ',
        body: 'โรงงานที่พูดแต่เรื่องจำนวนขั้นต่ำเป็นสัญญาณของโต๊ะเทรดดิ้ง ไม่ใช่โรงงานผลิตจริง ผู้ผลิตตัวจริงเสนอจำนวนขั้นต่ำแบบขั้นบันได — โคแบรนดิ้งตั้งแต่ 5–10 ลำ ล็อตนำร่องตั้งแต่ 20–50 ลำ การผลิตปริมาณมาตรฐาน 90–100+ ลำต่อม้วนผ้า 150 m และโปรเจกต์แม่พิมพ์ปรับแต่งเต็มรูปแบบในระดับปริมาณ สั่งล็อตเล็กก่อน: เป็นการทดสอบการสื่อสาร วินัยด้านสเปก และคุณภาพตัวอย่างโดยไม่ต้องเดิมพันการเปิดตัวทั้งหมดของคุณ',
      },
      {
        title: 'ตรวจสอบว่าอะไรผลิตในโรงงานจริง',
        body: 'การผลิต SUP ดรอปสติตช์มีสี่ขั้นตอนหลัก: การลามิเนตวัสดุ การเชื่อม การพิมพ์ และการประกอบ โรงงานแท้ผลิตครบทุกขั้นตอนในหลังคาเดียวและอนุญาตให้คุณตรวจสอบพื้นโรงงาน หากฝ่ายขายไม่สามารถแสดงสายการผลิตให้คุณดูได้ คุณน่าจะซื้อผ่านคนกลางที่ไม่มีอำนาจควบคุมคุณภาพหรือระยะเวลาผลิต',
      },
      {
        title: 'ตัวอย่างต้องเหมือนการผลิตจำนวนมาก',
        body: 'ตัวอย่างที่ทำเสร็จด้วยมือนั้นง่าย แต่การผลิตจำนวนมากที่สม่ำเสมอนั้นยาก ถามว่าโรงงานควบคุมความสามารถในการทำซ้ำอย่างไร: บันทึกล็อตวัสดุ พารามิเตอร์การเชื่อม และเช็กลิสต์ QC ที่ทำกับทุกบอร์ด — ไม่ใช่เฉพาะบอร์ดที่คุณอนุมัติ',
      },
      {
        title: 'รู้ต้นทุนของคุณก่อนส่ง PO',
        body: 'ขอภาพต้นทุนฉบับเต็มเป็นลายลักษณ์อักษร: ราคาต่อหน่วยตามจำนวน ค่าแม่พิมพ์หรือค่า tooling หากคุณต้องการรูปทรงใหม่ ค่าตั้งค่าอาร์ตเวิร์กและการพิมพ์ และบรรจุภัณฑ์',
      },
      {
        title: 'ขอการตรวจสอบโดยบุคคลที่สาม',
        body: 'โรงงาน OEM SUP ที่มีชื่อเสียงยินดีรับการตรวจสอบก่อนจัดส่ง — หลายแบรนด์จองการตรวจ QC โดยบุคคลที่สามต่อหนึ่งตู้คอนเทนเนอร์ ยืนยันว่าโรงงานจัดการตรวจสอบในการผลิตตัวอย่างและการผลิตจริงได้ และหน่วยที่ถูกปฏิเสธ (เช่น บอร์ดที่สูญเสียแรงดันมากกว่า 5%) ถูกคัดออกจากล็อต',
      },
      {
        title: 'ระยะเวลาผลิตที่รักษาคำสัญญา',
        body: 'สำหรับ SUP เปิดปีก คาดหมายตัวอย่างภายใน 7–12 วัน และการผลิตล็อตภายใน 25–35 วันหลังจาก PO และเงินมัดจำยืนยัน บวกเวลา tooling เมื่อคุณสั่งแม่พิมพ์ใหม่ โรงงานที่เสนอเวลาสั้นกว่าคนอื่นอย่างมากคือเสนอจากโบรชัวร์ ไม่ใช่จากตารางการผลิตจริง',
      },
    ],
    faqs: [
      { q: 'จำนวนสั่งซื้อขั้นต่ำสำหรับบอร์ด SUP ปรับแต่งคือเท่าไร?', a: 'จำนวนขั้นต่ำแบบขั้นบันไดเป็นมาตรฐาน: 1–2 ลำสำหรับตัวอย่าง 5–10 ลำสำหรับโคแบรนดิ้ง 20–50 ลำสำหรับล็อตนำร่อง และ 90–100+ ลำต่อม้วนผ้า 150 m สำหรับปริมาณมาตรฐาน โปรเจกต์แม่พิมพ์ปรับแต่งเต็มรูปแบบอยู่ในระดับปริมาณ' },
      { q: 'ดูตัวอย่างก่อนการผลิตจำนวนมากได้หรือไม่?', a: 'ได้ — ตัวอย่างพร้อมภายใน 7–12 วัน โรงงานส่วนใหญ่นำค่าตัวอย่างและค่าแม่พิมพ์ไปหักจากคำสั่งซื้อผลิตครั้งแรกของคุณเมื่อยืนยันแล้ว' },
      { q: 'ตรวจสอบอย่างไรว่าโรงงาน SUP เป็นโรงงานจริง?', a: 'ขอวิดีโอเดินชมพื้นโรงงานแบบสด ตรวจสอบที่อยู่โรงงานที่ดำเนินการจริงในชิงเต่าหรือศูนย์กลางการผลิตแห่งอื่น และขอเอกสารคำสั่งซื้อส่งออกก่อนหน้า คำสั่งซื้อทดลองคือหลักฐานที่ดีที่สุด' },
      { q: 'ใบเสนอราคาจากโรงงาน SUP ควรรวมอะไรบ้าง?', a: 'ราคาต่อบอร์ด ค่า tooling หรือค่าแม่พิมพ์ ค่าตั้งค่าอาร์ตเวิร์ก บรรจุภัณฑ์ เงื่อนไข QC และการตรวจสอบ และเงื่อนไขการชำระเงิน' },
    ],
    related: [
      { label: 'การผลิต OEM / ODM ของเรา', href: '/th/oem-manufacturing' },
      { label: 'กระบวนการพัฒนาผลิตภัณฑ์ SUP', href: '/th/product-development' },
      { label: 'กำลังการผลิตและโรงงาน', href: '/th/factory' },
      { label: 'วิธีที่เราควบคุมคุณภาพ — 7 ด่านการตรวจสอบ', href: '/th/quality' },
      { label: 'คู่มือ MOQ และการทำแบรนด์แบบยืดหยุ่น (PDF)', href: '/th/oem-moq-guide' },
      { label: 'ตรวจสอบเรา: ความไว้วางใจและหลักประกันโรงงาน', href: '/th/oem-trust-assurance' },
      { label: 'เริ่มโปรเจกต์ SUP ปรับแต่ง', href: '/th/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP ไพรเวตเลเบล: สิ่งที่คุณได้รับจากโรงงานจริง',
    intro: [
      'ไพรเวตเลเบลเป็นวิธีที่เร็วที่สุดในการเปิดตัวแบรนด์ SUP: โลโก้ของคุณบนแพลตฟอร์มที่พิสูจน์แล้ว โดยไม่มีต้นทุนและความเสี่ยงจากการออกแบบบอร์ดตั้งแต่ต้น นี่คือสิ่งที่การทำงานกับผู้ผลิต SUP ปรับแต่งรวมถึงจริง',
    ],
    sections: [
      {
        title: 'ไพรเวตเลเบลหมายถึงแพลตฟอร์มที่พิสูจน์แล้ว',
        body: 'คุณเริ่มจากแพลตฟอร์มที่โรงงานผลิตและทดสอบแล้ว — all-around, touring, yoga, race และอื่น ๆ โรงงานปรับแต่งการทำแบรนด์ กราฟิก และรายละเอียดตกแต่ง ซึ่งช่วยให้ต้นทุนต่ำและระยะเวลาผลิตสั้น จำนวนขั้นต่ำเป็นแบบขั้นบันได: โคแบรนดิ้งตั้งแต่ 5–10 ลำ ล็อตนำร่องตั้งแต่ 20–50 ลำ และ 90–100+ ลำต่อม้วนผ้า 150 m สำหรับปริมาณไพรเวตเลเบลมาตรฐาน',
      },
      {
        title: 'การทำแบรนด์ไม่ได้มีแค่โลโก้',
        body: 'ไพรเวตเลเบลครอบคลุมการพิมพ์โลโก้ของคุณ (ดิจิทัลหรือสกรีน) โทนสีปรับแต่ง แผ่นยึดเท้า EVA ตัดตามรูปทรงพร้อมโลโก้ของคุณ การทำแบรนด์บนอุปกรณ์เสริม (ใบพาย ปั๊ม สายคล้อง) การออกแบบกล่องค้าปลีก และแม้แต่จุดจำหน่ายสินค้า ส่งอาร์ตเวิร์กของคุณมา แล้วโรงงานจะทำภาพพิสูจน์ก่อนการผลิต',
      },
      {
        title: 'สิ่งที่โรงงานจัดการให้คุณ',
        body: 'โรงงาน SUP แบบบริการครบวงจรดูแลการตั้งค่าอาร์ตเวิร์ก การจัดหาวัสดุ การผลิตตัวอย่าง เช็กลิสต์ QC การประกอบ 100 จุด การทดสอบแรงดัน และเอกสารส่งออก (ใบแจ้งหนี้ ใบรายการบรรจุ ใบรับรองแหล่งกำเนิดสินค้า) คุณตรวจภาพพิสูจน์และอนุมัติตัวอย่าง — โรงงานดูแลทุกอย่างที่เหลือ',
      },
      {
        title: 'สิ่งที่คุณเป็นเจ้าของ: แบรนด์ ตลาด ลูกค้า',
        body: 'ในรูปแบบไพรเวตเลเบล โรงงานผลิตบอร์ดและคุณเป็นเจ้าของแบรนด์ ผู้ผลิตที่มีชื่อเสียงไม่ขายบอร์ดของตัวเองทางค้าปลีกในตลาดของคุณและไม่ขายการออกแบบปรับแต่งของคุณให้ผู้อื่น สอบถามเรื่องความเป็นเอกสิทธิ์ทางตลาดในใบเสนอราคาของคุณ',
      },
      {
        title: 'ต้นทุน: ตัวอย่าง แม่พิมพ์ การตั้งค่าอาร์ตเวิร์ก',
        body: 'คาดหมายค่าใช้จ่ายสามประเภท: ค่าตัวอย่าง (ผลิต 7–12 วัน) ค่า tooling เมื่อจำเป็นต้องใช้แม่พิมพ์ใหม่ (จำนวนขั้นต่ำระดับปริมาณ) และค่าตั้งค่าอาร์ตเวิร์กสำหรับการพิมพ์ โรงงานส่วนใหญ่นำค่าตัวอย่างและค่าแม่พิมพ์ไปหักจากคำสั่งซื้อผลิตครั้งแรกของคุณ',
      },
      {
        title: 'จาก PO สู่ล็อตที่เสร็จสมบูรณ์',
        body: 'การผลิตไพรเวตเลเบลทั่วไป: วางมัดจำ 30% เพื่อเริ่มการผลิต การผลิตล็อตเสร็จสมบูรณ์ใน 25–35 วันหลังจาก PO และเงินมัดจำยืนยัน โดยชำระส่วนที่เหลือเทียบกับล็อตที่อนุมัติ กันงบประมาณสำหรับการผลิตทั้งหมดไว้ในคำสั่งซื้อแรกของคุณ',
      },
    ],
    faqs: [
      { q: 'จำนวนสั่งซื้อขั้นต่ำสำหรับบอร์ด SUP ไพรเวตเลเบลคือเท่าไร?', a: 'โคแบรนดิ้งตั้งแต่ 5–10 ลำ ล็อตนำร่องตั้งแต่ 20–50 ลำ และปริมาณไพรเวตเลเบลมาตรฐาน 90–100+ ลำต่อม้วนผ้า 150 m โปรเจกต์แม่พิมพ์ปรับแต่งเต็มรูปแบบอยู่ในระดับปริมาณ' },
      { q: 'ส่งโลโก้และอาร์ตเวิร์กของตัวเองมาได้หรือไม่?', a: 'ได้ — ส่งโลโก้และอาร์ตเวิร์กของคุณมา โรงงานจะทำภาพพิสูจน์ก่อนการผลิตเพื่อให้คุณอนุมัติสี ตำแหน่งวาง และงานตกแต่ง' },
      { q: 'การออกแบบ SUP ปรับแต่งของคุณเป็นเอกสิทธิ์ของแบรนด์คุณหรือไม่?', a: 'ใช่ ภายใต้เงื่อนไขไพรเวตเลเบลมาตรฐาน ขอให้ระบุข้อกำหนดความเป็นเอกสิทธิ์ในข้อตกลงซื้อขายของคุณ โรงงานอย่างเราไม่นำการออกแบบที่ติดแบรนด์ของคุณไปขายให้ผู้อื่น' },
      { q: 'คำสั่งซื้อ SUP ไพรเวตเลเบลใช้เวลานานเท่าไร?', a: 'ตัวอย่างจัดส่งภายใน 7–12 วัน การผลิตล็อตเสร็จสมบูรณ์ใน 25–35 วันหลังจาก PO และเงินมัดจำยืนยัน กันงบประมาณ 8–12 สัปดาห์สำหรับการผลิตเต็มรูปแบบครั้งแรก' },
    ],
    related: [
      { label: 'โซลูชัน SUP ไพรเวตเลเบล', href: '/th/solutions/private-label-sup' },
      { label: 'ดูแพลตฟอร์มที่พิสูจน์แล้ว', href: '/th/products/all-around' },
      { label: 'การผลิต OEM / ODM', href: '/th/oem-manufacturing' },
      { label: 'เริ่มโปรเจกต์ SUP ปรับแต่ง', href: '/th/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'การซื้อกองเรือ SUP สำหรับธุรกิจให้เช่า รีสอร์ท และคลับ',
    intro: [
      'ผู้ซื้อกองเรือต้องการคำตอบที่ต่างจากผู้ใช้ปลายทาง: ความทนทานต่อการใช้งานแต่ละครั้ง อะไหล่ที่เป็นมาตรฐาน จำนวนในระดับปริมาณมาก และผู้ส่งมอบที่ส่งได้ทุกฤดูกาล นี่คือสิ่งที่ควรวางแผนก่อนสั่งกองเรือลำแรกของคุณ',
    ],
    sections: [
      {
        title: 'ทำให้เป็นมาตรฐานหนึ่งหรือสองสเปก',
        body: 'การบริหารกองเรือดำเนินไปบนความเป็นมาตรฐาน: ขนาดบอร์ดเดียว (โดยทั่วไป 10′6″–11′0″ × 32″) สำหรับแขกส่วนใหญ่ ชุดอุปกรณ์ทนทานชุดเดียว และชุดอะไหล่ชุดเดียว วิธีนี้ทำให้การซ่อม การอบรมพนักงาน การจัดเก็บ และการสั่งซื้อซ้ำง่ายขึ้น อย่าใจอ่อนไปกับความอยากได้บอร์ดสิบรุ่นที่แตกต่างกัน',
      },
      {
        title: 'บอร์ดใช้งานหนักเป็นผลิตภัณฑ์ต่างชนิด',
        body: 'บอร์ดให้เช่าต้องทนการใช้งานหลายสิบครั้งต่อฤดูกาล กำหนดชั้น PVC ที่หนากว่า แถบรางข้างเสริมแรง และอุปกรณ์เสริมที่ทนทานกว่าเมื่อเทียบกับบอร์ดค้าปลีก ถามโรงงานว่าสเปกกองเรือต่างจากเวอร์ชันผู้บริโภคอย่างไร — โรงงานจริงมีทั้งสองแบบ',
      },
      {
        title: 'กำหนดจำนวนตามความต้องการ',
        body: 'คำนวณขนาดกองเรือเทียบกับการหมุนเวียนรายวันและความยาวฤดูกาล: 20–30 ลำรองรับจุดให้เช่าขนาดเล็ก 100+ ลำสำหรับรีสอร์ทหรือคลับที่คับคั่ง ขอคำแนะนำเรื่องจำนวนจากโรงงานให้ตรงกับรูปแบบความต้องการของคุณ',
      },
      {
        title: 'ซื้ออะไหล่พร้อมกองเรือ',
        body: 'สั่งวาล์วสำรอง ชุดซ่อมแซม ปั๊ม สายคล้อง และใบพายใน PO เดียวกัน — ต้นทุนต่อชิ้นตอนนี้น้อยมากแต่จะหายากและเจ็บปวดหากลองหากลางฤดู ขออัตราส่วนอะไหล่ที่แนะนำจากโรงงาน (โดยทั่วไป 5–10% ของขนาดกองเรือสำหรับวัสดุสิ้นเปลือง)',
      },
      {
        title: 'สั่งล่วงหน้าเทียบฤดูกาล ไม่ใช่กลางฤดู',
        body: 'การผลิตใช้เวลา 25–35 วันหลังจาก PO และเงินมัดจำยืนยัน เพื่อให้มีบอร์ดพร้อมบนชายหาดในฤดูใบไม้ผลิ ยืนยันคำสั่งซื้อในปลายฤดูใบไม้ร่วงเพื่อให้การผลิตเสร็จก่อนฤดูกาล',
      },
      {
        title: 'ทำแบรนด์กองเรือเพื่อมูลค่าขายต่อ',
        body: 'บอร์ดกองเรือสามารถติดโลโก้ของคุณ ระบบหมายเลขให้เช่า และการเข้ารหัสสีตามขนาด โลโก้สกรีนบนการผลิต 200+ ลำคุ้มค่า และกองเรือที่มีแบรนด์ยังทำหน้าที่เป็นการตลาดบนน้ำไปในตัว',
      },
    ],
    faqs: [
      { q: 'SUP แบบใดดีที่สุดสำหรับกองเรือให้เช่า?', a: 'บอร์ด all-around 10′6″–11′0″ × 32″ พร้อมโครงสร้างเสริมแรงคือมาตรฐานอุตสาหกรรม — เสถียรสำหรับมือใหม่ ทนทานต่อการใช้งานทุกวัน และดูแลรักษาง่าย' },
      { q: 'ธุรกิจให้เช่าต้องการบอร์ดกี่ลำ?', a: 'วางแผน 20–30 ลำสำหรับจุดให้เช่าขนาดเล็ก ปรับเพิ่มตามการหมุนเวียน: 100+ ลำสำหรับรีสอร์ทและคลับที่คับคั่ง อะไหล่ควรอยู่ที่ 5–10% ของขนาดกองเรือ' },
      { q: 'บอร์ดกองเรือติดโลโก้ของเราได้หรือไม่?', a: 'ได้ — โลโก้สกรีน หมายเลขให้เช่า และพื้นบอร์ดเข้ารหัสสีเป็นการปรับแต่งมาตรฐาน คุ้มค่าเป็นพิเศษตั้งแต่ 200 ลำ' },
      { q: 'คำสั่งซื้อกองเรือใช้เวลานานเท่าไร?', a: 'ตัวอย่างภายใน 7–12 วัน การผลิต 25–35 วันหลังจาก PO และเงินมัดจำยืนยัน — จึงควรสั่งกองเรือล่วงหน้าให้พร้อมก่อนฤดูกาลของคุณเริ่มต้น' },
    ],
    related: [
      { label: 'โซลูชันรีสอร์ทและคลับ', href: '/th/solutions/resort-sup' },
      { label: 'กรณีศึกษากองเรือให้เช่า', href: '/th/projects/rental-fleet-multi-site' },
      { label: 'แพลตฟอร์มระดับกองเรือ', href: '/th/products/all-around' },
      { label: 'คุยกับผู้เชี่ยวชาญโปรเจกต์', href: '/th/contact' },
    ],
  },
]

export const GUIDES_TL: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Paano Pumili ng Iyong SUP',
    intro: [
      'Ang pagpili ng iyong unang inflatable SUP ay nabubuod sa laki ng board, lapad, konstruksyon at kung ano ang nasa loob ng kahon. Ito ang mga mahalaga, sa malinaw na wika.',
    ],
    sections: [
      {
        title: 'Haba at Volume',
        body: 'Ang mas mahabang board (11–12 ft) ay mas malayo ang nilalakbay kada stroke at mas tuwid ang track — perpekto para sa touring at malayong pagpapaddle. Ang mas maikling board ay mas madaling pihitin. Para sa karamihan ng rider, ang all-around na board na 10′6″–11′0″ ang pinakamainam na punto.',
      },
      {
        title: 'Lapad at Katatagan',
        body: 'Walang higit na nakakaapekto sa katatagan kaysa lapad. Ang 32-inch na deck ay mapagpatawad sa mga baguhan at sapat na matatag para sa yoga; ang mga 30-inch na board ay angkop sa mas magaan o mas bihasang paddler na nais ng bilis at dali ng paggalaw.',
      },
      {
        title: 'Kalidad ng Konstruksyon',
        body: 'Maghanap ng military-grade na drop-stitch PVC core na rated sa hindi bababa sa 15 PSI, double-layer na PVC lamination at reinforced na rail band. Ito ang nagtatakda kung gaano katigas ang board at gaano katagal ito tatagal sa pang-araw-araw na paggamit.',
      },
      {
        title: 'Ano ang Dapat Nasa Kahon',
        body: 'Nakakatipid ng pera at abala ang kumpletong package: board, 3-piece na adjustable paddle, dual-action na pump na may gauge, coiled leash, mga fin, travel backpack at repair kit.',
      },
    ],
    faqs: [
      { q: 'Anong laki ng SUP board ang kailangan ko?', a: 'Pumipili ang karamihan ng mga baguhan ng all-around na board na nasa 11′0″ × 32″ × 6″ — matatag, maraming gamit at madaling dalhin. Ang mas mabigat na rider o mga paddler na nais ng layo ay dapat pumili ng mas malaking sukat.' },
      { q: 'Kasing-tigas ba ng hard board ang inflatable SUP?', a: 'Ang makabagong drop-stitch na inflatable sa 15–20 PSI ay malapit na sa tigas ng entry-level na hard board, na may kalamangang nakukasya ito sa isang backpack.' },
    ],
    related: [
      { label: 'Tingnan ang aming mga SUP platform', href: '/tl/products' },
      { label: 'Inflatable vs hardboard', href: '/tl/inflatable-vs-hardboard' },
      { label: 'OEM manufacturing', href: '/tl/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Gabay sa Pagpapaddle para sa mga Baguhan',
    intro: [
      'Lahat ng kailangan mo para sa iyong mga unang session sa tubig: inflation, ang unang pagtayo, ang basic na stroke, at kung paano manatiling ligtas habang bumubuo ng kumpiyansa.',
    ],
    sections: [
      {
        title: 'I-inflate Ayon sa Spec, Hindi Ayon sa Pakiramdam',
        body: 'I-inflate hanggang sa rated na presyon (karaniwang 15 PSI) gamit ang gauge sa iyong pump. Maganda ang pakiramdam sa board sa 10 PSI sa damuhan ngunit sobra itong yumuyuko sa tubig. Suriin ang presyon sa mga mainit na araw — pinapainit ng araw ang hangin sa loob at pinalalaki ang presyon.',
      },
      {
        title: 'Mga Unang Hakbang sa Board',
        body: 'Mag-launch mula sa beach o mababaw na pasukan, lumuhod muna, pagkatapos tumayo nang paisa-isang paa sa ibabaw ng gitnang linya. Panatilihing layo ng balikat ang mga paa, malambot ang mga tuhod, at tumingin sa horizon — sumusunod ang iyong board sa iyong tingin.',
      },
      {
        title: 'Ang Basic na Stroke',
        body: 'Umabot paharap gamit ang paddle, itanim nang buo ang blade, at hilahin ito sa tabi ng board habang umiikot ang iyong torso. Magpalit ng gilid kada ilang stroke upang tumuwid; gumamit ng ilang sweep sa isang gilid upang lumiko.',
      },
      {
        title: 'Sanayin Muna ang Pagkahulog',
        body: 'Ang mahulog sa tubig ay bahagi ng pagkatuto. Sanayin ang pag-akyat muli sa mababaw na tubig: lumangoy patungo sa gitnang handle, sipain ang mga paa tungo sa ibabaw ng tubig, at hilahin ang iyong sarili papaitaas sa board sa isang galaw.',
      },
    ],
    faqs: [
      { q: 'Gaano katagal bago matutong mag-SUP?', a: 'Kayang magpaddle nang komportable ang karamihan ng tao sa mababaw na tubig sa loob ng kanilang unang isang oras na session. Ang kumpiyansa sa pagliko, hangin at layo ay nabubuo sa loob ng ilang session.' },
      { q: 'Kailangan ba akong maging fit?', a: 'Hindi — napakadaling ma-access ang SUP. Natural mong mabubuo ang balanse, lakas ng core at tibay ng loob sa regular na pagpapaddle.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Inflatable Board vs Hard Board',
    intro: [
      'May kanya-kanyang panalo ang dalawang pamilya ng konstruksyon sa magkakaibang senaryo. Ito ang tapat na paghahambing para sa mga recreational paddler, club at rental operator.',
    ],
    sections: [
      {
        title: 'Kadaliang Dalhin at Pag-iimbak',
        body: 'Deflate ang mga inflatable board sa isang backpack na kasya sa trunk ng kotse, RV o aparador sa bahay — at ito ang default na pagpipilian kapag naglalakbay. Kailangan ng mga hard board ng roof rack, espasyo sa pag-iimbak at mas maingat na paghawak.',
      },
      {
        title: 'Tigas at Performance',
        body: 'Mas tigas at mas tumutugon ang mga premium na hard board sa mataas na antas ng performance. Sa recreational na bilis, magkapareho ang performance ng mahusay na ginawang drop-stitch na inflatable sa 15–20 PSI sa maliit na bahagi lamang ng gastos sa pag-iimbak.',
      },
      {
        title: 'Tibay',
        body: 'Hindi gaanong naaapektuhan ang mga inflatable PVC board ng gasgas mula sa dock at bangga sa pampang na magsasira sa matigas na shell — pangunahing dahilan kung bakit pinipili ng mga rental fleet at resort ang inflatable para sa pang-araw-araw na paggamit ng mga bisita.',
      },
      {
        title: 'Kabuuang Gastos ng Pagmamay-ari',
        body: 'Mas mababa ang gastos sa pagpapadala, pag-iimbak at pagpapanatili ng mga inflatable board, at nakakayanan nila ang mas mabangis na paghawak. Para sa karamihan ng user at karamihan ng fleet, ang inflatable ang mas magandang all-around na halaga.',
      },
    ],
    faqs: [
      { q: 'Alin ang mas mainam para sa mga baguhan?', a: 'Ang mga inflatable board — matatag, mapagpatawad, madaling imbakin, at sapat ang tibay sa mga gasgas na likha ng mga baguhan.' },
      { q: 'Maaari bang umabot sa bilis ng hard board ang inflatable SUP?', a: 'Maliit lang ang pagkakaiba sa recreational na bilis. Malinaw lamang na nananalo ang mga hard board sa racing at mga high-performance na senaryo.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Mga Tip sa Kaligtasan sa Tubig',
    intro: [
      'Ang ligtas na session ay masayang session. Naaangkop ang mga batayang ito sa pagpapaddle sa lawa, ilog at baybayin.',
    ],
    sections: [
      {
        title: 'Suriin ang Hangin at Forecast',
        body: 'Ang offshore na hangin ang klasikong bitag ng SUP: itinutulak ka nito palayo sa pampang nang mas mabilis kaysa makakaya mong i-paddle pabalik. Suriin ang forecast, at kapag hindi sigurado, manatili sa mga sheltered na tubig.',
      },
      {
        title: 'Laging Isuot ang Leash',
        body: 'Napananatiling malapit sa iyo ang board ng coiled leash kapag nahulog ka — ang board ang iyong flotation device. Pumili ng leash na tumutugma sa iyong kundisyon: coiled sa mababaw na tubig, straight sa surf.',
      },
      {
        title: 'PFD at Personal na Kaligtasan',
        body: 'Isuot ang buoyancy aid kapag kinakailangan ng kundisyon o kapag itinatadhana ng regulasyon. Magdala ng whistle, sabihin sa iba ang iyong ruta at oras ng pagbabalik, at isaalang-alang ang telepono sa waterproof na pouch.',
      },
      {
        title: 'Kilalanin ang Iyong mga Limitasyon',
        body: 'Makaipon ng karanasan sa mababaw na tubig bago harapin ang hangin o current. Igalang ang malamig na tubig — mabilis nito nawawala ang lakas. At hindi kailanman magpaddle nang mag-isa sa malalayong o open-water na lugar nang walang plano.',
      },
    ],
    faqs: [
      { q: 'Kailangan ba ng life jacket sa SUP?', a: 'Nag-iiba-iba ang mga kinakailangan ayon sa bansa at daluyan ng tubig. Kahit opsyonal, ang leash na may buoyancy aid ang responsableng pinakamababang pamantayan, at ang mga bata ay dapat laging magsuot ng wastong-fit na PFD.' },
      { q: 'Ligtas ba ang mag-SUP sa lawa?', a: 'Oo — ang mga lawang mababaw ang pinakaangkop sa pagkatuto. Suriin ang direksyon ng hangin, manatiling nakikita sa trapiko ng bangka, at iwasan ang mga abalang daanan ng bangka.' },
    ],
    related: [
      { label: 'Kagamitan sa kaligtasan sa aming mga platform', href: '/tl/products' },
      { label: 'Kontrol ng kalidad sa pabrika', href: '/tl/quality' },
      { label: 'Piliin ang iyong unang board', href: '/tl/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Paano Pumili ng Custom na SUP OEM Factory',
    intro: [
      'Ang pagbili ng inflatable paddle board sa ilalim ng iyong sariling brand ay nabubuod sa isang desisyon: aling pabrika ang pagkakatiwalaan mo sa iyong unang batch. Ito ang paraan ng pagsusuri sa isang custom na SUP manufacturer bago ka magpadala ng PO.',
    ],
    sections: [
      {
        title: 'Magsimula sa Trial Order, Hindi sa Usapang MOQ',
        body: 'Ang pabrikang tungkol lamang sa mga minimum ay senyales ng trading desk, hindi ng tunay na planta. Nag-aalok ang mga tunay na manufacturer ng tiered na minimum — co-branding mula 5–10 unit, pilot batch mula 20–50 unit, standard volume na 90–100+ kada 150 m roll, at mga full custom-mould na proyekto sa antas ng volume. Mag-order muna ng maliit na batch: sinusubukan nito ang komunikasyon, disiplina sa spec at kalidad ng sample nang hindi isinasaalang-alang ang iyong buong paglulunsad.',
      },
      {
        title: 'Suriin kung Ano ang Talagang In-House',
        body: 'May apat na pangunahing yugto ang drop-stitch na SUP production: material lamination, welding, pag-print at assembly. Ginagawa ng tunay na pabrika ang lahat sa ilalim ng isang bubong at pinapayapan ka nitong i-audit ang floor. Kung hindi maipapakita sa iyo ng salesperson ang isang production line, malamang ay bumibili ka sa pamamagitan ng middleman na walang kontrol sa kalidad o lead time.',
      },
      {
        title: 'Dapat Tumugma ang mga Sample sa Mass Production',
        body: 'Madali ang hand-finished na sample; mahirap ang consistent na mass production. Itanong kung paano kinokontrol ng pabrika ang repeatability: material batch record, welding parameter, at QC checklist na tumatakbo sa bawat board — hindi lamang sa board na inaprubahan mo.',
      },
      {
        title: 'Alamin ang Iyong mga Gastos Bago ang PO',
        body: 'Kunin ang kumpletong larawan ng gastos sa nakasulat: presyo kada unit ayon sa dami, tooling o mould cost kung gusto mo ng bagong hugis, artwork at printing setup, at packaging.',
      },
      {
        title: 'Humingi ng Third-Party Inspection',
        body: 'Tinatanggap ng mga respetadong OEM SUP factory ang pre-shipment inspection — maraming brand ang nagbubukas ng third-party QC visit kada container. Kumpirmahin na kayang ayusin ng pabrika ang inspection sa sample at production run, at na ang mga rejected na unit (halimbawa, mga board na nawawalan ng higit sa 5% na presyon) ay inaalis sa batch.',
      },
      {
        title: 'Mga Lead Time na Natutupad',
        body: 'Sa mga inflatable SUP, asahan ang mga sample sa loob ng 7–12 araw at batch production sa loob ng 25–35 araw pagkatapos ng kumpirmadong PO at deposito, kasama ang tooling time kapag nag-order ka ng bagong mould. Ang pabrikang nag-aalok nang napakalaki ang pagkakaikli kaysa sa iba ay nag-quote mula sa brochure, hindi mula sa iskedyul.',
      },
    ],
    faqs: [
      { q: 'Ano ang minimum order para sa mga custom na SUP board?', a: 'Pamantayan ang tiered na minimum: 1–2 unit para sa mga sample, 5–10 unit para sa co-branding, 20–50 unit para sa pilot batch, at 90–100+ unit kada 150 m roll para sa standard volume; tumatakbo sa antas ng volume ang mga full custom-mould na proyekto.' },
      { q: 'Maaari bang makakita ng sample bago ang mass production?', a: 'Oo — handa na ang mga sample sa loob ng 7–12 araw. Kinokredito ng karamihan ng mga pabrika ang sample at mould cost sa iyong unang production order kapag naikumpirma ito.' },
      { q: 'Paano ko beripikahin na tunay na pabrika ang isang SUP factory?', a: 'Humiling ng live video walkthrough ng production floor, suriin ang operating na plant address sa Qingdao o ibang manufacturing hub, at humingi ng dokumentasyon ng mga naunang export order. Ang mga trial order ang pinakamalakas na patunay.' },
      { q: 'Ano ang dapat kasama sa quote ng SUP factory?', a: 'Presyo kada board, tooling o mould cost, artwork setup, packaging, mga tuntunin sa QC at inspection, at mga tuntunin sa pagbabayad.' },
    ],
    related: [
      { label: 'Ang aming OEM / ODM manufacturing', href: '/tl/oem-manufacturing' },
      { label: 'Proseso ng pag-develop ng SUP product', href: '/tl/product-development' },
      { label: 'Kakayahan at planta ng pabrika', href: '/tl/factory' },
      { label: 'Paano namin kinokontrol ang kalidad — 7 inspection gate', href: '/tl/quality' },
      { label: 'Gabay sa MOQ at flexible branding (PDF)', href: '/tl/oem-moq-guide' },
      { label: 'Beripikahin kami: trust at factory assurance', href: '/tl/oem-trust-assurance' },
      { label: 'Simulan ang isang custom na SUP project', href: '/tl/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private Label SUP: Ang Talagang Nakukuha Mo mula sa isang Pabrika',
    intro: [
      'Ang private label ang pinakamabilis na paraan ng paglulunsad ng SUP brand: ang iyong logo sa isang pinatunayang platform, nang walang gastos at panganib ng pagdidisenyo ng board mula sa simula. Ito ang talagang kasama sa pakikipagtulungan sa isang custom na SUP manufacturer.',
    ],
    sections: [
      {
        title: 'Ang Private Label ay Nangangahulugan ng Pinatunayang Platform',
        body: 'Magsisimula ka mula sa mga platform na ginagawa at sinubukan na ng pabrika — all-around, touring, yoga, race at marami pa. Inaayos ng pabrika ang branding, graphics at trim, na nagpapanatiling mababa ang gastos at maikli ang lead time. Tiered ang mga minimum: co-branding mula 5–10 unit, pilot batch mula 20–50 unit, at 90–100+ unit kada 150 m roll para sa standard na private-label volume.',
      },
      {
        title: 'Hindi Lamang Logo ang Branding',
        body: 'Saklaw ng private label ang pag-print ng iyong logo (digital o screen), custom na color scheme, cut-to-shape na EVA traction pad na may iyong logo, branding ng accessory (paddle, pump, leash), disenyo ng retail box at maging point-of-sale display. Ipadala ang iyong artwork at gagawa ang pabrika ng visual proof bago ang produksyon.',
      },
      {
        title: 'Ang Inaasikaso ng Pabrika para sa Iyo',
        body: 'Pamamahalaan ng full-service na SUP factory ang artwork setup, material sourcing, sample production, 100-point na assembly QC checklist, pressure testing at export documentation (invoice, packing list, certificate of origin). Sinusuri mo ang mga proof at inaaprubahan ang sample — sa pabrika na ang lahat ng iba.',
      },
      {
        title: 'Ang Pag-aari Mo: Brand, Merkado, Kliyente',
        body: 'Sa private label na kaayusan, ang pabrika ang gumagawa ng mga board at ikaw ang may-ari ng brand. Hindi nagreretail ng sariling board sa iyong merkado o nagbebenta ng iyong custom na disenyo sa iba ang mga respetadong manufacturer. Itanong ang market exclusivity sa iyong quote.',
      },
      {
        title: 'Mga Gastos: Sample, Mould, Artwork Setup',
        body: 'Asahan ang tatlong uri ng singil: sample fee (7–12 araw ang paggawa), tooling cost kapag kailangan ng bagong mould (minimum sa antas ng volume), at artwork setup para sa pag-print. Kinokredito ng karamihan ng mga pabrika ang sample at mould cost sa iyong unang production order.',
      },
      {
        title: 'Mula PO Hanggang sa Tapos na Batch',
        body: 'Karaniwang private label run: 30% deposito ang nagsisimula ng produksyon, natatapos ang batch production sa loob ng 25–35 araw pagkatapos ng kumpirmadong PO at deposito, at ang balanse ay nababayaran laban sa inaprubahang batch. I-budget ang buong run sa iyong unang order.',
      },
    ],
    faqs: [
      { q: 'Ano ang minimum order para sa mga private label na SUP board?', a: 'Co-branding mula 5–10 unit, pilot batch mula 20–50 unit, at standard na private-label volume na 90–100+ unit kada 150 m roll; tumatakbo sa antas ng volume ang mga full custom-mould na proyekto.' },
      { q: 'Maaari ba akong magpadala ng sarili kong logo at artwork?', a: 'Oo — ipadala ang iyong logo at artwork; gagawa ang pabrika ng visual proof bago ang produksyon upang maaprubahan mo ang mga kulay, pagkakalagay at finishing.' },
      { q: 'Eksklusibo ba sa aking brand ang aking custom na SUP disenyo?', a: 'Oo, sa karaniwang tuntunin ng private label. Hilingin ang exclusivity clause sa iyong purchase agreement; hindi nagbebenta muli ng iyong branded na disenyo ang mga pabrika tulad namin.' },
      { q: 'Gaano katagal ang isang private label na SUP order?', a: 'Napapadala ang mga sample sa loob ng 7–12 araw; natatapos ang batch production sa loob ng 25–35 araw pagkatapos ng kumpirmadong PO at deposito. Maglaan ng 8–12 linggo para sa unang buong run.' },
    ],
    related: [
      { label: 'Mga solusyon sa private label SUP', href: '/tl/solutions/private-label-sup' },
      { label: 'Tingnan ang mga pinatunayang platform', href: '/tl/products/all-around' },
      { label: 'OEM / ODM manufacturing', href: '/tl/oem-manufacturing' },
      { label: 'Simulan ang isang custom na SUP project', href: '/tl/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Pagbili ng mga SUP Fleet para sa Rental, Resort at Club',
    intro: [
      'May ibang mga sagot na kailangan ang mga fleet buyer kaysa end user: tibay kada session, standardized na mga piyesa, dami sa antas ng volume at supplier na naghahatid season pagkatapos ng season. Ito ang dapat planuhin bago umorder ng iyong unang fleet.',
    ],
    sections: [
      {
        title: 'Mag-standardize sa Isa o Dalawang Specification',
        body: 'Umiikot sa standardization ang fleet operations: isang laki ng board (karaniwang 10′6″–11′0″ × 32″) para sa karamihan ng mga bisita, isang matibay na package, isang spares kit. Napapadali nito ang pagkukumpuni, pagsasanay ng staff, pag-iimbak at muling pag-order. Huwag sumunod sa tukso na bumili ng sampung magkakaibang modelo.',
      },
      {
        title: 'Ibang Produkto ang mga High-Duty na Board',
        body: 'Sumasaklaw ng dose-dosenang session kada season ang isang rental board. Tukuyin ang mas makapal na PVC layer, reinforced na rail band at mas mabigat na duty na accessory kumpara sa retail board. Itanong sa pabrika kung paano nagkakaiba ang fleet spec mula sa consumer version — may dalawa ang mga tunay na planta.',
      },
      {
        title: 'Iayos ang Dami sa Demand',
        body: 'Kalkulahin ang laki ng fleet laban sa daily rotation at haba ng season: 20–30 board ang pumapasok sa isang maliit na rental stand, 100+ naman sa abalang resort o club. Humingi ng gabay sa dami mula sa pabrika na tumutugma sa iyong demand pattern.',
      },
      {
        title: 'Bumili ng mga Piyesang Kasama ng Fleet',
        body: 'Mag-order ng mga spare valve, repair kit, pump, leash at paddle sa parehong PO — maliit lang ang gastos kada piraso ngayon at masakit hanapin sa gitna ng season. Humingi ng inirerekomendang spares ratio mula sa pabrika (karaniwang 5–10% ng laki ng fleet para sa mga consumable).',
      },
      {
        title: 'Umorder Bago ang Season, Hindi sa Gitna Nito',
        body: 'Tumatakbo ang produksyon nang 25–35 araw pagkatapos ng kumpirmadong PO at deposito. Upang may mga board sa beach pagsapit ng spring, kumpirmahin ang mga order sa huling bahagi ng autumn upang matapos ang produksyon bago ang season.',
      },
      {
        title: 'I-brand ang Fleet para sa Resale Value',
        body: 'Maaaring taglayin ng mga fleet board ang iyong logo, rental numbering system at color coding ayon sa laki. Sulit ang gastos ng mga screen-printed na logo sa 200+ unit run, at ang branded na fleet ay nagsisilbing marketing sa tubig.',
      },
    ],
    faqs: [
      { q: 'Ano ang pinakamahusay na SUP para sa isang rental fleet?', a: 'Ang 10′6″–11′0″ × 32″ all-around na board na may reinforced na konstruksyon ang pamantayan sa industriya — matatag para sa mga baguhan, matibay sa pang-araw-araw na paggamit at madaling i-service.' },
      { q: 'Ilang board ang kailangan ng isang rental operation?', a: 'Magplano ng 20–30 board para sa maliit na stand, na lumalaki ayon sa rotation: 100+ unit para sa mga abalang resort at club. Dapat 5–10% ng laki ng fleet ang mga piyesa.' },
      { q: 'Maaari bang i-brand ng aming logo ang mga fleet board?', a: 'Oo — ang mga screen-printed na logo, rental numbering at color-coded na deck ay karaniwang customization, lalo nang maging sulit ang gastos mula 200 unit.' },
      { q: 'Gaano katagal ang isang fleet order?', a: 'Mga sample sa loob ng 7–12 araw, produksyon sa loob ng 25–35 araw pagkatapos ng kumpirmadong PO at deposito — kaya umorder ng fleet nang maaga bago magsimula ang iyong season.' },
    ],
    related: [
      { label: 'Mga solusyon para sa resort at club', href: '/tl/solutions/resort-sup' },
      { label: 'Pag-aaral ng kaso ng rental fleet', href: '/tl/projects/rental-fleet-multi-site' },
      { label: 'Mga fleet-grade na platform', href: '/tl/products/all-around' },
      { label: 'Makipag-usap sa isang project specialist', href: '/tl/contact' },
    ],
  },
]

export const GUIDES_EL: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Πώς να επιλέξετε το SUP σας',
    intro: [
      'Η επιλογή του πρώτου σας φουσκωτού SUP συνοψίζεται στο μέγεθος του board, το πλάτος, την κατασκευή και στο τι περιλαμβάνει το πακέτο. Αυτό είναι ό,τι έχει σημασία, σε απλή γλώσσα.',
    ],
    sections: [
      {
        title: 'Μήκος και όγκος',
        body: 'Τα μακρύτερα board (11–12 ft) γλιστρούν περισσότερο ανά κίνηση και κρατούν πιο ευθεία πορεία — ιδανικά για touring και κωπηλασία μεγάλης απόστασης. Τα μικρότερα board στρίβουν πιο εύκολα. Για τους περισσότερους rider, ένα all-around board 10′6″–11′0″ είναι το βέλτιστο σημείο.',
      },
      {
        title: 'Πλάτος και ευστάθεια',
        body: 'Τίποτα δεν επηρεάζει την ευστάθεια περισσότερο από το πλάτος. Ένα deck 32 ιντσών συγχωρεί τα λάθη των αρχαρίων και είναι αρκετά σταθερό για yoga· τα board 30 ιντσών ταιριάζουν σε ελαφρύτερους ή πιο έμπειρους paddler που θέλουν ταχύτητα και ευκινησία.',
      },
      {
        title: 'Ποιότητα κατασκευής',
        body: 'Αναζητήστε πυρήνα drop-stitch PVC military-grade με ονομαστική πίεση τουλάχιστον 15 PSI, λάμιναση PVC διπλής στρώσης και ενισχυμένα rail band. Αυτά καθορίζουν πόσο άκαμπτο αισθάνεται το board και πόσο θα αντέξει στην καθημερινή χρήση.',
      },
      {
        title: 'Τι πρέπει να περιλαμβάνει το πακέτο',
        body: 'Ένα πλήρες πακέτο εξοικονομεί χρήματα και ταλαιπωρία: board, adjustable paddle 3 κομματιών, αντλία dual-action με μανόμετρο, coiled leash, fin, travel backpack και kit επισκευής.',
      },
    ],
    faqs: [
      { q: 'Τι μέγεθος SUP board χρειάζομαι;', a: 'Οι περισσότεροι αρχάριοι επιλέγουν ένα all-around board γύρω στα 11′0″ × 32″ × 6″ — σταθερό, ευέλικτο και εύκολο στη μεταφορά. Βαρύτεροι rider ή paddler που θέλουν απόσταση πρέπει να επιλέξουν μεγαλύτερο μέγεθος.' },
      { q: 'Είναι ένα φουσκωτό SUP τόσο άκαμπτο όσο ένα σκληρό board;', a: 'Ένα σύγχρονο φουσκωτό drop-stitch στα 15–20 PSI πλησιάζει την ακαμψία ενός entry-level σκληρού board, με το πλεονέκτημα ότι διπλώνει σε ένα backpack.' },
    ],
    related: [
      { label: 'Δείτε τις πλατφόρμες SUP μας', href: '/el/products' },
      { label: 'Φουσκωτό vs σκληρό board', href: '/el/inflatable-vs-hardboard' },
      { label: 'OEM manufacturing', href: '/el/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Οδηγός κωπηλασίας για αρχάριους',
    intro: [
      'Όλα όσα χρειάζεστε για τις πρώτες σας συνεδρίες στο νερό: φούσκωμα, το πρώτο να σταθείτε όρθιοι, η βασική κίνηση κωπηλασίας και πώς να παραμένετε ασφαλείς όσο χτίζετε αυτοπεποίθηση.',
    ],
    sections: [
      {
        title: 'Φουσκώστε σύμφωνα με την προδιαγραφή, όχι σύμφωνα με την αίσθηση',
        body: 'Φουσκώστε μέχρι την ονομαστική πίεση (συνήθως 15 PSI) χρησιμοποιώντας το μανόμετρο της αντλίας σας. Ένα board στα 10 PSI αισθάνεται καλό στο γρασίδι, αλλά λυγίζει άσχημα στο νερό. Ελέγξτε την πίεση τις ζεστές μέρες — ο ήλιος θερμαίνει τον αέρα μέσα στο board και ανεβάζει την πίεση.',
      },
      {
        title: 'Πρώτα βήματα στο board',
        body: 'Ξεκινήστε από παραλία ή ρηχή είσοδο, γονατίστε πρώτα και μετά σταθείτε όρθιοι ένα πόδι τη φορά πάνω από τη μεσαία γραμμή. Κρατήστε τα πόδια στο πλάτος των ώμων, τα γόνατα μαλακά και κοιτάξτε τον ορίζοντα — το board ακολουθεί το βλέμμα σας.',
      },
      {
        title: 'Η βασική κίνηση κωπηλασίας',
        body: 'Απλώστε μπροστά με το paddle, βυθίστε ολόκληρη τη λεπίδα και τραβήξτε την παράλληλα στο board ενώ περιστρέφετε τον κορμό σας. Αλλάξτε πλευρά κάθε λίγες κινήσεις για να πάτε ευθεία· χρησιμοποιήστε μερικές κινήσεις σάρωσης σε μία πλευρά για να στρίψετε.',
      },
      {
        title: 'Εξασκηθείτε πρώτα στην πτώση',
        body: 'Το να πέσετε στο νερό είναι μέρος της μάθησης. Εξασκηθείτε στο ξαναανέβασμα σε ρηχά νερά: κολυμπήστε μέχρι τη μεσαία λαβή, σπρώξτε τα πόδια σας προς την επιφάνεια και τραβήξτε τον εαυτό σας πάνω στο board με μία κίνηση.',
      },
    ],
    faqs: [
      { q: 'Πόσος χρόνος χρειάζεται για να μάθω SUP;', a: 'Οι περισσότεροι άνθρωποι μπορούν να κάνουν κωπηλασία άνετα σε ήρεμα νερά μέσα στην πρώτη τους συνεδρία μίας ώρας. Η αυτοπεποίθηση στις στροφές, τον άνεμο και τις αποστάσεις χτίζεται σε λίγες συνεδρίες.' },
      { q: 'Χρειάζεται να είμαι σε φόρμα;', a: 'Όχι — το SUP είναι πολύ προσβάσιμο. Με τακτική κωπηλασία θα χτίσετε φυσικά ισορροπία, δύναμη κορμού και αντοχή.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Φουσκωτό vs σκληρό board',
    intro: [
      'Οι δύο οικογένειες κατασκευής κερδίζουν η καθεμία σε διαφορετικά σενάρια. Αυτή είναι η ειλικρινής σύγκριση για recreational paddler, συλλόγους και επιχειρήσεις ενοικίασης.',
    ],
    sections: [
      {
        title: 'Μεταφορσιμότητα και αποθήκευση',
        body: 'Τα φουσκωτά board ξεφουσκώνουν σε ένα backpack που χωράει σε πορτμπαγκάζ αυτοκινήτου, σε RV ή σε ντουλάπα διαμερίσματος — και είναι η προεπιλεγμένη επιλογή για ταξίδια. Τα σκληρά board χρειάζονται βάσεις οροφής, χώρο αποθήκευσης και πιο προσεκτικό χειρισμό.',
      },
      {
        title: 'Ακαμψία και απόδοση',
        body: 'Τα premium σκληρά board είναι πιο άκαμπτα και πιο ανταποκρινόμενα σε υψηλά επίπεδα απόδοσης. Σε recreational ταχύτητες, ένα καλά κατασκευασμένο φουσκωτό drop-stitch στα 15–20 PSI αποδίδει συγκρίσιμα για κλάσμα του κόστους αποθήκευσης.',
      },
      {
        title: 'Αντοχή',
        body: 'Τα φουσκωτά board PVC αντέχουν γρατζουνιές από προβλήτες και κρούσεις στην ακτή που θα ράγιζαν ένα σκληρό κέλυφος — βασικός λόγος που τα fleet ενοικίασης και τα θέρετρα επιλέγουν τα φουσκωτά για καθημερινή χρήση από επισκέπτες.',
      },
      {
        title: 'Συνολικό κόστος ιδιοκτησίας',
        body: 'Τα φουσκωτά board κοστίζουν λιγότερο σε αποστολή, αποθήκευση και συντήρηση, και αντέχουν πιο σκληρό χειρισμό. Για τους περισσότερους χρήστες και τα περισσότερα fleet, ένα φουσκωτό είναι η καλύτερη συνολική αξία.',
      },
    ],
    faqs: [
      { q: 'Ποιο είναι καλύτερο για αρχάριους;', a: 'Τα φουσκωτά board — σταθερά, επιεική, εύκολα στην αποθήκευση και αρκετά ανθεκτικά για τις γρατζουνιές που προκαλούν οι αρχάριοι.' },
      { q: 'Μπορεί ένα φουσκωτό SUP να είναι τόσο γρήγορο όσο ένα σκληρό board;', a: 'Σε recreational ταχύτητες η διαφορά είναι μικρή. Τα σκληρά board κερδίζουν ξεκάθαρα μόνο σε αγώνες και σενάρια υψηλής απόδοσης.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Συμβουλές ασφάλειας στο νερό',
    intro: [
      'Μια ασφαλής συνεδρία είναι μια απολαυστική συνεδρία. Αυτά τα βασικά ισχύουν εξίσου για κωπηλασία σε λίμνες, ποτάμια και παράκτια νερά.',
    ],
    sections: [
      {
        title: 'Ελέγξτε τον άνεμο και την πρόγνωση',
        body: 'Ο άνεμος προς τα ανοιχτά είναι η κλασική παγίδα του SUP: σας ωθεί μακριά από την ακτή πιο γρήγορα από ό,τι μπορείτε να κωπηλατήσετε για να γυρίσετε. Ελέγξτε την πρόγνωση και, όταν έχετε αμφιβολίες, μείνετε σε προστατευμένα νερά.',
      },
      {
        title: 'Φοράτε πάντα το leash',
        body: 'Ένα coiled leash κρατά το board σας κοντά αν πέσετε — το board είναι το μέσο επίπλευσής σας. Επιλέξτε leash που ταιριάζει στις συνθήκες σας: coiled για ήρεμα νερά, straight για surf.',
      },
      {
        title: 'PFD και προσωπική ασφάλεια',
        body: 'Φορέστε σωσίβιο όταν το απαιτούν οι συνθήκες ή όταν το ορίζουν οι κανονισμοί. Έχετε μαζί σας σφυρίχτρα, ενημερώστε κάποιον για τη διαδρομή σας και την ώρα επιστροφής σας, και σκεφτείτε τηλέφωνο σε αδιάβροχο θήκη.',
      },
      {
        title: 'Γνωρίστε τα όριά σας',
        body: 'Χτίστε εμπειρία σε ήρεμα νερά πριν αντιμετωπίσετε άνεμο ή ρεύμα. Σεβαστείτε το κρύο νερό — απορροφά γρήγορα δυνάμεις. Και μην κωπηλατείτε ποτέ μόνοι σε απομακρυσμένες ή ανοιχτές θαλάσσιες περιοχές χωρίς σχέδιο.',
      },
    ],
    faqs: [
      { q: 'Χρειάζομαι σωσίβιο σε SUP;', a: 'Οι απαιτήσεις διαφέρουν ανά χώρα και υδάτινη διαδρομή. Ακόμα κι όπου είναι προαιρετικό, το leash μαζί με σωσίβιο αποτελεί την υπεύθυνη ελάχιστη βάση, και τα παιδιά πρέπει πάντα να φορούν σωστά προσαρμοσμένο PFD.' },
      { q: 'Είναι ασφαλές να κάνω SUP σε λίμνη;', a: 'Ναι — οι ήρεμες λίμνες είναι ιδανικές για μάθηση. Ελέγξτε την κατεύθυνση του ανέμου, παραμείνετε ορατοί στην κίνηση σκαφών και αποφύγετε πολυσύχναστες διαδρομές σκαφών.' },
    ],
    related: [
      { label: 'Εξοπλισμός ασφάλειας στις πλατφόρμες μας', href: '/el/products' },
      { label: 'Έλεγχος ποιότητας στο εργοστάσιο', href: '/el/quality' },
      { label: 'Επιλέξτε το πρώτο σας board', href: '/el/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Πώς να επιλέξετε εργοστάσιο OEM για custom SUP',
    intro: [
      'Η αγορά φουσκωτών paddle boards με τη δική σας επωνυμία συνοψίζεται σε μία απόφαση: ποιο εργοστάσιο θα εμπιστευτείτε με την πρώτη σας παρτίδα. Έτσι αξιολογείτε έναν κατασκευαστή custom SUP πριν στείλετε PO.',
    ],
    sections: [
      {
        title: 'Ξεκινήστε με δοκιμαστική παραγγελία, όχι με συζήτηση για MOQ',
        body: 'Ένα εργοστάσιο που μιλά μόνο για ελάχιστες ποσότητες είναι σημάδι εμπορικού γραφείου, όχι πραγματικής μονάδας παραγωγής. Οι πραγματικοί κατασκευαστές προσφέρουν κλιμακωτά ελάχιστα — co-branding από 5–10 μονάδες, πιλοτικές παρτίδες από 20–50 μονάδες, τυπικός όγκος 90–100+ ανά ρολό 150 m και έργα πλήρους custom-mould σε επίπεδο όγκου. Παραγγείλτε πρώτα μια μικρή παρτίδα: δοκιμάζει την επικοινωνία, την πειθαρχία στις προδιαγραφές και την ποιότητα του δείγματος χωρίς να ρισκάρετε ολόκληρη την κυκλοφορία σας.',
      },
      {
        title: 'Ελέγξτε τι γίνεται πραγματικά in-house',
        body: 'Η παραγωγή drop-stitch SUP έχει τέσσερα βασικά στάδια: λάμιναση υλικών, συγκόλληση, εκτύπωση και συναρμολόγηση. Ένα πραγματικό εργοστάσιο τα εκτελεί όλα κάτω από μία στέγη και σας επιτρέπει να ελέγξετε τον χώρο παραγωγής. Αν ο πωλητής δεν μπορεί να σας δείξει μια γραμμή παραγωγής, μάλλον αγοράζετε μέσω μεσάζοντα χωρίς έλεγχο στην ποιότητα ή στον χρόνο παράδοσης.',
      },
      {
        title: 'Τα δείγματα πρέπει να ταιριάζουν με τη μαζική παραγωγή',
        body: 'Ένα δείγμα με φινίρισμα στο χέρι είναι εύκολο· η συνεπής μαζική παραγωγή είναι δύσκολη. Ρωτήστε πώς ελέγχει το εργοστάσιο την επαναληψιμότητα: αρχεία παρτίδων υλικών, παραμέτρους συγκόλλησης και μια λίστα ελέγχου QC που εφαρμόζεται σε κάθε board — όχι μόνο σε αυτό που εγκρίνετε.',
      },
      {
        title: 'Μάθετε το κόστος σας πριν την PO',
        body: 'Ζητήστε την πλήρη εικόνα κόστους γραπτώς: τιμή ανά μονάδα ανά ποσότητα, κόστη tooling ή καλουπιού αν θέλετε ένα νέο σχήμα, artwork και setup εκτύπωσης, καθώς και συσκευασία.',
      },
      {
        title: 'Ζητήστε επιθεώρηση από τρίτους',
        body: 'Τα αξιόλογα εργοστάσια OEM SUP δέχονται επιθεωρήσεις πριν την αποστολή — πολλές επωνυμίες κλείνουν επίσκεψη QC από τρίτους ανά container. Επιβεβαιώστε ότι το εργοστάσιο μπορεί να οργανώσει επιθεωρήσεις σε δείγματα και παρτίδες παραγωγής και ότι οι απορριφθείσες μονάδες (για παράδειγμα, board που χάνουν πάνω από 5% πίεσης) αποκλείονται από την παρτίδα.',
      },
      {
        title: 'Χρόνοι παράδοσης που τηρούνται',
        body: 'Για φουσκωτά SUP, περιμένετε δείγματα εντός 7–12 ημερών και παραγωγή παρτίδας εντός 25–35 ημερών μετά από επιβεβαιωμένη PO και προκαταβολή, συν χρόνο tooling αν παραγγείλετε νέο καλούπι. Ένα εργοστάσιο που δίνει σημαντικά συντομότερους χρόνους από όλους τους άλλους παραθέτει από φυλλάδιο, όχι από πρόγραμμα παραγωγής.',
      },
    ],
    faqs: [
      { q: 'Ποια είναι η ελάχιστη παραγγελία για custom SUP board;', a: 'Τα κλιμακωτά ελάχιστα είναι πρότυπο: 1–2 μονάδες για δείγματα, 5–10 μονάδες για co-branding, 20–50 μονάδες για πιλοτική παρτίδα και 90–100+ μονάδες ανά ρολό 150 m για τυπικό όγκο· τα έργα πλήρους custom-mould εκτελούνται σε επίπεδο όγκου.' },
      { q: 'Μπορώ να δω δείγμα πριν τη μαζική παραγωγή;', a: 'Ναι — τα δείγματα είναι έτοιμα εντός 7–12 ημερών. Τα περισσότερα εργοστάσια πιστώνουν το κόστος δείγματος και καλουπιού στην πρώτη σας παραγγελία παραγωγής μόλις επιβεβαιωθεί.' },
      { q: 'Πώς επαληθεύω ότι ένα εργοστάσιο SUP είναι πραγματικό;', a: 'Ζητήστε ζωντανή βιντεοπεριήγηση στον χώρο παραγωγής, ελέγξτε ότι υπάρχει λειτουργική διεύθυνση εργοστασίου στο Qingdao ή σε άλλο κόμβο κατασκευής και ζητήστε τεκμηρίωση προηγούμενων εξαγωγικών παραγγελιών. Οι δοκιμαστικές παραγγελίες είναι η τελική απόδειξη.' },
      { q: 'Τι πρέπει να περιλαμβάνει η προσφορά ενός εργοστασίου SUP;', a: 'Τιμή ανά board, κόστη tooling ή καλουπιού, setup artwork, συσκευασία, όρους QC και επιθεώρησης, καθώς και όρους πληρωμής.' },
    ],
    related: [
      { label: 'Η κατασκευή μας OEM / ODM', href: '/el/oem-manufacturing' },
      { label: 'Διαδικασία ανάπτυξης προϊόντος SUP', href: '/el/product-development' },
      { label: 'Ικανότητα και μονάδα εργοστασίου', href: '/el/factory' },
      { label: 'Πώς ελέγχουμε την ποιότητα — 7 πύλες επιθεώρησης', href: '/el/quality' },
      { label: 'Οδηγός MOQ & ευέλικτης επωνυμίας (PDF)', href: '/el/oem-moq-guide' },
      { label: 'Επαληθεύστε μας: εμπιστοσύνη & διασφαλίσεις εργοστασίου', href: '/el/oem-trust-assurance' },
      { label: 'Ξεκινήστε ένα custom SUP έργο', href: '/el/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private Label SUP: τι παίρνετε πραγματικά από ένα εργοστάσιο',
    intro: [
      'Το private label είναι ο πιο γρήγορος τρόπος να λανσάρετε μια επωνυμία SUP: το λογότυπό σας σε μια αποδεδειγμένη πλατφόρμα, χωρίς το κόστος και τον κίνδυνο του να σχεδιάσετε ένα board από την αρχή. Αυτό περιλαμβάνει πραγματικά η συνεργασία με έναν κατασκευαστή custom SUP.',
    ],
    sections: [
      {
        title: 'Το private label σημαίνει αποδεδειγμένες πλατφόρμες',
        body: 'Ξεκινάτε από πλατφόρμες που το εργοστάσιο ήδη κατασκευάζει και δοκιμάζει — all-around, touring, yoga, race και άλλες. Το εργοστάσιο προσαρμόζει το branding, τα graphics και το trim, κρατώντας χαμηλό το κόστος και σύντομο τον χρόνο παράδοσης. Τα ελάχιστα είναι κλιμακωτά: co-branding από 5–10 μονάδες, πιλοτικές παρτίδες από 20–50 μονάδες και 90–100+ μονάδες ανά ρολό 150 m για τυπικό όγκο private label.',
      },
      {
        title: 'Το branding δεν περιορίζεται στο λογότυπο',
        body: 'Το private label καλύπτει την εκτύπωση του λογοτύπου σας (digital ή screen), προσαρμοσμένα χρωματικά σχήματα, pad πρόσφυσης EVA κομμένα σε σχήμα με το λογότυπό σας, branding αξεσουάρ (paddle, αντλία, leash), σχεδιασμό κουτιού λιανικής αλλά και point-of-sale displays. Στείλτε το artwork σας και το εργοστάσιο παράγει μια οπτική απόδειξη πριν την παραγωγή.',
      },
      {
        title: 'Τι αναλαμβάνει το εργοστάσιο για εσάς',
        body: 'Ένα εργοστάσιο SUP πλήρους εξυπηρέτησης διαχειρίζεται το setup artwork, την προμήθεια υλικών, την παραγωγή δειγμάτων, μια λίστα ελέγχου συναρμολόγησης QC 100 σημείων, δοκιμές πίεσης και την εξαγωγική τεκμηρίωση (τιμολόγιο, packing list, πιστοποιητικό προέλευσης). Εσείς ελέγχετε τις αποδείξεις και εγκρίνετε το δείγμα — το εργοστάσιο εκτελεί όλα τα υπόλοιπα.',
      },
      {
        title: 'Τι κατέχετε εσείς: επωνυμία, αγορά, πελάτης',
        body: 'Σε μια συμφωνία private label το εργοστάσιο κατασκευάζει τα board και εσείς κατέχετε την επωνυμία. Οι αξιόλογοι κατασκευαστές δεν πωλούν λιανικά δικά τους board στην αγορά σας ούτε πωλούν το custom σχέδιό σας σε τρίτους. Ρωτήστε για αποκλειστικότητα αγοράς στην προσφορά σας.',
      },
      {
        title: 'Κόστη: δείγμα, καλούπι, setup artwork',
        body: 'Περιμένετε τρεις τύπους χρεώσεων: τέλη δείγματος (παρασκευή σε 7–12 ημέρες), κόστη tooling όταν απαιτείται νέο καλούπι (ελάχιστο επιπέδου όγκου) και setup artwork για την εκτύπωση. Τα περισσότερα εργοστάσια πιστώνουν το κόστος δείγματος και καλουπιού στην πρώτη σας παραγγελία παραγωγής.',
      },
      {
        title: 'Από την PO έως την ολοκληρωμένη παρτίδα',
        body: 'Μια τυπική πορεία private label: προκαταβολή 30% ξεκινά την παραγωγή, η παραγωγή παρτίδας ολοκληρώνεται εντός 25–35 ημερών μετά από επιβεβαιωμένη PO και προκαταβολή, και το υπόλοιπο εξοφλείται έναντι της εγκεκριμένης παρτίδας. Προϋπολογίστε ολόκληρη την πορεία στην πρώτη σας παραγγελία.',
      },
    ],
    faqs: [
      { q: 'Ποια είναι η ελάχιστη παραγγελία για private label SUP board;', a: 'Co-branding από 5–10 μονάδες, πιλοτικές παρτίδες από 20–50 μονάδες και τυπικός όγκος private label από 90–100+ μονάδες ανά ρολό 150 m· τα έργα πλήρους custom-mould εκτελούνται σε επίπεδο όγκου.' },
      { q: 'Μπορώ να στείλω τα δικά μου λογότυπο και artwork;', a: 'Ναι — στείλτε το λογότυπο και το artwork σας· το εργοστάσιο παράγει μια οπτική απόδειξη πριν την παραγωγή, ώστε να εγκρίνετε χρώματα, τοποθέτηση και φινίρισμα.' },
      { q: 'Είναι το custom SUP σχέδιό μου αποκλειστικό για την επωνυμία μου;', a: 'Ναι, με τους τυπικούς όρους private label. Ζητήστε ρήτρα αποκλειστικότητας στη συμφωνία αγοράς σας· εργοστάσια όπως το δικό μας δεν μεταπωλούν το επώνυμο σχέδιό σας.' },
      { q: 'Πόσος χρόνος παίρνει μια παραγγελία private label SUP;', a: 'Τα δείγματα αποστέλλονται εντός 7–12 ημερών· η παραγωγή παρτίδας ολοκληρώνεται εντός 25–35 ημερών μετά από επιβεβαιωμένη PO και προκαταβολή. Προϋπολογίστε 8–12 εβδομάδες για την πρώτη πλήρη πορεία.' },
    ],
    related: [
      { label: 'Λύσεις private label SUP', href: '/el/solutions/private-label-sup' },
      { label: 'Δείτε τις αποδεδειγμένες πλατφόρμες', href: '/el/products/all-around' },
      { label: 'OEM / ODM manufacturing', href: '/el/oem-manufacturing' },
      { label: 'Ξεκινήστε ένα custom SUP έργο', href: '/el/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Αγορά SUP fleet για ενοικίαση, θέρετρα & συλλόγους',
    intro: [
      'Οι αγοραστές fleet χρειάζονται διαφορετικές απαντήσεις από τους τελικούς χρήστες: αντοχή ανά συνεδρία, τυποποιημένα ανταλλακτικά, ποσότητες επιπέδου όγκου και έναν προμηθευτή που παραδίδει σεζόν μετά τη σεζόν. Αυτό πρέπει να σχεδιάσετε πριν παραγγείλετε το πρώτο σας fleet.',
    ],
    sections: [
      {
        title: 'Τυποποιήστε σε μία ή δύο προδιαγραφές',
        body: 'Οι λειτουργίες fleet βασίζονται στην τυποποίηση: ένα μέγεθος board (συνήθως 10′6″–11′0″ × 32″) για τους περισσότερους επισκέπτες, ένα ανθεκτικό πακέτο, ένα kit ανταλλακτικών. Αυτό απλοποιεί τις επισκευές, την εκπαίδευση του προσωπικού, την αποθήκευση και τις επαναπαραγγελίες. Αντισταθείτε στον πειρασμό να αγοράσετε δέκα διαφορετικά μοντέλα.',
      },
      {
        title: 'Τα board heavy-duty είναι διαφορετικό προϊόν',
        body: 'Ένα board ενοικίασης αντέχει δεκάδες συνεδρίες ανά σεζόν. Ορίστε πιο παχιά στρώματα PVC, ενισχυμένα rail band και αξεσουάρ βαρύτερης χρήσης σε σύγκριση με τα board λιανικής. Ρωτήστε το εργοστάσιο πώς διαφέρει η προδιαγραφή fleet από την καταναλωτική έκδοση — τα πραγματικά εργοστάσια έχουν και τις δύο.',
      },
      {
        title: 'Κλιμακώστε τις ποσότητες στη ζήτηση',
        body: 'Υπολογίστε το μέγεθος του fleet σας με βάση την καθημερινή περιστροφή και τη διάρκεια της σεζόν: 20–30 board εξυπηρετούν έναν μικρό πάγκο ενοικίασης, 100+ ένα πολυσύχναστο θέρετρο ή σύλλογο. Ζητήστε από το εργοστάσιο καθοδήγηση για τις ποσότητες προσαρμοσμένη στο πρότυπο της ζήτησής σας.',
      },
      {
        title: 'Αγοράστε ανταλλακτικά μαζί με το fleet',
        body: 'Παραγγείλτε ανταλλακτικές βαλβίδες, kit επισκευής, αντλίες, leash και paddle στην ίδια PO — κοστίζουν λίγα ανά μονάδα τώρα και είναι επώδυνο να βρεθούν μέσα στη σεζόν. Ζητήστε από το εργοστάσιο προτεινόμενη αναλογία ανταλλακτικών (συνήθως 5–10% του μεγέθους του fleet για αναλώσιμα).',
      },
      {
        title: 'Παραγγείλτε πριν τη σεζόν, όχι μέσα της',
        body: 'Η παραγωγή διαρκεί 25–35 ημέρες μετά από επιβεβαιωμένη PO και προκαταβολή. Για να έχετε board στην παραλία μέχρι την άνοιξη, επιβεβαιώστε τις παραγγελίες στα τέλη του φθινοπώρου, ώστε η παραγωγή να ολοκληρωθεί πριν τη σεζόν.',
      },
      {
        title: 'Βάλτε επωνυμία στο fleet για αξία μεταπώλησης',
        body: 'Τα board ενός fleet μπορούν να φέρουν το λογότυπό σας, ένα σύστημα αρίθμησης ενοικίασης και χρωματική κωδικοποίηση ανά μέγεθος. Τα λογότυπα screen-printed σε πορείες 200+ μονάδων είναι αποδοτικά ως προς το κόστος, και ένα επώνυμο fleet λειτουργεί και ως marketing στο νερό.',
      },
    ],
    faqs: [
      { q: 'Ποιο είναι το καλύτερο SUP για ένα fleet ενοικίασης;', a: 'Ένα all-around board 10′6″–11′0″ × 32″ με ενισχυμένη κατασκευή είναι το πρότυπο του κλάδου — σταθερό για αρχάριους, ανθεκτικό για καθημερινή χρήση και εύκολο στη συντήρηση.' },
      { q: 'Πόσα board χρειάζεται μια επιχείρηση ενοικίασης;', a: 'Σχεδιάστε 20–30 board για έναν μικρό πάγκο, με κλιμάκωση ανάλογα με την περιστροφή: 100+ μονάδες για πολυσύχναστα θέρετρα και συλλόγους. Τα ανταλλακτικά πρέπει να αποτελούν 5–10% του μεγέθους του fleet.' },
      { q: 'Μπορούν τα board ενός fleet να φέρουν το λογότυπό μας;', a: 'Ναι — λογότυπα screen-printed, αρίθμηση ενοικίασης και χρωματικά κωδικοποιημένα deck είναι συνηθισμένες προσαρμογές, ιδιαίτερα αποδοτικές ως προς το κόστος από 200 μονάδες και άνω.' },
      { q: 'Πόσος χρόνος παίρνει μια παραγγελία fleet;', a: 'Δείγματα εντός 7–12 ημερών, παραγωγή εντός 25–35 ημερών μετά από επιβεβαιωμένη PO και προκαταβολή — οπότε τοποθετήστε τις παραγγελίες fleet εγκαίρως πριν ξεκινήσει η σεζόν σας.' },
    ],
    related: [
      { label: 'Λύσεις για θέρετρα και συλλόγους', href: '/el/solutions/resort-sup' },
      { label: 'Μελέτη περίπτωσης rental fleet', href: '/el/projects/rental-fleet-multi-site' },
      { label: 'Πλατφόρμες κατάλληλες για fleet', href: '/el/products/all-around' },
      { label: 'Μιλήστε με έναν ειδικό έργου', href: '/el/contact' },
    ],
  },
]

export const GUIDES_HR: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Kako odabrati svoj SUP',
    intro: [
      'Odabir vaše prve nadvodene SUP daske svodi se na veličinu daske, širinu, konstrukciju i ono što dolazi u paketu. Ovo je ono što je bitno — jednostavnim jezikom.',
    ],
    sections: [
      {
        title: 'Duljina i volumen',
        body: 'Duže daske (11–12 ft) klize dalje po potezu i bolje drže pravac — idealne su za touring i veslanje na velike udaljenosti. Kraće daske se lakše okreću. Za većinu vozača all-around daska od 10′6″–11′0″ zlatna je sredina.',
      },
      {
        title: 'Širina i stabilnost',
        body: 'Ništa ne utječe na stabilnost koliko širina. Paluba od 32 inča oprašta pogreške početnicima i dovoljno je stabilna za jogu; daske od 30 inča odgovaraju lakšim ili iskusnijim veslačima koji žele brzinu i pokretljivost.',
      },
      {
        title: 'Kvaliteta konstrukcije',
        body: 'Tražite drop-stitch PVC jezgru military-grade klase s nominalnim tlakom od najmanje 15 PSI, dvoslojnu PVC laminaciju i ojačane rubne trake. One određuju koliko će daska biti kruta i koliko će dugo izdržati svakodnevnu uporabu.',
      },
      {
        title: 'Što bi trebalo biti u paketu',
        body: 'Potpuni paket štedi novac i gnjavažu: daska, podesivo veslo od 3 dijela, dual-action pumpa s manometrom, spiralno sigurnosno uže, peraja, ruksak za putovanje i komplet za popravak.',
      },
    ],
    faqs: [
      { q: 'Koja veličina SUP daske mi treba?', a: 'Većina početnika odabire all-around dasku oko 11′0″ × 32″ × 6″ — stabilnu, svestranu i laku za prijevoz. Teži vozači ili veslači koji žele veslati na duge udaljenosti trebali bi odabrati veću dasku.' },
      { q: 'Je li nadvodeni SUP krut kao tvrda daska?', a: 'Moderna drop-stitch nadvodena daska na 15–20 PSI po krutosti je blizu osnovne tvrde daske, uz prednost da se spakuje u ruksak.' },
    ],
    related: [
      { label: 'Pregledajte naše SUP platforme', href: '/hr/products' },
      { label: 'Nadvodena vs tvrda daska', href: '/hr/inflatable-vs-hardboard' },
      { label: 'OEM proizvodnja', href: '/hr/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Vodič za početnike u veslanju',
    intro: [
      'Sve što vam treba za prve sesije na vodi: napuhivanje, prvo ustajanje, osnovni potez i kako ostati sigurni dok stječete samopouzdanje.',
    ],
    sections: [
      {
        title: 'Napuhajte prema specifikaciji, ne prema osjećaju',
        body: 'Napuhajte do nominalnog tlaka (obično 15 PSI) pomoću manometra na pumpi. Daska na 10 PSI na travi djeluje u redu, ali se na vodi loše savija. Toplim danima provjerite tlak — sunce zagrijava zrak u dasci i podiže tlak.',
      },
      {
        title: 'Prvi koraci na dasci',
        body: 'Krenite s plaže ili iz plitkog ulaza, prvo kleknite, a zatim se podignite stopalo po stopalo preko središnje linije. Držite stopala u širini ramena, koljena opuštena i gledajte u obzor — daska slijedi vaš pogled.',
      },
      {
        title: 'Osnovni potez',
        body: 'Ispružite veslo prema naprijed, potpuno uronite lopaticu i povlačite je uz dasku uz rotaciju trupa. Mijenjajte strane svakih nekoliko poteza kako biste išli ravno; za okret upotrijebite nekoliko pometnih poteza na jednoj strani.',
      },
      {
        title: 'Prvo vježbajte pad',
        body: 'Pad u vodu dio je učenja. Vježbajte ponovni uspon u plitkoj vodi: doplivajte do središnje ručke, izbacite noge na površinu i jednim pokretom povucite se na dasku.',
      },
    ],
    faqs: [
      { q: 'Koliko vremena treba da se nauči SUP?', a: 'Većina ljudi može ugodno veslati na mirnoj vodi već u svojoj prvoj sesiji od sat vremena. Samopouzdanje u okretima, vjetru i na udaljenosti gradi se kroz nekoliko sesija.' },
      { q: 'Moram li biti u formi?', a: 'Ne — SUP je vrlo pristupačan. Redovitim veslanjem prirodno ćete razviti ravnotežu, snagu trupa i izdržljivost.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Nadvodena vs tvrda daska',
    intro: [
      'Obje obitelji konstrukcije pobjeđuju u različitim scenarijima. Ovo je iskrena usporedba za rekreativne veslače, klubove i iznajmljivače.',
    ],
    sections: [
      {
        title: 'Prenosivost i skladištenje',
        body: 'Nadvodene daske nakon ispuštanja zraka postaju ruksak koji stane u prtljažnik automobila, kamp-kućicu ili ormar u stanu — i standardni su izbor za putovanja. Tvrde daske zahtijevaju nosače na krovu, prostor za skladištenje i pažljivije rukovanje.',
      },
      {
        title: 'Krutost i performanse',
        body: 'Premium tvrde daske su krutije i odzivnije na razinama visokih performansi. Pri rekreativnim brzinama dobro izrađena drop-stitch nadvodena daska na 15–20 PSI postiže usporedive rezultate uz djelić troška skladištenja.',
      },
      {
        title: 'Trajnost',
        body: 'Nadvodene PVC daske podnose ogrebotine od pontona i udarce na obali koji bi razbili tvrdu ljusku — ključni razlog zašto iznajmljivačke flote i odmarališta odabiru nadvodene daske za svakodnevnu uporabu gostiju.',
      },
      {
        title: 'Ukupni trošak vlasništva',
        body: 'Nadvodene daske su jeftinije za otpremu, skladištenje i održavanje te podnose grublje rukovanje. Za većinu korisnika i većinu flota nadvodena daska bolja je sveukupna vrijednost.',
      },
    ],
    faqs: [
      { q: 'Što je bolje za početnike?', a: 'Nadvodene daske — stabilne su, opraštaju pogreške, lako se spremaju i dovoljno su trajne za ogrebotine koje stvaraju početnici.' },
      { q: 'Može li nadvodeni SUP biti jednako brz kao tvrda daska?', a: 'Pri rekreativnim brzinama razlika je mala. Tvrde daske jasno pobjeđuju samo u utrkama i scenarijima visokih performansi.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Savjeti za sigurnost na vodi',
    intro: [
      'Sigurna sesija je zabavna sesija. Ove osnove vrijede jednako za veslanje jezerima, rijekama i uz obalu.',
    ],
    sections: [
      {
        title: 'Provjerite vjetar i prognozu',
        body: 'Vjetar prema pučini klasična je SUP zamka: odnosi vas od obale brže nego što možete izveslati natrag. Provjerite prognozu i, kad ste u dvojbi, ostanite u zaklonjenim vodama.',
      },
      {
        title: 'Uvijek nosite sigurnosno uže',
        body: 'Spiralno sigurnosno uže drži dasku u dosegu ako padnete — daska je vaše sredstvo za plutanje. Odaberite uže prema uvjetima: spiralno za mirnu vodu, ravno za surf.',
      },
      {
        title: 'PFD i osobna sigurnost',
        body: 'Nosite spasilački prsluk kada to opravdavaju uvjeti ili kada to zahtijevaju propisi. Ponesite zviždaljku, recite nekome svoju rutu i vrijeme povratka, a razmislite i o telefonu u vodonepropusnoj torbici.',
      },
      {
        title: 'Poznajte svoje granice',
        body: 'Iskustvo gradite na mirnoj vodi prije vjetra ili struje. Poštujte hladnu vodu — brzo iscrpljuje snagu. I nikada ne veslajte sami u udaljenim ili otvorenim vodenim područjima bez plana.',
      },
    ],
    faqs: [
      { q: 'Trebam li prsluk za spašavanje na SUP-u?', a: 'Zahtjevi se razlikuju po državama i vodenim putevima. Čak i tamo gdje je neobavezno, sigurnosno uže plus spasilački prsluk odgovorna je osnova, a djeca bi uvijek trebala nositi pravilno postavljen PFD.' },
      { q: 'Je li sigurno veslati SUP na jezeru?', a: 'Da — mirna jezera su idealna za učenje. Provjerite smjer vjetra, ostanite vidljivi plovnom prometu i izbjegavajte prometne plovne putove.' },
    ],
    related: [
      { label: 'Sigurnosna oprema na našim platformama', href: '/hr/products' },
      { label: 'Kontrola kvalitete u tvornici', href: '/hr/quality' },
      { label: 'Odaberite svoju prvu dasku', href: '/hr/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Kako odabrati OEM tvornicu za prilagođene SUP daske',
    intro: [
      'Kupnja nadvodenih dasaka za veslanje pod vlastitim brendom svodi se na jednu odluku: kojoj tvornici ćete povjeriti svoju prvu seriju. Ovako procijenite proizvođača prilagođenih SUP dasaka prije nego što pošaljete PO.',
    ],
    sections: [
      {
        title: 'Počnite s probnom narudžbom, ne s raspravom o MOQ-u',
        body: 'Tvornica koja govori samo o minimalnim količinama znak je trgovačkog ureda, a ne proizvodnog pogona. Pravi proizvođači nude stupnjevite minimume — co-branding serije od 5–10 komada, pilot serije od 20–50 komada, standardne serije od 90–100+ komada po roli od 150 m te projekti s potpuno prilagođenim kalupom u količinskoj razini. Prvo naručite malu seriju: ona testira komunikaciju, disciplinu specifikacija i kvalitetu uzorka bez da riskirate cijelo lansiranje.',
      },
      {
        title: 'Provjerite što se stvarno radi u vlastitom pogonu',
        body: 'Proizvodnja drop-stitch SUP dasaka ima četiri ključne faze: laminacija materijala, zavarivanje, tisak i montaža. Prava tvornica obavlja sve pod jednim krovom i dopušta vam reviziju proizvodnog pogona. Ako vam prodajnik ne može pokazati proizvodnu liniju, vjerojatno kupujete preko posrednika bez kontrole nad kvalitetom ili rokom isporuke.',
      },
      {
        title: 'Uzorci moraju odgovarati serijskoj proizvodnji',
        body: 'Uzorak završen ručno lako je napraviti; dosljedna serijska proizvodnja teška je. Pitajte kako tvornica kontrolira ponovljivost: zapisi serija materijala, parametri zavarivanja i QC checklist koji se provodi na svakoj dasci — ne samo na onoj koju odobravate.',
      },
      {
        title: 'Upoznajte svoje troškove prije PO-a',
        body: 'Zatražite potpunu sliku troškova pisano: jedinična cijena po količini, troškovi alata ili kalupa ako želite novi oblik, grafika i priprema tiska te pakiranje.',
      },
      {
        title: 'Zatražite inspekciju treće strane',
        body: 'Ugledne OEM SUP tvornice rado primaju inspekcije prije otpreme — mnogi brendovi rezerviraju QC posjet treće strane za svaki kontejner. Potvrdite da tvornica može organizirati inspekcije uzoraka i proizvodnih serija te da se odbijene jedinice (na primjer, daske koje izgube više od 5% tlaka) isključuju iz serije.',
      },
      {
        title: 'Rokovi isporuke koji se drže',
        body: 'Za nadvodene SUP daske očekujte uzorke u roku od 7–12 dana i proizvodnju serije u roku od 25–35 dana nakon potvrđenog PO-a i akontacije, plus vrijeme izrade alata kada naručujete novi kalup. Tvornica koja navodi dramatično kraće rokove od svih ostalih citira iz brošure, a ne prema proizvodnom rasporedu.',
      },
    ],
    faqs: [
      { q: 'Koja je minimalna narudžba za prilagođene SUP daske?', a: 'Stupnjeviti minimumi su standard: 1–2 komada za uzorke, 5–10 komada za co-branding, 20–50 komada za pilot seriju i 90–100+ komada po roli od 150 m za standardnu količinu; projekti s potpuno prilagođenim kalupom izvode se u količinskoj razini.' },
      { q: 'Mogu li vidjeti uzorak prije serijske proizvodnje?', a: 'Da — uzorci su spremni u roku od 7–12 dana. Većina tvornica uračunava troškove uzorka i kalupa u vašu prvu proizvodnu narudžbu nakon što bude potvrđena.' },
      { q: 'Kako provjerim je li SUP tvornica stvarna?', a: 'Zatražite video obilazak proizvodnog pogona uživo, provjerite aktivnu adresu pogona u Qingdaou ili drugom proizvodnom središtu i zatražite dokumentaciju o ranijim izvoznim narudžbama. Probne narudžbe konačan su dokaz.' },
      { q: 'Što bi ponuda SUP tvornice trebala uključivati?', a: 'Jedinična cijena po dasci, troškovi alata ili kalupa, priprema grafike, pakiranje, QC i uvjeti inspekcije te uvjeti plaćanja.' },
    ],
    related: [
      { label: 'Naša OEM / ODM proizvodnja', href: '/hr/oem-manufacturing' },
      { label: 'Proces razvoja SUP proizvoda', href: '/hr/product-development' },
      { label: 'Kapacitet i pogon tvornice', href: '/hr/factory' },
      { label: 'Kako kontroliramo kvalitetu — 7 točaka inspekcije', href: '/hr/quality' },
      { label: 'Vodič za MOQ i fleksibilno brendiranje (PDF)', href: '/hr/oem-moq-guide' },
      { label: 'Provjerite nas: povjerenje i jamstva tvornice', href: '/hr/oem-trust-assurance' },
      { label: 'Započnite prilagođeni SUP projekt', href: '/hr/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private label SUP: što stvarno dobivate od tvornice',
    intro: [
      'Private label najbrži je put do lansiranja SUP brenda: vaš logotip na provjerenoj platformi, bez troška i rizika dizajniranja daske od nule. Ovo sve uključuje suradnja s proizvođačem prilagođenih SUP dasaka.',
    ],
    sections: [
      {
        title: 'Private label znači provjerene platforme',
        body: 'Polazite od platformi koje tvornica već izrađuje i testira — all-around, touring, joga, utrke i drugo. Tvornica prilagođava brendiranje, grafiku i završnu obradu, što troškove drži niskima, a rokove isporuke kratkim. Minimumi su stupnjeviti: co-branding od 5–10 komada, pilot serije od 20–50 komada i 90–100+ komada po roli od 150 m za standardni private label volumen.',
      },
      {
        title: 'Brendiranje ne staje kod logotipa',
        body: 'Private label obuhvaća tisak vašeg logotipa (digitalni ili sitotisak), prilagođene sheme boja, EVA podloge protiv klizanja izrezane po obliku s vašim logotipom, brendiranje dodataka (veslo, pumpa, sigurnosno uže), dizajn maloprodajne kutije pa čak i point-of-sale displeje. Pošaljite svoju grafiku i tvornica će prije proizvodnje izraditi vizualni prikaz.',
      },
      {
        title: 'Što tvornica obavlja za vas',
        body: 'Potpuno uslužna SUP tvornica vodi pripremu grafike, nabavu materijala, proizvodnju uzoraka, QC checklist montaže sa 100 točaka, ispitivanje tlaka i izvoznu dokumentaciju (račun, packing list, certifikat o podrijetlu). Vi pregledavate prikaze i odobravate uzorak — tvornica vodi sve ostalo.',
      },
      {
        title: 'Ono što je vaše: brend, tržište, kupac',
        body: 'U private label aranžmanu tvornica izrađuje daske, a vi ste vlasnik brenda. Ugledni proizvođači ne prodaju vlastite daske u maloprodaji na vašem tržištu niti prodaju vaš prilagođeni dizajn drugima. Pitajte o ekskluzivnosti tržišta u svojoj ponudi.',
      },
      {
        title: 'Troškovi: uzorak, kalup, priprema grafike',
        body: 'Očekujte tri vrste naknada: troškovi uzoraka (izrada u 7–12 dana), troškovi alata kada je potreban novi kalup (minimum količinske razine) i priprema grafike za tisak. Većina tvornica uračunava troškove uzorka i kalupa u vašu prvu proizvodnu narudžbu.',
      },
      {
        title: 'Od PO-a do gotove serije',
        body: 'Tipična private label serija: akontacija od 30% pokreće proizvodnju, proizvodnja serije završava u roku od 25–35 dana nakon potvrđenog PO-a i akontacije, a ostatak se podmiruje prema odobrenoj seriji. U prvoj narudžbi predvidite proračun za cijelu seriju.',
      },
    ],
    faqs: [
      { q: 'Koja je minimalna narudžba za private label SUP daske?', a: 'Co-branding serije od 5–10 komada, pilot serije od 20–50 komada i standardni private label volumen od 90–100+ komada po roli od 150 m; projekti s potpuno prilagođenim kalupom izvode se u količinskoj razini.' },
      { q: 'Mogu li poslati vlastiti logotip i grafiku?', a: 'Da — pošaljite svoj logotip i grafiku; tvornica prije proizvodnje izrađuje vizualni prikaz kako biste odobrili boje, raspored i završnu obradu.' },
      { q: 'Je li moj prilagođeni SUP dizajn ekskluzivan za moj brend?', a: 'Da, uz standardne private label uvjete. Zatražite klauzulu o ekskluzivnosti u svom ugovoru o kupnji; tvornice poput naše ne preprodaju vaš brendirani dizajn.' },
      { q: 'Koliko traje private label SUP narudžba?', a: 'Uzorci se otpremaju u roku od 7–12 dana; proizvodnja serije završava u roku od 25–35 dana nakon potvrđenog PO-a i akontacije. Za prvu kompletnu seriju predvidite 8–12 tjedana.' },
    ],
    related: [
      { label: 'Private label SUP rješenja', href: '/hr/solutions/private-label-sup' },
      { label: 'Pregledajte provjerene platforme', href: '/hr/products/all-around' },
      { label: 'OEM / ODM proizvodnja', href: '/hr/oem-manufacturing' },
      { label: 'Započnite prilagođeni SUP projekt', href: '/hr/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Kupnja SUP flota za iznajmljivanje, odmarališta i klubove',
    intro: [
      'Kupci flota trebaju drugačije odgovore od krajnjih korisnika: trajnost po sesiji, standardizirane rezervne dijelove, količine na razini volumena i dobavljača koji isporučuje sezonu za sezonom. Ovo isplanirajte prije narudžbe prve flote.',
    ],
    sections: [
      {
        title: 'Standardizirajte na jednu ili dvije specifikacije',
        body: 'Flotno poslovanje počiva na standardizaciji: jedna veličina daske (obično 10′6″–11′0″ × 32″) za većinu gostiju, jedan izdržljiv paket, jedan komplet rezervnih dijelova. To pojednostavljuje popravke, obuku osoblja, skladištenje i ponovne narudžbe. Oduprite se iskušenju da kupite deset različitih modela.',
      },
      {
        title: 'Daske za intenzivnu uporabu drugačiji su proizvod',
        body: 'Daska za najam podnosi desetke sesija po sezoni. Odredite deblje PVC slojeve, ojačane rubne trake i dodatke za težu uporabu u usporedbi s maloprodajnim daskama. Pitajte tvornicu kako se flotna specifikacija razlikuje od verzije za potrošače — pravi pogoni imaju obje.',
      },
      {
        title: 'Uskladite količine s potražnjom',
        body: 'Izračunajte veličinu flote prema dnevnoj rotaciji i duljini sezone: 20–30 daski opslužuje mali štand, 100+ prometno odmaralište ili klub. Zatražite od tvornice smjernice o količinama prilagođene vašem obrascu potražnje.',
      },
      {
        title: 'Kupite rezervne dijelove uz flotu',
        body: 'Naručite rezervne ventile, komplete za popravak, pumpe, sigurnosna užeta i vesla u istom PO-u — sada malo koštaju po komadu, a usred sezone ih je muka nabaviti. Zatražite od tvornice preporučeni omjer rezervnih dijelova (obično 5–10% veličine flote za potrošni materijal).',
      },
      {
        title: 'Naručite prije sezone, ne usred nje',
        body: 'Proizvodnja traje 25–35 dana nakon potvrđenog PO-a i akontacije. Da biste do proljeća imali daske na plaži, potvrdite narudžbe u kasnu jesen kako bi proizvodnja stigla prije sezone.',
      },
      {
        title: 'Ozbrendirajte flotu za vrijednost pri preprodaji',
        body: 'Daske flote mogu nositi vaš logotip, sustav numeriranja za najam i označavanje bojama po veličini. Logotipi u sitotisku na serijama od 200+ komada isplativi su, a ozbrendirana flota ujedno služi i kao marketing na vodi.',
      },
    ],
    faqs: [
      { q: 'Koji je najbolji SUP za flotu za najam?', a: 'All-around daska od 10′6″–11′0″ × 32″ s ojačanom konstrukcijom standard je industrije — stabilna za početnike, trajna za svakodnevnu uporabu i laka za održavanje.' },
      { q: 'Koliko daski treba operacija najma?', a: 'Planirajte 20–30 daski za mali štand, uz povećanje prema rotaciji: 100+ komada za prometna odmarališta i klubove. Rezervni dijelovi trebali bi činiti 5–10% veličine flote.' },
      { q: 'Mogu li daske flote nositi naš logotip?', a: 'Da — logotipi u sitotisku, numeriranje za najam i palube označene bojama po veličini standardne su prilagodbe, posebno isplative od 200 komada.' },
      { q: 'Koliko traje narudžba flote?', a: 'Uzorci u roku od 7–12 dana, proizvodnja u roku od 25–35 dana nakon potvrđenog PO-a i akontacije — zato flotne narudžbe podnesite dovoljno rano prije početka sezone.' },
    ],
    related: [
      { label: 'Rješenja za odmarališta i klubove', href: '/hr/solutions/resort-sup' },
      { label: 'Studija slučaja flote za najam', href: '/hr/projects/rental-fleet-multi-site' },
      { label: 'Platforme pogodne za flote', href: '/hr/products/all-around' },
      { label: 'Razgovarajte sa specijalistom za projekte', href: '/hr/contact' },
    ],
  },
]

export const GUIDES_SK: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Ako si vybrať svoj SUP',
    intro: [
      'Výber vašej prvej nafukovacej SUP dosky sa nakoniec redukuje na veľkosť dosky, šírku, konštrukciu a obsah balenia. Tu je to, na čom záleží — v jednoduchom jazyku.',
    ],
    sections: [
      {
        title: 'Dĺžka a objem',
        body: 'Dlhšie dosky (11–12 ft) sa po jednom pádle kĺžu ďalej a lepšie držia smer — ideálne na touring a pádlovanie na dlhé vzdialenosti. Kratšie dosky sa ľahšie otáčajú. Pre väčšinu jazdcov je all-around doska 10′6″–11′0″ zlatou strednou cestou.',
      },
      {
        title: 'Šírka a stabilita',
        body: 'Nič neovplyvňuje stabilitu viac než šírka. Paluba s rozmerom 32 palcov je pre začiatočníkov odpúšťajúca a dostatočne stabilná na jogu; 30-palcové dosky vyhovujú ľahším alebo skúsenejším pádlarom, ktorí chcú rýchlosť a obratnosť.',
      },
      {
        title: 'Kvalita konštrukcie',
        body: 'Hľadajte military-grade drop-stitch PVC jadro s nominálnym tlakom aspoň 15 PSI, dvojvrstvovú PVC lamináciu a zosilnené bočné pásy. Práve tie určujú, aká bude doska tuhá a ako dlho vydrží pri každodennom používaní.',
      },
      {
        title: 'Čo by malo byť v balení',
        body: 'Kompletné balenie šetrí peniaze aj starosti: doska, trojdielne nastaviteľné pádlo, obojstranná pumpa s manometrom, špirálové bezpečnostné lano, plutvy, cestovný batoh a opravná sada.',
      },
    ],
    faqs: [
      { q: 'Akú veľkosť SUP dosky potrebujem?', a: 'Väčšina začiatočníkov si vyberie all-around dosku okolo 11′0″ × 32″ × 6″ — stabilnú, univerzálnu a ľahko prenosnú. Ťažší jazdci alebo pádlari, ktorí chcú pádlovať na dlhé vzdialenosti, by mali siahnuť po väčšej doske.' },
      { q: 'Je nafukovací SUP taký tuhý ako tvrdá doska?', a: 'Moderná drop-stitch nafukovacia doska pri tlaku 15–20 PSI sa tuhosťou blíži k vstupnej tvrdej doske, s výhodou, že sa zmestí do batohu.' },
    ],
    related: [
      { label: 'Prezrite naše SUP platformy', href: '/sk/products' },
      { label: 'Nafukovací vs tvrdá doska', href: '/sk/inflatable-vs-hardboard' },
      { label: 'OEM výroba', href: '/sk/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Sprievodca pádlovaním pre začiatočníkov',
    intro: [
      'Všetko, čo potrebujete na vaše prvé jazdy na vode: nahustenie, prvé postavenie sa, základný ťah a ako zostať v bezpečí, kým nabierate sebadôveru.',
    ],
    sections: [
      {
        title: 'Hustite podľa špecifikácie, nie podľa pocitu',
        body: 'Nahustite dosku na nominálny tlak (zvyčajne 15 PSI) pomocou manometra na pumpe. Doska pri 10 PSI pôsobí na tráve dobre, ale na vode sa zle ohýba. V teplých dňoch tlak skontrolujte — slnce zohrieva vzduch v doske a tlak stúpa.',
      },
      {
        title: 'Prvé kroky na doske',
        body: 'Vyplávajte z pláže alebo z plytkej vody, najprv kľačte a potom sa postavte nohu za nohou pozdĺž stredovej línie. Nohy držte na šírku ramien, kolená mierne pokrčené a pozerajte sa na obzor — doska nasleduje váš pohľad.',
      },
      {
        title: 'Základný ťah',
        body: 'S pádlom sa natiahnite dopredu, list úplne ponorte a ťahajte ho pozdĺž dosky pri otáčaní trupu. Strany meňte každých niekoľko ťahov, aby ste išli rovno; na otočenie použite niekoľko oblúkových ťahov na jednej strane.',
      },
      {
        title: 'Najprv si natrénujte pád',
        body: 'Pád do vody je súčasťou učenia. V plytkej vode si natrénujte opätovné nasadnutie: doplávajte k stredovému držiadlu, nohy vystúpte k hladine a jedným pohybom sa vytiahnite na dosku.',
      },
    ],
    faqs: [
      { q: 'Ako dlho trvá naučiť sa SUP?', a: 'Väčšina ľudí zvládne pohodlné pádlovanie na pokojnej vode už počas svojej prvej hodinovej jazdy. Sebadôvera v otáčaní, vetre a na dlhé vzdialenosti sa buduje počas niekoľkých jázd.' },
      { q: 'Musím byť vo forme?', a: 'Nie — SUP je veľmi prístupný. Pravidelným pádlovaním prirodzene rozvíjate rovnováhu, silu stredného tela a vytrvalosť.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Nafukovacia vs tvrdá doska',
    intro: [
      'Obe rodiny konštrukcie vyhrávajú v rôznych scenároch. Toto je úprimné porovnanie pre rekreačných pádlarov, kluby a prevádzkovateľov prenájmu.',
    ],
    sections: [
      {
        title: 'Prenosnosť a uskladnenie',
        body: 'Nafukovacie dosky sa po vypustení vzduchu zbalia do batohu, ktorý sa zmestí do batožinového priestoru auta, karavanu alebo skrine v byte — a sú štandardnou voľbou na cestovanie. Tvrdé dosky vyžadujú strešné nosiče, priestor na uskladnenie a opatrnejšiu manipuláciu.',
      },
      {
        title: 'Tuhosť a výkon',
        body: 'Prémiové tvrdé dosky sú tuhšie a reagujúcejšie na úrovni vysokého výkonu. Pri rekreačných rýchlostiach dosahuje dobre vyrobená drop-stitch nafukovacia doska pri 15–20 PSI porovnateľný výkon za zlomok nákladov na uskladnenie.',
      },
      {
        title: 'Odolnosť',
        body: 'Nafukovacie PVC dosky znášajú škrabance od mól a nárazy na brehu, ktoré by tvrdú dosku poškodili — kľúčový dôvod, prečo prenájmové flotily a rezorty volia nafukovacie dosky na každodenné používanie hostí.',
      },
      {
        title: 'Celkové náklady na vlastníctvo',
        body: 'Nafukovacie dosky sú lacnejšie na prepravu, uskladnenie a údržbu a zvládnu hrubšiu manipuláciu. Pre väčšinu používateľov a väčšinu flotíl je nafukovacia doska lepšou celkovou hodnotou.',
      },
    ],
    faqs: [
      { q: 'Čo je lepšie pre začiatočníkov?', a: 'Nafukovacie dosky — sú stabilné, odpúšťajú chyby, ľahko sa skladujú a sú dostatočne odolné na škrabance, ktoré začiatočníci spôsobujú.' },
      { q: 'Môže byť nafukovací SUP taký rýchly ako tvrdá doska?', a: 'Pri rekreačných rýchlostiach je rozdiel malý. Tvrdé dosky jasne vyhrávajú len v pretekách a scenároch najvyššej výkonnosti.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Tipy pre bezpečnosť na vode',
    intro: [
      'Bezpečná jazda je príjemná jazda. Tieto základy platia rovnako pre jazerá, rieky a pádlovanie pozdĺž pobrežia.',
    ],
    sections: [
      {
        title: 'Skontrolujte vietor a predpoveď',
        body: 'Vietor smerujúci od brehu je klasická SUP pasca: odnáša vás od pobrežia rýchlejšie, než dokážete dopádlovať späť. Skontrolujte predpoveď a keď máte pochybnosti, zostaňte v chránených vodách.',
      },
      {
        title: 'Vždy noste bezpečnostné lano',
        body: 'Špirálové bezpečnostné lano drží dosku v dosahu, ak spadnete — doska je váš plávaciaci prostriedok. Vyberte si lano podľa podmienok: špirálové na pokojnú vodu, rovné na surf.',
      },
      {
        title: 'PFD a osobná bezpečnosť',
        body: 'Noste záchrannú vestu, keď to odporúčajú podmienky alebo keď to vyžadujú predpisy. Majte pri sebe píšťalu, povedzte niekomu svoju trasu a čas návratu a zvážte telefón vo vodotesnom puzdre.',
      },
      {
        title: 'Poznajte svoje limity',
        body: 'Skúsenosti zbierajte na pokojnej vode ešte pred vetrom alebo prúdom. Rešpektujte studenú vodu — rýchlo oberá o sily. A nikdy nepádlovajte sami v odľahlých alebo otvorených vodných oblastiach bez plánu.',
      },
    ],
    faqs: [
      { q: 'Potrebujem na SUP záchrannú vestu?', a: 'Požiadavky sa líšia podľa krajiny a vodnej cesty. Aj tam, kde je nepovinná, je bezpečnostné lano plus záchranná vesta zodpovedným základom a deti by mali vždy nosiť správne nasadený PFD.' },
      { q: 'Je bezpečné pádlovať na SUP na jazere?', a: 'Áno — pokojné jazerá sú ideálne na učenie. Skontrolujte smer vetra, zostaňte viditeľní pre lodnú dopravu a vyhýbajte sa rušným lodným trasám.' },
    ],
    related: [
      { label: 'Bezpečnostné vybavenie na našich platformách', href: '/sk/products' },
      { label: 'Kontrola kvality v továrni', href: '/sk/quality' },
      { label: 'Vyberte si svoju prvú dosku', href: '/sk/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Ako vybrať OEM továreň na vlastné SUP dosky',
    intro: [
      'Nákup nafukovacích pádlových dosiek pod vlastnou značkou sa nakoniec redukuje na jedno rozhodnutie: ktorej továrni dôveríte svoju prvú šaržu. Takto posúdite výrobcu vlastných SUP dosiek predtým, než odošlete PO.',
    ],
    sections: [
      {
        title: 'Začnite skúšobnou objednávkou, nie diskusiou o MOQ',
        body: 'Továreň, ktorá hovorí len o minimách, je znakom obchodného podniku, nie výrobného závodu. Skutoční výrobcovia ponúkajú stupňovité minimá — co-branding série od 5–10 ks, pilotné série od 20–50 ks, štandardné objemové série 90–100+ ks na role látky 150 m a projekty s úplne vlastnou formou na objemovej úrovni. Najprv objednajte malú sériu: otestuje komunikáciu, disciplínu v špecifikáciách a kvalitu vzorky bez toho, aby ste riskovali celý štart.',
      },
      {
        title: 'Overte, čo sa reálne robí vo vlastných priestoroch',
        body: 'Výroba drop-stitch SUP dosiek má štyri kľúčové etapy: laminácia materiálov, zváranie, tlač a montáž. Skutočná továreň zvláda všetky pod jednou strechou a umožní vám audit výrobného závodu. Ak vám predajca nemôže ukázať výrobnú linku, pravdepodobne kupujete cez sprostredkovateľa bez kontroly nad kvalitou ani lehotou dodania.',
      },
      {
        title: 'Vzorky sa musia zhodovať so sériovou výrobou',
        body: 'Ručne dokončenú vzorku je ľahké vyrobiť; konzistentná sériová výroba je ťažká. Spýtajte sa, ako továreň kontroluje opakovateľnosť: záznamy o šaržiach materiálov, parametre zvárania a QC checklist, ktorý beží na každej jednej doske — nielen na tej, ktorú schvaľujete.',
      },
      {
        title: 'Poznajte svoje náklady pred PO',
        body: 'Získajte kompletný prehľad nákladov písomne: jednotková cena podľa množstva, náklady na nástroje alebo formu, ak chcete nový tvar, grafika a príprava tlače a balenie.',
      },
      {
        title: 'Žiadajte inšpekciu treťou stranou',
        body: 'Renomované OEM SUP továrne radi prijímajú predexpedičné inšpekcie — mnohé značky objednávajú QC vizítu tretej strany na každý kontajner. Potvrďte, že továreň dokáže zabezpečiť inšpekcie vzoriek a výrobných šarží a že zamietnuté kusy (napríklad dosky, ktoré stratia viac než 5% tlaku) sa zo šarže vylúčia.',
      },
      {
        title: 'Dodacie lehoty, ktoré držia',
        body: 'Pri nafukovacích SUP očakávajte vzorky do 7–12 dní a výrobu šarže do 25–35 dní po potvrdenom PO a akonte, plus čas na výrobu nástrojov, keď objednávate novú formu. Továreň, ktorá udáva dramaticky kratšie lehoty než všetci ostatní, cituje z brožúry, nie z výrobného harmonogramu.',
      },
    ],
    faqs: [
      { q: 'Aké je minimálne množstvo objednávky pre vlastné SUP dosky?', a: 'Stupňovité minimá sú štandardom: 1–2 ks na vzorky, 5–10 ks na co-branding, 20–50 ks na pilotnú sériu a 90–100+ ks na role látky 150 m pre štandardný objem; projekty s úplne vlastnou formou sa vyrábajú na objemovej úrovni.' },
      { q: 'Môžem vidieť vzorku pred sériovou výrobou?', a: 'Áno — vzorky sú hotové do 7–12 dní. Väčšina tovární pripočíta náklady na vzorku a formu k vašej prvej výrobnej objednávke, keď ju potvrdíte.' },
      { q: 'Ako overím, že SUP továreň je skutočná?', a: 'Vyžiadajte si živú video prehliadku výrobného závodu, overte fungujúcu adresu závodu v Qingdao alebo inom výrobnom centre a vyžiadajte si dokumentáciu o predchádzajúcich exportných objednávkach. Skúšobné objednávky sú konečným dôkazom.' },
      { q: 'Čo by mala ponuka SUP továrne obsahovať?', a: 'Jednotkovú cenu za dosku, náklady na nástroje alebo formu, prípravu grafiky, balenie, QC a inšpekčné podmienky a platobné podmienky.' },
    ],
    related: [
      { label: 'Naša OEM / ODM výroba', href: '/sk/oem-manufacturing' },
      { label: 'Proces vývoja SUP produktu', href: '/sk/product-development' },
      { label: 'Kapacita a závod továrne', href: '/sk/factory' },
      { label: 'Ako kontrolujeme kvalitu — 7 inšpekčných brán', href: '/sk/quality' },
      { label: 'Sprievodca MOQ a flexibilným brandingu (PDF)', href: '/sk/oem-moq-guide' },
      { label: 'Overte si nás: dôvera a záruky továrne', href: '/sk/oem-trust-assurance' },
      { label: 'Začnite vlastný projekt SUP', href: '/sk/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Súkromná značka SUP: čo od továrne skutočne dostanete',
    intro: [
      'Súkromná značka je najrýchlejšia cesta k spusteniu SUP značky: vaše logo na overenej platforme, bez nákladov a rizika dizajnovania dosky od nuly. Toto všetko zahŕňa spolupráca s výrobcom vlastných SUP dosiek.',
    ],
    sections: [
      {
        title: 'Súkromná značka znamená overené platformy',
        body: 'Vychádzate z platforiem, ktoré továreň už vyrába a testuje — all-around, touring, joga, preteky a ďalšie. Továreň prispôsobuje branding, grafiku a finálnu úpravu, čo drží náklady nízko a dodacie lehoty krátke. Minimá sú stupňovité: co-branding od 5–10 ks, pilotné série od 20–50 ks a 90–100+ ks na role látky 150 m pre štandardný objem súkromnej značky.',
      },
      {
        title: 'Branding nekončí pri logu',
        body: 'Súkromná značka pokrýva tlač vášho loga (digitálnu alebo sieťotlač), vlastné farebné schémy, EVA protisklzné podložky vyrezané podľa tvaru s vaším logom, branding príslušenstva (pádlo, pumpa, bezpečnostné lano), dizajn maloobchodnej krabice a dokonca aj displeje v mieste predaja. Pošlite svoju grafiku a továreň pred výrobou vyhotoví vizuálny návrh.',
      },
      {
        title: 'Čo pre vás zabezpečuje továreň',
        body: 'Plnohodnotná SUP továreň riadi prípravu grafiky, sourcing materiálov, výrobu vzoriek, 100-bodový QC checklist montáže, tlakové testovanie a exportnú dokumentáciu (faktúra, packing list, certifikát o pôvode). Vy kontrolujete návrhy a schvaľujete vzorku — továreň riadi všetko ostatné.',
      },
      {
        title: 'Čo je vaše: značka, trh, zákazník',
        body: 'V dohode o súkromnej značke továreň vyrába dosky a značka patrí vám. Renomovaní výrobcovia nepredávajú vlastné dosky v maloobchode na vašom trhu ani nepredávajú váš vlastný dizajn iným. Spýtajte sa na výhradnosť trhu vo svojej ponuke.',
      },
      {
        title: 'Náklady: vzorka, forma, príprava grafiky',
        body: 'Očakávajte tri typy poplatkov: poplatky za vzorky (výroba do 7–12 dní), náklady na nástroje, keď je potrebná nová forma (minimum na objemovej úrovni) a príprava grafiky na tlač. Väčšina tovární pripočíta náklady na vzorku a formu k prvej výrobnej objednávke.',
      },
      {
        title: 'Od PO po hotovú šaržu',
        body: 'Typický priebeh súkromnej značky: akonta 30% štartuje výrobu, výroba šarže sa dokončí do 25–35 dní po potvrdenom PO a akonte a zvyšok sa uhradí proti schválenej šarži. V prvej objednávke počítajte s rozpočtom na celú šaržu.',
      },
    ],
    faqs: [
      { q: 'Aké je minimálne množstvo objednávky pre SUP dosky vlastnej značky?', a: 'Co-branding série od 5–10 ks, pilotné série od 20–50 ks a štandardný objem súkromnej značky 90–100+ ks na role látky 150 m; projekty s úplne vlastnou formou sa vyrábajú na objemovej úrovni.' },
      { q: 'Môžem poslať vlastné logo a grafiku?', a: 'Áno — pošlite svoje logo a grafiku; továreň pred výrobou vyhotoví vizuálny návrh, aby ste schválili farby, umiestnenie a finálnu úpravu.' },
      { q: 'Je môj vlastný SUP dizajn výhradný pre moju značku?', a: 'Áno, pri štandardných podmienkach súkromnej značky. Vyžiadajte si doložku o výhradnosti v kúpnej zmluve; továrne ako naša váš dizajn s vašou značkou ďalej nepredávajú.' },
      { q: 'Ako dlho trvá objednávka SUP vlastnej značky?', a: 'Vzorky sa odosielajú do 7–12 dní; výroba šarže sa dokončí do 25–35 dní po potvrdenom PO a akonte. Na prvú kompletnú šaržu počítajte 8–12 týždňov.' },
    ],
    related: [
      { label: 'Riešenia SUP vlastnej značky', href: '/sk/solutions/private-label-sup' },
      { label: 'Prezrite overené platformy', href: '/sk/products/all-around' },
      { label: 'OEM / ODM výroba', href: '/sk/oem-manufacturing' },
      { label: 'Začnite vlastný projekt SUP', href: '/sk/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Nákup SUP flotíl pre prenájom, rezorty a kluby',
    intro: [
      'Kupujúci flotíl potrebujú iné odpovede než koncoví používatelia: odolnosť na jednu jazdu, štandardizované náhradné diely, množstvá na objemovej úrovni a dodávateľa, ktorý dodáva sezónu za sezónou. Toto si naplánujte pred objednávkou prvej flotily.',
    ],
    sections: [
      {
        title: 'Štandardizujte na jednu alebo dve špecifikácie',
        body: 'Prevádzka flotily stojí na štandardizácii: jedna veľkosť dosky (zvyčajne 10′6″–11′0″ × 32″) pre väčšinu hostí, jeden odolný balík, jedna sada náhradných dielov. To zjednodušuje opravy, školenie personálu, uskladnenie a opakované objednávky. Odolajte pokušeniu kúpiť desať rôznych modelov.',
      },
      {
        title: 'Dosky na náročné použitie sú iný produkt',
        body: 'Prenájmová doska zvláda za sezónu desiatky jázd. Špecifikujte hrubšie vrstvy PVC, zosilnené bočné pásy a príslušenstvo na ťažšie použitie v porovnaní s maloobchodnými doskami. Spýtajte sa továrne, ako sa flotilová špecifikácia líši od spotrebiteľskej verzie — skutočné závody majú obe.',
      },
      {
        title: 'Prispôsobte množstvá dopytu',
        body: 'Veľkosť flotily vypočítajte podľa dennej rotácie a dĺžky sezóny: 20–30 dosiek obslúži malý stánok, 100+ rušný rezort alebo klub. Vyžiadajte si od továrne usmernenie o množstvách prispôsobené vzoru vášho dopytu.',
      },
      {
        title: 'Kúpte náhradné diely spolu s flotilou',
        body: 'Objednajte náhradné ventily, opravné sady, pumpy, bezpečnostné laná a pádla v rovnakom PO — teraz stoja málo za kus a v strede sezóny sa ťažko získavajú. Vyžiadajte si od továrne odporúčaný pomer náhradných dielov (zvyčajne 5–10% veľkosti flotily na spotrebný materiál).',
      },
      {
        title: 'Objednávajte pred sezónou, nie počas nej',
        body: 'Výroba trvá 25–35 dní po potvrdenom PO a akonte. Aby ste mali na jar dosky na pláži, potvrďte objednávky neskorou jeseňou, aby výroba stihla pred sezónou.',
      },
      {
        title: 'Označte flotilu značou pre hodnotu pri predaji',
        body: 'Dosky flotily môžu niesť vaše logo, systém číslovania prenájmov a farebné označenie podľa veľkosti. Sieťotlač log na sériách 200+ ks je výhodná a flotila so značkou zároveň funguje ako marketing na vode.',
      },
    ],
    faqs: [
      { q: 'Ktorý SUP je najlepší pre prenájmovú flotilu?', a: 'All-around doska 10′6″–11′0″ × 32″ so zosilnenou konštrukciou je štandardom odvetvia — stabilná pre začiatočníkov, odolná na každodenné použitie a ľahko servisovateľná.' },
      { q: 'Koľko dosiek potrebuje prenájmová prevádzka?', a: 'Plánujte 20–30 dosiek pre malý stánok, so škálovaním podľa rotácie: 100+ ks pre rušné rezorty a kluby. Náhradné diely by mali tvoriť 5–10% veľkosti flotily.' },
      { q: 'Môžu dosky flotily niesť naše logo?', a: 'Áno — sieťotlač log, číslovanie prenájmov a farebne označené paluby podľa veľkosti sú štandardné úpravy, obzvlášť výhodné od 200 ks.' },
      { q: 'Ako dlho trvá objednávka flotily?', a: 'Vzorky do 7–12 dní, výroba do 25–35 dní po potvrdenom PO a akonte — preto podajte flotilové objednávky dostatočne skoro pred začiatkom sezóny.' },
    ],
    related: [
      { label: 'Riešenia pre rezorty a kluby', href: '/sk/solutions/resort-sup' },
      { label: 'Prípadová štúdia prenájmovej flotily', href: '/sk/projects/rental-fleet-multi-site' },
      { label: 'Platformy vhodné pre flotily', href: '/sk/products/all-around' },
      { label: 'Porozprávajte sa s projektovým špecialistom', href: '/sk/contact' },
    ],
  },
]

export const GUIDES_BG: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Как да изберете вашия SUP',
    intro: [
      'Изборът на вашата първа надуваема SUP дъска в крайна сметка се свежда до размера на дъската, ширината, конструкцията и съдържанието на комплекта. Ето кое има значение — на прост език.',
    ],
    sections: [
      {
        title: 'Дължина и обем',
        body: 'По-дългите дъски (11–12 ft) плъзгат по-надалеч на гребък и държат по-права посока — идеални за touring и гребане на дълги разстояния. По-късите дъски се завъртат по-лесно. За повечето ездачи all-around дъска 10′6″–11′0″ е златната среда.',
      },
      {
        title: 'Ширина и стабилност',
        body: 'Нищо не влияе на стабилността повече от ширината. Палуба с ширина 32 инча е снизходителна към начинаещите и достатъчно стабилна за йога; 30-инчовите дъски пасват на по-леки или по-опитни гребци, които търсят скорост и маневреност.',
      },
      {
        title: 'Качеството на конструкцията',
        body: 'Търсете military-grade drop-stitch PVC ядро с номинално налягане от поне 15 PSI, двуслойно PVC ламиниране и усилени странични ленти. Именно те определят колко твърда се усеща дъската и колко дълго издържа при ежедневна употреба.',
      },
      {
        title: 'Какво трябва да има в комплекта',
        body: 'Пълният комплект спестява пари и неприятности: дъска, триделно регулируемо гребло, помпа с двойно действие и манометър, спирално спасително въже, перки, туристическа раница и ремонтен комплект.',
      },
    ],
    faqs: [
      { q: 'Какъв размер SUP дъска ми трябва?', a: 'Повечето начинаещи избират all-around дъска около 11′0″ × 32″ × 6″ — стабилна, универсална и лесна за пренасяне. По-тежките ездачи или гребците, които искат разстояния, трябва да избират по-голям размер.' },
      { q: 'Надуваемият SUP толкова твърд ли е, колкото твърдата дъска?', a: 'Модерната drop-stitch надуваема дъска при 15–20 PSI се доближава по твърдост до твърда дъска от входно ниво, с предимството, че се събира в раница.' },
    ],
    related: [
      { label: 'Разгледайте нашите SUP платформи', href: '/bg/products' },
      { label: 'Надуваема vs твърда дъска', href: '/bg/inflatable-vs-hardboard' },
      { label: 'OEM производство', href: '/bg/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Наръчник за гребане за начинаещи',
    intro: [
      'Всичко, което ви трябва за първите ви сесии на водата: надуване, първото изправяне, основният гребък и как да останете в безопасност, докато придобивате увереност.',
    ],
    sections: [
      {
        title: 'Надуйте според спецификацията, не според усещането',
        body: 'Надуйте дъската до номиналното налягане (обикновено 15 PSI) с манометъра на помпата. Дъска при 10 PSI се чувства добре на трева, но се огъва зле на водата. Проверявайте налягането в топлите дни — слънцето нагрява въздуха вътре в дъската и повишава налягането.',
      },
      {
        title: 'Първи стъпки на дъската',
        body: 'Тръгнете от плаж или плитък вход, първо коленичете, а после се изправете един крак след друг над централната линия. Дръжте краката на ширината на раменете, коленете леко свити и гледайте хоризонта — дъската следва погледа ви.',
      },
      {
        title: 'Основният гребък',
        body: 'Протегнете се напред с греблото, потопете лопатката изцяло и я издърпайте покрай дъската, завъртайки торса си. Сменяйте страните на всеки няколко гребъка, за да вървите право; използвайте няколко дъговидни гребъка от едната страна, за да завиете.',
      },
      {
        title: 'Първо тренирайте падането',
        body: 'Падането във водата е част от ученето. Тренирайте повторното качване в плитка вода: доплувайте до централната дръжка, изритайте краката си към повърхността и с едно движение се издърпайте върху дъската.',
      },
    ],
    faqs: [
      { q: 'Колко време отнема да се научите на SUP?', a: 'Повечето хора могат да гребат комфортно в спокойна вода още през първата си часова сесия. Увереността в завъртанията, вятъра и дългите разстояния се изгражда в продължение на няколко сесии.' },
      { q: 'Трябва ли да съм във форма?', a: 'Не — SUP е много достъпен. С редовното гребане естествено ще развиете баланс, сила на кора и издръжливост.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Надуваема vs твърда дъска',
    intro: [
      'Двете семейства конструкция печелят в различни сценарии. Ето честното сравнение за рекреативните гребци, клубовете и операторите за наемане.',
    ],
    sections: [
      {
        title: 'Преносимост и съхранение',
        body: 'Надуваемите дъски се спускат и се прибират в раница, която се събира в багажника на кола, в кемпер или в килерно помещение в апартамент — и са стандартният избор за пътуване. Твърдите дъски изискват багажници на покрива, място за съхранение и по-внимателно боравене.',
      },
      {
        title: 'Твърдост и представяне',
        body: 'Премиум твърдите дъски са по-твърди и по-отзивчиви при високо ниво на представяне. При рекреативни скорости добре изработената drop-stitch надуваема дъска при 15–20 PSI се представя сравнимо, при част от разходите за съхранение.',
      },
      {
        title: 'Издръжливост',
        body: 'Надуваемите PVC дъски понасят без последици одрасквания от кейтове и удари от брега, които биха повредили твърдата обвивка — ключова причина флотите за наемане и курортите да избират надуваеми дъски за ежедневна употреба от гости.',
      },
      {
        title: 'Общи разходи за притежаване',
        body: 'Надуваемите дъски струват по-малко за транспорт, съхранение и поддръжка и издържат на по-грубо боравене. За повечето потребители и повечето флотилии надуваемата дъска е по-добрата стойност като цяло.',
      },
    ],
    faqs: [
      { q: 'Кое е по-добро за начинаещи?', a: 'Надуваемите дъски — стабилни, снизходителни, лесни за съхранение и достатъчно издръжливи за одраскванията, които създават начинаещите.' },
      { q: 'Надуваемият SUP може ли да бъде толкова бърз, колкото твърдата дъска?', a: 'При рекреативни скорости разликата е малка. Твърдите дъски печелят категорично само в състезания и сценарии с най-високо представяне.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Съвети за безопасност на водата',
    intro: [
      'Безопасната сесия е приятна сесия. Тези основи важат еднакво за езера, реки и гребане по крайбрежието.',
    ],
    sections: [
      {
        title: 'Проверявайте вятъра и прогнозата',
        body: 'Вятърът откъм брега е класическият SUP капан: отнася ви навътре по-бързо, отколкото можете да се върнете с гребане. Проверете прогнозата, а когато се съмнявате, останете в защитени води.',
      },
      {
        title: 'Винаги носете спасителното въже',
        body: 'Спиралното спасително въже държи дъската ви на една ръка разстояние, ако паднете — дъската е вашето спасително средство. Изберете въже, съобразено с условията: спирално за спокойна вода, право за сърф.',
      },
      {
        title: 'PFD и лична безопасност',
        body: 'Носете спасителна жилетка, когато условията го налагат или когато разпоредбите го изискват. Носете свирка, кажете на някого маршрута и времето си на връщане и обмислете телефон в водонепроницаемо калъфче.',
      },
      {
        title: 'Познавайте границите си',
        body: 'Натрупвайте опит в спокойна вода, преди да се изправите пред вятър или течение. Уважавайте студената вода — тя бързо изтощава силите. И никога не гребете сами в отдалечени или открити водни райони без план.',
      },
    ],
    faqs: [
      { q: 'Трябва ли ми спасителна жилетка на SUP?', a: 'Изискванията се различават по държави и водни пътища. Дори там, където не е задължителна, спасителното въже плюс спасителна жилетка е отговорната отправна точка, а децата винаги трябва да носят правилно нагоден PFD.' },
      { q: 'Безопасно ли е гребането на SUP в езеро?', a: 'Да — спокойните езера са идеални за учене. Проверете посоката на вятъра, останете видим за лодъчното движение и избягвайте натоварените лодъчни маршрути.' },
    ],
    related: [
      { label: 'Оборудване за безопасност на нашите платформи', href: '/bg/products' },
      { label: 'Контрол на качеството в завода', href: '/bg/quality' },
      { label: 'Изберете вашата първа дъска', href: '/bg/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Как да изберете OEM завод за персонализирани SUP дъски',
    intro: [
      'Купуването на надуваеми гребни дъски под собствена марка в крайна сметка се свежда до едно решение: на кой завод ще се доверите с първата си партида. Ето как да оцените производител на персонализирани SUP дъски, преди да изпратите PO.',
    ],
    sections: [
      {
        title: 'Започнете с пробна поръчка, а не с обсъждане на MOQ',
        body: 'Завод, който говори само за минимуми, е признак за търговска кантора, а не за завод. Истинските производители предлагат стъпаловидни минимуми — co-branding серии от 5–10 бр., пилотни партиди от 20–50 бр., стандартни серийни производства от 90–100+ бр. на ролка от 150 m и проекти с изцяло персонализиран калъп на нивото на обем. Поръчайте първо малка партида: тя проверява комуникацията, дисциплината в спецификациите и качеството на образеца, без да заложите целия си старт.',
      },
      {
        title: 'Проверете какво реално се прави на място',
        body: 'Производството на drop-stitch SUP дъски има четири ключови етапа: ламиниране на материали, заваряване, печат и сглобяване. Истинският завод върши всичко това под един покрив и ви дава възможност за одит на производственото помещение. Ако продавачът не може да ви покаже производствена линия, най-вероятно купувате чрез посредник без контрол над качеството или срока.',
      },
      {
        title: 'Образците трябва да съответстват на серийното производство',
        body: 'Ръчно завършен образец е лесен; последователното серийно производство е трудно. Попитайте как заводът контролира повторяемостта: записи за партидите материали, параметри на заваряване и QC checklist, който минава върху всяка отделна дъска — не само върху тази, която одобрявате.',
      },
      {
        title: 'Знайте разходите си преди PO',
        body: 'Вземете пълната картина на разходите писмено: единична цена според количеството, разходи за инструменти или калъп, ако искате нова форма, графики и подготовка за печат и опаковка.',
      },
      {
        title: 'Поискайте инспекция от трета страна',
        body: 'Реномираните OEM SUP заводи приемат охотно инспекции преди изпращане — много марки резервират QC визита от трета страна за всеки контейнер. Потвърдете, че заводът може да уреди инспекции на образци и производствени серии и че отхвърлените бройки (например дъски, които губят повече от 5% налягане) се изключват от партидата.',
      },
      {
        title: 'Срокове, които се спазват',
        body: 'При надуваемите SUP очаквайте образци за 7–12 дни и производство на партида за 25–35 дни след потвърден PO и депозит, плюс време за инструменти, когато поръчвате нов калъп. Завод, който посочва драматично по-кратки срокове от всички останали, цитира от брошура, а не от производствен график.',
      },
    ],
    faqs: [
      { q: 'Какво е минималното количество за поръчка на персонализирани SUP дъски?', a: 'Стъпаловидните минимуми са стандарт: 1–2 бр. за образци, 5–10 бр. за co-branding, 20–50 бр. за пилотна партида и 90–100+ бр. на ролка от 150 m за стандартен обем; проектите с изцяло персонализиран калъп се произвеждат на нивото на обем.' },
      { q: 'Мога ли да видя образец преди серийното производство?', a: 'Да — образците са готови за 7–12 дни. Повечето заводи кредитират разходите за образец и калъп към вашата първа производствена поръчка, след като я потвърдите.' },
      { q: 'Как да проверя, че даден SUP завод е истински?', a: 'Поискайте видео обиколка на живо на производственото помещение, проверете за действащ адрес на завод в Циндао или друг производствен център и изискайте документация за предишни експортни поръчки. Пробните поръчки са крайното доказателство.' },
      { q: 'Какво трябва да включва офертата на SUP завод?', a: 'Единична цена на дъска, разходи за инструменти или калъп, подготовка на графики, опаковка, условия за QC и инспекция и условия за плащане.' },
    ],
    related: [
      { label: 'Нашето OEM / ODM производство', href: '/bg/oem-manufacturing' },
      { label: 'Процес на разработка на SUP продукт', href: '/bg/product-development' },
      { label: 'Капацитет и завод', href: '/bg/factory' },
      { label: 'Как контролираме качеството — 7 контролни пункта', href: '/bg/quality' },
      { label: 'Насоки за MOQ и гъвкаво брандиране (PDF)', href: '/bg/oem-moq-guide' },
      { label: 'Проверете ни: доверие и заводски гаранции', href: '/bg/oem-trust-assurance' },
      { label: 'Стартирайте персонализиран SUP проект', href: '/bg/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Private label SUP: какво реално получавате от завода',
    intro: [
      'Private label е най-бързият път до стартиране на SUP марка: вашето лого върху доказана платформа, без разходите и риска да проектирате дъска от нулата. Ето какво всъщност включва сътрудничеството с производител на персонализирани SUP дъски.',
    ],
    sections: [
      {
        title: 'Private label означава доказани платформи',
        body: 'Тръгвате от платформи, които заводът вече произвежда и изпитва — all-around, touring, йога, състезателни и други. Заводът персонализира брандирането, графиките и финиша, което поддържа разходите ниски, а сроковете кратки. Минимумите са стъпаловидни: co-branding от 5–10 бр., пилотни партиди от 20–50 бр. и 90–100+ бр. на ролка от 150 m за стандартния private label обем.',
      },
      {
        title: 'Брандирането не свършва с логото',
        body: 'Private label обхваща печат на вашето лого (дигитален или ситопечат), персонализирани цветови схеми, изрязани по форма EVA противоплъзгащи подложки с вашето лого, брандиране на аксесоарите (гребло, помпа, спасително въже), дизайн на търговската кутия и дори дисплеи на място на продажба. Изпратете вашите графики и заводът изготвя визуален проект преди производство.',
      },
      {
        title: 'Какво заводът поема вместо вас',
        body: 'SUP заводът с пълен спектър от услуги управлява подготовката на графики, sourcing на материали, производството на образци, 100-точков QC checklist за сглобяване, изпитвания на налягане и експортната документация (фактура, packing list, сертификат за произход). Вие преглеждате проектите и одобрявате образеца — заводът управлява всичко останало.',
      },
      {
        title: 'Вашето си остава: марката, пазарът, клиентът',
        body: 'При private label споразумението заводът произвежда дъските, а марката е ваша. Реномираните производители не продават на дребно собствени дъски на вашия пазар и не продават вашия персонализиран дизайн на други. Попитайте за изключителност на пазара в вашата оферта.',
      },
      {
        title: 'Разходи: образец, калъп, подготовка на графики',
        body: 'Очаквайте три вида такси: такси за образци (готови за 7–12 дни), разходи за инструменти, когато е необходим нов калъп (минимум на нивото на обем) и подготовка на графики за печат. Повечето заводи кредитират разходите за образец и калъп към вашата първа производствена поръчка.',
      },
      {
        title: 'От PO до готова партида',
        body: 'Типичното private label протичане: депозит от 30% стартира производството, производството на партидата се завършва за 25–35 дни след потвърден PO и депозит, а остатъкът се изплаща срещу одобрената партида. Предвидете бюджет за цялата партида в първата си поръчка.',
      },
    ],
    faqs: [
      { q: 'Какво е минималното количество за поръчка на private label SUP дъски?', a: 'Co-branding серии от 5–10 бр., пилотни партиди от 20–50 бр. и стандартен private label обем от 90–100+ бр. на ролка от 150 m; проектите с изцяло персонализиран калъп се произвеждат на нивото на обем.' },
      { q: 'Мога ли да изпратя собствено лого и графики?', a: 'Да — изпратете вашето лого и графики; заводът изготвя визуален проект преди производство, така че да одобрите цветовете, разположението и финиша.' },
      { q: 'Моят персонализиран SUP дизайн изключителен ли е за моята марка?', a: 'Да, при стандартни private label условия. Поискайте клауза за изключителност в договора за покупка; заводи като нашия не препродават вашия брандиран дизайн.' },
      { q: 'Колко време отнема private label SUP поръчка?', a: 'Образците се изпращат за 7–12 дни; производството на партидата се завършва за 25–35 дни след потвърден PO и депозит. Предвидете 8–12 седмици за първата пълна партида.' },
    ],
    related: [
      { label: 'Решения за private label SUP', href: '/bg/solutions/private-label-sup' },
      { label: 'Разгледайте доказаните платформи', href: '/bg/products/all-around' },
      { label: 'OEM / ODM производство', href: '/bg/oem-manufacturing' },
      { label: 'Стартирайте персонализиран SUP проект', href: '/bg/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Купуване на SUP флотилии за наемане, курорти и клубове',
    intro: [
      'Купувачите на флотилии се нуждаят от различни отговори от крайните потребители: издръжливост на сесия, стандартизирани резервни части, количества на ниво обем и доставчик, който доставя сезон след сезон. Ето какво да планирате, преди да поръчате първата си флотилия.',
    ],
    sections: [
      {
        title: 'Стандартизирайте една или две спецификации',
        body: 'Работата на флотилия се крепи на стандартизацията: един размер дъска (обикновено 10′6″–11′0″ × 32″) за повечето гости, един износоустойчив комплект, един комплект резервни части. Това опростява ремонтите, обучението на персонала, съхранението и повторните поръчки. Устояйте на изкушението да купите десет различни модела.',
      },
      {
        title: 'Дъските за интензивна употреба са различен продукт',
        body: 'Дъска под наем изминава десетки сесии на сезон. Задайте по-дебели PVC слоеве, усилени странични ленти и аксесоари за по-тежка употреба в сравнение с търговските дъски. Попитайте завода как флотната спецификация се различава от потребителската версия — истинските заводи разполагат и с двете.',
      },
      {
        title: 'Съобразете количествата с търсенето',
        body: 'Изчислете размера на флотилията спрямо ежедневната ротация и дължината на сезона: 20–30 дъски обслужват малък щанд, 100+ натоварен курорт или клуб. Поискайте от завода насоки за количествата, съобразени с модела на вашето търсене.',
      },
      {
        title: 'Купете резервните части заедно с флотилията',
        body: 'Поръчайте резервни клапани, ремонтни комплекти, помпи, спасителни въжета и гребла в същия PO — сега струват малко на брой, а в средата на сезона са трудни за намиране. Поискайте от завода препоръчително съотношение на резервните части (обикновено 5–10% от размера на флотилията за консумативи).',
      },
      {
        title: 'Поръчвайте преди сезона, а не по време на него',
        body: 'Производството отнема 25–35 дни след потвърден PO и депозит. За да имате дъски на плажа през пролетта, потвърдете поръчките в края на есента, така че производството да приключи преди сезона.',
      },
      {
        title: 'Брандирайте флотилията за по-висока стойност при препродажба',
        body: 'Дъските от флотилията могат да носят вашето лого, система за номериране на наемите и цветово кодиране по размер. Ситопечатът на лога върху серии от 200+ бр. е изгоден, а брандираната флотилия едновременно служи като маркетинг на водата.',
      },
    ],
    faqs: [
      { q: 'Кой SUP е най-добър за флотилия под наем?', a: 'All-around дъска 10′6″–11′0″ × 32″ с усилена конструкция е стандартът в индустрията — стабилна за начинаещи, издръжлива за ежедневна употреба и лесна за обслужване.' },
      { q: 'Колко дъски са необходими на флотилия под наем?', a: 'Планирайте 20–30 дъски за малък щанд, мащабирайки според ротацията: 100+ бр. за натоварени курорти и клубове. Резервните части трябва да представляват 5–10% от размера на флотилията.' },
      { q: 'Могат ли дъските от флотилията да носят нашето лого?', a: 'Да — ситопечат на лога, номериране на наемите и цветово кодирани по размер палуби са стандартни персонализации, особено изгодни от 200 бр.' },
      { q: 'Колко време отнема поръчка на флотилия?', a: 'Образци за 7–12 дни, производство за 25–35 дни след потвърден PO и депозит — затова подавайте поръчките за флотилията достатъчно рано преди началото на сезона.' },
    ],
    related: [
      { label: 'Решения за курорти и клубове', href: '/bg/solutions/resort-sup' },
      { label: 'Казус за флотилия под наем', href: '/bg/projects/rental-fleet-multi-site' },
      { label: 'Платформи, подходящи за флотилии', href: '/bg/products/all-around' },
      { label: 'Разговор с проектен специалист', href: '/bg/contact' },
    ],
  },
]

export const GUIDES_SL: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Kako izbrati svoj SUP',
    intro: [
      'Izbira vaše prve napihljive deske SUP se v osnovi izvede glede na velikost deske, širino, konstrukcijo in vsebino kompleta. Tukaj je, kaj je pomembno — v preprostem jeziku.',
    ],
    sections: [
      {
        title: 'Dolžina in prostornina',
        body: 'Daljše deske (11–12 ft) z vsakim zamahom drsijo dlje in držijo bolj ravno smer — idealne za touring in veslanje na dolge razdalje. Krajše deske se lažje obračajo. Za večino veslačev je vsestranska deska 10′6″–11′0″ zlata sredina.',
      },
      {
        title: 'Širina in stabilnost',
        body: 'Nič ne vpliva na stabilnost bolj kot širina. Paluba širine 32 palcev je popustljiva do začetnikov in dovolj stabilna za jogo; 30-palčne deske ustrezajo lažjim ali bolj izkušenim veslačem, ki iščejo hitrost in okretnost.',
      },
      {
        title: 'Kakovost konstrukcije',
        body: 'Iščite drop-stitch PVC jedro vojaškega standarda z nominalnim tlakom vsaj 15 PSI, dvoslojno PVC laminacijo in ojačane bočne trakove. Prav ti določajo, kako trdna se deska zdi na dotik in kako dolgo zdrži pri vsakodnevni uporabi.',
      },
      {
        title: 'Kaj mora biti v kompletu',
        body: 'Popoln komplet prihrani denar in skrbi: deska, tridelno nastavljivo veslo, črpalka z dvojnim delovanjem in manometrom, zvita varnostna vrvica, plavut(i), potovalni nahrbtnik in popravilni komplet.',
      },
    ],
    faqs: [
      { q: 'Kako veliko desko SUP potrebujem?', a: 'Večina začetnikov izbere vsestransko desko okoli 11′0″ × 32″ × 6″ — stabilna, vsestranska in enostavna za prevoz. Težji veslači ali tisti, ki želijo razdalje, naj izberejo večjo velikost.' },
      { q: 'Je napihljivi SUP tako trden kot trda deska?', a: 'Sodobna drop-stitch napihljiva deska pri 15–20 PSI se po trdnosti približa trdi deski vstopne ravni, s prednostjo, da se spravi v nahrbtnik.' },
    ],
    related: [
      { label: 'Prebrskajte naše platforme SUP', href: '/sl/products' },
      { label: 'Napihljiva ali trda deska', href: '/sl/inflatable-vs-hardboard' },
      { label: 'Proizvodnja OEM', href: '/sl/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Vodnik za veslanje za začetnike',
    intro: [
      'Vse, kar potrebujete za svoje prve ure na vodi: napihovanje, prvi pokončni stan, osnovni zamah in kako ostati varen, medtem ko pridobivate samozavest.',
    ],
    sections: [
      {
        title: 'Napihnite do specifikacije, ne po občutku',
        body: 'Napihnite desko do nominalnega tlaka (običajno 15 PSI) z manometrom na črpalki. Deska pri 10 PSI je na travi v redu, na vodi pa se hudo upogiba. Preverjajte tlak v toplejših dneh — sonce segreva zrak v deski in dviguje tlak.',
      },
      {
        title: 'Prvi koraki na deski',
        body: 'Krenite iz plaže ali plitvega vhoda, najprej klečite, nato stopite eno nogo za drugo čez osrednjo črto. Držite stopala v širini ramen, kolena mehko upognjena in glejte horizont — deska sledi vašemu pogledu.',
      },
      {
        title: 'Osnovni zamah',
        body: 'Sezite z veslom naprej, potopite lopatico v celoti in jo povlecite ob deski, medtem ko vrtite trup. Menjujte strani vsakih nekaj zamahov, da plujete naravnost; za zavoj uporabite nekaj širokih zamahov na eni strani.',
      },
      {
        title: 'Najprej vadite padec',
        body: 'Padec v vodo je del učenja. Vadite ponovni vzpon na desko v plitvi vodi: doplavajte do osrednjega ročaja, z nogami brcite proti površini in se z enim gibom povlecite na desko.',
      },
    ],
    faqs: [
      { q: 'Koliko časa traja, da se naučite SUP?', a: 'Večina ljudi že v prvi urni seji udobno vesla v mirni vodi. Samozavest pri zavojih, vetru in dolgih razdaljah se gradi skozi več sej.' },
      { q: 'Ali moram biti v formi?', a: 'Ne — SUP je zelo dostopen. Z rednim veslanjem boste naravno razvili ravnotežje, moč trupa in vzdržljivost.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Napihljiva ali trda deska',
    intro: [
      'Dve družini konstrukcij zmagata v različnih scenarijih. Tukaj je poštena primerjava za rekreativne veslače, klube in ponudnike najema.',
    ],
    sections: [
      {
        title: 'Prenosljivost in shranjevanje',
        body: 'Napihljive deske se izpustijo in spravijo v nahrbtnik, ki gre v prtljažnik avtomobila, v kombi ali v shrambo stanovanja — in so standardna izbira za potovanja. Trde deske zahtevajo strešne nosilce, prostor za shranjevanje in bolj previdno ravnanje.',
      },
      {
        title: 'Trdnost in zmogljivost',
        body: 'Premium trde deske so trša in odzivnejša pri visoki ravni zmogljivosti. Pri rekreativnih hitrostih se dobro izdelana drop-stitch napihljiva deska pri 15–20 PSI primerljivo izkaže, pri delu stroškov shranjevanja.',
      },
      {
        title: 'Vzdržljivost',
        body: 'Napihljive PVC deske brez posledic prenesejo praske s pomolov in udarce ob breg, ki bi poškodovali trdo lupino — ključni razlog, da flote za najem in letovišča izbirajo napihljive deske za vsakodnevno uporabo gostov.',
      },
      {
        title: 'Skupni stroški lastništva',
        body: 'Napihljive deske stanejo manj za prevoz, shranjevanje in vzdrževanje in prenesejo bolj grobo ravnanje. Za večino uporabnikov in večino flot je napihljiva deska boljša vrednost na celoto.',
      },
    ],
    faqs: [
      { q: 'Kaj je boljše za začetnike?', a: 'Napihljive deske — stabilne, odpuščajoče napake, enostavne za shranjevanje in dovolj vzdržljive za praske, ki jih povzročajo začetniki.' },
      { q: 'Ali je lahko napihljivi SUP tako hiter kot trda deska?', a: 'Pri rekreativnih hitrostih je razlika majhna. Trde deske kategorično zmagajo le na tekmovanjih in v scenarijih z najvišjo zmogljivostjo.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Nasveti za varnost na vodi',
    intro: [
      'Varna seja je prijetna seja. Te osnove enako veljajo za jezera, reke in veslanje ob obali.',
    ],
    sections: [
      {
        title: 'Preverjajte veter in napoved',
        body: 'Veter s kopnega je klasična past SUP: odnese vas dlje od brega, kot lahko veslate nazaj. Preverite napoved, ob dvomu pa ostanite v zavarovanih vodah.',
      },
      {
        title: 'Vedno nosite varnostno vrvico',
        body: 'Zvita varnostna vrvica drži vašo desko na razdaljo ene roke, če padete — deska je vaš rešilni pripomoček. Izberite vrvico glede na razmere: zvito za mirno vodo, ravno za surf.',
      },
      {
        title: 'PFD in osebna varnost',
        body: 'Nosite rešilni jopič, kadar razmere ali predpisi to zahtevajo. Nosite žvižg, povejte nekomu svojo progo in čas vračanja ter razmislite o telefonu v vodotesnem etuiju.',
      },
      {
        title: 'Poznajte svoje meje',
        body: 'Z izkušnjami napredujte v mirni vodi, preden se spopadete z vetrom ali tokom. Spoštujte hladno vodo — hitro izčrpava moč. In nikoli ne vesljajte sami v oddaljenih ali odprtih vodah brez načrta.',
      },
    ],
    faqs: [
      { q: 'Ali potrebujem rešilni jopič na SUP?', a: 'Zahteve se razlikujejo po državah in vodah. Tudi tam, kjer ni obvezen, sta varnostna vrvica in rešilni jopič odgovorno izhodišče, otroci pa naj vedno nosijo pravilno nastavljen PFD.' },
      { q: 'Ali je veslanje SUP na jezeru varno?', a: 'Da — mirna jezera so idealna za učenje. Preverite smer vetra, ostanite vidni ladijskemu prometu in se izogibajte prometnim ladijskim progam.' },
    ],
    related: [
      { label: 'Varnostna oprema na naših platformah', href: '/sl/products' },
      { label: 'Kontrola kakovosti v tovarni', href: '/sl/quality' },
      { label: 'Izberite svojo prvo desko', href: '/sl/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Kako izbrati tovarno OEM za deske SUP po meri',
    intro: [
      'Nakup napihljivih veslaških desk pod lastno znamko se v osnovi izvede na eni odločitvi: kateri tovarni boste zaupali svojo prvo serijo. Tukaj je, kako oceniti proizvajalca desk SUP po meri, preden pošljete PO.',
    ],
    sections: [
      {
        title: 'Začnite s poskusnim naročilom, ne s pogajanjem o MOQ',
        body: 'Tovarna, ki govori samo o minimumih, je znak trgovske pisarne in ne tovarne. Pravi proizvajalci ponujajo stopnjevane minimume — serije co-branding od 5–10 kosov, pilotne serije od 20–50 kosov, standardno serijsko proizvodnjo 90–100+ kosov na zvitek materiala 150 m in projekte s povsem lastnim kalupom na ravni prostornine. Naročite najprej majhno serijo: preveri komunikacijo, disciplino specifikacij in kakovost vzorca, ne da bi tvegali celoten zagon.',
      },
      {
        title: 'Preverite, kaj se dejansko izdeluje na kraju',
        body: 'Proizvodnja desk SUP drop-stitch ima štiri ključne faze: laminacija materialov, varjenje, tisk in sestavljanje. Prava tovarna vse to opravlja pod eno streho in vam omogoča revizijo proizvodnega prostora. Če vam prodajalec ne more pokazati proizvodne linije, najverjetneje kupujete prek posrednika brez nadzora nad kakovostjo ali rokom.',
      },
      {
        title: 'Vzorci morajo ustrezati serijski proizvodnji',
        body: 'Ročno dodelan vzorec je lahek; dosledna serijska proizvodnja je težka. Vprašajte, kako tovarna nadzoruje ponovljivost: zapisi serij materialov, parametri varjenja in QC checklist, ki gre čez vsako posamično desko — ne le čez tisto, ki jo odobrite.',
      },
      {
        title: 'Poznajte svoje stroške pred PO',
        body: 'Dobite popolno sliko stroškov pisno: cena na kos glede na količino, stroški orodij ali kalupa, če želite novo obliko, priprava grafik in tiska ter embalaža.',
      },
      {
        title: 'Zahtevajte inšpekcijo tretje osebe',
        body: 'Renomirane tovarne SUP OEM sprejemajo inšpekcije pred odpošiljanjem — mnoge znamke rezervirajo QC obisk tretje osebe za vsak kontejner. Potrdite, da tovarna lahko uredi inšpekcije vzorcev in proizvodnih serij ter da se zavrnjeni kosi (na primer deske, ki izgubijo več kot 5% tlaka) izločijo iz serije.',
      },
      {
        title: 'Roki, ki se držijo',
        body: 'Pri napihljivih SUP pričakujte vzorce v 7–12 dneh in proizvodnjo serije v 25–35 dneh po potrjenem PO in akontaciji, plus čas za orodja, kadar naročate nov kalup. Tovarna, ki navaja dramatično krajše roke od vseh drugih, citira iz brošure in ne po proizvodnem koledarju.',
      },
    ],
    faqs: [
      { q: 'Kakšna je minimalna količina naročila desk SUP po meri?', a: 'Stopnjevani minimumi so standard: 1–2 kosa za vzorce, 5–10 kosov za co-branding, 20–50 kosov za pilotno serijo in 90–100+ kosov na zvitek materiala 150 m za standardno prostornino; projekti s povsem lastnim kalupom se proizvajajo na ravni prostornine.' },
      { q: 'Ali lahko vidim vzorec pred serijsko proizvodnjo?', a: 'Da — vzorci so pripravljeni v 7–12 dneh. Večina tovarn stroške vzorca in kalupa dobropiše vašemu prvemu proizvodnemu naročilu, ko ga potrdite.' },
      { q: 'Kako preverim, da je dana tovarna SUP prava?', a: 'Zahtevajte video ogled proizvodnega prostora v živo, preverite dejanski naslov tovarne v Qingdaju ali drugem proizvodnem centru in zahtevajte dokumentacijo prejšnjih izvoznih naročil. Poskusna naročila so končni dokaz.' },
      { q: 'Kaj mora vključevati ponudba tovarne SUP?', a: 'Cena deske na kos, stroški orodij ali kalupa, priprava grafik, embalaža, pogoji QC in inšpekcije ter plačilni pogoji.' },
    ],
    related: [
      { label: 'Naša proizvodnja OEM / ODM', href: '/sl/oem-manufacturing' },
      { label: 'Proces razvoja izdelka SUP', href: '/sl/product-development' },
      { label: 'Zmogljivost in tovarna', href: '/sl/factory' },
      { label: 'Kako nadzorujemo kakovost — 7 kontrolnih točk', href: '/sl/quality' },
      { label: 'Smernice za MOQ in prilagodljivo znamko (PDF)', href: '/sl/oem-moq-guide' },
      { label: 'Preverite nas: zaupanje in tovarniška zagotovila', href: '/sl/oem-trust-assurance' },
      { label: 'Začnite projekt SUP po meri', href: '/sl/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP zasebne znamke: kaj od tovarne dejansko dobite',
    intro: [
      'Zasebna znamka je najhitrejša pot do zagona znamke SUP: vaš logotip na preizkušeni platformi, brez stroškov in tveganja načrtovanja deske iz nič. Tukaj je, kaj sodelovanje s proizvajalcem desk SUP po meri dejansko vključuje.',
    ],
    sections: [
      {
        title: 'Zasebna znamka pomeni preizkušene platforme',
        body: 'Izhajate iz platform, ki jih tovarna že proizvaja in preizkuša — all-around, touring, joga, tekmovalne in druge. Tovarna prilagodi znamko, grafike in obdelavo, kar drži stroške nizke in roke kratke. Minimumi so stopnjevani: co-branding od 5–10 kosov, pilotne serije od 20–50 kosov in 90–100+ kosov na zvitek materiala 150 m za standardno prostornino zasebne znamke.',
      },
      {
        title: 'Znamka se ne konča z logotipom',
        body: 'Zasebna znamka zajema tisk vašega logotipa (digitalni ali sitotisk), barvne sheme po meri, po obliki izrezane protizdrsne EVA podloge z vašim logotipom, znamko dodatkov (veslo, črpalka, varnostna vrvica), oblikovanje trgovske škatle in celo displeje na prodajnem mestu. Pošljite svoje grafike in tovarna pripravi vizualni predogled pred proizvodnjo.',
      },
      {
        title: 'Kaj tovarna prevzame namesto vas',
        body: 'Tovarna SUP s celotnim spektrom storitev upravlja pripravo grafik, sourcing materialov, izdelavo vzorcev, 100-točkovni QC checklist sestavljanja, preizkuse tlaka in izvozno dokumentacijo (faktura, packing list, certifikat o izvoru). Vi pregledate predloge in odobrite vzorec — tovarna upravlja vse ostalo.',
      },
      {
        title: 'Vaše ostane: znamka, trg, stranka',
        body: 'Pri sporazumu zasebne znamke tovarna proizvaja deske, znamka pa je vaša. Renomirani proizvajalci ne prodajajo na drobno lastnih desk na vašem trgu in ne prodajajo vašega oblikovanja po meri drugim. V ponudbi zahtevajte ekskluzivnost trga.',
      },
      {
        title: 'Stroški: vzorec, kalup, priprava grafik',
        body: 'Pričakujte tri vrste pristojbin: pristojbine za vzorce (pripravljeni v 7–12 dneh), stroške orodij, kadar je potreben nov kalup (minimum na ravni prostornine), in pripravo grafik za tisk. Večina tovarn stroške vzorca in kalupa dobropiše vašemu prvemu proizvodnemu naročilu.',
      },
      {
        title: 'Od PO do gotove serije',
        body: 'Tipičen potek zasebne znamke: akontacija 30% zažene proizvodnjo, proizvodnja serije se zaključi v 25–35 dneh po potrjenem PO in akontaciji, preostanek pa se poravna po odobreni seriji. V prvem naročilu predvidite proračun za celotno serijo.',
      },
    ],
    faqs: [
      { q: 'Kakšna je minimalna količina naročila desk SUP zasebne znamke?', a: 'Serije co-branding od 5–10 kosov, pilotne serije od 20–50 kosov in standardna prostornina zasebne znamke 90–100+ kosov na zvitek materiala 150 m; projekti s povsem lastnim kalupom se proizvajajo na ravni prostornine.' },
      { q: 'Ali lahko pošljem lastni logotip in grafike?', a: 'Da — pošljite svoj logotip in grafike; tovarna pred proizvodnjo pripravi vizualni predogled, da odobrite barve, postavitev in obdelavo.' },
      { q: 'Je moje oblikovanje SUP po meri izključno za mojo znamko?', a: 'Da, pri standardnih pogojih zasebne znamke. Zahtevajte klavzulo o ekskluzivnosti v kupnem sporazumu; tovarne kot naša vašega oblikovanja z znamko ne prodajajo naprej.' },
      { q: 'Koliko časa traja naročilo SUP zasebne znamke?', a: 'Vzorci se odpošljejo v 7–12 dneh; proizvodnja serije se zaključi v 25–35 dneh po potrjenem PO in akontaciji. Za prvo celotno serijo predvidite 8–12 tednov.' },
    ],
    related: [
      { label: 'Rešitve za SUP zasebne znamke', href: '/sl/solutions/private-label-sup' },
      { label: 'Prebrskajte preizkušene platforme', href: '/sl/products/all-around' },
      { label: 'Proizvodnja OEM / ODM', href: '/sl/oem-manufacturing' },
      { label: 'Začnite projekt SUP po meri', href: '/sl/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Nakup flot SUP za najem, letovišča in klube',
    intro: [
      'Kupci flot potrebujejo drugačne odgovore kot končni uporabniki: vzdržljivost na sejo, standardizirani rezervni deli, količine na ravni prostornine in dobavitelja, ki dostavlja sezono za sezono. Tukaj je, kaj načrtovati, preden naročite prvo floto.',
    ],
    sections: [
      {
        title: 'Standardizirajte eno ali dve specifikaciji',
        body: 'Delovanje flote stoji na standardizaciji: ena velikost deske (običajno 10′6″–11′0″ × 32″) za večino gostov, en vzdržljiv komplet, en nabor rezervnih delov. To poenostavi popravila, usposabljanje osebja, shranjevanje in ponovna naročila. Uprite se skušnjavi nakupa desetih različnih modelov.',
      },
      {
        title: 'Deske za intenzivno uporabo so drugačen izdelek',
        body: 'Najemna deska opravi na desetine ur na sezono. Zahtevajte debelejše plasti PVC, ojačane bočne trakove in dodatke za težjo uporabo v primerjavi s potrošniškimi deskami. Vprašajte tovarno, kako se specifikacija flote razlikuje od potrošniške različice — prave tovarne imajo oboje.',
      },
      {
        title: 'Uskladite količine s povpraševanjem',
        body: 'Izračunajte velikost flote glede na vsakodnevno rotacijo in dolžino sezone: 20–30 desk oskrbuje majhen najemni punkt, 100+ obremenjeno letovišče ali klub. Od tovarne zahtevite napotke o količinah, usklajene z vašim vzorcem povpraševanja.',
      },
      {
        title: 'Kupite rezervne dele skupaj s floto',
        body: 'Naročite rezervne ventile, popravilne komplete, črpalke, varnostne vrvice in vesla v istem PO — zdaj stanejo malo na kos, sredi sezone pa jih je težko najti. Od tovarne zahtevite priporočeno razmerje rezervnih delov (običajno 5–10% velikosti flote za potrošni material).',
      },
      {
        title: 'Naročajte pred sezono, ne med njo',
        body: 'Proizvodnja traja 25–35 dni po potrjenem PO in akontaciji. Da bi imeli pomladi deske na plaži, potrdite naročila pozno jeseni, da proizvodnja steče pred sezono.',
      },
      {
        title: 'Označite floto z znamko za višjo vrednost ob prodaji',
        body: 'Deske flote lahko nosijo vaš logotip, sistem številčenja najemov in barvno kodiranje po velikosti. Sitotisk logotipov na serije 200+ kosov se izplača, flota z znamko pa hkrati služi kot marketing na vodi.',
      },
    ],
    faqs: [
      { q: 'Kateri SUP je najboljši za najemno floto?', a: 'Vsestranska deska 10′6″–11′0″ × 32″ z ojačano konstrukcijo je industrijski standard — stabilna za začetnike, vzdržljiva za vsakodnevno uporabo in enostavna za vzdrževanje.' },
      { q: 'Koliko desek potrebuje najemna flota?', a: 'Načrtujte 20–30 desk za majhen najemni punkt, glede na rotacijo povečujte: 100+ kosov za obremenjena letovišča in klube. Rezervni deli naj predstavljajo 5–10% velikosti flote.' },
      { q: 'Ali lahko deske flote nosijo naš logotip?', a: 'Da — sitotisk logotipov, številčenje najemov in barvno kodirane palube po velikosti so standardne prilagoditve, še posebej izplačljive od 200 kosov.' },
      { q: 'Koliko časa traja naročilo flote?', a: 'Vzorci v 7–12 dneh, proizvodnja v 25–35 dneh po potrjenem PO in akontaciji — zato naročila flote oddajte dovolj zgodaj pred začetkom sezone.' },
    ],
    related: [
      { label: 'Rešitve za letovišča in klube', href: '/sl/solutions/resort-sup' },
      { label: 'Primer najemne flote', href: '/sl/projects/rental-fleet-multi-site' },
      { label: 'Platforme, primerne za flote', href: '/sl/products/all-around' },
      { label: 'Pogovor s projektnim specialistom', href: '/sl/contact' },
    ],
  },
]

export const GUIDES_SR: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Како изабрати свој SUP',
    intro: [
      'Избор ваше прве надуване даске SUP у основи се своди на величину даске, ширину, конструкцију и садржај комплеата. Ево шта је важно — једноставним језиком.',
    ],
    sections: [
      {
        title: 'Дужина и запремина',
        body: 'Дуже даске (11–12 ft) сваким замахом клизају даље и држе равнији смер — идеалне за touring и веслање на дуге раздаљине. Краће даске се лакше окрећу. За већину веслача је универзална даска 10′6″–11′0″ златна средина.',
      },
      {
        title: 'Ширина и стабилност',
        body: 'Ништа не утиче на стабилност као ширина. Палуба ширине 32 инча попустљива је према почетницима и довољно стабилна за јогу; 30-инчне даске одговарају лакшим или искуснијим веслачима који траже брзину и окретност.',
      },
      {
        title: 'Квалитет конструкције',
        body: 'Тражите drop-stitch PVC језгро војног стандарда са номиналним притиском од најмање 15 PSI, двослојну PVC ламинацију и ојачане бочне траке. Управо они одређују колико даска делује чврсто на додир и колико дуго издржава при свакодневној употреби.',
      },
      {
        title: 'Шта мора бити у комплету',
        body: 'Потпун комплет штеди новац и бриге: даска, троделно подесиво весло, пумпа са двоструким дејством и манометром, увијена безбедносна врпца, пераја, путни ранац и комплет за поправке.',
      },
    ],
    faqs: [
      { q: 'Које величине SUP даску требам?', a: 'Већина почетника бира универзалну даску око 11′0″ × 32″ × 6″ — стабилна, свестрана и једноставна за транспорт. Тежи веслачи или они који желе раздаљине нека изаберу већу величину.' },
      { q: 'Да ли је надувани SUP једнако чврст као чврста даска?', a: 'Савремена drop-stitch надувана даска при 15–20 PSI по чврстоћи се приближава чврстој дасци улазног нивоа, уз предност што се пакује у ранац.' },
    ],
    related: [
      { label: 'Прегледајте наше SUP платформе', href: '/sr/products' },
      { label: 'Надувана или чврста даска', href: '/sr/inflatable-vs-hardboard' },
      { label: 'OEM производња', href: '/sr/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Водич за веслање за почетнике',
    intro: [
      'Све што вам треба за прве сате на води: надувавање, први усправни став, основни замах и како остати безбедан док стичете самопоуздање.',
    ],
    sections: [
      {
        title: 'Надувајте до спецификације, не по осећају',
        body: 'Надувајте даску до номиналног притиска (обично 15 PSI) уз манометар на пумпи. Даска при 10 PSI је на трави у реду, али се на води јако савија. Проверавајте притисак у топлијим данима — сунце загрева ваздух у дасци и подиже притисак.',
      },
      {
        title: 'Први кораци на дасци',
        body: 'Крените са плаже или плитког улаза, прво на коленима, затим ставите једну ногу за другом преко средишње линије. Држите стопала у ширини рамена, колена меко савијена и гледајте хоризонт — даска прати ваш поглед.',
      },
      {
        title: 'Основни замах',
        body: 'Сежите веслом унапред, потпуно потопите лопатицу и повуците је уз даску док ротирате труп. Мењајте стране сваких неколико замаха да пловите право; за скретање употребите неколико широких замаха на једној страни.',
      },
      {
        title: 'Прво вежбајте пад',
        body: 'Пад у воду део је учења. Вежбајте поновни успон на даску у плиткој води: допливајте до средишње ручке, ногама се одгурните према површини и једним покретом се повуците на даску.',
      },
    ],
    faqs: [
      { q: 'Колико времена треба да научите SUP?', a: 'Већина људи већ у првом часу удобно весла у мирној води. Самопоуздање у скретању, ветру и дугим раздаљинама гради се кроз неколико сесија.' },
      { q: 'Да ли морам да будем у форми?', a: 'Не — SUP је врло приступачан. Редовним веслањем природно ћете развити равнотежу, снагу трупа и издржљивост.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Надувана или чврста даска',
    intro: [
      'Две породице конструкција побеђују у различитим сценаријима. Ево поштеног поређења за рекреативне веслаче, клубове и изнајмљиваче.',
    ],
    sections: [
      {
        title: 'Преносивост и чување',
        body: 'Надуване даске се испусте и сместе у ранац који стаје у пртљажник аутомобила, комби или оставу стана — и стандардни су избор за путовања. Чврсте даске захтевају носаче на крову, простор за чување и опрезније руковање.',
      },
      {
        title: 'Чврстоћа и перформансе',
        body: 'Премиум чврсте даске су чвршће и одзивније на високом нивоу перформанси. При рекреативним брзинама добро израђена drop-stitch надувана даска при 15–20 PSI показује се упоредиво, уз део трошкова чувања.',
      },
      {
        title: 'Издржљивост',
        body: 'Надуване PVC даске без последица подносе огреботине са молова и ударце о обалу који би оштетили чврсту шкољку — кључни разлог што флоте за изнајмљивање и одмаралишта бирају надуване даске за свакодневну употребу гостију.',
      },
      {
        title: 'Укупни трошкови власништва',
        body: 'Надуване даске коштају мање за транспорт, чување и одржавање и подносе грубље руковање. За већину корисника и већину флота надувана даска је боља укупна вредност.',
      },
    ],
    faqs: [
      { q: 'Шта је боље за почетнике?', a: 'Надуване даске — стабилне, опраштају грешке, једноставне за чување и довољно издржљиве за огреботине које праве почетници.' },
      { q: 'Да ли надувани SUP може бити једнако брз као чврста даска?', a: 'При рекреативним брзинама разлика је мала. Чврсте даске убедљиво побеђују само на такмичењима и у сценаријима са највишим перформансама.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Савети за безбедност на води',
    intro: [
      'Безбедна сесија је пријатна сесија. Ове основе једнако важе за језера, реке и веслање уз обалу.',
    ],
    sections: [
      {
        title: 'Проверавајте ветар и прогнозу',
        body: 'Ветар са копна класична је SUP замка: однесе вас даље од обале него што можете извеслати назад. Проверите прогнозу, а у сумњи останите у заклоњеним водама.',
      },
      {
        title: 'Увек носите безбедносну врпцу',
        body: 'Увијена безбедносна врпца држи вашу даску на удаљености једне руке ако паднете — даска је ваш спасилачки прибор. Изаберите врпцу према условима: увијену за мирну воду, равну за surf.',
      },
      {
        title: 'PFD и лична безбедност',
        body: 'Носите спасилачки прслук када услови или прописи то захтевају. Носите звиждаљку, реците некоме своју руту и време повратка и размислите о телефону у водонепропусној футроли.',
      },
      {
        title: 'Познајте своје границе',
        body: 'Са искуством напредујте у мирној води пре него што се суочите са ветром или струјом. Поштујте хладну воду — брзо исцрпљује снагу. И никада не веслајте сами у удаљеним или отвореним водама без плана.',
      },
    ],
    faqs: [
      { q: 'Да ли ми треба спасилачки прслук на SUP?', a: 'Захтеви се разликују по државама и водама. И тамо где није обавезан, безбедносна врпца и спасилачки прслук одговорна су полазна тачка, а деца нека увек носе правилно подешен PFD.' },
      { q: 'Да ли је веслање SUP на језеру безбедно?', a: 'Да — мирна језера су идеална за учење. Проверите смер ветра, останите видљиви бродском саобраћају и клоните се прометних бродских рута.' },
    ],
    related: [
      { label: 'Безбедносна опрема на нашим платформама', href: '/sr/products' },
      { label: 'Контрола квалитета у фабрици', href: '/sr/quality' },
      { label: 'Изаберите своју прву даску', href: '/sr/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Како изабрати OEM фабрику за SUP даске по мери',
    intro: [
      'Набавка надуваних веслачких дасака под сопственим брендом у основи се своди на једну одлуку: којој фабрици ћете поверити своју прву серију. Ево како оценити произвођача SUP дасака по мери пре него што пошаљете PO.',
    ],
    sections: [
      {
        title: 'Почните са пробном поруџбином, не са преговарањем о MOQ',
        body: 'Фабрика која говори само о минимумима знак је трговачке канцеларије, а не фабрике. Прави произвођачи нуде степеноване минимуме — заједничко брендирање од 5–10 комада, пилотске серије од 20–50 комада, стандардну серијску производњу од 90–100+ комада по ролни материјала од 150 m и пројекте са потпуно сопственим калупом на нивоу запремине. Наручите прво малу серију: проверава комуникацију, дисциплину спецификација и квалитет узорка, а да не ризикујете читав покретање.',
      },
      {
        title: 'Проверите шта се заиста производи на лицу места',
        body: 'Производња drop-stitch SUP дасака има четири кључне фазе: ламинација материјала, заваривање, штампа и склапање. Права фабрика све то обавља под једним кровом и омогућава вам ревизију производног простора. Ако вам продавац не може показати производну линију, највероватније купујете преко посредника без контроле над квалитетом или роком.',
      },
      {
        title: 'Узорци морају одговарати серијској производњи',
        body: 'Ручно дотеран узорак је лак; доследна серијска производња је тежа. Питајте како фабрика контролише поновљивост: записници серија материјала, параметри заваривања и QC checklist који пролази кроз сваку појединачну даску — не само кроз ону коју одобравате.',
      },
      {
        title: 'Познајте своје трошкове пре PO',
        body: 'Добијете потпуну слику трошкова писмено: цена по комаду према количини, трошкови алата или калупа ако желите нови облик, припрема графика и штампе и паковање.',
      },
      {
        title: 'Затражите инспекцију треће стране',
        body: 'Реномиране SUP OEM фабрике прихватају инспекције пре отпреме — многи брендови резервишу QC посету треће стране за сваки контејнер. Потврдите да фабрика може да организује инспекције узорака и производних серија и да се одбијени комади (на пример даске које изгубе више од 5% притиска) издвајају из серије.',
      },
      {
        title: 'Рокови који се држе',
        body: 'Код надуваних SUP очекујте узорке за 7–12 дана и производњу серије за 25–35 дана после потврђеног PO и депозита, плус време за алате када наручите нови калуп. Фабрика која наводи драматично краће рокове од свих осталих цитира из брошуре, а не из производног календара.',
      },
    ],
    faqs: [
      { q: 'Која је минимална количина поруџбине SUP дасака по мери?', a: 'Степеновани минимуми су стандард: 1–2 комада за узорке, 5–10 комада за заједничко брендирање, 20–50 комада за пилотску серију и 90–100+ комада по ролни материјала од 150 m за стандардну запремину; пројекти са потпуно сопственим калупом производе се на нивоу запремине.' },
      { q: 'Могу ли да видим узорак пре серијске производње?', a: 'Да — узорци су спремни за 7–12 дана. Већина фабрика трошак узорка и калупа кредитује вашој првој производној поруџбини када је потврдите.' },
      { q: 'Како да проверим да ли је одређена SUP фабрика права?', a: 'Затражите видео обилазак производног простора уживо, проверите стварну адресу фабрике у Ћингдаоу или другом производном центру и потражите документацију претходних извозних поруџбина. Пробне поруџбине су коначни доказ.' },
      { q: 'Шта мора да обухвата понуда SUP фабрике?', a: 'Цена даске по комаду, трошкови алата или калупа, припрема графика, паковање, услови QC и инспекције и услови плаћања.' },
    ],
    related: [
      { label: 'Наша OEM / ODM производња', href: '/sr/oem-manufacturing' },
      { label: 'Процес развоја производа SUP', href: '/sr/product-development' },
      { label: 'Капацитет и фабрика', href: '/sr/factory' },
      { label: 'Како контролишемо квалитет — 7 контролних тачака', href: '/sr/quality' },
      { label: 'Смернице за MOQ и прилагодљив бренд (PDF)', href: '/sr/oem-moq-guide' },
      { label: 'Проверите нас: поверење и фабричке гаранције', href: '/sr/oem-trust-assurance' },
      { label: 'Започните пројекат SUP по мери', href: '/sr/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP приватног бренда: шта од фабрике заиста добијате',
    intro: [
      'Приватни бренд најбржи је пут до покретања SUP бренда: ваш лого на провереној платформи, без трошкова и ризика планирања даске из нуле. Ево шта сарадња са произвођачем SUP дасака по мери заиста обухвата.',
    ],
    sections: [
      {
        title: 'Приватни бренд значи проверене платформе',
        body: 'Полазите од платформи које фабрика већ производи и тестира — all-around, touring, јога, тркачке и друге. Фабрика прилагођава бренд, графике и обраду, што држи трошкове ниским а рокове кратким. Минимуми су степеновани: заједничко брендирање од 5–10 комада, пилотске серије од 20–50 комада и 90–100+ комада по ролни материјала од 150 m за стандардну запремину приватног бренда.',
      },
      {
        title: 'Бренд се не завршава логоом',
        body: 'Приватни бренд обухвата штампу вашег логотипа (дигитална или ситоштампа), шеме боја по мери, по облику изрезане антиклизне EVA подлоге са вашим логоом, брендирање опреме (весло, пумпа, безбедносна врпца), дизајн малопродајне кутије па чак и дисплеје на месту продаје. Пошаљите своје графике и фабрика припрема визуелни преглед пре производње.',
      },
      {
        title: 'Шта фабрика преузима уместо вас',
        body: 'SUP фабрика са пуним спектром услуга управља припремом графика, sourcing материјала, израдом узорака, 100-тачкастим QC checklist склапања, тестовима притиска и извозном документацијом (фактура, packing list, сертификат о пореклу). Ви прегледате предлоге и одобрите узорак — фабрика управља свим осталим.',
      },
      {
        title: 'Ваше остаје: бренд, тржиште, клијент',
        body: 'При споразуму приватног бренда фабрика производи даске, а бренд је ваш. Реномирани произвођачи не продају на мало сопствене даске на вашем тржишту и не препродају ваш дизајн по мери другима. Затражите ексклузивност тржишта у понуди.',
      },
      {
        title: 'Трошкови: узорак, калуп, припрема графика',
        body: 'Очекујте три врсте накнада: накнаде за узорке (спремни за 7–12 дана), трошкове алата када је потребан нови калуп (минимум на нивоу запремине) и припрему графика за штампу. Већина фабрика трошак узорка и калупа кредитује вашој првој производној поруџбини.',
      },
      {
        title: 'Од PO до готове серије',
        body: 'Типичан ток приватног бренда: депозит од 30% покреће производњу, производња серије се завршава за 25–35 дана после потврђеног PO и депозита, а остатак се намирује по одобреној серији. У првој поруџбини предвидите буџет за целу серију.',
      },
    ],
    faqs: [
      { q: 'Која је минимална количина поруџбине SUP дасака приватног бренда?', a: 'Заједничко брендирање од 5–10 комада, пилотске серије од 20–50 комада и стандардна запремина приватног бренда од 90–100+ комада по ролни материјала од 150 m; пројекти са потпуно сопственим калупом производе се на нивоу запремине.' },
      { q: 'Могу ли да пошаљем сопствени лого и графике?', a: 'Да — пошаљите свој лого и графике; фабрика пре производње припрема визуелни преглед да одобрите боје, распоред и обраду.' },
      { q: 'Да ли је мој дизајн SUP по мери искључиво за мој бренд?', a: 'Да, при стандардним условима приватног бренда. Затражите клаузулу о ексклузивности у купопродајном споразуму; фабрике као наша не препродају ваш брендирани дизајн.' },
      { q: 'Колико траје поруџбина SUP приватног бренда?', a: 'Узорци се шаљу за 7–12 дана; производња серије се завршава за 25–35 дана после потврђеног PO и депозита. За прву целу серију предвидите 8–12 недеља.' },
    ],
    related: [
      { label: 'Решења за SUP приватног бренда', href: '/sr/solutions/private-label-sup' },
      { label: 'Прегледајте проверене платформе', href: '/sr/products/all-around' },
      { label: 'OEM / ODM производња', href: '/sr/oem-manufacturing' },
      { label: 'Започните пројекат SUP по мери', href: '/sr/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Набавка SUP флота за изнајмљивање, одмаралишта и клубове',
    intro: [
      'Купци флота требају другачије одговоре од крајњих корисника: издржљивост по сесији, стандардизовани резервни делови, количине на нивоу запремине и добављач који испоручује сезону за сезоном. Ево шта планирати пре него што наручите прву флоту.',
    ],
    sections: [
      {
        title: 'Стандардизујте једну или две спецификације',
        body: 'Рад флоте стоји на стандардизацији: једна величина даске (обично 10′6″–11′0″ × 32″) за већину гостију, један издржљив комплет, један сет резервних делова. То поједностављује поправке, обуку особља, чување и поновне поруџбине. Одуприте се искушењу да купите десет различитих модела.',
      },
      {
        title: 'Даске за интензивну употребу другачији су производ',
        body: 'Даска за изнајмљивање одради десетине сати по сезони. Затражите дебље слојеве PVC, ојачане бочне траке и ојачања за тежу употребу у поређењу са потрошачким даскама. Питајте фабрику како се спецификација флоте разликује од потрошачке верзије — праве фабрике имају обе.',
      },
      {
        title: 'Ускладите количине са потражњом',
        body: 'Израчунајте величину флоте према свакодневној ротацији и дужини сезоне: 20–30 дасака опслужује мању тачку за изнајмљивање, 100+ оптерећено одмаралиште или клуб. Од фабрике затражите смернице о количинама, усклађене са вашим обрасцем потражње.',
      },
      {
        title: 'Купите резервне делове заједно са флотом',
        body: 'Наручите резервне вентиле, комплете за поправке, пумпе, безбедносне врпце и весла у истом PO — сада коштају мало по комаду, а усред сезоне их је тешко наћи. Од фабрике затражите препоручени однос резервних делова (обично 5–10% величине флоте за потрошни материјал).',
      },
      {
        title: 'Наручујте пре сезоне, не усред ње',
        body: 'Производња траје 25–35 дана после потврђеног PO и депозита. Да бисте на плажи имали даске у пролеће, потврдите поруџбине крајем јесени, да производња крене пре сезоне.',
      },
      {
        title: 'Обележите флоту брендом ради веће вредности при продаји',
        body: 'Даске флоте могу носити ваш лого, систем нумерисања изнајмљивања и бојно кодирање по величини. Ситоштампа логотипа на серије од 200+ комада се исплати, а брендирана флота истовремено служи као маркетинг на води.',
      },
    ],
    faqs: [
      { q: 'Који SUP је најбољи за флоту за изнајмљивање?', a: 'Универзална даска 10′6″–11′0″ × 32″ са ојачаном конструкцијом индустријски је стандард — стабилна за почетнике, издржљива за свакодневну употребу и једноставна за одржавање.' },
      { q: 'Колико дасака треба флота за изнајмљивање?', a: 'Планирајте 20–30 дасака за мању тачку изнајмљивања, повећавајте према ротацији: 100+ комада за оптерећена одмаралишта и клубове. Резервни делови нека чине 5–10% величине флоте.' },
      { q: 'Могу ли даске флоте да носе наш лого?', a: 'Да — ситоштампа логотипа, нумерисање изнајмљивања и бојно кодиране палубе по величини стандардна су прилагођавања, посебно исплатива од 200 комада.' },
      { q: 'Колико траје поруџбина флоте?', a: 'Узорци за 7–12 дана, производња за 25–35 дана после потврђеног PO и депозита — зато поруџбине флоте предајте довољно рано пре почетка сезоне.' },
    ],
    related: [
      { label: 'Решења за одмаралишта и клубове', href: '/sr/solutions/resort-sup' },
      { label: 'Пример флоте за изнајмљивање', href: '/sr/projects/rental-fleet-multi-site' },
      { label: 'Платформе погодне за флоте', href: '/sr/products/all-around' },
      { label: 'Разговор са пројектним специјалистом', href: '/sr/contact' },
    ],
  },
]

export const GUIDES_HE: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'איך לבחור את לוח ה-SUP שלכם',
    intro: [
      'בחירת לוח ה-SUP המתנפח הראשון שלכם מסתכמת בגודל הלוח, ברוחב, במבנה ובתכולת החבילה. הנה מה שחשוב, בשפה פשוטה.',
    ],
    sections: [
      {
        title: 'אורך ונפח',
        body: 'לוחות ארוכים יותר (11–12 ft) מחליקים רחוק יותר בכל תנופת משוט ושומרים על קו ישר — אידיאלי לטיולים ולחתירה למרחקים. לוחות קצרים יותר מסתובבים בקלות רבה יותר. לרוב הרוכבים, לוח all-around בגודל 10′6″–11′0″ הוא נקודת האיזון.',
      },
      {
        title: 'רוחב ויציבות',
        body: 'הרוחב משפיע על היציבות יותר מכל גורם אחר. סיפון ברוחב 32 אינץ׳ סלחני למתחילים ויציב מספיק ליוגה; לוחות ברוחב 30 אינץ׳ מתאימים לחותרים קלים יותר או מנוסים יותר שרוצים מהירות וזריזות.',
      },
      {
        title: 'איכות מבנה',
        body: 'חפשו ליבת drop-stitch מ-PVC בדרגה צבאית המדורגת ל-15 PSI לפחות, למינציה של PVC דו-שכבתית ורצועות שפה מחוזקות. אלה קובעים כמה קשיח ירגיש הלוח וכמה זמן יחזיק מעמד בשימוש יומיומי.',
      },
      {
        title: 'מה צריך להיות בחבילה',
        body: 'חבילה מלאה חוסכת כסף וטרחה: לוח, משוט מתכוונן בשלושה חלקים, משאבה דו-פעולתית עם מד לחץ, רצועה מסולסלת, סנפירים, תיק נשיאה וערכת תיקון.',
      },
    ],
    faqs: [
      { q: 'באיזה גודל של לוח SUP אני צריך?', a: 'רוב המתחילים בוחרים לוח all-around בגודל 11′0″ × 32″ × 6″ בערך — יציב, מגוון וקל להובלה. רוכבים כבדים יותר או חותרים שרוצים מרחק צריכים לעלות בגודל.' },
      { q: 'האם לוח SUP מתנפח קשיח כמו לוח קשיח?', a: 'לוח drop-stitch מתנפח מודרני בלחץ 15–20 PSI מתקרב לקשיחות של לוח קשיח ברמת כניסה, עם היתרון שהוא נארז לתוך תיק גב.' },
    ],
    related: [
      { label: 'עיינו בפלטפורמות ה-SUP שלנו', href: '/he/products' },
      { label: 'מתנפח מול לוח קשיח', href: '/he/inflatable-vs-hardboard' },
      { label: 'ייצור OEM', href: '/he/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'מדריך חתירה למתחילים',
    intro: [
      'כל מה שאתם צריכים למפגשים הראשונים שלכם על המים: ניפוח, העמידה הראשונה, תנועת החתירה הבסיסית, ואיך להישאר בטוחים בזמן שאתם בונים ביטחון.',
    ],
    sections: [
      {
        title: 'נפחו לפי מפרט, לא לפי תחושה',
        body: 'נפחו עד ללחץ המדורג (בדרך כלל 15 PSI) בעזרת מד הלחץ במשאבה. לוח בלחץ 10 PSI מרגיש בסדר על הדשא אבל מתכופף מאוד על המים. בדקו את הלחץ בימים חמים — השמש מחממת את האוויר שבפנים ומעלה את הלחץ.',
      },
      {
        title: 'הצעדים הראשונים על הלוח',
        body: 'צאו למים מחוף או מכניסה רדודה, רכנו תחילה, ואז עמדו רגל אחר רגל על קו האמצע. החזיקו את כפות הרגליים ברוחב הכתפיים, ברכיים רכות, והביטו באופק — הלוח עוקב אחרי העיניים שלכם.',
      },
      {
        title: 'תנועת החתירה הבסיסית',
        body: 'הושיטו את המשוט קדימה, שקעו את הלהב במלואו, ומשכו אותו לאורך הלוח תוך סיבוב הגו. החליפו צדדים כמה תנופות כדי לשוט ישר; השתמשו בכמה תנועות סחיבה בצד אחד כדי להסתובב.',
      },
      {
        title: 'תרגלו את הנפילה קודם',
        body: 'ליפול למים הוא חלק מהלמידה. תרגלו עלייה חזרה ללוח במים רדודים: שחו אל ידית האמצע, בעטו את הרגליים אל פני המים, ומשכו את עצמכם על הלוח בתנועה אחת.',
      },
    ],
    faqs: [
      { q: 'כמה זמן לוקח ללמוד SUP?', a: 'רוב האנשים מצליחים לחתור בנוחות במים שקטים כבר במפגש הראשון שלהם, באורך שעה. ביטחון עם פניות, רוח ומרחק נבנה לאורך כמה מפגשים.' },
      { q: 'האם צריך להיות בכושר?', a: 'לא — SUP הוא ענף מאוד נגיש. אתם תבנו באופן טבעי שיווי משקל, כוח ליבה וסיבולת עם חתירה קבועה.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'מתנפח מול לוח קשיח',
    intro: [
      'לשתי משפחות המבנה יתרונות בתרחישים שונים. הנה ההשוואה הכנה לחותרים לפנאי, למועדונים ולמפעילי השכרה.',
    ],
    sections: [
      {
        title: 'ניידות ואחסון',
        body: 'לוחות מתנפחים מתרוקנים לתוך תיק גב שנכנס לתא מטען של מכונית, לקרוואן או לארון בדירה — והם הברירה המועדפת לטיולים. לוחות קשיחים דורשים מנשאי גג, שטח אחסון וטיפול זהיר יותר.',
      },
      {
        title: 'קשיחות וביצועים',
        body: 'לוחות קשיחים פרימיום קשיחים ורספונסיביים יותר ברמות ביצועים גבוהות. במהירויות פנאי, לוח drop-stitch מתנפח שנבנה היטב בלחץ 15–20 PSI מבצע באופן דומה, בשבריר מעלות האחסון.',
      },
      {
        title: 'עמידות',
        body: 'לוחות PVC מתנפחים מתעלמים משריטות מזח ומפגיעות חוף שהיו סודקות מעטפה קשיחה — סיבה מרכזית שציי השכרה ואתרי נופש בוחרים מתנפחים לשימוש אורחים יומיומי.',
      },
      {
        title: 'סך עלות בעלות',
        body: 'לוחות מתנפחים עולים פחות במשלוח, באחסון ובתחזוקה, והם שורדים טיפול גס יותר. לרוב המשתמשים ולרוב הציים, מתנפח הוא הערך הכולל הטוב יותר.',
      },
    ],
    faqs: [
      { q: 'מה טוב יותר למתחילים?', a: 'לוחות מתנפחים — יציבים, סלחניים, קלים לאחסון ועמידים מספיק לשריטות שמתחילים יוצרים.' },
      { q: 'האם לוח SUP מתנפח יכול להיות מהיר כמו לוח קשיח?', a: 'במהירויות פנאי ההבדל קטן. לוחות קשיחים מנצחים בבירור רק במרוצים ובתרחישי ביצועים גבוהים.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'טיפים לבטיחות במים',
    intro: [
      'מפגש בטוח הוא מפגש מהנה. היסודות האלה חלים באותה מידה על אגמים, נהרות וחתירה לחופים.',
    ],
    sections: [
      {
        title: 'בדקו רוח ותחזית',
        body: 'רוח ים היא המלכודת הקלאסית של SUP: היא דוחפת אתכם מהחוף מהר יותר משתוכלו לחתור בחזרה. בדקו את התחזית, ובמקרה של ספק הישארו במים מוגנים.',
      },
      {
        title: 'ענדו תמיד את הרצועה',
        body: 'רצועה מסולסלת שומרת את הלוח בהישג יד אם תיפלו — הלוח הוא אמצעי הציפה שלכם. בחרו רצועה מותאמת לתנאים: מסולסלת למים שקטים, ישרה לגלים.',
      },
      {
        title: 'אפוד הצלה ובטיחות אישית',
        body: 'ענדו אפוד ציפה כשהתנאים מצדיקים זאת, או כשהתקנות דורשות. שאו משרוקית, ספרו למישהו את המסלול ואת שעת החזרה, ושקלו טלפון בנרתיק אטום למים.',
      },
      {
        title: 'הכירו את הגבולות שלכם',
        body: 'צברו ניסיון במים שקטים לפני רוח או זרם. כבדו מים קרים — הם מנקזים כוח במהירות. ולעולם אל תחתרו לבד באזורים מרוחקים או במים פתוחים בלי תוכנית.',
      },
    ],
    faqs: [
      { q: 'האם צריך אפוד הצלה על לוח SUP?', a: 'הדרישות משתנות ממדינה למדינה וממקור מים למקור. גם היכן שזה לא חובה, רצועה בתוספת אפוד ציפה היא קו הבסיס האחראי, וילדים תמיד צריכים לענוד אפוד (PFD) מותאם.' },
      { q: 'האם בטוח לחתור SUP באגם?', a: 'כן — אגמים שקטים אידיאליים ללמידה. בדקו את כיוון הרוח, הישארו גלויים לתנועת סירות, והימנעו מנתיבי שיט עמוסים.' },
    ],
    related: [
      { label: 'ציוד בטיחות בפלטפורמות שלנו', href: '/he/products' },
      { label: 'בקרת איכות במפעל', href: '/he/quality' },
      { label: 'בחרו את הלוח הראשון שלכם', href: '/he/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'איך לבחור מפעל OEM ללוחות SUP בהתאמה אישית',
    intro: [
      'קניית לוחות פאדל מתנפחים תחת המותג שלכם מסתכמת בהחלטה אחת: לאיזה מפעל תבטחו את האצווה הראשונה שלכם. הנה איך להעריך יצרן SUP בהתאמה אישית לפני שאתם שולחים PO.',
    ],
    sections: [
      {
        title: 'התחילו מהזמנת ניסיון, לא מדיון על MOQ',
        body: 'מפעל שמדבר רק על מינימום הוא סימן לעמדת מסחר, לא למפעל. יצרנים אמיתיים מציעים מינימום בשכבות — מיתוג משותף מ-5–10 יחידות, אצוות פיילוט מ-20–50 יחידות, סדרות נפח סטנדרטיות מ-90–100+ לגליל של 150 m, ופרויקטים בעיצוב מותאם מלא בדרגת הנפח. הזמינו אצווה קטנה קודם: היא בודקת תקשורת, משמעות מפרט ואיכות דגימה בלי להמר על כל ההשקה.',
      },
      {
        title: 'בדקו מה באמת נעשה בבית המפעל',
        body: 'לייצור drop-stitch יש ארבעה שלבי ליבה: למינציית חומרים, ריתוך, הדפסה והרכבה. מפעל אמיתי עושה את כולם תחת קורת גג אחת ומאפשר לכם לבקר ברצפת הייצור. אם איש המכירות לא יכול להראות לכם קו ייצור, סביר שאתם קונים דרך איש ביניים בלי שליטה על האיכות או על זמן האספקה.',
      },
      {
        title: 'דגימות חייבות להתאים לייצור סדרתי',
        body: 'דגימה מוגמרת ביד קלה לייצור; ייצור סדרתי עקבי קשה. שאלו איך המפעל שולט בחזרתיות: רישומי אצוות חומר, פרמטרי ריתוך, ורשימת בדיקות QC שרצה על כל לוח בודד — לא רק על זה שאישרתם.',
      },
      {
        title: 'הכירו את העלויות לפני ה-PO',
        body: 'קבלו את תמונת העלות המלאה בכתב: מחיר יחידה לפי כמות, עלויות תבנית אם אתם רוצים צורה חדשה, הכנת גרפיקה והדפסה, ואריזה.',
      },
      {
        title: 'דרשו בדיקה של צד שלישי',
        body: 'מפעלי OEM מוכרים מקבלים בברכה בדיקות טרום-משלוח — מותגים רבים מזמינים ביקור QC של צד שלישי לכל מכולה. אשרו שהמפעל יכול לתאם בדיקות בדגימות ובסדרות ייצור, ושיחידות שנדחות (למשל לוחות שמאבדים יותר מ-5% לחץ) מוצאות מהאצווה.',
      },
      {
        title: 'זמני אספקה שמחזיקים',
        body: 'ללוחות SUP מתנפחים, צפו לדגימות תוך 7–12 ימים ולייצור אצווה תוך 25–35 ימים לאחר אישור PO ומקדמה, בתוספת זמן תבנית כשמזמינים תבנית חדשה. מפעל שמצטט זמנים קצרים באופן דרמטי מכולם מצטט מעלון, לא מלוח זמנים.',
      },
    ],
    faqs: [
      { q: 'מהו ההזמנה המינימלית ללוחות SUP בהתאמה אישית?', a: 'מינימום בשכבות הוא הסטנדרט: 1–2 יחידות לדגימות, 5–10 יחידות למיתוג משותף, 20–50 יחידות לאצוות פיילוט, ו-90–100+ יחידות לגליל של 150 m לנפח סטנדרטי; פרויקטים בעיצוב מותאם מלא רצים בדרגת הנפח.' },
      { q: 'האם אוכל לראות דגימה לפני ייצור סדרתי?', a: 'כן — דגימות מוכנות תוך 7–12 ימים. מרבית המפעלים מזכים את עלות הדגימה והתבנית מההזמנה הסדרתית הראשונה שלכם ברגע שהיא מאושרת.' },
      { q: 'איך מאמתים שמפעל SUP הוא אמיתי?', a: 'דרשו סיור וידאו חי ברצפת הייצור, בדקו שיש כתובת מפעל פעילה בצ׳ינגדאו או במרכז ייצור אחר, ובקשו תיעוד של הזמנות ייצוא קודמות. הזמנות ניסיון הן ההוכחה הסופית.' },
      { q: 'מה צריכה לכלול הצעת מחיר ממפעל SUP?', a: 'מחיר יחידה ללוח, עלויות תבנית, הכנת גרפיקה, אריזה, תנאי QC ובדיקה, ותנאי תשלום.' },
    ],
    related: [
      { label: 'ייצור OEM / ODM שלנו', href: '/he/oem-manufacturing' },
      { label: 'תהליך פיתוח מוצרי SUP', href: '/he/product-development' },
      { label: 'כושר ייצור ומפעל', href: '/he/factory' },
      { label: 'איך אנחנו שולטים באיכות — 7 שערי בדיקה', href: '/he/quality' },
      { label: 'מדריך MOQ ומיתוג גמיש (PDF)', href: '/he/oem-moq-guide' },
      { label: 'אמתו אותנו: אמון וביטחון מפעל', href: '/he/oem-trust-assurance' },
      { label: 'התחילו פרויקט SUP בהתאמה אישית', href: '/he/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'מותג פרטי ל-SUP: מה באמת מקבלים ממפעל',
    intro: [
      'מותג פרטי הוא הדרך המהירה ביותר להשיק מותג SUP: הלוגו שלכם על פלטפורמה מוכחת, בלי העלות והסיכון של תכנון לוח מאפס. הנה מה שעבודה עם יצרן SUP בהתאמה אישית באמת כוללת.',
    ],
    sections: [
      {
        title: 'מותג פרטי פירושו פלטפורמות מוכחות',
        body: 'אתם מתחילים מפלטפורמות שהמפעל כבר בונה ובודק — all-around, touring, yoga, race ועוד. המפעל מתאים מיתוג, גרפיקה וגימור, מה ששומר על עלויות נמוכות ועל זמני אספקה קצרים. המינימום בשכבות: מיתוג משותף מ-5–10 יחידות, אצוות פיילוט מ-20–50 יחידות, ו-90–100+ יחידות לגליל של 150 m לנפח מותג פרטי סטנדרטי.',
      },
      {
        title: 'מיתוג הולך מעבר ללוגו',
        body: 'מותג פרטי מכסה הדפסת לוגו (דיגיטלית או במסך), סכמות צבע מותאמות, משטחי אחיזת EVA חתוכים בצורה עם הלוגו שלכם, מיתוג אביזרים (משוט, משאבה, רצועה), עיצוב קופסה קמעונאית ואפילו מדפי נקודת מכירה. שלחו את הגרפיקה שלכם והמפעל מפיק אישור חזותי לפני ייצור.',
      },
      {
        title: 'מה המפעל מנהל עבורכם',
        body: 'מפעל SUP בשירות מלא מנהל הכנת גרפיקה, רכש חומרים, ייצור דגימות, רשימת בדיקות הרכבה בת 100 נקודות, בדיקות לחץ ותיעוד ייצוא (חשבונית, רשימת אריזה, תעודת מקור). אתם מאשרים הוכחות חזותיות ומאשרים את הדגימה — המפעל מנהל את כל השאר.',
      },
      {
        title: 'מה שייך לכם: מותג, שוק, לקוח',
        body: 'בהסדר מותג פרטי המפעל בונה את הלוחות ואתם הבעלים של המותג. יצרנים מוכרים לא מוכרים בקמעונאות לוחות משלהם בשוק שלכם ולא מוכרים את העיצוב המותאם שלכם לאחרים. שאלו על בלעדיות שוק בהצעת המחיר.',
      },
      {
        title: 'עלויות: דגימה, תבנית, הכנת גרפיקה',
        body: 'צפו לשלושה סוגי חיובים: דמי דגימה (7–12 ימים לייצור), עלויות תבנית כשנדרשת תבנית חדשה (מינימום בדרגת נפח), והכנת גרפיקה להדפסה. מרבית המפעלים מזכים את עלות הדגימה והתבנית מההזמנה הסדרתית הראשונה שלכם.',
      },
      {
        title: 'מ-PO ועד אצווה מוגמרת',
        body: 'ריצת מותג פרטי טיפוסית: מקדמה של 30% מתחילה ייצור, ייצור האצווה מושלם תוך 25–35 ימים לאחר אישור PO ומקדמה, והיתרה מסולקת מול האצווה המאושרת. תקצבו את מלוא הריצה בהזמנה הראשונה שלכם.',
      },
    ],
    faqs: [
      { q: 'מהו ההזמנה המינימלית ללוחות SUP במותג פרטי?', a: 'מיתוג משותף מ-5–10 יחידות, אצוות פיילוט מ-20–50 יחידות, ונפח מותג פרטי סטנדרטי מ-90–100+ יחידות לגליל של 150 m; פרויקטים בעיצוב מותאם מלא רצים בדרגת הנפח.' },
      { q: 'האם אוכל לשלוח לוגו וגרפיקה משלי?', a: 'כן — שלחו את הלוגו והגרפיקה שלכם; המפעל מפיק אישור חזותי לפני ייצור כדי שתוכלו לאשר צבעים, מיקום וגימור.' },
      { q: 'האם העיצוב המותאם שלי בלעדי למותג שלי?', a: 'כן, בתנאי מותג פרטי סטנדרטיים. בקשו סעיף בלעדיות בהסכם הרכש; מפעלים כמונו לא מוכרים מחדש את העיצוב הממותג שלכם.' },
      { q: 'כמה זמן לוקחת הזמנת SUP במותג פרטי?', a: 'דגימות נשלחות תוך 7–12 ימים; ייצור האצווה מושלם תוך 25–35 ימים לאחר אישור PO ומקדמה. תקצבו 8–12 שבועות לריצה המלאה הראשונה.' },
    ],
    related: [
      { label: 'פתרונות SUP במותג פרטי', href: '/he/solutions/private-label-sup' },
      { label: 'עיינו בפלטפורמות מוכחות', href: '/he/products/all-around' },
      { label: 'ייצור OEM / ODM', href: '/he/oem-manufacturing' },
      { label: 'התחילו פרויקט SUP בהתאמה אישית', href: '/he/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'קניית ציי SUP להשכרה, לאתרי נופש ולמועדונים',
    intro: [
      'קוני ציים צריכים תשובות שונות ממשתמשי קצה: עמידות למפגש, חלקי חילוף סטנדרטיים, כמויות ברמת נפח וספק שמספק עונה אחרי עונה. הנה מה לתכנן לפני הזמנת הצי הראשון שלכם.',
    ],
    sections: [
      {
        title: 'תקננו על מפרט אחד או שניים',
        body: 'פעילות צי חיה על תקנון: גודל לוח אחד (בדרך כלל 10′6″–11′0″ × 32″) לרוב האורחים, חבילה עמידה אחת, ערכת חלקי חילוף אחת. זה מפשט תיקונים, הדרכת צוות, אחסון והזמנות חוזרות. התנגדו לפיתוי לקנות עשרה דגמים שונים.',
      },
      {
        title: 'לוחות לשימוש אינטנסיבי הם מוצר אחר',
        body: 'לוח השכרה סופג עשרות מפגשים בעונה. ציינו שכבות PVC עבות יותר, רצועות שפה מחוזקות ואביזרים כבדים יותר בהשוואה ללוחות קמעונאיים. שאלו את המפעל איך מפרט הצי שונה מהגרסה לצרכן — למפעלים אמיתיים יש את שניהם.',
      },
      {
        title: 'התאימו כמויות לביקוש',
        body: 'חשבו את גודל הצי שלכם מול סבב יומי ואורך עונה: 20–30 לוחות משרתים עמדה קטנה, 100+ אתר נופש או מועדון עמוס. בקשו מהמפעל הכוונת כמות מותאמת לדפוס הביקוש שלכם.',
      },
      {
        title: 'קנו חלקי חילוף עם הצי',
        body: 'הזמינו שסתומים חלופיים, ערכות תיקון, משאבות, רצועות ומשוטים באותו PO — הם עולים מעט ליחידה עכשיו וקשה להשיגם באמצע העונה. בקשו מהמפעל יחס חלקי חילוף מומלץ (בדרך כלל 5–10% מגודל הצי למתכלים).',
      },
      {
        title: 'הזמינו מול העונה, לא במהלכה',
        body: 'הייצור רץ 25–35 ימים לאחר אישור PO ומקדמה. כדי שיהיו לוחות על החוף עד האביב, אשרו הזמנות בסוף הסתיו כך שהייצור ינחת לפני העונה.',
      },
      {
        title: 'מתגו את הצי לשווי מכירה חוזרת',
        body: 'לוחות צי יכולים לשאת את הלוגו שלכם, מערכת מספור השכרה וקידוד צבע לפי גודל. לוגואים מודפסים במסך בריצות של 200+ יחידות חסכוניים, וצי ממותג משמש גם כשיווק על פני המים.',
      },
    ],
    faqs: [
      { q: 'מהו ה-SUP הטוב ביותר לצי השכרה?', a: 'לוח all-around בגודל 10′6″–11′0″ × 32″ עם מבנה מחוזק הוא הסטנדרט בענף — יציב למתחילים, עמיד לשימוש יומיומי וקל לתחזוקה.' },
      { q: 'כמה לוחות צריכה פעילות השכרה?', a: 'תכננו 20–30 לוחות לעמדה קטנה, עם התאמה לסבב: 100+ יחידות לאתרי נופש ולמועדונים עמוסים. חלקי חילוף צריכים להיות 5–10% מגודל הצי.' },
      { q: 'האם ניתן למתג לוחות צי בלוגו שלנו?', a: 'כן — לוגואים מודפסים במסך, מספור השכרה וסיפונים מקודדי צבע הם התאמות סטנדרטיות, חסכוניות במיוחד החל מ-200 יחידות.' },
      { q: 'כמה זמן לוקחת הזמנת צי?', a: 'דגימות תוך 7–12 ימים, ייצור תוך 25–35 ימים לאחר אישור PO ומקדמה — לכן הזמינו ציים הרבה לפני פתיחת העונה שלכם.' },
    ],
    related: [
      { label: 'פתרונות לאתרי נופש ולמועדונים', href: '/he/solutions/resort-sup' },
      { label: 'מקרה בוחן של צי השכרה', href: '/he/projects/rental-fleet-multi-site' },
      { label: 'פלטפורמות בדרגת צי', href: '/he/products/all-around' },
      { label: 'דברו עם מומחה פרויקטים', href: '/he/contact' },
    ],
  },
]

export const GUIDES_MS: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Cara Memilih Papan SUP Anda',
    intro: [
      'Pemilihan papan SUP tiup pertama anda bergantung pada saiz papan, lebar, pembinaan dan kandungan pakej. Inilah perkara yang penting, dalam bahasa yang mudah.',
    ],
    sections: [
      {
        title: 'Panjang dan Volum',
        body: 'Papan yang lebih panjang (11–12 ft) meluncur lebih jauh pada setiap kayuhan dan mengekalkan laluan lebih lurus — ideal untuk touring dan kayuhan jarak jauh. Papan yang lebih pendek berpusing lebih mudah. Bagi kebanyakan penunggang, papan all-around 10′6″–11′0″ ialah titik optimum.',
      },
      {
        title: 'Lebar dan Kestabilan',
        body: 'Lebar menentukan kestabilan lebih daripada apa-apa lagi. Dek selebar 32 inci memaafkan kesilapan pemula dan cukup stabil untuk yoga; papan selebar 30 inci sesuai untuk pengayuh yang lebih ringan atau lebih berpengalaman yang mahukan kelajuan dan ketangkasan.',
      },
      {
        title: 'Kualiti Pembinaan',
        body: 'Cari teras drop-stitch PVC gred tentera yang diberi rating sekurang-kurangnya 15 PSI, laminasi PVC dua lapis dan jalur rel yang diperkukuh. Semua ini menentukan betapa kaku papan terasa dan berapa lama ia bertahan dalam penggunaan harian.',
      },
      {
        title: 'Apa yang Sepatutnya Ada dalam Pakej',
        body: 'Pakej lengkap menjimatkan wang dan kerumitan: papan, dayung boleh laras 3 bahagian, pam dua tindakan dengan tolok tekanan, tali leash bergulung, sirip, beg galas perjalanan dan set pembaikan.',
      },
    ],
    faqs: [
      { q: 'Saiz papan SUP berapakah yang saya perlukan?', a: 'Kebanyakan pemula memilih papan all-around sekitar 11′0″ × 32″ × 6″ — stabil, serba boleh dan mudah diangkut. Penunggang yang lebih berat atau pengayuh yang mahu jarak jauh patut memilih saiz lebih besar.' },
      { q: 'Adakah papan SUP tiup sekaku papan keras?', a: 'Papan tiup drop-stitch moden pada 15–20 PSI hampir menyamai kekakuan papan keras tahap permulaan, dengan kelebihan boleh dilipat ke dalam beg galas.' },
    ],
    related: [
      { label: 'Layari platform SUP kami', href: '/ms/products' },
      { label: 'Papan tiup vs papan keras', href: '/ms/inflatable-vs-hardboard' },
      { label: 'Pembuatan OEM', href: '/ms/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Panduan Mengayuh untuk Pemula',
    intro: [
      'Semua yang anda perlukan untuk sesi pertama anda di atas air: meniup, berdiri pertama kali, kayuhan asas, dan cara kekal selamat sambil membina keyakinan.',
    ],
    sections: [
      {
        title: 'Tiup Mengikut Spesifikasi, Bukan Mengikut Rasa',
        body: 'Tiup sehingga tekanan rating (lazimnya 15 PSI) menggunakan tolok tekanan pada pam anda. Papan pada 10 PSI terasa baik di atas rumput tetapi bengkok teruk di atas air. Semak tekanan pada hari panas — matahari memanaskan udara di dalam dan menaikkan tekanan.',
      },
      {
        title: 'Langkah Pertama Di Atas Papan',
        body: 'Mulakan dari pantai atau kemasukan air cetek, berlutut dahulu, kemudian berdiri satu kaki pada satu masa di atas garis tengah. Kekalkan kaki seluas bahu, lutut lentur, dan pandang ufuk — papan anda mengikut pandangan mata anda.',
      },
      {
        title: 'Kayuhan Asas',
        body: 'Jangkau ke hadapan dengan dayung, tanam bilah sepenuhnya, dan tariknya di sepanjang papan sambil memutar batang badan anda. Tukar sisi setiap beberapa kayuhan untuk terus lurus; gunakan beberapa sapuan pada satu sisi untuk berpusing.',
      },
      {
        title: 'Latih Jatuh Dahulu',
        body: 'Jatuh ke air adalah sebahagian daripada pembelajaran. Latih naik semula di air cetek: berenang ke pemegang tengah, sepak kaki anda ke permukaan, dan tarik diri anda ke atas papan dalam satu gerakan.',
      },
    ],
    faqs: [
      { q: 'Berapa lama masa untuk mempelajari SUP?', a: 'Kebanyakan orang boleh mengayuh dengan selesa di air tenang dalam sesi pertama mereka selama satu jam. Keyakinan terhadap pusingan, angin dan jarak terbina dalam beberapa sesi.' },
      { q: 'Adakah saya perlu cergas?', a: 'Tidak — SUP sangat sesuai untuk semua orang. Anda secara semula jadi akan membina imbangan, kekuatan teras dan stamina dengan kayuhan berkala.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Papan Tiup vs Papan Keras',
    intro: [
      'Setiap keluarga pembinaan ini menang dalam senario berbeza. Inilah perbandingan jujur untuk pengayuh rekreasi, kelab dan pengendali sewaan.',
    ],
    sections: [
      {
        title: 'Kebolehalihan dan Penyimpanan',
        body: 'Papan tiup dikempiskan ke dalam beg galas yang muat dalam but kereta, RV atau almari pangsapuri — dan ia pilihan utama untuk perjalanan. Papan keras memerlukan rak bumbung, ruang penyimpanan dan pengendalian lebih berhati-hati.',
      },
      {
        title: 'Kekakuan dan Prestasi',
        body: 'Papan keras premium lebih kaku dan lebih responsif pada tahap prestasi tinggi. Pada kelajuan rekreasi, papan tiup drop-stitch yang dibina baik pada 15–20 PSI berprestasi setara dengan sebahagian kecil daripada kos penyimpanan.',
      },
      {
        title: 'Ketahanan',
        body: 'Papan PVC tiup tahan calaran dok dan hentakan pantai yang akan merekahkan cangkerang keras — sebab utama armada sewaan dan resort memilih papan tiup untuk penggunaan tetamu harian.',
      },
      {
        title: 'Jumlah Kos Pemilikan',
        body: 'Kos penghantaran, penyimpanan dan penyenggaraan papan tiup lebih rendah, dan ia tahan pengendalian lebih kasar. Bagi kebanyakan pengguna dan kebanyakan armada, papan tiup menawarkan nilai all-around yang lebih baik.',
      },
    ],
    faqs: [
      { q: 'Yang manakah lebih baik untuk pemula?', a: 'Papan tiup — stabil, memaafkan kesilapan, mudah disimpan, dan cukup tahan untuk calaran yang dicipta pemula.' },
      { q: 'Bolehkah papan SUP tiup sepantas papan keras?', a: 'Pada kelajuan rekreasi perbezaannya kecil. Papan keras hanya jelas menang dalam perlumbaan dan senario prestasi tinggi.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Tip Keselamatan di Air',
    intro: [
      'Sesi yang selamat ialah sesi yang menyeronokkan. Asas ini terpakai sama untuk tasik, sungai dan kayuhan pesisir pantai.',
    ],
    sections: [
      {
        title: 'Semak Angin dan Ramalan Cuaca',
        body: 'Angin luar pesisir ialah perangkap SUP klasik: ia menolak anda menjauhi pantai lebih pantas daripada anda boleh mengayuh balik. Semak ramalan cuaca, dan apabila ragu-ragu, kekal dalam perairan terlindung.',
      },
      {
        title: 'Sentiasa Pakai Tali Leash',
        body: 'Tali leash bergulung mengekalkan papan anda dalam jangkauan jika anda jatuh — papan ialah alat apungan anda. Pilih leash yang sepadan dengan keadaan anda: bergulung untuk air tenang, lurus untuk luncur.',
      },
      {
        title: 'PFD dan Keselamatan Peribadi',
        body: 'Pakai bantuan apungan apabila keadaan memerlukannya, atau apabila peraturan mewajibkannya. Bawa wisel, beritahu seseorang laluan dan masa pulang anda, dan pertimbangkan telefon dalam poket kalis air.',
      },
      {
        title: 'Kenali Had Anda',
        body: 'Bina pengalaman di air tenang sebelum menghadapi angin atau arus. Hormati air sejuk — ia mengurangkan kekuatan dengan pantas. Dan jangan sesekali mengayuh bersendirian di kawasan terpencil atau perairan terbuka tanpa rancangan.',
      },
    ],
    faqs: [
      { q: 'Adakah saya memerlukan jaket keselamatan pada SUP?', a: 'Keperluan berbeza mengikut negara dan laluan air. Walaupun di tempat ia pilihan, leash bersama bantuan apungan ialah garis dasar yang bertanggungjawab, dan kanak-kanak patut sentiasa memakai PFD bersaiz sesuai.' },
      { q: 'Adakah selamat mengayuh SUP di tasik?', a: 'Ya — tasik tenang ideal untuk pembelajaran. Semak arah angin, kekal kelihatan kepada lalu lintas bot, dan elakkan laluan bot yang sibuk.' },
    ],
    related: [
      { label: 'Peralatan keselamatan pada platform kami', href: '/ms/products' },
      { label: 'Kawalan kualiti kilang', href: '/ms/quality' },
      { label: 'Pilih papan pertama anda', href: '/ms/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Cara Memilih Kilang OEM SUP Tersuai',
    intro: [
      'Membeli papan dayung tiup di bawah jenama anda sendiri berpusat pada satu keputusan: kilang mana yang anda percayai dengan kelompok pertama anda. Inilah cara menilai pengeluar SUP tersuai sebelum anda menghantar PO.',
    ],
    sections: [
      {
        title: 'Mulakan dengan Pesanan Percubaan, Bukan Perbincangan MOQ',
        body: 'Kilang yang hanya bercakap tentang kuantiti minimum adalah tanda meja perdagangan, bukan kilang sebenar. Pengeluar sebenar menawarkan minimum berperingkat — penjenamaan bersama dari 5–10 unit, kelompok pilot dari 20–50 unit, siri volum standard dari 90–100+ setiap gulungan 150 m, dan projek acuan tersuai penuh pada tahap volum. Pesan kelompok kecil dahulu: ia menguji komunikasi, disiplin spesifikasi dan kualiti sampel tanpa mempertaruhkan seluruh pelancaran anda.',
      },
      {
        title: 'Semak Apa yang Benar-Benar Dilakukan Secara Dalaman',
        body: 'Pengeluaran SUP drop-stitch mempunyai empat peringkat teras: laminasi material, kimpalan, percetakan dan pemasangan. Kilang sebenar melakukan semuanya di bawah satu bumbung dan membenarkan anda mengaudit lantai pengeluaran. Jika jurujual tidak dapat menunjukkan barisan pengeluaran kepada anda, anda berkemungkinan membeli melalui orang tengah tanpa kawalan terhadap kualiti atau masa penghantaran.',
      },
      {
        title: 'Sampel Mesti Menyamai Pengeluaran Besar-besaran',
        body: 'Sampel yang disiapkan dengan tangan mudah; pengeluaran besar-besaran yang konsisten sukar. Tanya bagaimana kilang mengawal kebolehulangan: rekod kelompok material, parameter kimpalan, dan senarai semak QC yang dijalankan pada setiap papan — bukan hanya papan yang anda luluskan.',
      },
      {
        title: 'Ketahui Kos Anda Sebelum PO',
        body: 'Dapatkan gambaran kos penuh secara bertulis: harga unit mengikut kuantiti, kos perkakasan atau acuan jika anda mahu bentuk baharu, penyediaan karya seni dan percetakan, serta pembungkusan.',
      },
      {
        title: 'Minta Pemeriksaan Pihak Ketiga',
        body: 'Kilang SUP OEM yang bereputasi menyambut baik pemeriksaan pra-penghantaran — banyak jenama menempah lawatan QC pihak ketiga bagi setiap kontena. Sahkan kilang boleh mengatur pemeriksaan pada sampel dan siri pengeluaran, dan unit yang ditolak (misalnya, papan yang kehilangan lebih 5% tekanan) disingkirkan daripada kelompok.',
      },
      {
        title: 'Masa Penghantaran yang Ditepati',
        body: 'Untuk SUP tiup, jangkakan sampel dalam 7–12 hari dan pengeluaran kelompok dalam 25–35 hari selepas PO dan deposit disahkan, ditambah masa perkakasan apabila anda memesan acuan baharu. Kilang yang memetik masa jauh lebih pendek daripada semua orang memetik daripada brosur, bukan daripada jadual sebenar.',
      },
    ],
    faqs: [
      { q: 'Apakah pesanan minimum untuk papan SUP tersuai?', a: 'Minimum berperingkat adalah standard: 1–2 unit untuk sampel, 5–10 unit untuk penjenamaan bersama, 20–50 unit untuk kelompok pilot, dan 90–100+ unit setiap gulungan 150 m untuk volum standard; projek acuan tersuai penuh berjalan pada tahap volum.' },
      { q: 'Bolehkah saya melihat sampel sebelum pengeluaran besar-besaran?', a: 'Ya — sampel sedia dalam 7–12 hari. Kebanyakan kilang mengkreditkan kos sampel dan acuan ke arah pesanan pengeluaran pertama anda setelah ia disahkan.' },
      { q: 'Bagaimana saya mengesahkan kilang SUP itu benar?', a: 'Minta lawatan video langsung lantai pengeluaran, semak alamat premis yang beroperasi di Qingdao atau hab pembuatan lain, dan minta dokumentasi pesanan eksport terdahulu. Pesanan percubaan ialah bukti paling muktamad.' },
      { q: 'Apakah yang patut termasuk dalam sebut harga kilang SUP?', a: 'Harga unit setiap papan, kos perkakasan atau acuan, penyediaan karya seni, pembungkusan, terma QC dan pemeriksaan, serta terma pembayaran.' },
    ],
    related: [
      { label: 'Pembuatan OEM / ODM kami', href: '/ms/oem-manufacturing' },
      { label: 'Proses pembangunan produk SUP', href: '/ms/product-development' },
      { label: 'Kapasiti kilang dan premis', href: '/ms/factory' },
      { label: 'Cara kami mengawal kualiti — 7 pintu pemeriksaan', href: '/ms/quality' },
      { label: 'Panduan MOQ & penjenamaan fleksibel (PDF)', href: '/ms/oem-moq-guide' },
      { label: 'Sahkan kami: amanah & jaminan kilang', href: '/ms/oem-trust-assurance' },
      { label: 'Mulakan projek SUP tersuai', href: '/ms/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'SUP Label Peribadi: Apakah yang Anda Benar-Benar Dapat Daripada Kilang',
    intro: [
      'Label peribadi ialah cara terpantas untuk melancarkan jenama SUP: logo anda pada platform yang terbukti, tanpa kos dan risiko mereka bentuk papan dari awal. Inilah yang sebenarnya termasuk apabila bekerja dengan pengeluar SUP tersuai.',
    ],
    sections: [
      {
        title: 'Label Peribadi Bermakna Platform yang Terbukti',
        body: 'Anda bermula daripada platform yang sudah dibina dan diuji oleh kilang — all-around, touring, yoga, race dan banyak lagi. Kilang menerapkan penjenamaan, grafik dan trim tersuai, yang mengekalkan kos rendah dan masa penghantaran pendek. Minimum berperingkat: penjenamaan bersama dari 5–10 unit, kelompok pilot dari 20–50 unit, dan 90–100+ unit setiap gulungan 150 m untuk volum label peribadi standard.',
      },
      {
        title: 'Penjenamaan Melangkaui Logo',
        body: 'Label peribadi meliputi percetakan logo anda (digital atau skrin), skema warna tersuai, pad cengkaman EVA dipotong mengikut bentuk dengan logo anda, penjenamaan aksesori (dayung, pam, leash), reka bentuk kotak runcit malah paparan titik jualan. Hantar karya seni anda dan kilang menghasilkan bukti visual sebelum pengeluaran.',
      },
      {
        title: 'Apa yang Kilang Uruskan untuk Anda',
        body: 'Kilang SUP perkhidmatan penuh menguruskan penyediaan karya seni, sumber material, pengeluaran sampel, senarai semak QC pemasangan 100 titik, ujian tekanan dan dokumentasi eksport (invois, senarai bungkusan, sijil asal). Anda menyemak bukti dan meluluskan sampel — kilang menjalankan segala-galanya yang lain.',
      },
      {
        title: 'Apa yang Anda Miliki: Jenama, Pasaran, Pelanggan',
        body: 'Dalam susunan label peribadi, kilang membina papan dan anda memiliki jenama. Pengeluar yang bereputasi tidak menjual papan mereka sendiri secara runcit di pasaran anda dan tidak menjual reka bentuk tersuai anda kepada pihak lain. Tanya tentang eksklusiviti pasaran dalam sebut harga anda.',
      },
      {
        title: 'Kos: Sampel, Acuan, Penyediaan Karya Seni',
        body: 'Jangkakan tiga jenis caj: yuran sampel (7–12 hari untuk dihasilkan), kos perkakasan apabila acuan baharu diperlukan (minimum tahap volum), dan penyediaan karya seni untuk percetakan. Kebanyakan kilang mengkreditkan kos sampel dan acuan ke arah pesanan pengeluaran pertama anda.',
      },
      {
        title: 'Daripada PO hingga Kelompok Siap',
        body: 'Siri label peribadi yang biasa: deposit 30% memulakan pengeluaran, pengeluaran kelompok siap dalam 25–35 hari selepas PO dan deposit disahkan, dengan baki diselesaikan terhadap kelompok yang diluluskan. Belanjakan siri penuh dalam pesanan pertama anda.',
      },
    ],
    faqs: [
      { q: 'Apakah pesanan minimum untuk papan SUP label peribadi?', a: 'Penjenamaan bersama dari 5–10 unit, kelompok pilot dari 20–50 unit, dan volum label peribadi standard dari 90–100+ unit setiap gulungan 150 m; projek acuan tersuai penuh berjalan pada tahap volum.' },
      { q: 'Bolehkah saya menghantar logo dan karya seni saya sendiri?', a: 'Ya — hantar logo dan karya seni anda; kilang menghasilkan bukti visual sebelum pengeluaran supaya anda meluluskan warna, penempatan dan kemasan.' },
      { q: 'Adakah reka bentuk SUP tersuai saya eksklusif kepada jenama saya?', a: 'Ya, dengan terma label peribadi standard. Minta klausa eksklusiviti dalam perjanjian pembelian anda; kilang seperti kami tidak menjual semula reka bentuk berjenama anda.' },
      { q: 'Berapa lama masa pesanan SUP label peribadi?', a: 'Sampel dihantar dalam 7–12 hari; pengeluaran kelompok siap dalam 25–35 hari selepas PO dan deposit disahkan. Belanjakan 8–12 minggu untuk siri penuh yang pertama.' },
    ],
    related: [
      { label: 'Penyelesaian SUP label peribadi', href: '/ms/solutions/private-label-sup' },
      { label: 'Layari platform yang terbukti', href: '/ms/products/all-around' },
      { label: 'Pembuatan OEM / ODM', href: '/ms/oem-manufacturing' },
      { label: 'Mulakan projek SUP tersuai', href: '/ms/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'Membeli Armada SUP untuk Sewaan, Resort & Kelab',
    intro: [
      'Pembeli armada memerlukan jawapan berbeza daripada pengguna akhir: ketahanan setiap sesi, alat ganti standard, kuantiti tahap volum dan pembekal yang menghantar musim demi musim. Inilah yang perlu dirancang sebelum memesan armada pertama anda.',
    ],
    sections: [
      {
        title: 'Gunakan Satu atau Dua Spesifikasi Standard',
        body: 'Operasi armada bergantung pada spesifikasi yang seragam: satu saiz papan (lazimnya 10′6″–11′0″ × 32″) untuk kebanyakan tetamu, satu pakej tahan lasak, satu set alat ganti. Ia memudahkan pembaikan, latihan staf, penyimpanan dan pesanan semula. Elakkan godaan untuk membeli sepuluh model berbeza.',
      },
      {
        title: 'Papan Tugasan Berat Adalah Produk Berbeza',
        body: 'Papan sewaan menempuh berpuluh-puluh sesi setiap musim. Nyatakan lapisan PVC lebih tebal, jalur rel diperkukuh dan aksesori tugasan lebih berat berbanding papan runcit. Tanya kilang bagaimana spesifikasi armada berbeza daripada versi pengguna — kilang sebenar mempunyai kedua-duanya.',
      },
      {
        title: 'Sesuaikan Kuantiti dengan Permintaan',
        body: 'Kira saiz armada anda terhadap putaran harian dan panjang musim: 20–30 papan melayan gerai kecil, 100+ untuk resort atau kelab yang sibuk. Minta panduan kuantiti daripada kilang yang sepadan dengan corak permintaan anda.',
      },
      {
        title: 'Beli Alat Ganti Bersama Armada',
        body: 'Pesan injap ganti, set pembaikan, pam, leash dan dayung dalam PO yang sama — kosnya sedikit setiap unit sekarang dan menyusahkan untuk dicari pada pertengahan musim. Minta nisbah alat ganti yang disyorkan daripada kilang (lazimnya 5–10% daripada saiz armada untuk barang habis guna).',
      },
      {
        title: 'Pesan Mengikut Musim, Bukan Semasa Musim',
        body: 'Pengeluaran berjalan selama 25–35 hari selepas PO dan deposit disahkan. Untuk mendapatkan papan di pantai menjelang musim bunga, sahkan pesanan pada lewat musim luruh supaya pengeluaran siap sebelum musim bermula.',
      },
      {
        title: 'Jenamakan Armada untuk Nilai Jual Semula',
        body: 'Papan armada boleh memaparkan logo anda, sistem penomboran sewaan dan pengekodan warna mengikut saiz. Logo cetak skrin pada siri 200+ unit menjimatkan kos, dan armada berjenama turut berfungsi sebagai pemasaran di atas air.',
      },
    ],
    faqs: [
      { q: 'SUP apakah yang terbaik untuk armada sewaan?', a: 'Papan all-around 10′6″–11′0″ × 32″ dengan pembinaan diperkukuh ialah standard industri — stabil untuk pemula, tahan untuk penggunaan harian dan mudah disenggarakan.' },
      { q: 'Berapa banyak papan yang diperlukan oleh operasi sewaan?', a: 'Rancang 20–30 papan untuk gerai kecil, berskala mengikut putaran: 100+ unit untuk resort dan kelab yang sibuk. Alat ganti patut bernilai 5–10% daripada saiz armada.' },
      { q: 'Bolehkah papan armada dijenamakan dengan logo kami?', a: 'Ya — logo cetak skrin, penomboran sewaan dan dek berkod warna ialah penerapan standard, amat menjimatkan kos dari 200 unit.' },
      { q: 'Berapa lama masa pesanan armada?', a: 'Sampel dalam 7–12 hari, pengeluaran dalam 25–35 hari selepas PO dan deposit disahkan — jadi buat pesanan armada jauh sebelum musim anda bermula.' },
    ],
    related: [
      { label: 'Penyelesaian resort dan kelab', href: '/ms/solutions/resort-sup' },
      { label: 'Kajian kes armada sewaan', href: '/ms/projects/rental-fleet-multi-site' },
      { label: 'Platform gred armada', href: '/ms/products/all-around' },
      { label: 'Bercakap dengan pakar projek', href: '/ms/contact' },
    ],
  },
]

export const GUIDES_LT: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Kaip išsirinkti savo SUP lentą',
    intro: [
      'Pirmosios pripučiamos SUP lentos pasirinkimą lemia lentos dydis, plotis, konstrukcija ir komplekto turinys. Štai kas iš tikrųjų svarbu — paprastais žodžiais.',
    ],
    sections: [
      {
        title: 'Ilgis ir tūris',
        body: 'Ilgesnės lentos (11–12 ft) su kiekvienu irklo mostu slysta toliau ir laikosi tiesiau — idealu turizmui ir ilgų atstumų irklavimui. Trumpesnės lentos lengviau apsisuka. Daugumai irkluotojų universali 10′6″–11′0″ lenta yra optimalus pasirinkimas.',
      },
      {
        title: 'Plotis ir stabilumas',
        body: 'Plotis stabilumą lemia labiau nei kas nors kitas. 32 colių denis atleidžia pradedančiųjų klaidas ir yra pakankamai stabilus jogai; 30 colių lentos tinka lengvesniems ar labiau patyrusiems irkluotojams, norintiems greičio ir vikrumo.',
      },
      {
        title: 'Konstrukcijos kokybė',
        body: 'Ieškokite karinio stiprumo drop-stitch PVC šerdies, laikančios bent 15 PSI slėgį, dviejų sluoksnių PVC laminavimo ir sustiprintų bortų juostų. Visa tai lemia, kiek lenta jaučiasi standi ir kiek ilgai tarnauja kasdieniame naudojime.',
      },
      {
        title: 'Kas turėtų būti komplekte',
        body: 'Pilnas komplektas taupo pinigus ir rūpesčius: lenta, trijų dalių reguliuojamas irklas, dvipusio veikimo siurblys su slėgio matuokle, susukama leash virvė, pelekas (-ai), kelioninis krepšys ir remonto rinkinys.',
      },
    ],
    faqs: [
      { q: 'Kokio dydžio SUP lentos man reikia?', a: 'Dauguma pradedančiųjų renkasi universalią lentą maždaug 11′0″ × 32″ × 6″ — stabilią, daugiafunkcę ir lengvai transportuojamą. Sunkesni irkluotojai ar siekiantys ilgų atstumų turėtų rinktis didesnį dydį.' },
      { q: 'Ar pripučiama SUP lenta tokia pat standi kaip kieta lenta?', a: 'Šiuolaikinė drop-stitch pripučiama lenta 15–20 PSI slėgyje standumu beveik atitinka pradinio lygio kietą lentą, o jos pranašumas — sulankstyta telpa į kelioninį krepšį.' },
    ],
    related: [
      { label: 'Peržiūrėkite mūsų SUP platformas', href: '/lt/products' },
      { label: 'Pripučiama ar kieta lenta', href: '/lt/inflatable-vs-hardboard' },
      { label: 'OEM gamyba', href: '/lt/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Irklavimo vadovas pradedantiesiems',
    intro: [
      'Viskas, ko jums reikia pirmosioms treniruotėms vandenyje: pripūtimas, pirmasis atsistojimas, pagrindinis mostas ir kaip išlikti saugiems, kol auga pasitikėjimas savimi.',
    ],
    sections: [
      {
        title: 'Pripūskite pagal specifikaciją, o ne pagal pojūčius',
        body: 'Pripūskite iki nustatyto slėgio (paprastai 15 PSI) pagal siurblio manometrą. Lenta, įpūsta iki 10 PSI, ant žolės atrodo tvirta, bet vandenyje žymiai lankstosi. Šiltomis dienomis patikrinkite slėgį — saulė kaitina viduje esantį orą ir didina slėgį.',
      },
      {
        title: 'Pirmieji žingsniai ant lentos',
        body: 'Pradėkite nuo paplūdimio ar seklumos: pirmiausia klūpėkite, tada atsistokite koja po kojos virš centrinės linijos. Laikykite kojas pečių plotyje, kelius lengvai sulenktus ir žiūrėkite į horizontą — lenta seka jūsų žvilgsnį.',
      },
      {
        title: 'Pagrindinis mostas',
        body: 'Ištieskite irklą pirmyn, visiškai panardinkite mentę ir tempkite ją išilgai lentos sukdami liemenį. Kad plauktumėte tiesiai, kas kelis mostus keiskite pusę; pasukimui atlikite kelis mostus viena puse.',
      },
      {
        title: 'Pirmiausia išmokite kristi',
        body: 'Kritimas į vandenį yra mokymosi dalis. Sekliame vandenyje treniruokite vėl užlipimą ant lentos: nuplaukite prie centrinės rankenėlės, išspirskite kojas į paviršių ir vienu judesiu užsitempkite ant lentos.',
      },
    ],
    faqs: [
      { q: 'Kiek laiko trunka išmokti SUP?', a: 'Dauguma žmonių per pirmąją valandos treniruotę ramiai vandenyje jau irkluoja patogiai. Pasitikėjimas posūkiuose, esant vėjui ir įveikiant atstumus ateina per kelias treniruotes.' },
      { q: 'Ar reikia būti fiziškai parengusiam?', a: 'Ne — SUP yra labai prieinama. Reguliariai irkluodami natūraliai lavės jūsų pusiausvyra, liemens jėga ir ištvermė.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Pripučiama ar kieta lenta',
    intro: [
      'Abi konstrukcijų šeimos laimi skirtingose situacijose. Štai sąžiningas palyginimas poilsio irkluotojams, klubams ir nuomos operatoriams.',
    ],
    sections: [
      {
        title: 'Pervežimas ir saugojimas',
        body: 'Išleidus orą pripučiamos lentos sulankstomos į krepšį, lengvai tilpstantį automobilio bagažinėje, kempingo priekaboje ar buto spintoje — jos yra pagrindinis kelionių pasirinkimas. Kietoms lentoms reikia stogo laikiklių, saugojimo vietos ir atsargesnio naudojimo.',
      },
      {
        title: 'Standumas ir našumas',
        body: 'Premium kietos lentos aukščiausio našumo lygiu yra standesnės ir reaktyvesnės. Poilsiniu greičiu gerai pagaminta drop-stitch pripučiama lenta 15–20 PSI slėgyje veikia panašiai, o saugojimo sąnaudos — ženkliai mažesnės.',
      },
      {
        title: 'Ilgamogiškumas',
        body: 'Pripučiamos PVC lentos nekreipia dėmesio į prieplaukų įbrėžimus ir kranto smūgius, kurie sutrūkdytų kietą korpusą, — svarbi priežastis, kodėl nuomos flotilės ir kurortai kasdienei svečių veiklai renkasi pripučiamas lentas.',
      },
      {
        title: 'Bendros eksploatacijos sąnaudos',
        body: 'Pripučiamas lentas pigiau pervežti, saugoti ir prižiūrėti, o šiurkštesnį naudojimą jos gerai ištveria. Daugumai vartotojų ir daugumai flotilių pripučiama lenta yra geresnė universali vertė.',
      },
    ],
    faqs: [
      { q: 'Kas geriau tinka pradedantiesiems?', a: 'Pripučiamos lentos — stabilios, atleidžiančios klaidas, lengvai saugomos ir pakankamai atsparios įbrėžimams, kuriuos sukelia pradedantieji.' },
      { q: 'Ar pripučiama SUP lenta gali būti tokia pat greita kaip kieta?', a: 'Poilsiniu greičiu skirtumas mažas. Kietos lentos aiškiai pirmauja tik lenktynėse ir aukščiausio našumo situacijose.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Saugumo vandenyje patarimai',
    intro: [
      'Saugi treniruotė yra maloni treniruotė. Šie pagrindai vienodai tinka ežerams, upėms ir pakrantės irklavimui.',
    ],
    sections: [
      {
        title: 'Patikrinkite vėją ir prognozę',
        body: 'Vėjas, pučiantis nuo kranto, yra klasikiniai SUP spąstai: jis nustumia jus tolyn nuo kranto greičiau, nei spėjate įirkluoti atgal. Pasitikrinkite orų prognozę, o abejonės atveju likite apsaugotame vandenyje.',
      },
      {
        title: 'Visada dėvėkite leash virvę',
        body: 'Susukama leash virvė kritus palaiko lentą rankos atstumu — lenta yra jūsų plūdumo priemonė. Rinkitės sąlygoms tinkančią virvę: susukamą ramiems vandenims, tiesią bangavietėms.',
      },
      {
        title: 'PFD ir asmeninis saugumas',
        body: 'Gelbėjimo liemenę dėvėkite, kai to reikalauja sąlygos arba taisyklės. Turėkite švilpuką, kam nors praneškite savo maršrutą ir numatomą grįžimo laiką, apsvarstykite telefoną vandeniui atspariame dėkle.',
      },
      {
        title: 'Žinokite savo ribas',
        body: 'Patirtį kaupkite ramiame vandenyje, kol susidursite su vėju ar srove. Gerbkite šaltą vandenį — jis greitai atima jėgas. Ir niekada neirkluokite vienas atokiose ar atviro vandens vietose be parengto plano.',
      },
    ],
    faqs: [
      { q: 'Ar ant SUP reikia gelbėjimo liemenės?', a: 'Reikalavimai skiriasi priklausomai nuo šalies ir vandens telkinio. Net ten, kur ji neprivaloma, leash virvė kartu su gelbėjimo liemene yra atsakingas minimumas, o vaikai visada turėtų dėvėti tinkamai pritaikytą PFD.' },
      { q: 'Ar saugu irkluoti SUP ežere?', a: 'Taip — ramūs ežerai idealiai tinka mokymuisi. Pasitikrinkite vėjo kryptį, išlikite matomi laivų eismui ir venkite judrių laivybos takų.' },
    ],
    related: [
      { label: 'Saugos įranga mūsų platformose', href: '/lt/products' },
      { label: 'Gamyklos kokybės kontrolė', href: '/lt/quality' },
      { label: 'Išsirinkite pirmąją lentą', href: '/lt/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Kaip išsirinkti OEM gamyklą individualioms SUP lentoms',
    intro: [
      'Pripučiamų irklo lentų pirkimas savo prekės ženklu priklauso nuo vieno sprendimo: kuriai gamyklai patikėsite pirmąją partiją. Štai kaip įvertinti individualių SUP lentų gamintoją dar prieš siunčiant PO.',
    ],
    sections: [
      {
        title: 'Pradėkite nuo bandomojo užsakymo, o ne MOQ diskusijų',
        body: 'Jei gamykla kalba tik apie minimalius kiekius, tai prekybos tarpininko, o ne gamyklos ženklas. Tikri gamintojai siūlo pakopinius minimalius kiekius — bendras ženklinimas nuo 5–10 vnt., pilotinės partijos nuo 20–50 vnt., standartinio tūrio serijos po 90–100+ vienetų už 150 m ritinį, o pilnai individualių formų projektai gaminami pagal tūrio sluoksnį. Pirmiausia užsisakykite mažą partiją: ji išbandys bendravimą, specifikacijų drausmę ir pavyzdžių kokybę nerizikuojant viso paleidimo.',
      },
      {
        title: 'Patikrinkite, kas iš tikrųjų daroma pačioje gamykloje',
        body: 'Drop-stitch SUP gamyba turi keturis pagrindinius etapus: medžiagų laminavimą, suvirinimą, spausdinimą ir surinkimą. Tikra gamykla visus juos atlieka po vienu stogu ir leidžia jums tikrinti gamybos patalpas. Jei pardavėjas negali parodyti gamybos linijos, greičiausiai perkate per tarpininką, neturintį jokios kontrolės nei kokybei, nei terminui.',
      },
      {
        title: 'Pavyzdžiai turi atitikti serijinę gamybą',
        body: 'Rankinis pavyzdžio apdirbimas yra lengvas; nuosekli serijinė gamyba — sunki. Paklauskite, kaip gamykla užtikrina pakartojamumą: medžiagų partijų įrašai, suvirinimo parametrai ir QC kontrolinis sąrašas, taikomas kiekvienai lentai, — o ne tik tai, kurią jūs patvirtinate.',
      },
      {
        title: 'Žinokite sąnaudas iki PO',
        body: 'Visą sąnaudų vaizdą gaukite raštu: vieneto kaina pagal kiekį, įrankinės ar formos sąnaudos, jei norite naujos formos, maketų ir spaudos paruošimas bei pakavimas.',
      },
      {
        title: 'Reikalaukite trečiosios šalies inspekcijos',
        body: 'Gerą reputaciją turinčios OEM SUP gamyklos priima išankstinius siuntų patikrinimus — daugelis prekės ženklų kiekvienam konteineriui užsako trečiosios šalies QC vizitą. Įsitikinkite, kad gamykla gali organizuoti pavyzdžių ir gamybos serijų patikrinimus bei kad atmesti vienetai (pavyzdžiui, lentos, prarandančios daugiau nei 5 % slėgio) išbraukiami iš partijos.',
      },
      {
        title: 'Terminai, kurie laikosi',
        body: 'Pripučiamoms SUP lentoms tikėkitės pavyzdžių per 7–12 dienų ir partijos gamybos per 25–35 dienas nuo patvirtinto PO ir avanso, pridėjus įrankinės gamybos laiką, kai užsakote naują formą. Gamykla, nurodanti gerokai trumpesnius terminus nei visi kiti, cituoja iš brošiūros, o ne iš realaus grafiko.',
      },
    ],
    faqs: [
      { q: 'Koks yra minimalus užsakymas individualioms SUP lentoms?', a: 'Pakopiniai minimalūs kiekiai yra standartas: 1–2 vnt. pavyzdžiams, 5–10 vnt. bendram ženklinimui, 20–50 vnt. pilotinei partijai ir 90–100+ vnt. už 150 m ritinį standartiniam tūriui; pilnai individualių formų projektai gaminami pagal tūrio sluoksnį.' },
      { q: 'Ar galiu pamatyti pavyzdį prieš serijinę gamybą?', a: 'Taip — pavyzdžiai paruošiami per 7–12 dienų. Dauguma gamyklų, patvirtinus pirmąjį gamybos užsakymą, į jį įskaito pavyzdžių ir formos sąnaudas.' },
      { q: 'Kaip patikrinti, ar SUP gamykla tikra?', a: 'Paprašykite tiesioginės vaizdo apžvalgos po gamybos patalpas, patikrinkite veikiančios gamyklos adresą Čingdao arba kitame gamybos centre ir paprašykite ankstesnių eksporto užsakymų dokumentų. Bandomasis užsakymas yra galutinis įrodymas.' },
      { q: 'Ką turėtų apimti SUP gamyklos kainos pasiūlymas?', a: 'Vieneto kainą už kiekvieną lentą, įrankinės ar formos sąnaudas, maketų paruošimą, pakavimą, QC ir inspekcijos sąlygas bei mokėjimo sąlygas.' },
    ],
    related: [
      { label: 'Mūsų OEM / ODM gamyba', href: '/lt/oem-manufacturing' },
      { label: 'SUP produkto plėtros procesas', href: '/lt/product-development' },
      { label: 'Gamyklos pajėgumai ir patalpos', href: '/lt/factory' },
      { label: 'Kaip mes kontroliuojame kokybę — 7 inspekcijos punktai', href: '/lt/quality' },
      { label: 'MOQ ir lankstaus ženklinimo vadovas (PDF)', href: '/lt/oem-moq-guide' },
      { label: 'Patikrinkite mus: pasitikėjimas ir gamyklos užtikrinimas', href: '/lt/oem-trust-assurance' },
      { label: 'Pradėkite individualų SUP projektą', href: '/lt/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Privataus ženklinimo SUP: ką iš tikrųjų gaunate iš gamyklos',
    intro: [
      'Privatus ženklinimas yra greičiausias būdas paleisti SUP prekės ženklą: jūsų logotipas ant patikrintos platformos, be kostų ir rizikos, susijusių su lentos dizainu nuo nulio. Štai ką iš tikrųjų apima darbas su individualių SUP lentų gamintoju.',
    ],
    sections: [
      {
        title: 'Privatus ženklinimas reiškia patikrintas platformas',
        body: 'Pradedate nuo platformų, kurias gamykla jau gamina ir bando — universalios, turistinės, jogos, lenktyninės ir daugelis kitų. Gamykla individualizuoja ženklinimą, grafiką ir apdailą, todėl sąnaudos išlieka mažos, o terminai trumpi. Minimalūs kiekiai pakopiniai: bendras ženklinimas nuo 5–10 vnt., pilotinės partijos nuo 20–50 vnt. ir 90–100+ vnt. už 150 m ritinį standartiniam privataus ženklinimo tūriui.',
      },
      {
        title: 'Ženklinimas neapsiriboja logotipu',
        body: 'Privatus ženklinimas apima jūsų logotipo spausdinimą (skaitmeninį arba šilkografinį), individualias spalvų paletes, pagal formą iškirptas EVA denio pagalvėles su jūsų logotipu, priedų ženklinimą (irklas, siurblys, leash virvė), mažmeninės pakuotės dizainą ir net pardavimo taškų stendus. Atsiųskite savo maketą, o gamykla prieš gamybą paruoš vizualų maketą.',
      },
      {
        title: 'Ką gamykla tvarko už jus',
        body: 'Visapusiškų paslaugų SUP gamykla valdo maketų paruošimą, medžiagų tiekimą, pavyzdžių gamybą, 100 punktų surinkimo QC kontrolinį sąrašą, slėgio bandymus ir eksporto dokumentaciją (sąskaitą faktūrą, pakavimo sąrašą, kilmės sertifikatą). Jūs peržiūrite maketus ir patvirtinate pavyzdį — visa kita vykdo gamykla.',
      },
      {
        title: 'Kas priklauso jums: prekės ženklas, rinka, klientas',
        body: 'Privataus ženklinimo tvarkoje lentas gamina gamykla, o prekės ženklas priklauso jums. Garbingi gamintojai neparduoda savo lentų mažmenai jūsų rinkoje ir neperduoda jūsų individualaus dizaino kitiems. Kainos pasiūlyme pasiteiraukite apie rinkos išimtinumą.',
      },
      {
        title: 'Sąnaudos: pavyzdys, forma, maketų paruošimas',
        body: 'Tikėkitės trijų rūšių mokesčių: pavyzdžio mokestis (pagaminama per 7–12 dienų), įrankinės sąnaudos, kai reikalinga nauja forma (tūrio sluoksnio minimumas), ir maketų paruošimas spausdinimui. Dauguma gamyklų įskaito pavyzdžių ir formos sąnaudas į pirmąjį gamybos užsakymą.',
      },
      {
        title: 'Nuo PO iki baigtos partijos',
        body: 'Tipinė privataus ženklinimo serija: 30 % avansas paleidžia gamybą, partijos gamyba užbaigiama per 25–35 dienas nuo patvirtinto PO ir avanso, o likutis apmokamas pagal patvirtintą partiją. Visai serijai biudžetą numatykite pirmajame užsakyme.',
      },
    ],
    faqs: [
      { q: 'Koks yra minimalus užsakymas privataus ženklinimo SUP lentoms?', a: 'Bendras ženklinimas nuo 5–10 vnt., pilotinės partijos nuo 20–50 vnt. ir standartinis privataus ženklinimo tūris 90–100+ vnt. už 150 m ritinį; pilnai individualių formų projektai gaminami pagal tūrio sluoksnį.' },
      { q: 'Ar galiu atsiųsti savo logotipą ir maketą?', a: 'Taip — atsiųskite savo logotipą ir maketą; gamykla prieš gamybą paruoš vizualų maketą, kad patvirtintumėte spalvas, išdėstymą ir apdailą.' },
      { q: 'Ar mano individualus SUP dizainas priklauso tik mano prekės ženklui?', a: 'Taip, taikant standartines privataus ženklinimo sąlygas. Pirkimo sutartyje paprašykite išimtinumo punkto; tokios gamyklos kaip mūsų neperparduoda jūsų ženklinto dizaino.' },
      { q: 'Kiek laiko trunka privataus ženklinimo SUP užsakymas?', a: 'Pavyzdžiai išsiunčiami per 7–12 dienų; partijos gamyba užbaigiama per 25–35 dienas nuo patvirtinto PO ir avanso. Pirmajai pilnai serijai numatykite 8–12 savaičių.' },
    ],
    related: [
      { label: 'Privataus ženklinimo SUP sprendimai', href: '/lt/solutions/private-label-sup' },
      { label: 'Peržiūrėkite patikrintas platformas', href: '/lt/products/all-around' },
      { label: 'OEM / ODM gamyba', href: '/lt/oem-manufacturing' },
      { label: 'Pradėkite individualų SUP projektą', href: '/lt/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP flotilių pirkimas nuomai, kurortams ir klubams',
    intro: [
      'Flotilių pirkėjams reikia kitokių atsakymų nei galutiniams vartotojams: atsparumas kiekvienai treniruotei, standartizuotos atsarginės dalys, tūrio lygio kiekiai ir tiekėjas, pristatantis sezoną po sezono. Štai ką reikia suplanuoti prieš užsakant pirmąją flotilę.',
    ],
    sections: [
      {
        title: 'Standartizuokite vieną ar dvi specifikacijas',
        body: 'Flotilės veikla grindžiama standartizavimu: vienas lentos dydis (paprastai 10′6″–11′0″ × 32″) daugumai svečių, vienas atsparus komplektas, vienas atsarginių dalių rinkinys. Tai palengvina remontą, personalo mokymą, saugojimą ir pakartotinius užsakymus. Venkite pagundos pirkti dešimt skirtingų modelių.',
      },
      {
        title: 'Didelės apkrovos lentos yra kitoks produktas',
        body: 'Nuomos lenta per sezoną atlaiko dešimtis treniruočių. Nurodykite storesnius PVC sluoksnius, sustiprintas bortų juostas ir atsparesnius priedus, palyginti su mažmeninėmis lentomis. Paklauskite gamyklos, kuo flotilės specifikacija skiriasi nuo vartotojiškos versijos — tikros gamyklos turi abi.',
      },
      {
        title: 'Derinkite kiekius su paklausa',
        body: 'Flotilės dydį skaičiuokite pagal kasdieninę apyvartą ir sezono ilgį: 20–30 lentų aptarnauja mažą nuomos punktą, 100+ — judrų kurortą ar klubą. Paprašykite gamyklos kiekio rekomendacijų, atitinkančių jūsų paklausos modelį.',
      },
      {
        title: 'Atsargines dalis pirkti kartu su flotile',
        body: 'Atsarginius vožtuvus, remonto rinkinius, siurblius, leash virves ir irklus užsisakykite tame pačiame PO — vieneto kaina dabar nedidelė, o sezono viduryje jų rasti sunku. Paprašykite gamyklos rekomenduojamo atsarginių dalių santykio (paprastai 5–10 % flotilės dydžio vartojamosioms dalims).',
      },
      {
        title: 'Užsisakykite pagal sezoną, o ne jo metu',
        body: 'Gamyba trunka 25–35 dienas nuo patvirtinto PO ir avanso. Kad lentos paplūdimyje atsirastų iki pavasario, užsakymus patvirtinkite vėlų rudenį, kad gamyba baigtųsi iki sezono pradžios.',
      },
      {
        title: 'Ženklinkite flotilę perpardavimo vertei',
        body: 'Flotilės lentos gali nešioti jūsų logotipą, nuomos numeravimo sistemą ir dydžių spalvinį kodavimą. Šilkografiniai logotipai 200+ vnt. serijose kainuoja pigiai, o ženklinta flotilė vandenyje tarnauja ir kaip rinkodara.',
      },
    ],
    faqs: [
      { q: 'Kuri SUP lenta geriausiai tinka nuomos flotilei?', a: 'Universali 10′6″–11′0″ × 32″ lenta su sustiprinta konstrukcija yra pramonės standartas — stabili pradedantiesiems, atspari kasdieniniam naudojimui ir lengvai prižiūrima.' },
      { q: 'Kiek lentų reikia nuomos verslui?', a: 'Mažam nuomos punktui planuokite 20–30 lentų, didinkite pagal apyvartą: 100+ vnt. judriems kurortams ir klubams. Atsarginės dalys turėtų sudaryti 5–10 % flotilės dydžio.' },
      { q: 'Ar flotilės lentos gali būti pažymėtos mūsų logotipu?', a: 'Taip — šilkografiniai logotipai, nuomos numeravimas ir spalvomis koduoti deniai yra standartiniai pritaikymai, ypač ekonomiški nuo 200 vnt.' },
      { q: 'Kiek laiko trunka flotilės užsakymas?', a: 'Pavyzdžiai per 7–12 dienų, gamyba per 25–35 dienas nuo patvirtinto PO ir avanso — todėl flotilę užsisakykite gerokai iki savo sezono pradžios.' },
    ],
    related: [
      { label: 'Kurortų ir klubų sprendimai', href: '/lt/solutions/resort-sup' },
      { label: 'Nuomos flotilės atvejų studija', href: '/lt/projects/rental-fleet-multi-site' },
      { label: 'Flotilės lygio platformos', href: '/lt/products/all-around' },
      { label: 'Pasikalbėkite su projekto specialistu', href: '/lt/contact' },
    ],
  },
]

export const GUIDES_LV: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Kā izvēlēties savu SUP dēli',
    intro: [
      'Pirmā piepūšamā SUP dēļa izvēli nosaka dēļa izmērs, platums, konstrukcija un komplekta saturs. Lūk, kas patiesībā ir svarīgi — vienkāršos vārdos.',
    ],
    sections: [
      {
        title: 'Garums un tilpums',
        body: 'Garākie dēļi (11–12 ft) ar katru vēzienu slīd tālāk un tur taisnāku virzienu — ideāli tūrismam un distanču airēšanai. Īsākie dēļi pagriežas vieglāk. Vairumam braucēju universālais 10′6″–11′0″ dēlis ir optimālā izvēle.',
      },
      {
        title: 'Platums un stabilitāte',
        body: 'Platums ietekmē stabilitāti vairāk nekā kas cits. 32 collu klājs piedod iesācēju kļūdas un ir pietiekami stabils jogai; 30 collu dēļi der vieglākiem vai pieredzējušākiem airētājiem, kas vēlas ātrumu un veiklību.',
      },
      {
        title: 'Konstrukcijas kvalitāte',
        body: 'Meklējiet militārā stipruma drop-stitch PVC kodolu ar nominālo spiedienu vismaz 15 PSI, divslāņu PVC laminējumu un nostiprinātas malu joslas. Tie nosaka, cik stingrs dēlis šķiet un cik ilgi tas kalpo ikdienas lietošanā.',
      },
      {
        title: 'Kas jābūt komplektā',
        body: 'Pilns komplekts ietaupa naudu un rūpes: dēlis, trīsdaļu regulējams airs, divvirzienu sūknis ar spiediena mērītāju, spirāles drošības saite, spura (-as), ceļasoma un remonta komplekts.',
      },
    ],
    faqs: [
      { q: 'Kāda izmēra SUP dēlis man vajadzīgs?', a: 'Vairums iesācēju izvēlas universālo dēli apmēram 11′0″ × 32″ × 6″ — stabilu, daudzpusīgu un viegli transportējamu. Smagākiem braucējiem vai airētājiem, kuri vēlas distances, jāizvēlas lielāks izmērs.' },
      { q: 'Vai piepūšamais SUP dēlis ir tikpat stingrs kā cietais dēlis?', a: 'Mūsdienu drop-stitch piepūšamais dēlis 15–20 PSI spiedienā pēc stingrības ir tuvu iesācēju līmeņa cietajam dēlim, un to var salocīt somā.' },
    ],
    related: [
      { label: 'Pārlūkot mūsu SUP platformas', href: '/lv/products' },
      { label: 'Piepūšamais vai cietais dēlis', href: '/lv/inflatable-vs-hardboard' },
      { label: 'OEM ražošana', href: '/lv/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Airēšanas ceļvedis iesācējiem',
    intro: [
      'Viss, kas jums vajadzīgs pirmajām nodarbībām uz ūdens: piepūšana, pirmā piecelšanās kājās, pamata vēziens un kā palikt drošībā, kamēr aug pašpaļāvība.',
    ],
    sections: [
      {
        title: 'Piepūtiet pēc specifikācijas, nevis pēc sajūtām',
        body: 'Piepūtiet līdz nominālajam spiedienam (parasti 15 PSI) pēc sūkņa spiediena mērītāja. 10 PSI spiedienā uzpūsts dēlis uz zāles šķiet ciets, bet uz ūdens ievērojami liecas. Siltajās dienās pārbaudiet spiedienu — saule sasilda gaisu iekšpusē un paaugstina spiedienu.',
      },
      {
        title: 'Pirmie soļi uz dēļa',
        body: 'Sāciet no pludmales vai sekluma: vispirms uz ceļiem, pēc tam celieties kājās pa vienai kājai virs centrālās līnijas. Turiet kājas plecu platumā, ceļus viegli saliektus un skatieties uz horizontu — jūsu dēlis seko jūsu skatienam.',
      },
      {
        title: 'Pamata vēziens',
        body: 'Izstiepiet airu uz priekšu, pilnībā iegremdējiet lapu un velciet to gar dēli, griežot rumpi. Lai peldētu taisni, mainiet puses ik pēc dažiem vēzieniem; pagriezienam veiciet dažus vēzienus vienā pusē.',
      },
      {
        title: 'Vispirms iemācieties krist',
        body: 'Iekrišana ūdenī ir mācību daļa. Seklā ūdenī trenējieties atkal uzrāpties uz dēļa: aizpeldiet līdz centrālajam rokturim, izspēriet kājas uz virsmu un vienā kustībā uzraujieties uz dēļa.',
      },
    ],
    faqs: [
      { q: 'Cik ilgu laiku aizņem SUP iemācīšanās?', a: 'Vairums cilvēku jau pirmajā stundas garajā nodarbībā uz mierīga ūdens airē ērti. Pašpaļāvība pagriezienos, vējā un distancēs pieaug pāris nodarbību laikā.' },
      { q: 'Vai jābūt fiziski sagatavotam?', a: 'Nē — SUP ir ļoti pieejams. Ar regulāru airēšanu dabiski attīstīsies jūsu līdzsvars, rumpja spēks un izturība.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Piepūšamais vai cietais dēlis',
    intro: [
      'Abas konstrukciju saimes uzvar dažādos scenārijos. Lūk, godīgs salīdzinājums atpūtas airētājiem, klubiem un nomas operatoriem.',
    ],
    sections: [
      {
        title: 'Pārvadāšana un uzglabāšana',
        body: 'Nolaižot gaisu, piepūšamie dēļi salocās somā, kas ietilpst mašīnas bagāžniekā, autonamā vai dzīvokļa skapī — tie ir pamatizvēle ceļojumiem. Cietajiem dēļiem vajadzīgi bagāžas turētāji uz jumta, uzglabāšanas vieta un uzmanīgāka apiešanās.',
      },
      {
        title: 'Stingrība un veiktspēja',
        body: 'Premium cietie dēļi augstākajā veiktspējas līmenī ir stingrāki un reaģē ātrāk. Atpūtas ātrumā labi būvēts drop-stitch piepūšamais dēlis 15–20 PSI spiedienā darbojas salīdzināmi, un uzglabāšanas izmaksas ir ievērojami mazākas.',
      },
      {
        title: 'Izturība',
        body: 'Piepūšamie PVC dēļi iztur piestātņu skrambājumus un krasta triecienus, kas saplaisātu cieto korpusu — tas ir galvenais iemesls, kāpēc nomas flotes un kūorti ikdienas viesu lietošanai izvēlas piepūšamos dēļus.',
      },
      {
        title: 'Kopējās ekspluatācijas izmaksas',
        body: 'Piepūšamos dēļus ir lētāk pārvadāt, uzglabāt un apkopt, un tie iztur rupjāku apiešanos. Vairumam lietotāju un vairumai flotu piepūšamais dēlis ir labākā universālā vērtība.',
      },
    ],
    faqs: [
      { q: 'Kas ir labāk iesācējiem?', a: 'Piepūšamie dēļi — stabili, piedod iesācēju kļūdas, viegli uzglabājami un pietiekami izturīgi pret skrambām, ko rada iesācēji.' },
      { q: 'Vai piepūšamais SUP var būt tikpat ātrs kā cietais dēlis?', a: 'Atpūtas ātrumā atšķirība ir maza. Cietie dēļi skaidri uzvar tikai sacīkstēs un augstas veiktspējas scenārijos.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Drošības uz ūdens padomi',
    intro: [
      'Droša nodarbe ir patīkama nodarbe. Šie pamati vienādi attiecas uz ezeriem, upēm un piekrastes airēšanu.',
    ],
    sections: [
      {
        title: 'Pārbaudiet vēju un prognozi',
        body: 'Vējš, kas pūš no krasta, ir klasiskais SUP slazds: tas jūs aizgrūž no krasta ātrāk, nekā spējat atairēt atpakaļ. Pārbaudiet laika prognozi un, ja ir šaubas, palieciet aizsargātā ūdenī.',
      },
      {
        title: 'Vienmēr nēsājiet drošības saiti',
        body: 'Spirāles drošības saite pēc iekrišanas tur dēli roku attālumā — dēlis ir jūsu peldlīdzeklis. Izvēlieties saiti, kas atbilst apstākļiem: spirāles — mierīgam ūdenim, taisnu — viļņiem.',
      },
      {
        title: 'PFD un personīgā drošība',
        body: 'Valkājiet glābšanas vesti, kad to prasa apstākļi vai noteikumi. Nesiet līdzi svilpi, kādam pasakiet savu maršrutu un plānoto atgriešanās laiku, apsveriet telefonu ūdensnecaurlaidīgā makā.',
      },
      {
        title: 'Ziniet savas robežas',
        body: 'Gūstiet pieredzi mierīgā ūdenī, pirms dodaties vējā vai strāvā. Cieniet auksto ūdeni — tas ātri atņem spēkus. Un nekad neairējiet viens attālās vai atklāta ūdens vietās bez sagatavota plāna.',
      },
    ],
    faqs: [
      { q: 'Vai uz SUP vajag glābšanas vesti?', a: 'Prasības atšķiras atkarībā no valsts un ūdenstilpes. Pat tur, kur tā nav obligāta, drošības saite kopā ar glābšanas vesti ir atbildīgais minimums, un bērniem vienmēr jāvalkā pareizi pielāgota PFD veste.' },
      { q: 'Vai uz ezera ir droši airēt ar SUP?', a: 'Jā — mierīgi ezeri ir ideāli mācībām. Pārbaudiet vēja virzienu, palieciet redzami laivu satiksmei un izvairieties no noslogotiem kuģošanas ceļiem.' },
    ],
    related: [
      { label: 'Drošības aprīkojums uz mūsu platformām', href: '/lv/products' },
      { label: 'Rūpnīcas kvalitātes kontrole', href: '/lv/quality' },
      { label: 'Izvēlieties savu pirmo dēli', href: '/lv/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Kā izvēlēties pielāgotu SUP OEM rūpnīcu',
    intro: [
      'Piepūšamo airu dēļu iepirkšana ar savu zīmolu nonāk pie viena lēmuma: kurai rūpnīcai uzticēt pirmo partiju. Lūk, kā novērtēt pielāgoto SUP ražotāju, pirms nosūtāt pirkuma pasūtījumu (PP).',
    ],
    sections: [
      {
        title: 'Sāciet ar izmēģinājuma pasūtījumu, nevis MOQ diskusiju',
        body: 'Ja rūpnīca runā tikai par minimālajiem apjomiem, tas ir tirdzniecības starpnieka, nevis ražotnes zīme. Īstie ražotāji piedāvā pakāpeniskus minimumus — kopīgā zīmola partijas no 5–10 gab., pilotpartijas no 20–50 gab., standarta apjoma ražošana 90–100+ gab. uz 150 m materiālu ruļļa un pilnībai pielāgotu formu projekti apjoma slānī. Vispirms pasūtiet nelielu partiju: tā pārbauda komunikāciju, specifikāciju disciplīnu un paraugu kvalitāti, neriskējot ar visu palaišanu.',
      },
      {
        title: 'Pārbaudiet, kas patiesībā tiek darīts pašā rūpnīcā',
        body: 'Drop-stitch SUP ražošanai ir četri pamata posmi: materiālu laminēšana, metināšana, drukāšana un montāža. Īsta rūpnīca visus tos veic zem viena jumta un ļauj jums auditēt ražošanas telpas. Ja pārdevējs nevar parādīt ražošanas līniju, visticamāk, jūs pērkat caur starpnieku, kuram nav kontroles ne pār kvalitāti, ne pār izpildes termiņu.',
      },
      {
        title: 'Paraugiem jāatbilst sērijveida ražošanai',
        body: 'Ar rokām pabeigts paraugs ir viegli; nemainīga sērijveida ražošana — grūti. Vaicājiet, kā rūpnīca nodrošina atkārtojamību: materiālu partiju ieraksti, metināšanas parametri un QC kontrolsaraksts, kas tiek piemērots katram atsevišķam dēlim — ne tikai tam, kuru jūs apstiprināt.',
      },
      {
        title: 'Ziniet savas izmaksas pirms PP',
        body: 'Pilnu izmaksu ainu saņemiet rakstiski: vienības cena atkarībā no daudzuma, formu izgatavošanas vai formas izmaksas, ja vēlaties jaunu formu, grafikas un drukas sagatavošana, kā arī iepakojums.',
      },
      {
        title: 'Pieprasiet trešo pušu inspekciju',
        body: 'Cienījamas OEM SUP rūpnīcas uzņem pirmsnosūtīšanas inspekcijas — daudzi zīmoli katram konteineram pasūta trešās puses QC apmeklējumu. Apstipriniet, ka rūpnīca var organizēt inspekcijas paraugiem un ražošanas partijām un ka noraidītās vienības (piemēram, dēļi, kas zaudē vairāk nekā 5 % spiediena) tiek izslēgtas no partijas.',
      },
      {
        title: 'Izpildes termiņi, kas turas',
        body: 'Piepūšamajiem SUP sagaidiet paraugus 7–12 dienu laikā un partijas ražošanu 25–35 dienās pēc apstiprināta PP un avansa, pieskaitot formu izgatavošanas laiku, ja pasūtāt jaunu formu. Rūpnīca, kas sola ievērojami īsākus termiņus nekā visi pārējie, runā no brošūras, nevis no reāla grafika.',
      },
    ],
    faqs: [
      { q: 'Kāds ir minimālais pasūtījums pielāgotiem SUP dēļiem?', a: 'Pakāpeniski minimumi ir standarts: 1–2 gab. paraugiem, 5–10 gab. kopīgajam zīmolam, 20–50 gab. pilotpartijai un 90–100+ gab. uz 150 m ruļļa standarta apjomam; pilnībai pielāgotu formu projekti tiek ražoti apjoma slānī.' },
      { q: 'Vai varu redzēt paraugu pirms sērijveida ražošanas?', a: 'Jā — paraugi ir gatavi 7–12 dienu laikā. Vairums rūpnīcu, apstiprinot pirmo ražošanas pasūtījumu, ieskaita paraugu un formu izmaksas tajā.' },
      { q: 'Kā pārbaudīt, vai SUP rūpnīca ir īsta?', a: 'Palūdziet tiešsaistes video apskatu pa ražošanas telpām, pārbaudiet darbojošās ražotnes adresi Cindao vai citā ražošanas centrā un pieprasiet iepriekšējo eksporta pasūtījumu dokumentāciju. Izmēģinājuma pasūtījums ir galīgais pierādījums.' },
      { q: 'Kam jāietver SUP rūpnīcas piedāvājumā?', a: 'Vienības cena par katru dēli, formu izgatavošanas vai formas izmaksas, grafikas sagatavošana, iepakojums, QC un inspekcijas nosacījumi, kā arī maksājuma nosacījumi.' },
    ],
    related: [
      { label: 'Mūsu OEM / ODM ražošana', href: '/lv/oem-manufacturing' },
      { label: 'SUP produktu izstrādes process', href: '/lv/product-development' },
      { label: 'Rūpnīcas jauda un ražotne', href: '/lv/factory' },
      { label: 'Kā mēs kontrolējam kvalitāti — 7 inspekcijas punkti', href: '/lv/quality' },
      { label: 'MOQ un elastīgās zīmoldarības ceļvedis (PDF)', href: '/lv/oem-moq-guide' },
      { label: 'Pārbaudiet mūs: uzticēšanās un rūpnīcas garantijas', href: '/lv/oem-trust-assurance' },
      { label: 'Sāciet pielāgotu SUP projektu', href: '/lv/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Privātā zīmola SUP: ko jūs patiesībā saņemat no rūpnīcas',
    intro: [
      'Privātais zīmols ir ātrākais veids, kā palaist SUP zīmolu: jūsu logotips uz pārbaudītas platformas, bez izmaksām un riska, kas saistīti ar dēļa dizaina veidošanu no nulles. Lūk, ko patiesībā ietver darbs ar pielāgoto SUP ražotāju.',
    ],
    sections: [
      {
        title: 'Privātais zīmols nozīmē pārbaudītas platformas',
        body: 'Jūs sākat no platformām, kuras rūpnīca jau ražo un testē — universālās, tūrisma, jogas, sacīkšu un daudzas citas. Rūpnīca pielāgo zīmolējumu, grafiku un apdari, tāpēc izmaksas paliek zemas un izpildes termiņi īsi. Minimumi ir pakāpeniski: kopīgā zīmola partijas no 5–10 gab., pilotpartijas no 20–50 gab. un 90–100+ gab. uz 150 m ruļļa standarta privātā zīmola apjomam.',
      },
      {
        title: 'Zīmolējums neaprobežojas ar logotipu',
        body: 'Privātais zīmols ietver jūsu logotipa drukāšanu (digitālo vai sietdruku), pielāgotas krāsu paletes, pēc formas izgrieztus EVA palikšņus ar jūsu logotipu, piederumu zīmolējumu (airs, sūknis, drošības saite), mazumtirdzniecības kārbas dizainu un pat pārdošanas punktu statīvus. Nosūtiet savu grafiku, un rūpnīca pirms ražošanas sagatavo vizuālu maketu.',
      },
      {
        title: 'Ko rūpnīca kārto jūsu vietā',
        body: 'Pilna servisa SUP rūpnīca pārvalda grafikas sagatavošanu, materiālu sagādi, paraugu ražošanu, 100 punktu montāžas QC kontrolsarakstu, spiediena testus un eksporta dokumentāciju (rēķinu, iepakojuma sarakstu, izcelsmes sertifikātu). Jūs izskatāt maketus un apstiprināt paraugu — visu pārējo veic rūpnīca.',
      },
      {
        title: 'Kas pieder jums: zīmols, tirgus, klients',
        body: 'Privātā zīmola darījumā rūpnīca būvē dēļus, bet zīmols pieder jums. Godprātīgi ražotāji nepārdod savus dēļus mazumtirdzniecībā jūsu tirgū un nepārdod jūsu pielāgoto dizainu citiem. Piedāvājumā vaicājiet par tirgus ekskluzivitāti.',
      },
      {
        title: 'Izmaksas: paraugs, forma, grafikas sagatavošana',
        body: 'Sagaidiet trīs veidu maksājumus: parauga maksa (izgatavo 7–12 dienu laikā), formu izgatavošanas izmaksas, ja vajadzīga jauna forma (apjoma slāņa minimums), un grafikas sagatavošana drukāšanai. Vairums rūpnīcu ieskaita paraugu un formu izmaksas pirmajā ražošanas pasūtījumā.',
      },
      {
        title: 'No PP līdz gatavai partijai',
        body: 'Tipiska privātā zīmola partija: 30 % avanss uzsāk ražošanu, partijas ražošana tiek pabeigta 25–35 dienās pēc apstiprināta PP un avansa, bet atlikums tiek segts pret apstiprināto partiju. Visai partijai paredziet budžetu jau pirmajā pasūtījumā.',
      },
    ],
    faqs: [
      { q: 'Kāds ir minimālais pasūtījums privātā zīmola SUP dēļiem?', a: 'Kopīgā zīmola partijas no 5–10 gab., pilotpartijas no 20–50 gab. un standarta privātā zīmola apjoms 90–100+ gab. uz 150 m ruļļa; pilnībai pielāgotu formu projekti tiek ražoti apjoma slānī.' },
      { q: 'Vai varu nosūtīt savu logotipu un grafiku?', a: 'Jā — nosūtiet savu logotipu un grafiku; rūpnīca pirms ražošanas sagatavo vizuālu maketu, lai jūs apstiprināt krāsas, izvietojumu un apdari.' },
      { q: 'Vai mans pielāgotais SUP dizains ir ekskluzīvs manam zīmolam?', a: 'Jā, ar standarta privātā zīmola nosacījumiem. Pirkuma līgumā pieprasiet ekskluzivitātes punktu; tādas rūpnīcas kā mūsu nepārdod jūsu zīmolēto dizainu citiem.' },
      { q: 'Cik ilgi ilgst privātā zīmola SUP pasūtījums?', a: 'Paraugi tiek nosūtīti 7–12 dienu laikā; partijas ražošana tiek pabeigta 25–35 dienās pēc apstiprināta PP un avansa. Pirmajai pilnajai partijai paredziet 8–12 nedēļas.' },
    ],
    related: [
      { label: 'Privātā zīmola SUP risinājumi', href: '/lv/solutions/private-label-sup' },
      { label: 'Pārlūkot pārbaudītās platformas', href: '/lv/products/all-around' },
      { label: 'OEM / ODM ražošana', href: '/lv/oem-manufacturing' },
      { label: 'Sāciet pielāgotu SUP projektu', href: '/lv/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP flotu iepirkšana nomām, kūortiem un klubiem',
    intro: [
      'Flotes pircējiem vajag citas atbildes nekā gala lietotājiem: izturība katrai nodarbei, standartizētas rezerves daļas, apjoma līmeņa daudzumi un piegādātājs, kas piegādā sezonu pēc sezonas. Lūk, kas jāsaplāno, pirms pasūtāt pirmo floti.',
    ],
    sections: [
      {
        title: 'Standartizējiet vienu vai divas specifikācijas',
        body: 'Flotes darbība balstās uz standartizāciju: viens dēļa izmērs (parasti 10′6″–11′0″ × 32″) vairumam viesu, viena izturīga komplektācija, viens rezerves daļu komplekts. Tas atvieglo remontu, personāla apmācību, uzglabāšanu un atkārtotus pasūtījumus. Neļaujieties kārdinājumam pirkt desmit dažādus modeļus.',
      },
      {
        title: 'Augstas slodzes dēļi ir cits produkts',
        body: 'Nomas dēlis sezonā iztur desmitiem nodarbību. Norādiet biezākus PVC slāņus, nostiprinātas malu joslas un izturīgākus piederumus, salīdzinot ar mazumtirdzniecības dēļiem. Vaicājiet rūpnīcai, ar ko flotes specifikācija atšķiras no patērētāju versijas — īstām ražotnēm ir abas.',
      },
      {
        title: 'Saskaņojiet daudzumus ar pieprasījumu',
        body: 'Flotes lielumu rēķiniet pret ikdienas apriti un sezonas garumu: 20–30 dēļi apkalpo nelielu nomas punktu, 100+ — noslogotu kūortu vai klubu. Palūdziet rūpnīcai daudzumu ieteikumus, kas atbilst jūsu pieprasījuma modelim.',
      },
      {
        title: 'Pērciet rezerves daļas kopā ar floti',
        body: 'Rezerves vārstus, remonta komplektus, sūkņus, drošības saites un airus pasūtiet tajā pašā PP — par vienību tie tagad izmaksā maz, bet sezonas vidū tos sameklēt ir grūti. Palūdziet rūpnīcai ieteikto rezerves daļu attiecību (parasti 5–10 % no flotes lieluma patēriņa precēm).',
      },
      {
        title: 'Pasūtiet pret sezonu, nevis tās laikā',
        body: 'Ražošana ilgst 25–35 dienas pēc apstiprināta PP un avansa. Lai dēļi pludmalē būtu līdz pavasarim, pasūtījumus apstipriniet vēlu rudenī, lai ražošana tiktu pabeigta pirms sezonas sākuma.',
      },
      {
        title: 'Zīmolējiet floti pārdošanas vērtībai',
        body: 'Flotes dēļi var nēsāt jūsu logotipu, nomas numurēšanas sistēmu un izmēru krāsu kodējumu. Sietdrukas logotipi 200+ gab. partijās ir izdevīgi, un zīmolēta flote uz ūdens kalpo arī kā mārketings.',
      },
    ],
    faqs: [
      { q: 'Kurš SUP ir labākais nomas flotei?', a: 'Universālais 10′6″–11′0″ × 32″ dēlis ar nostiprinātu konstrukciju ir nozares standarts — stabils iesācējiem, izturīgs ikdienas lietošanai un viegli apkopojams.' },
      { q: 'Cik daudz dēļu vajag nomas operācijai?', a: 'Mazam nomas punktam plānojiet 20–30 dēļus, palieliniet pēc aprites: 100+ gab. noslogotiem kūortiem un klubiem. Rezerves daļām jābūt 5–10 % no flotes lieluma.' },
      { q: 'Vai flotes dēļus var nozīmolēt ar mūsu logotipu?', a: 'Jā — sietdrukas logotipi, nomas numurēšana un krāsu kodētie klāji ir standarta pielāgojumi, īpaši izdevīgi no 200 gab.' },
      { q: 'Cik ilgi ilgst flotes pasūtījums?', a: 'Paraugi 7–12 dienu laikā, ražošana 25–35 dienās pēc apstiprināta PP un avansa — tāpēc floti pasūtiet labi pirms savas sezonas sākuma.' },
    ],
    related: [
      { label: 'Kūortu un klubu risinājumi', href: '/lv/solutions/resort-sup' },
      { label: 'Nomas flotes prakses studija', href: '/lv/projects/rental-fleet-multi-site' },
      { label: 'Flotes līmeņa platformas', href: '/lv/products/all-around' },
      { label: 'Runājiet ar projekta specialistu', href: '/lv/contact' },
    ],
  },
]

export const GUIDES_ET: Guide[] = [
  {
    slug: 'how-to-choose-your-sup',
    title: 'Kuidas valida oma SUP-lauda',
    intro: [
      'Esimene täispuhutava SUP-laua valik taandub laua suurusele, laiusele, konstruktsioonile ja sellele, mis karbis on. Siin on see, mis loeb — lihtsas keeles.',
    ],
    sections: [
      {
        title: 'Pikkus ja maht',
        body: 'Pikemad laudad (11–12 ft) libisevad iga tõukega kaugemale ja hoiavad sirgemat suunda — ideaalsed tuurisõiduks ja pikamaa aerutamiseks. Lühemad laudad pöörduvad kergemini. Enamikule sõitjatele on universaalne 10′6″–11′0″ laud parim valik.',
      },
      {
        title: 'Laius ja stabiilsus',
        body: 'Laius mõjutab stabiilsust rohkem kui ükski teine tegur. 32-tolline tekk andestab algajate vead ja on joogaks piisavalt stabiilne; 30-tollised laudad sobivad kergematele või kogenumatele sõudjatele, kes soovivad kiirust ja väledust.',
      },
      {
        title: 'Konstruktsiooni kvaliteet',
        body: 'Otsi sõjaväelise tugevusega drop-stitch PVC-tuuma nominaalrõhuga vähemalt 15 PSI, kahekihilist PVC-lamineeringut ja tugevdatud ääreribasid. Need määravad, kui jäik laud tundub ja kui kaua ta igapäevases kasutuses vastu peab.',
      },
      {
        title: 'Mis peaks karbis olema',
        body: 'Täielik komplekt säästab raha ja vaeva: laud, kolmeosaline reguleeritav aer, topelttoimega pump rõhumõõturiga, spiraalne ohutusrihm, uim(ed), reisiseljakott ja remondikomplekt.',
      },
    ],
    faqs: [
      { q: 'Mis mõõduga SUP-lauda ma vajan?', a: 'Enamik algajaid valib umbes 11′0″ × 32″ × 6″ universaalse laua — stabiilne, mitmekülgne ja kergesti transporditav. Raskemad sõitjad või pikamaad soovivad sõudjad peaksid valima suurema mõõdu.' },
      { q: 'Kas täispuhutav SUP on sama jäik kui kõva laud?', a: 'Kaasaegne drop-stitch täispuhutav laud 15–20 PSI rõhul on jäikuselt lähedane algajataseme kõvale lauale, eelisega, et mahub kokku pandult seljakotti.' },
    ],
    related: [
      { label: 'Sirvi meie SUP-platvorme', href: '/et/products' },
      { label: 'Täispuhutav vs kõva laud', href: '/et/inflatable-vs-hardboard' },
      { label: 'OEM tootmine', href: '/et/oem-manufacturing' },
    ],
  },
  {
    slug: 'beginner-guide',
    title: 'Aerutamise juhend algajatele',
    intro: [
      'Kõik, mida vajad esimesteks sessioonideks vees: täispuhumine, esimene püsti tõusmine, põhitõuge ja kuidas ohutust hoida, kuni enesekindlus kasvab.',
    ],
    sections: [
      {
        title: 'Puhusta spetsifikatsiooni järgi, mitte tunde järgi',
        body: 'Puhusta nimivajaluseni (tavaliselt 15 PSI), kasutades pumba rõhumõõurit. 10 PSI juures täis pumbatud laud tundub murul kindel, kuid paindub vees märgatavalt. Kontrolli rõhku soojadel päevadel — päike soojendab seesolevat õhku ja tõstab rõhku.',
      },
      {
        title: 'Esimised sammud laual',
        body: 'Alusta rannalt või madalast veest: esmalt põlvili, seejärel tõuse jalule üks jalg korraga üle keskjoone. Hoia jalad õlgade laiuselt, põlved kergelt painutatud, ja vaata horisonti — sinu laud järgib sinu pilku.',
      },
      {
        title: 'Põhitõuge',
        body: 'Siruta aer ette, kasta leht täielikult vette ja tõmba see laua kõrval mööda, pöörates ülakeha. Et sirgjoones liikuda, vaheta pooli iga paari tõuke järel; pööramiseks tee mõned tõukesid ühelt poolt.',
      },
      {
        title: 'Harjuta esmalt kukkumist',
        body: 'Vettekukkumine on õppimise osa. Harjuta madalas vees lauale tagasironimist: uju keskmise käepidemeni, tõuka jalad pinnale ja tõmba end ühe liigutusega lauale.',
      },
    ],
    faqs: [
      { q: 'Kui kaua SUP-i õppimine aega võtab?', a: 'Enamik inimesi suudab rahulikul veekogul juba esimese tunnipikkuse sessiooni jooksul mugavalt aerutada. Enesekindlus pööramises, tuules ja pikamaal kasvab mõne sessiooniga.' },
      { q: 'Kas ma pean olema heas vormis?', a: 'Ei — SUP on väga kättesaadav. Regulaarse aerutamisega arenevad sinu tasakaal, tuumajõud ja vastupidavus loomulikult.' },
    ],
  },
  {
    slug: 'inflatable-vs-hard',
    title: 'Täispuhutav vs kõva laud',
    intro: [
      'Mõlemad konstruktsioonipered võidavad erinevates stsenaariumides. Siin on aus võrdlus harrastussõudjatele, klubidele ja rendioperaatoritele.',
    ],
    sections: [
      {
        title: 'Kaasaskantavus ja hoiustamine',
        body: 'Täispuhutavad laudad lasevad õhust tühjaks ja voltuvad seljakotiks, mis mahub auto pagasiruumi, eluautosse või korteris kappi — ja need on reisimise põhivalik. Kõvad laudad vajavad katuseriiulid, hoiuruumi ja ettevaatlikumat käitlemist.',
      },
      {
        title: 'Jäikus ja jõudlus',
        body: 'Premium-kõvad laudad on kõrgel jõudlustasandil jäigemad ja reageerivad kiiremini. Harrastuskiirustel toimib hästi ehitatud drop-stitch täispuhutav laud 15–20 PSI rõhul võrreldavalt — murdosa hoiustamiskuluga.',
      },
      {
        title: 'Vastupidavus',
        body: 'Täispuhutavad PVC-lauad taluvad kai kriimustusi ja kaldapõrutusi, mis lõhuksid kõva kere — põhjus, miks rendilaevastikud ja kuurordid valivad igapäevaseks külaliskasutuseks täispuhutavad laudad.',
      },
      {
        title: 'Kogu omamiskulu',
        body: 'Täispuhutavaid laudu on odavam transportida, hoiustada ja hooldada, ning need taluvad karmimat käitlemist. Enamikule kasutajatele ja enamikule laevastikele on täispuhutav laud parem universaalne väärtus.',
      },
    ],
    faqs: [
      { q: 'Kumb on algajale parem?', a: 'Täispuhutavad laudad — stabiilsed, andestavad, hõlpsasti hoitavad ja piisavalt vastupidavad algajate tekitatud kriimustustele.' },
      { q: 'Kas täispuhutav SUP saab olla sama kiire kui kõva laud?', a: 'Harrastuskiirustel on vahe väike. Kõvad laudad võidavad selgelt ainult võistlussõidus ja kõrge jõudlusega stsenaariumides.' },
    ],
  },
  {
    slug: 'safety-tips',
    title: 'Ohutusnõuanded vees',
    intro: [
      'Turvaline sessioon on nauditav sessioon. Need põhitõed kehtivad võrdselt järvedele, jõgedele ja rannikuaerutamisele.',
    ],
    sections: [
      {
        title: 'Kontrolli tuult ja prognoosi',
        body: 'Maalt veele puhuv tuul on klassikaline SUP-i lõks: see tõukab sind kaldast kiiremini eemale, kui sa jõuad tagasi aerutada. Kontrolli ilmaprognoosi ja kahtluse korral püsi tuulekaitstud vees.',
      },
      {
        title: 'Kanna alati ohutusrihma',
        body: 'Spiraalse ohutusrihmaga jääb sinu laud pärast kukkumist käeulatusse — laud on sinu ujumisvahend. Vali tingimustele vastav rihm: spiraalne siledaks veeks, sirge lainetuseks.',
      },
      {
        title: 'PFD ja isiklik ohutus',
        body: 'Kanna päästevesti, kui tingimused seda nõuavad või kui eeskirjad seda ette näevad. Vii kaasa vile, teata kellelegi oma marsruut ja plaanitud tagasituleku aeg ning kaalu telefoni veekindlas kotikeses.',
      },
      {
        title: 'Tunne oma piire',
        body: 'Kogu kogemust siledal veekogul, enne kui lähed tuulte või hoovustega silmitsi. Austa külma vett — see võtab jõu kiiresti. Ja ära aeruta kunagi üksi kauges või avavees ilma valmis plaanita.',
      },
    ],
    faqs: [
      { q: 'Kas SUP-il on vaja päästevesti?', a: 'Nõuded erinevad riigi ja veekogu järgi. Isegi seal, kus see pole kohustuslik, on ohutusrihm koos päästevestiga vastutustundlik miinimum ning lapsed peaksid alati kandma korralikult sobivat PFD-i.' },
      { q: 'Kas järvel on SUP-iga turvaline aerutada?', a: 'Jah — rahulikud järved on õppimiseks ideaalsed. Kontrolli tuule suunda, ole laevaliiklusele nähtav ja väldi koormatud laevateid.' },
    ],
    related: [
      { label: 'Ohutusvarustus meie platvormidel', href: '/et/products' },
      { label: 'Tehase kvaliteedikontroll', href: '/et/quality' },
      { label: 'Vali oma esimene laud', href: '/et/guides/how-to-choose-your-sup' },
    ],
  },
  {
    slug: 'choosing-a-sup-oem-factory',
    title: 'Kuidas valida kohandatud SUP-i OEM-tehast',
    intro: [
      'Täispuhutavate sõudelaudade ostmine enda brändi all taandub ühele otsusele: millist tehast sa oma esimese partiiga usaldad. Siin on, kuidas hinnata kohandatud SUP-i tootjat enne ostutellimuse (OT) saatmist.',
    ],
    sections: [
      {
        title: 'Alusta katsetellimusega, mitte MOQ-i aruteluga',
        body: 'Tehas, kes räägib ainult miinimumkogustest, on vahendusäri, mitte tootmine. Päris tootjad pakuvad astmelisi miinimume — kaasbrändimine alates 5–10 tk, pilotpartiid alates 20–50 tk, standardsadu 90–100+ tk 150 m rulli kohta ja täielikult kohandatud vormiga projektid mahu tasandil. Telli esmalt väike partii: see testib suhtlust, spetsifikatsioonidistsipliini ja proovi kvaliteeti ilma kogu oma käivituse panustamata.',
      },
      {
        title: 'Kontrolli, mis tehases endas tehakse',
        body: 'Drop-stitch SUP-i tootmisel on neli põhietappi: materjalide lamineerimine, keevitamine, trükk ja montaaž. Päris tehas teeb kõik need ühe katuse all ja laseb sul tootmispinda auditeerida. Kui müüja ei saa sulle tootmisliini näidata, osted tõenäoliselt vahendaja kaudu, kellel pole kontrolli ei kvaliteedi ega tähtaja üle.',
      },
      {
        title: 'Proovid peavad vastama mahutootmisele',
        body: 'Käsitsi viimistletud proov on lihtne; järjekindel mahutootmine on raske. Küsi, kuidas tehas tagab korratavuse: materjalipartii kirjed, keevitusparameetrid ja QC-kontroll-loend, mida rakendatakse iga üksiku laua puhul — mitte ainult sellel, mille sina kinnitad.',
      },
      {
        title: 'Tunne oma kulud enne OT-d',
        body: 'Saada kogu kulupilt kirjalikult: ühikuhind koguse järgi, vahendite või vormi kulud, kui tahad uut kuju, graafika ja trüki ettevalmistus ning pakend.',
      },
      {
        title: 'Nõua kolmanda osapoole inspektsiooni',
        body: 'Lugupeetud OEM SUP-i tehased võtavad vastu eelsaatmise inspektsioone — paljud brändid broneerivad iga konteineri kohta kolmanda osapoole QC-külastuse. Kinnita, et tehas suudab korraldada inspektsioone proovidele ja tootmispartiidele ning et tagasi lükatud üksused (näiteks laudad, mis kaotavad üle 5 % rõhust) jäetakse partiist välja.',
      },
      {
        title: 'Tähtajad, mis peavad',
        body: 'Täispuhutavate SUP-ide puhul oota proove 7–12 päeva jooksul ja partiitootmist 25–35 päeva jooksul pärast kinnitatud OT-d ja ettemaksu, lisaks vahendite valmistamise aeg, kui tellid uue vormi. Tehas, kes lubab kõigist teistest märksa lühemaid tähtaegu, tsiteerib brošüürist, mitte reaalsest ajakavast.',
      },
    ],
    faqs: [
      { q: 'Mis on kohandatud SUP-laudade miinimumtellimus?', a: 'Astmelised miinimumid on standard: 1–2 tk proovidele, 5–10 tk kaasbrändimisele, 20–50 tk pilotpartiile ja 90–100+ tk 150 m rulli kohta standardsadude jaoks; täielikult kohandatud vormiga projektid toodetakse mahu tasemel.' },
      { q: 'Kas ma saan enne mahutootmist proovi näha?', a: 'Jah — proovid on valmis 7–12 päeva jooksul. Enamik tehaseid arvestab proovi ja vormi kulud esimesse tootmistellimusse, kui see on kinnitatud.' },
      { q: 'Kuidas kontrollida, kas SUP-i tehas on päris?', a: 'Palu tootmispinnast otsevideo läbivaatust, kontrolli Qingdaos või mõnes muus tootmiskeskuses tegutseva tehase aadressi ja taotle varasemate eksporttellimuste dokumentatsiooni. Katsetellimus on lõplik tõend.' },
      { q: 'Mida peaks SUP-i tehase hinnapakkumine sisaldama?', a: 'Ühikuhind laua kohta, vahendite või vormi kulud, graafika ettevalmistus, pakend, QC ja inspektsiooni tingimused ning maksetingimused.' },
    ],
    related: [
      { label: 'Meie OEM / ODM tootmine', href: '/et/oem-manufacturing' },
      { label: 'SUP-toodete arendusprotsess', href: '/et/product-development' },
      { label: 'Tehase võimsus ja rajatis', href: '/et/factory' },
      { label: 'Kuidas me kvaliteeti kontrollime — 7 inspektsioonipunkti', href: '/et/quality' },
      { label: 'MOQ-i ja paindliku brändimise juhend (PDF)', href: '/et/oem-moq-guide' },
      { label: 'Kontrolli meid: usaldus ja tehasegaarantii', href: '/et/oem-trust-assurance' },
      { label: 'Alusta kohandatud SUP-projekti', href: '/et/contact' },
    ],
  },
  {
    slug: 'private-label-sup-guide',
    title: 'Privaatbrändi SUP: mida sa tehaseselt tegelikult saad',
    intro: [
      'Privaatbränd on kiireim viis SUP-brändi käivitamiseks: sinu logo tõestatud platvormil, ilma laua nullist disainimise kuluta ja riskita. Siin on, mida koostöö kohandatud SUP-i tootjaga tegelikult hõlmab.',
    ],
    sections: [
      {
        title: 'Privaatbränd tähendab tõestatud platvorme',
        body: 'Sa alustad platvormidest, mida tehas juba toodab ja testib — universaalsed, tuuri-, jooga-, võistlus- ja paljud muud. Tehas kohandab brändingu, graafika ja viimistluse, mis hoiab kulud madalad ja tähtajad lühikesed. Miinimumid on astmelised: kaasbrändimine alates 5–10 tk, pilotpartiid alates 20–50 tk ja standardsadu 90–100+ tk 150 m rulli kohta.',
      },
      {
        title: 'Bränding ei piirdu logoga',
        body: 'Privaatbränd hõlmab sinu logo trükkimist (digitaaltrükk või siiditrükk), kohandatud värviskeeme, vormi järgi lõigatud EVA-tekkmatt sinu logoga, lisavarustuse brändingu (aer, pump, ohutusrihm), jaepakendi disaini ja isegi müügikoha stende. Saada oma graafika ja tehas valmistab enne tootmist visuaalse mustandi.',
      },
      {
        title: 'Mida tehas sinu eest teeb',
        body: 'Täisteenust pakkuv SUP-tehas haldab graafika ettevalmistuse, materjalide hankimise, proovide tootmise, 100-punktilise montaaži QC-kontroll-loendi, rõhutestimise ja ekspordidokumentatsiooni (arve, pakkimisloend, päritolusertifikaat). Sina vaatad mustandid läbi ja kinnitad proovi — kõige muuga tegeleb tehas.',
      },
      {
        title: 'Mis kuulub sinule: bränd, turg, klient',
        body: 'Privaatbrändi kokkuleppes ehitab tehas laudad, aga bränd kuulub sinule. Lugupeetud tootjad ei müü oma laudu sinu turul jaemüügis ega müü sinu kohandatud disaini teistele edasi. Küsi hinnapakkumises turu eksklusiivsuse järele.',
      },
      {
        title: 'Kulud: proov, vorm, graafika ettevalmistus',
        body: 'Oota kolme tüüpi kulusid: proovitasu (valmib 7–12 päeva jooksul), vahendite kulud, kui on vaja uut vormi (mahu tasandi miinimum), ja graafika ettevalmistus trükiks. Enamik tehaseid arvestab proovi ja vormi kulud esimesse tootmistellimusse.',
      },
      {
        title: 'OT-st valmis partiini',
        body: 'Tüüpiline privaatbrändi partii: 30 % ettemaks käivitab tootmise, partiitootmine valmib 25–35 päeva jooksul pärast kinnitatud OT-d ja ettemaksu, jääk tasutakse kinnitatud partii alusel. Planeeri kogu partii eelarve juba esimesse tellimusse.',
      },
    ],
    faqs: [
      { q: 'Mis on privaatbrändi SUP-laudade miinimumtellimus?', a: 'Kaasbrändimine alates 5–10 tk, pilotpartiid alates 20–50 tk ja privaatbrändi standardsadu 90–100+ tk 150 m rulli kohta; täielikult kohandatud vormiga projektid toodetakse mahu tasemel.' },
      { q: 'Kas ma saan saata oma logo ja graafika?', a: 'Jah — saada oma logo ja graafika; tehas valmistab enne tootmist visuaalse mustandi, et sa saaksid kinnitada värvid, paigutuse ja viimistluse.' },
      { q: 'Kas minu kohandatud SUP-i disain on eksklusiivne minu brändile?', a: 'Jah, standardsete privaatbrändi tingimustega. Nõua ostulepingusse eksklusiivsuse punkti; sellised tehased nagu meie ei müü sinu bränditud disaini edasi.' },
      { q: 'Kui kaua privaatbrändi SUP-i tellimus aega võtab?', a: 'Proovid saadetakse 7–12 päeva jooksul; partiitootmine valmib 25–35 päeva jooksul pärast kinnitatud OT-d ja ettemaksu. Planeeri esimeseks täispartiiks 8–12 nädalat.' },
    ],
    related: [
      { label: 'Privaatbrändi SUP-i lahendused', href: '/et/solutions/private-label-sup' },
      { label: 'Sirvi tõestatud platvorme', href: '/et/products/all-around' },
      { label: 'OEM / ODM tootmine', href: '/et/oem-manufacturing' },
      { label: 'Alusta kohandatud SUP-projekti', href: '/et/contact' },
    ],
  },
  {
    slug: 'sup-fleet-guide',
    title: 'SUP-laevastike ostmine rendiks, kuurortidele ja klubidele',
    intro: [
      'Laevastike ostjad vajavad lõppkasutajatest erinevaid vastuseid: vastupidavus iga sessiooni kohta, standardiseeritud varuosad, mahutasandi kogused ja tarnija, kes toimetab hooajast hooajani. Siin on, mida planeerida enne esimese laevastiku tellimist.',
    ],
    sections: [
      {
        title: 'Standardiseeri üks või kaks spetsifikatsiooni',
        body: 'Laevastiku tegevus põhineb standardimisel: üks laua suurus (tavaliselt 10′6″–11′0″ × 32″) enamikule külalistele, üks vastupidav komplekt, üks varuosade komplekt. See lihtsustab remonti, personali koolitust, hoiustamist ja järeltellimusi. Ära lange kiusatusele osta kümme erinevat mudelit.',
      },
      {
        title: 'Suure koormusega laudad on erinev toode',
        body: 'Rendilaud peab hooaja jooksul vastu pidama kümnetele sessioonidele. Määra jaemüügilaudadega võrreldes paksemad PVC-kihid, tugevdatud ääreribad ja vastupidavam lisavarustus. Küsi tehaseselt, millega laevastiku spetsifikatsioon tarbijaversioonist erineb — päris tehastel on mõlemad.',
      },
      {
        title: 'Sobita kogused nõudlusega',
        body: 'Arvuta oma laevastiku suurus igapäevase käibe ja hooaja pikkuse põhjal: 20–30 lauda teenindavad väikest rendipunkti, 100+ koormatut kuurorti või klubi. Palu tehaseselt koguse soovitusi, mis sobivad sinu nõudluse mustriga.',
      },
      {
        title: 'Osta varuosad koos laevastikuga',
        body: 'Telli varuventiilid, remondikomplektid, pumbad, ohutusrihmad ja aerud samas OT-s — ühiku kohta maksavad need nüüd vähe ja hooaja keskel on neid raske hankida. Palu tehaseselt soovitatud varuosade suhtarv (tavaliselt 5–10 % laevastiku suurusest tarbekaupadele).',
      },
      {
        title: 'Telli hooajale vastu, mitte hooaja ajal',
        body: 'Tootmine kestab 25–35 päeva pärast kinnitatud OT-d ja ettemaksu. Et laudad oleksid rannas kevadeks valmis, kinnita tellimused hilissügisel, et tootmine jõuaks valmis enne hooaja algust.',
      },
      {
        title: 'Brändi laevastik edasimüügiväärtuse jaoks',
        body: 'Laevastiku laudad võivad kanda sinu logot, rendinumereerimise süsteemi ja suuruse järgi värvikodeeringut. Siiditrükitud logod 200+ tk partiidena on kulutõhusad ja bränditud laevastik on vees ühtlasi turundus.',
      },
    ],
    faqs: [
      { q: 'Milline SUP on rendilaevastiku jaoks parim?', a: 'Universaalne 10′6″–11′0″ × 32″ laud tugevdatud konstruktsiooniga on valdkonna standard — stabiilne algajatele, vastupidav igapäevaseks kasutuseks ja kergesti hooldatav.' },
      { q: 'Mitu laudu rendiäri vajab?', a: 'Planeeri väiksele rendipunktile 20–30 laudu ja suurenda käibe alusel: 100+ tk koormatutele kuurortidele ja klubidele. Varuosad peaksid olema 5–10 % laevastiku suurusest.' },
      { q: 'Kas laevastiku laudu saab brändida meie logoga?', a: 'Jah — siiditrükitud logod, rendinumereerimine ja värvikodeeritud tekid on standardsed kohandused, eriti kulutõhusad alates 200 tk.' },
      { q: 'Kui kaua laevastiku tellimus aega võtab?', a: 'Proovid 7–12 päeva jooksul, tootmine 25–35 päeva jooksul pärast kinnitatud OT-d ja ettemaksu — seega telli laevastik hästi enne oma hooaja algust.' },
    ],
    related: [
      { label: 'Kuurordi ja klubi lahendused', href: '/et/solutions/resort-sup' },
      { label: 'Rendilaevastiku juhtumiuuring', href: '/et/projects/rental-fleet-multi-site' },
      { label: 'Laevastiku tasemel platvormid', href: '/et/products/all-around' },
      { label: 'Räägi projekti spetsialistiga', href: '/et/contact' },
    ],
  },
]

const GUIDES_BY_LOCALE: Record<string, Guide[]> = { en: GUIDES, es: GUIDES_ES, fr: GUIDES_FR, de: GUIDES_DE, it: GUIDES_IT, pt: GUIDES_PT, nl: GUIDES_NL, sv: GUIDES_SV, no: GUIDES_NO, pl: GUIDES_PL, da: GUIDES_DA, fi: GUIDES_FI, ru: GUIDES_RU, cs: GUIDES_CS, tr: GUIDES_TR, ro: GUIDES_RO, hu: GUIDES_HU, ja: GUIDES_JA, ko: GUIDES_KO, id: GUIDES_ID, th: GUIDES_TH, tl: GUIDES_TL, el: GUIDES_EL, hr: GUIDES_HR, sk: GUIDES_SK, bg: GUIDES_BG, sl: GUIDES_SL, sr: GUIDES_SR, he: GUIDES_HE, ms: GUIDES_MS, lt: GUIDES_LT, lv: GUIDES_LV, et: GUIDES_ET }

export function localizedGuides(locale: string): Guide[] {
  return GUIDES_BY_LOCALE[locale] ?? GUIDES
}

export function getGuide(path: string, locale?: string): Guide | undefined {
  const slug = path.split('/').filter(Boolean).pop()
  return localizedGuides(locale ?? 'en').find((g) => g.slug === slug) ?? GUIDES.find((g) => g.slug === slug)
}

export function getGuideBySlug(slug: string, locale?: string): Guide | undefined {
  return localizedGuides(locale ?? 'en').find((g) => g.slug === slug) ?? GUIDES.find((g) => g.slug === slug)
}

/** Localized card copy for the /knowledge hub (guide pages stay English). */
export interface GuideCard {
  slug: string
  title: string
  intro: string
}

export const GUIDE_CARDS: Record<string, GuideCard[]> = {
  en: GUIDES.map((g) => ({ slug: g.slug, title: g.title, intro: g.intro[0] })),
  es: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Cómo elegir tu SUP',
      intro:
        'Elegir tu primer SUP hinchable se resume a tamaño, ancho, construcción y qué incluye la caja. Aquí está lo que importa, en lenguaje claro.',
    },
    {
      slug: 'beginner-guide',
      title: 'Guía para empezar a remar',
      intro:
        'Todo lo que necesitas para tus primeras sesiones en el agua: inflado, la primera vez de pie, la remada básica y cómo mantenerte seguro.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Hinchable vs tabla rígida',
      intro:
        'Las dos familias de construcción ganan en escenarios distintos. Aquí tienes la comparación honesta para remeros, clubes y operadores de alquiler.',
    },
    {
      slug: 'safety-tips',
      title: 'Consejos de seguridad en el agua',
      intro:
        'Una sesión segura es una sesión divertida. Estos básicos valen para lagos, ríos y remo costero por igual.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Cómo elegir una fábrica OEM de SUP a medida',
      intro:
        'Cómo evaluar a un fabricante de SUP personalizados antes de enviar tu PO: pruebas, planta propia, muestras, costes e inspección.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP de marca privada',
      intro:
        'Qué incluye de verdad un acuerdo de marca privada: plataformas probadas, branding completo, costes, exclusividad y plazos.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Comprar flotas de SUP',
      intro:
        'Planificación de flotas para alquiler, resorts y clubes: especificación resistente, cantidades por contenedor, repuestos y estacionalidad.',
    },
  ],
  fr: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Comment choisir votre SUP',
      intro:
        'Choisir son premier SUP gonflable dépend de la taille de la planche, de sa largeur, de sa construction et de ce qui est inclus dans la boîte. Voici ce qui compte, en termes clairs.',
    },
    {
      slug: 'beginner-guide',
      title: 'Guide du débutant en paddle',
      intro:
        'Tout ce qu\'il faut pour vos premières sessions sur l\'eau : gonflage, première mise debout, coup de pagaie de base et sécurité.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'SUP gonflable vs planche rigide',
      intro:
        'Les deux familles de construction l\'emportent chacune dans des scénarios différents. Voici la comparaison honnête pour les pratiquants récréatifs, les clubs et les opérateurs de location.',
    },
    {
      slug: 'safety-tips',
      title: 'Conseils de sécurité sur l\'eau',
      intro:
        'Une session sûre est une session agréable. Ces bases s\'appliquent à la navigation sur lacs, rivières et en milieu côtier.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Comment choisir une usine OEM de SUP sur mesure',
      intro:
        'Comment évaluer un fabricant de SUP personnalisés avant d\'envoyer votre PO : essai, production interne, échantillons, coûts et inspection.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP en marque privée',
      intro:
        'Ce que comprend réellement un accord de marque privée : plateformes éprouvées, branding complet, coûts, exclusivité et délais.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Acheter des flottes de SUP',
      intro:
        'Planification de flottes pour locations, resorts et clubs : spécification résistante, quantités par conteneur, pièces de rechange et saisonnalité.',
    },
  ],
  de: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'So wählen Sie Ihr SUP',
      intro:
        'Die Wahl Ihres ersten aufblasbaren SUP hängt von Boardgröße, Breite, Konstruktion und Lieferumfang ab. Hier erfahren Sie, worauf es ankommt – in klarer Sprache.',
    },
    {
      slug: 'beginner-guide',
      title: 'Paddel-Guide für Anfänger',
      intro:
        'Alles, was Sie für Ihre ersten Sessions auf dem Wasser brauchen: Aufpumpen, das erste Aufstehen, der Grundschlag und Sicherheit.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Aufblasbar vs. Hartschalen-Board',
      intro:
        'Die beiden Konstruktionsfamilien gewinnen jeweils in unterschiedlichen Szenarien. Hier ist der ehrliche Vergleich für Freizeitpaddler, Clubs und Verleihbetreiber.',
    },
    {
      slug: 'safety-tips',
      title: 'Sicherheitstipps auf dem Wasser',
      intro:
        'Eine sichere Session ist eine schöne Session. Diese Grundlagen gelten für Seen, Flüsse und Küstenpaddeln gleichermaßen.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'So wählen Sie eine kundenspezifische SUP-OEM-Fabrik',
      intro:
        'So bewerten Sie einen kundenspezifischen SUP-Hersteller, bevor Sie eine Bestellung aufgeben: Probebestellung, eigene Fertigung, Muster, Kosten und Inspektion.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private Label SUP',
      intro:
        'Was ein Private-Label-Vertrag tatsächlich beinhaltet: bewährte Plattformen, vollständiges Branding, Kosten, Exklusivität und Lieferzeiten.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP-Flotten kaufen',
      intro:
        'Flottenplanung für Verleih, Resorts und Clubs: strapazierfähige Spezifikation, Mengen pro Container, Ersatzteile und Saisonalität.',
    },
  ],
  it: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Come scegliere il tuo SUP',
      intro:
        'La scelta del tuo primo SUP gonfiabile dipende da dimensioni, larghezza, costruzione e contenuto della confezione. Ecco cosa conta, in parole semplici.',
    },
    {
      slug: 'beginner-guide',
      title: 'Guida alla pagaiata per principianti',
      intro:
        'Tutto ciò che ti serve per le tue prime sessioni in acqua: gonfiaggio, il primo passo in piedi, la pagaiata di base e sicurezza.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Gonfiabile vs tavola rigida',
      intro:
        'Le due famiglie di costruzione vincono ognuna in scenari diversi. Ecco il confronto onesto per pagaiatori ricreativi, club e operatori di noleggio.',
    },
    {
      slug: 'safety-tips',
      title: 'Consigli di sicurezza in acqua',
      intro:
        'Una sessione sicura è una sessione piacevole. Queste basi valgono allo stesso modo per laghi, fiumi e pagaiata costiera.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Come scegliere una fabbrica OEM di SUP personalizzati',
      intro:
        'Come valutare un produttore di SUP personalizzati prima di emettere un ordine: ordine di prova, produzione interna, campioni, costi e ispezione.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP a marchio privato',
      intro:
        'Cosa comprende realmente un accordo di private label: piattaforme collaudate, branding completo, costi, esclusiva e tempi di consegna.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Acquistare flotte SUP',
      intro:
        'Pianificazione di flotte per noleggio, resort e club: specifica robusta, quantità per container, ricambi e stagionalità.',
    },
  ],
  pt: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Como escolher o teu SUP',
      intro:
        'A escolha da tua primeira prancha de SUP insuflável depende do tamanho, da largura, da construção e do conteúdo da embalagem. Eis o que importa, em palavras simples.',
    },
    {
      slug: 'beginner-guide',
      title: 'Guia de pagaiada para principiantes',
      intro:
        'Tudo o que precisas para as tuas primeiras sessões na água: insuflar, o primeiro passo em pé, a pagaiada básica e como manteres-te em segurança.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Insuflável vs prancha rígida',
      intro:
        'As duas famílias de construção ganham cada uma em cenários diferentes. Eis a comparação honesta para pagaiadores recreativos, clubes e operadores de aluguer.',
    },
    {
      slug: 'safety-tips',
      title: 'Conselhos de segurança na água',
      intro:
        'Uma sessão segura é uma sessão agradável. Estas bases valem igualmente para lagos, rios e pagaiada costeira.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Como escolher uma fábrica OEM de SUP personalizados',
      intro:
        'Como avaliar um fabricante de SUP personalizados antes de emitir uma encomenda: encomenda de teste, produção interna, amostras, custos e inspeção.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP de marca própria',
      intro:
        'O que inclui realmente um acordo de private label: plataformas comprovadas, branding completo, custos, exclusividade e prazos.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Comprar frotas de SUP',
      intro:
        'Planeamento de frotas para aluguer, resorts e clubes: especificação robusta, quantidades por contentor, peças de reposição e sazonalidade.',
    },
  ],
  nl: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Hoe kies je jouw SUP',
      intro:
        'De keuze van je eerste opblaasbare SUP-plank hangt af van de grootte, de breedte, de constructie en de inhoud van de verpakking. Dit is wat ertoe doet, in eenvoudige woorden.',
    },
    {
      slug: 'beginner-guide',
      title: 'Peddelgids voor beginners',
      intro:
        'Alles wat je nodig hebt voor je eerste sessies op het water: oppompen, de eerste keer rechtop staan, de basispeddelslag en hoe je veilig blijft.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Opblaasbaar vs. hardboard',
      intro:
        'Beide constructiefamilies winnen elk in andere scenario\'s. Dit is de eerlijke vergelijking voor recreatieve peddelaars, clubs en verhuurders.',
    },
    {
      slug: 'safety-tips',
      title: 'Veiligheidstips op het water',
      intro:
        'Een veilige sessie is een leuke sessie. Deze basisregels gelden evenzeer voor meren, rivieren en kustpeddelen.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Zo kies je een OEM-fabriek voor op maat gemaakte SUPs',
      intro:
        'Hoe je een fabrikant van op maat gemaakte SUPs beoordeelt vóór je bestelt: proefbestelling, eigen productie, monsters, kosten en inspectie.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Eigen-merk SUP',
      intro:
        'Wat een private-label-overeenkomst echt inhoudt: bewezen platforms, complete branding, kosten, exclusiviteit en levertijden.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP-vloten kopen',
      intro:
        'Vlootplanning voor verhuur, resorts en clubs: robuuste specificatie, aantallen per container, reserveonderdelen en seizoensgebondenheid.',
    },
  ],
  sv: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Så väljer du din SUP',
      intro:
        'Ditt val av första uppblåsbara SUP handlar om brädans storlek, bredd, konstruktion och vad som ingår i paketet. Här är vad som spelar roll, i klartext.',
    },
    {
      slug: 'beginner-guide',
      title: 'Paddelguide för nybörjare',
      intro:
        'Allt du behöver för dina första pass på vattnet: uppblåsning, första gången i stående, grundpaddeltaget och hur du håller dig trygg.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Uppblåsbar vs. hård bräda',
      intro:
        'De två konstruktionsfamiljerna vinner i olika scenarier. Här är den ärliga jämförelsen för fritidspaddlare, klubbar och uthyrningsverksamheter.',
    },
    {
      slug: 'safety-tips',
      title: 'Säkerhetstips på vattnet',
      intro:
        'En säker session är en rolig session. Dessa grunder gäller lika för sjöar, floder och kustpaddling.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Så väljer du en OEM-fabrik för skräddarsydda SUPar',
      intro:
        'Så här utvärderar du en tillverkare av skräddarsydda SUPar innan du lägger en beställning: provbeställning, egen produktion, prov, kostnader och inspektion.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Privat etikett SUP',
      intro:
        'Vad ett privat etikett-avtal faktiskt innebär: beprövade plattformar, komplett branding, kostnader, exklusivitet och ledtider.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Att köpa SUP-flottor',
      intro:
        'Flottplanering för uthyrning, resorter och klubbar: robust specifikation, kvantiteter per container, reservdelar och säsongsvariation.',
    },
  ],
  no: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Så velger du din SUP',
      intro:
        'Valget av din første oppblåsbare SUP handler om brettets størrelse, bredde, konstruksjon og hva som følger med i esken. Her er det som betyr noe, i klartekst.',
    },
    {
      slug: 'beginner-guide',
      title: 'Padleguide for nybegynnere',
      intro:
        'Alt du trenger for de første turene på vannet: oppblåsing, din første stående tur, grunnslaget i padling og hvordan du holder deg trygg.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Oppblåsbar vs. hardt brett',
      intro:
        'De to konstruksjonsfamiliene vinner i ulike scenarier. Her er den ærlige sammenligningen for fritidspadlere, klubber og utleievirksomheter.',
    },
    {
      slug: 'safety-tips',
      title: 'Sikkerhetstips på vannet',
      intro:
        'En trygg tur er en morsom tur. Disse grunnpillene gjelder like godt for innsjøer, elver og kystpadling.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Så velger du en OEM-fabrikk for skreddersydde SUPar',
      intro:
        'Så vurderer du en produsent av skreddersydde SUPar før du legger inn en bestilling: prøvebestilling, egen produksjon, prøver, kostnader og inspeksjon.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private label SUP',
      intro:
        'Hva et private label-samarbeid faktisk innebærer: utprøvde plattformer, komplett branding, kostnader, eksklusivitet og leveringstider.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Å kjøpe SUP-flåter',
      intro:
        'Flåteplanlegging for utleie, resorts og klubber: robust spesifikasjon, kvantiteter per container, reservedeler og sesongvariasjon.',
    },
  ],
  pl: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Jak wybrać deskę SUP',
      intro:
        'Wybór pierwszej nadmuchiwanej deski SUP zależy od rozmiaru deski, szerokości, konstrukcji i tego, co znajduje się w zestawie. Oto, co naprawdę ma znaczenie — po prostu.',
    },
    {
      slug: 'beginner-guide',
      title: 'Przewodnik początkującego',
      intro:
        'Wszystko, czego potrzebujesz na pierwsze wypady na wodzie: pompowanie, pierwsze wstanie na deskę, podstawowy styl wiosłowania i bezpieczeństwo.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Nadmuchiwana vs deska twarda',
      intro:
        'Te dwie rodziny konstrukcji wygrywają w różnych scenariuszach. Oto uczciwe porównanie dla osób pływających rekreacyjnie, klubów i wypożyczalni.',
    },
    {
      slug: 'safety-tips',
      title: 'Bezpieczeństwo na wodzie',
      intro:
        'Bezpieczny wypad to udany wypad. Te podstawowe zasady dotyczą tak samo jezior, rzek, jak i wiosłowania przybrzeżnego.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Jak wybrać fabrykę OEM desek SUP na zamówienie',
      intro:
        'Jak ocenić producenta desek SUP na zamówienie przed wysłaniem zamówienia: zamówienie próbne, własna produkcja, próbki, koszty i inspekcja.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP pod własną marką',
      intro:
        'Co naprawdę obejmuje współpraca pod własną marką: sprawdzone platformy, pełny branding, koszty, wyłączność i terminy.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Zakup flot desek SUP',
      intro:
        'Planowanie floty dla wypożyczalni, resortów i klubów: wytrzymała specyfikacja, ilości na kontener, części zamienne i sezonowość.',
    },
  ],
  da: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Sådan vælger du dit SUP-bræt',
      intro:
        'Valget af dit første oppustelige SUP-bræt handler om størrelse, bredde, konstruktion og hvad der er i kassen. Her er det, der betyder noget, i klare ord.',
    },
    {
      slug: 'beginner-guide',
      title: 'Begynderguide i padling',
      intro:
        'Alt du skal bruge til dine første ture på vandet: oppustning, den første gang du står op, det grundlæggende pagajtag, og hvordan du holder dig sikker.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Oppusteligt vs. hårdt bræt',
      intro:
        'De to konstruktionsfamilier vinder i hver deres situation. Her er den ærlige sammenligning til rekreative pagajere, klubber og udlejningsvirksomheder.',
    },
    {
      slug: 'safety-tips',
      title: 'Sikkerhed på vandet',
      intro:
        'En sikker tur er en god tur. Denne grundviden gælder lige så vel søer, åer som kystpadling.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Sådan vælger du en OEM-fabrik til specialfremstillede SUP-bræt',
      intro:
        'Sådan vurderer du en leverandør af specialfremstillede SUP-bræt, før du sender ordren: prøveordre, egen produktion, prøver, omkostninger og inspektion.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP under eget mærke',
      intro:
        'Hvad et samarbejde om eget mærke reelt indebærer: afprøvede platforme, komplet branding, omkostninger, eksklusivitet og leveringstider.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Køb af SUP-flåder',
      intro:
        'Flådeplanlægning til udlejning, resorter og klubber: holdbar specifikation, mængder pr. container, reservedele og sæsonudsving.',
    },
  ],
  fi: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Näin valitset SUP-lautasi',
      intro:
        'Ensimmäisen puhallettavan SUP-lautasi valinta ratkeaa laudan koon, leveyden, rakenteen ja pakkaussisällön kautta. Tässä on, millä on oikeasti merkitystä — selkein sanoin.',
    },
    {
      slug: 'beginner-guide',
      title: 'Aloittelijan opas melontaan',
      intro:
        'Kaikki, mitä tarvitset ensimmäisiin vetoihisi vedellä: täyttäminen, ensimmäinen koho kantaan, perusmelontateko ja se, miten pysyt turvassa.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Puhallettava vai kovalauta',
      intro:
        'Nämä kaksi rakennetyyppää voittavat kummallakin omassa tilanteessaan. Tässä on rehellinen vertailu virkistymelajille, seuroille ja vuokrausyrityksille.',
    },
    {
      slug: 'safety-tips',
      title: 'Turvallisuus vedellä',
      intro:
        'Turvallinen veto on hauska veto. Nämä perusjutut koskevat yhtä hyvin järviä, jokia kuin rannikkovesiäkin.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Näin valitset räätälöityjen SUP-lautojen OEM-tehtaan',
      intro:
        'Näin arvioit räätälöityjen SUP-lautojen valmistajan ennen tilauksen lähettämistä: koetilaus, oma tuotanto, näytteet, kustannukset ja tarkastus.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP omalla brändillä',
      intro:
        'Mitä oman brändin yhteistyö oikeasti sisältää: todennetut alustat, täydellinen brändäys, kustannukset, eksklusiivisuus ja toimitusajat.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP-laivojen hankinta',
      intro:
        'Laivaston suunnittelu vuokraukseen, resorteille ja seuroille: kestävä spesifikaatio, määrät konttia kohti, varaosat ja kausivaihtelut.',
    },
  ],
  ru: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Как выбрать SUP-доску',
      intro:
        'Выбор первой надувной SUP-доски сводится к размеру доски, ширине, конструкции и комплектации. Вот что действительно важно — простым языком.',
    },
    {
      slug: 'beginner-guide',
      title: 'Руководство по гребле для начинающих',
      intro:
        'Всё, что нужно для первых выходов на воду: накачивание, первое вставание на доску, базовый гребок и как оставаться в безопасности, набирая уверенность.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Надувная доска или жёсткая',
      intro:
        'У каждого из двух типов конструкции есть свои преимущества. Вот честное сравнение для отдыхающих гребцов, клубов и прокатных операторов.',
    },
    {
      slug: 'safety-tips',
      title: 'Техника безопасности на воде',
      intro:
        'Безопасный выход — это удачный выход. Эти базовые правила одинаково применимы к озёрам, рекам и прибрежным маршрутам.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Как выбрать OEM-фабрику индивидуальных SUP-досок',
      intro:
        'Как оценить производителя индивидуальных SUP-досок до отправки заказа: пробный заказ, собственное производство, образцы, затраты и инспекция.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP под собственной маркой',
      intro:
        'Что на самом деле включает работа под собственной маркой: проверенные платформы, полное брендирование, затраты, эксклюзивность и сроки поставки.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Закупка парка SUP-досок',
      intro:
        'Планирование парка для проката, курортов и клубов: износостойкая спецификация, объёмы на контейнер, запчасти и сезонные колебания.',
    },
  ],
  cs: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Jak vybrat správnou SUP desku',
      intro:
        'Výběr první nafukovací SUP desky se odvíjí od velikosti desky, šířky, konstrukce a vybavení v balíku.',
    },
    {
      slug: 'beginner-guide',
      title: 'Průvodce pádlováním pro začátečníky',
      intro:
        'Vše, co potřebujete pro první výjezdy na vodu: nafouknutí, první nasednutí na desku, základní záběr pádla a pravidla bezpečnosti, dokud si budujete jistotu.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Nafukovací nebo pevná deska',
      intro:
        'Každý z obou typů konstrukce má své výhody — zde je čestné porovnání pro rekreační pádláře, kluby a půjčovny.',
    },
    {
      slug: 'safety-tips',
      title: 'Bezpečnost na vodě',
      intro:
        'Bezpečný výjezd je dobrý výjezd — tato základní pravidla platí stejně pro jezera, řeky i pobřežní trasy.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Jak vybrat OEM továrnu pro SUP desky na míru',
      intro:
        'Nákup nafukovacích SUP desek pod vlastní značkou se scvrká na jedno rozhodnutí: které továrně svěříte první dávku.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP pod vlastní značkou: co vám továrna opravdu poskytne',
      intro:
        'Private label je nejrychlejší cesta k uvedení značky SUP na trh: Vaše logo na ověřené platformě, bez nákladů a rizik vývoje desky od nuly.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Nákup SUP floty pro půjčovny, letoviska a kluby',
      intro:
        'Nákupčím flot jsou potřeba jiné odpovědi než koncovým uživatelům: jak dlouho deska vydrží jednu sezi, standardizované náhradní díly, velkoobjemová množství a dodavatel, který pracuje sezónu po sezóně.',
    },
  ],
  tr: [
    {
      slug: 'how-to-choose-your-sup',
      title: "SUP'nizi Nasıl Seçmelisiniz",
      intro:
        "İlk şişirilebilir SUP'nizi seçerken belirleyici olan levha boyutu, genişliği, yapısı ve kutunun içinde ne olduğudur.",
    },
    {
      slug: 'beginner-guide',
      title: 'Paddle Etmeye Başlangıç Rehberi',
      intro:
        'Sudaki ilk seanslarınız için gereken her şey: şişirme, ilk kez ayakta kalkma, temel kürek tekniği ve güvenli kalmak.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Şişirilebilir mi, Sert mi?',
      intro:
        "İki farklı yapı ailesi farklı senaryolarda öne çıkar; rekreasyonel paddle'çılar, kulüpler ve kiralama işletmeleri için dürüst karşılaştırma.",
    },
    {
      slug: 'safety-tips',
      title: 'Sudaki Güvenlik Önerileri',
      intro:
        'Güvenli bir seans, aynı zamanda eğlenceli bir seanstır; bu temel kurallar göllerde, nehirlerde ve kıyı bölgelerinde de geçerlidir.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Özel Üretim SUP Fabrikası Nasıl Seçilir',
      intro:
        'Kendi markanız için üreticiyi sipariş formu göndermeden önce nasıl değerlendireceğiniz: deneme siparişi, üretim tesisi, numune, maliyet ve denetim.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Özel Markalı SUP',
      intro:
        'Özel marka çalışmasının gerçekte kapsadıkları: kanıtlanmış platformlar, tam markalama, maliyetler, münhasırlık ve teslim süreleri.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP Filosu Satın Alma',
      intro:
        'Kiralama, resort ve kulüpler için filo planlaması: dayanıklı şartname, konteyner başına miktarlar, yedek parçalar ve sezonluluk.',
    },
  ],
  ro: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Cum să vă alegeți SUP-ul',
      intro:
        'Alegerea primului SUP umflabil ține de dimensiunea plăcii, lățime, construcție și de conținutul cutiei. Iată ce contează cu adevărat, în cuvinte simple.',
    },
    {
      slug: 'beginner-guide',
      title: 'Ghid pentru începători la vâslit',
      intro:
        'Tot ce aveți nevoie pentru primele sesiuni pe apă: umflarea, prima ridicare în picioare, trăsătura de bază a vâslei și cum să vă păstrați în siguranță.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Umflabil sau placă rigidă',
      intro:
        'Cele două familii de construcție câștigă în scenarii diferite. Iată comparația onestă pentru utilizatorii de recreație, cluburi și operatori de închiriere.',
    },
    {
      slug: 'safety-tips',
      title: 'Recomandări de siguranță pe apă',
      intro:
        'O ședință sigură este o ședință plăcută. Aceste noțiuni de bază se aplică la fel pe lacuri, râuri și în paddlingul de coastă.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Cum să alegeți o fabrică OEM de SUP personalizate',
      intro:
        'Cum evaluați un producător de SUP personalizate înainte de a trimite o PO: comandă de probă, producție internă, mostre, costuri și inspecție.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP cu marca proprie',
      intro:
        'Ce include cu adevărat un acord de marcă proprie: platforme dovedite, branding complet, costuri, exclusivitate și termene de livrare.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Achiziția flotelor de SUP',
      intro:
        'Planificarea flotelor pentru închirieri, resorturi și cluburi: specificație rezistentă, cantități pe container, piese de rezervă și sezonalitate.',
    },
  ],
  hu: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Hogyan válassza ki a SUP deszkáját',
      intro:
        'Az első felfújható SUP kiválasztása a deszka méretétől, szélességétől, felépítésétől és a csomag tartalmától függ. Íme, mi számít valójában, egyszerű szavakkal.',
    },
    {
      slug: 'beginner-guide',
      title: 'Kezdő útmutató az evezéshez',
      intro:
        'Minden, amire az első vízi edzésekhez szüksége van: a felfújás, az első felállás a deszkán, az evezés alaptechnikája és a biztonság megőrzése.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Felfújható vagy merev deszka',
      intro:
        'A két különböző szerkezeti család eltérő helyzetekben mutatja meg az előnyeit. Íme az őszinte összehasonlítás a hobbifelhasználók, az egyesületek és a kölcsönzők számára.',
    },
    {
      slug: 'safety-tips',
      title: 'Biztonsági ajánlások a vízen',
      intro:
        'A biztonságos edzés egyben kellemes élmény is. Ezek az alapelvek a tavakon, a folyókon és a parti vizeken ugyanúgy érvényesek.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Hogyan válasszon saját márkájú SUP gyárat',
      intro:
        'Hogyan értékelje ki a saját márkájú SUP deszkák gyártóját, mielőtt megrendelést küldene: próbarendelés, saját gyártás, minták, költségek és ellenőrzés.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Saját márkás SUP',
      intro:
        'Mit tartalmaz valójában a saját márkás megállapodás: bevált platformok, teljes márkázás, költségek, kizárólagosság és szállítási határidők.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP flotta vásárlása',
      intro:
        'Flottatervezés kölcsönzőknek, szállodáknak és egyesületeknek: tartós specifikáció, darabszám konténerenként, pótalkatrészek és szezonális igények.',
    },
  ],
  ja: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'SUPの選び方',
      intro:
        '初めてのインフレータブルSUP選びは、ボードのサイズ、幅、構造、そしてパッケージの内容で決まります。ここでは、何が重要なのかをわかりやすく解説します。',
    },
    {
      slug: 'beginner-guide',
      title: 'パドリング入門ガイド',
      intro:
        '初めての水上セッションに必要なすべて: 空気の入れ方、最初のスタンドアップ、基本的なストローク、そして安全を保ちながら自信をつける方法。',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'インフレータブル vs ハードボード',
      intro:
        '2つの構造ファミリーは、それぞれ異なるシーンで強みを発揮します。レジャーパドラー、クラブ、レンタル事業者向けの率直な比較です。',
    },
    {
      slug: 'safety-tips',
      title: 'ウォーターセーフティのヒント',
      intro:
        '安全なセッションは楽しいセッションです。これらの基本は、湖、川、海でのパドリングに共通して当てはまります。',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'カスタムSUP OEM工場の選び方',
      intro:
        'カスタムSUPボードメーカーを発注前に評価する方法: トライアル注文、社内生産体制、サンプル、コスト、検査。',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'プライベートラベルSUP: 工場から実際に得られるもの',
      intro:
        'プライベートラベル契約に実際に含まれるもの: 実証済みプラットフォーム、完全なブランディング、コスト、排他性、納期。',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'レンタル・リゾート・クラブ向けSUPフリートの購入',
      intro:
        'レンタル事業者、リゾート、クラブのためのフリート計画: 耐久性の高い仕様、コンテナあたりの台数、予備部品、季節需要。',
    },
  ],
  ko: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'SUP 선택 방법',
      intro:
        '첫 인플래터블 SUP 선택은 보드 사이즈, 폭, 구조, 그리고 패키지 구성으로 귀결됩니다. 무엇이 중요한지 쉬운 언어로 설명해 드립니다.',
    },
    {
      slug: 'beginner-guide',
      title: '패들링 입문 가이드',
      intro:
        '첫 수상 세션에 필요한 모든 것: 공기 주입 방법, 첫 스탠드업, 기본 스트로크, 그리고 안전을 유지하면서 자신감을 키우는 방법.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: '인플래터블 vs 하드보드',
      intro:
        '두 구조 계열은 각각 다른 상황에서 강점을 발휘합니다. 레저 패들러, 클럽, 렌탈 사업자를 위한 솔직한 비교입니다.',
    },
    {
      slug: 'safety-tips',
      title: '수상 안전 팁',
      intro:
        '안전한 세션은 즐거운 세션입니다. 이 기본 원칙은 호수, 강, 해안 패들링 모두에 적용됩니다.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: '커스텀 SUP OEM 공장 선택 방법',
      intro:
        '발주 전에 커스텀 SUP 보드 제조업체를 평가하는 방법: 트라이얼 주문, 자체 생산 체계, 샘플, 비용, 검사.',
    },
    {
      slug: 'private-label-sup-guide',
      title: '프라이빗 레이블 SUP: 공장에서 실제로 얻는 것',
      intro:
        '프라이빗 레이블 계약에 실제로 포함되는 것: 검증된 플랫폼, 완전한 브랜딩, 비용, 독점성, 납기.',
    },
    {
      slug: 'sup-fleet-guide',
      title: '렌탈·리조트·클럽을 위한 SUP 함대 구매',
      intro:
        '렌탈 사업자, 리조트, 클럽을 위한 함대 계획: 고내구 사양, 컨테이너당 수량, 예비 부품, 계절 수요.',
    },
  ],
  id: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Cara Memilih SUP Anda',
      intro:
        'Memilih SUP inflatable pertama Anda pada akhirnya berkaitan dengan ukuran papan, lebar, konstruksi, dan isi paket. Berikut hal-hal yang penting, dalam bahasa yang sederhana.',
    },
    {
      slug: 'beginner-guide',
      title: 'Panduan Pemula untuk Paddle',
      intro:
        'Semua yang Anda butuhkan untuk sesi pertama Anda di air: inflasi, berdiri pertama kali, dayungan dasar, dan cara tetap aman sambil membangun kepercayaan diri.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Inflatable vs Papan Keras',
      intro:
        'Kedua keluarga konstruksi masing-masing unggul dalam skenario berbeda. Berikut perbandingan jujur untuk pemain rekreasional, klub, dan operator rental.',
    },
    {
      slug: 'safety-tips',
      title: 'Tips Keselamatan di Air',
      intro:
        'Sesi yang aman adalah sesi yang menyenangkan. Dasar-dasar ini berlaku untuk paddle di danau, sungai, maupun pesisir.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Cara Memilih Pabrik OEM SUP Kustom',
      intro:
        'Cara mengevaluasi produsen papan SUP kustom sebelum mengirim PO: pesanan uji coba, produksi in-house, sampel, biaya, dan inspeksi.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private Label SUP: Apa yang Sebenarnya Anda Dapatkan dari Pabrik',
      intro:
        'Apa yang sebenarnya termasuk dalam kesepakatan private label: platform teruji, branding menyeluruh, biaya, eksklusivitas, dan lead time.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Membeli Armada SUP untuk Rental, Resor & Klub',
      intro:
        'Perencanaan armada untuk operator rental, resor, dan klub: spesifikasi tahan pemakaian, kuantitas per kontainer, suku cadang, dan musim permintaan.',
    },
  ],
  th: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'วิธีเลือก SUP ของคุณ',
      intro:
        'การเลือก SUP เปิดปีกลำแรกของคุณลดลงเหลือเรื่องขนาดบอร์ด ความกว้าง โครงสร้าง และสิ่งที่อยู่ในกล่อง นี่คือสิ่งที่สำคัญ อธิบายด้วยภาษาที่เข้าใจง่าย',
    },
    {
      slug: 'beginner-guide',
      title: 'คู่มือการพายสำหรับมือใหม่',
      intro:
        'ทุกสิ่งที่คุณต้องรู้สำหรับการลงเล่นน้ำครั้งแรก: การสูบลม การยืนครั้งแรก การพายพื้นฐาน และวิธีรักษาความปลอดภัยขณะสร้างความมั่นใจ',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'บอร์ดเปิดปีก vs บอร์ดแข็ง',
      intro:
        'ตระกูลโครงสร้างทั้งสองแบบต่างมีจุดเด่นในสถานการณ์ที่ต่างกัน นี่คือการเปรียบเทียบตรงไปตรงมาสำหรับผู้พายเพื่อความบันเทิง คลับ และผู้ประกอบการให้เช่า',
    },
    {
      slug: 'safety-tips',
      title: 'เคล็ดลับความปลอดภัยในน้ำ',
      intro:
        'การลงเล่นที่ปลอดภัยคือการลงเล่นที่สนุก พื้นฐานเหล่านี้ใช้ได้ทั้งกับการพายในทะเลสาบ แม่น้ำ และชายฝั่ง',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'วิธีเลือกโรงงาน OEM SUP ปรับแต่ง',
      intro:
        'การซื้อบอร์ดพาเดิลเปิดปีกภายใต้แบรนด์ของคุณเองลดลงเหลือการตัดสินใจข้อเดียว: คุณจะไว้วางใจโรงงานใดกับล็อตแรกของคุณ นี่คือวิธีประเมินผู้ผลิต SUP ปรับแต่งก่อนที่คุณจะส่ง PO',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP ไพรเวตเลเบล: สิ่งที่คุณได้รับจากโรงงานจริง',
      intro:
        'ไพรเวตเลเบลเป็นวิธีที่เร็วที่สุดในการเปิดตัวแบรนด์ SUP: โลโก้ของคุณบนแพลตฟอร์มที่พิสูจน์แล้ว โดยไม่มีต้นทุนและความเสี่ยงจากการออกแบบบอร์ดตั้งแต่ต้น นี่คือสิ่งที่การทำงานกับผู้ผลิต SUP ปรับแต่งรวมถึงจริง',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'การซื้อกองเรือ SUP สำหรับธุรกิจให้เช่า รีสอร์ท และคลับ',
      intro:
        'ผู้ซื้อกองเรือต้องการคำตอบที่ต่างจากผู้ใช้ปลายทาง: ความทนทานต่อการใช้งานแต่ละครั้ง อะไหล่ที่เป็นมาตรฐาน จำนวนในระดับปริมาณมาก และผู้ส่งมอบที่ส่งได้ทุกฤดูกาล นี่คือสิ่งที่ควรวางแผนก่อนสั่งกองเรือลำแรกของคุณ',
    },
  ],
  tl: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Paano Pumili ng Iyong SUP',
      intro:
        'Ang pagpili ng iyong unang inflatable SUP ay nabubuod sa laki ng board, lapad, konstruksyon at kung ano ang nasa loob ng kahon. Ito ang mga mahalaga, sa malinaw na wika.',
    },
    {
      slug: 'beginner-guide',
      title: 'Gabay sa Pagpapaddle para sa mga Baguhan',
      intro:
        'Lahat ng kailangan mo para sa iyong mga unang session sa tubig: inflation, ang unang pagtayo, ang basic na stroke, at kung paano manatiling ligtas habang bumubuo ng kumpiyansa.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Inflatable Board vs Hard Board',
      intro:
        'May kanya-kanyang panalo ang dalawang pamilya ng konstruksyon sa magkakaibang senaryo. Ito ang tapat na paghahambing para sa mga recreational paddler, club at rental operator.',
    },
    {
      slug: 'safety-tips',
      title: 'Mga Tip sa Kaligtasan sa Tubig',
      intro:
        'Ang ligtas na session ay masayang session. Naaangkop ang mga batayang ito sa pagpapaddle sa lawa, ilog at baybayin.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Paano Pumili ng Custom na SUP OEM Factory',
      intro:
        'Ang pagbili ng inflatable paddle board sa ilalim ng iyong sariling brand ay nabubuod sa isang desisyon: aling pabrika ang pagkakatiwalaan mo sa iyong unang batch. Ito ang paraan ng pagsusuri sa isang custom na SUP manufacturer bago ka magpadala ng PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private Label SUP: Ang Talagang Nakukuha Mo mula sa isang Pabrika',
      intro:
        'Ang private label ang pinakamabilis na paraan ng paglulunsad ng SUP brand: ang iyong logo sa isang pinatunayang platform, nang walang gastos at panganib ng pagdidisenyo ng board mula sa simula. Ito ang talagang kasama sa pakikipagtulungan sa isang custom na SUP manufacturer.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Pagbili ng mga SUP Fleet para sa Rental, Resort at Club',
      intro:
        'May ibang mga sagot na kailangan ang mga fleet buyer kaysa end user: tibay kada session, standardized na mga piyesa, dami sa antas ng volume at supplier na naghahatid season pagkatapos ng season. Ito ang dapat planuhin bago umorder ng iyong unang fleet.',
    },
  ],
  el: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Πώς να επιλέξετε το SUP σας',
      intro:
        'Η επιλογή του πρώτου σας φουσκωτού SUP συνοψίζεται στο μέγεθος του board, το πλάτος, την κατασκευή και στο τι περιλαμβάνει το πακέτο. Αυτό είναι ό,τι έχει σημασία, σε απλή γλώσσα.',
    },
    {
      slug: 'beginner-guide',
      title: 'Οδηγός κωπηλασίας για αρχάριους',
      intro:
        'Όλα όσα χρειάζεστε για τις πρώτες σας συνεδρίες στο νερό: φούσκωμα, το πρώτο να σταθείτε όρθιοι, η βασική κίνηση κωπηλασίας και πώς να παραμένετε ασφαλείς όσο χτίζετε αυτοπεποίθηση.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Φουσκωτό vs σκληρό board',
      intro:
        'Οι δύο οικογένειες κατασκευής κερδίζουν η καθεμία σε διαφορετικά σενάρια. Αυτή είναι η ειλικρινής σύγκριση για recreational paddler, συλλόγους και επιχειρήσεις ενοικίασης.',
    },
    {
      slug: 'safety-tips',
      title: 'Συμβουλές ασφάλειας στο νερό',
      intro:
        'Μια ασφαλής συνεδρία είναι μια απολαυστική συνεδρία. Αυτά τα βασικά ισχύουν εξίσου για κωπηλασία σε λίμνες, ποτάμια και παράκτια νερά.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Πώς να επιλέξετε εργοστάσιο OEM για custom SUP',
      intro:
        'Η αγορά φουσκωτών paddle boards με τη δική σας επωνυμία συνοψίζεται σε μία απόφαση: ποιο εργοστάσιο θα εμπιστευτείτε με την πρώτη σας παρτίδα. Έτσι αξιολογείτε έναν κατασκευαστή custom SUP πριν στείλετε PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private Label SUP: τι παίρνετε πραγματικά από ένα εργοστάσιο',
      intro:
        'Το private label είναι ο πιο γρήγορος τρόπος να λανσάρετε μια επωνυμία SUP: το λογότυπό σας σε μια αποδεδειγμένη πλατφόρμα, χωρίς το κόστος και τον κίνδυνο του να σχεδιάσετε ένα board από την αρχή. Αυτό περιλαμβάνει πραγματικά η συνεργασία με έναν κατασκευαστή custom SUP.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Αγορά SUP fleet για ενοικίαση, θέρετρα & συλλόγους',
      intro:
        'Οι αγοραστές fleet χρειάζονται διαφορετικές απαντήσεις από τους τελικούς χρήστες: αντοχή ανά συνεδρία, τυποποιημένα ανταλλακτικά, ποσότητες επιπέδου όγκου και έναν προμηθευτή που παραδίδει σεζόν μετά τη σεζόν. Αυτό πρέπει να σχεδιάσετε πριν παραγγείλετε το πρώτο σας fleet.',
    },
  ],
  hr: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Kako odabrati svoj SUP',
      intro:
        'Odabir vaše prve nadvodene SUP daske svodi se na veličinu daske, širinu, konstrukciju i ono što dolazi u paketu. Ovo je ono što je bitno — jednostavnim jezikom.',
    },
    {
      slug: 'beginner-guide',
      title: 'Vodič za početnike u veslanju',
      intro:
        'Sve što vam treba za prve sesije na vodi: napuhivanje, prvo ustajanje, osnovni potez i kako ostati sigurni dok stječete samopouzdanje.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Nadvodena vs tvrda daska',
      intro:
        'Obje obitelji konstrukcije pobjeđuju u različitim scenarijima. Ovo je iskrena usporedba za rekreativne veslače, klubove i iznajmljivače.',
    },
    {
      slug: 'safety-tips',
      title: 'Savjeti za sigurnost na vodi',
      intro:
        'Sigurna sesija je zabavna sesija. Ove osnove vrijede jednako za veslanje jezerima, rijekama i uz obalu.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Kako odabrati OEM tvornicu za prilagođene SUP daske',
      intro:
        'Kupnja nadvodenih dasaka za veslanje pod vlastitim brendom svodi se na jednu odluku: kojoj tvornici ćete povjeriti svoju prvu seriju. Ovako procijenite proizvođača prilagođenih SUP dasaka prije nego što pošaljete PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private label SUP: što stvarno dobivate od tvornice',
      intro:
        'Private label najbrži je put do lansiranja SUP brenda: vaš logotip na provjerenoj platformi, bez troška i rizika dizajniranja daske od nule. Ovo sve uključuje suradnja s proizvođačem prilagođenih SUP dasaka.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Kupnja SUP flota za iznajmljivanje, odmarališta i klubove',
      intro:
        'Kupci flota trebaju drugačije odgovore od krajnjih korisnika: trajnost po sesiji, standardizirane rezervne dijelove, količine na razini volumena i dobavljača koji isporučuje sezonu za sezonom. Ovo isplanirajte prije narudžbe prve flote.',
    },
  ],
  sk: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Ako si vybrať svoj SUP',
      intro:
        'Výber vašej prvej nafukovacej SUP dosky sa nakoniec redukuje na veľkosť dosky, šírku, konštrukciu a obsah balenia. Tu je to, na čom záleží — v jednoduchom jazyku.',
    },
    {
      slug: 'beginner-guide',
      title: 'Sprievodca pádlovaním pre začiatočníkov',
      intro:
        'Všetko, čo potrebujete na vaše prvé jazdy na vode: nahustenie, prvé postavenie sa, základný ťah a ako zostať v bezpečí, kým nabierate sebadôveru.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Nafukovacia vs tvrdá doska',
      intro:
        'Obe rodiny konštrukcie vyhrávajú v rôznych scenároch. Toto je úprimné porovnanie pre rekreačných pádlarov, kluby a prevádzkovateľov prenájmu.',
    },
    {
      slug: 'safety-tips',
      title: 'Tipy pre bezpečnosť na vode',
      intro:
        'Bezpečná jazda je príjemná jazda. Tieto základy platia rovnako pre jazerá, rieky a pádlovanie pozdĺž pobrežia.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Ako vybrať OEM továreň na vlastné SUP dosky',
      intro:
        'Nákup nafukovacích pádlových dosiek pod vlastnou značkou sa nakoniec redukuje na jedno rozhodnutie: ktorej továrni dôveriete svoju prvú šaržu. Takto posúdite výrobcu vlastných SUP dosiek predtým, než odošlete PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Súkromná značka SUP: čo od továrne skutočne dostanete',
      intro:
        'Súkromná značka je najrýchlejšia cesta k spusteniu SUP značky: vaše logo na overenej platforme, bez nákladov a rizika dizajnovania dosky od nuly. Toto všetko zahŕňa spolupráca s výrobcom vlastných SUP dosiek.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Nákup SUP flotíl pre prenájom, rezorty a kluby',
      intro:
        'Kupujúci flotíl potrebujú iné odpovede než koncoví používatelia: odolnosť na jednu jazdu, štandardizované náhradné diely, množstvá na objemovej úrovni a dodávateľa, ktorý dodáva sezónu za sezónou. Toto si naplánujte pred objednávkou prvej flotily.',
    },
  ],
  bg: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Как да изберете вашия SUP',
      intro:
        'Изборът на вашата първа надуваема SUP дъска в крайна сметка се свежда до размера на дъската, ширината, конструкцията и съдържанието на комплекта. Ето кое има значение — на прост език.',
    },
    {
      slug: 'beginner-guide',
      title: 'Наръчник за гребане за начинаещи',
      intro:
        'Всичко, което ви трябва за първите ви сесии на водата: надуване, първото изправяне, основният гребък и как да останете в безопасност, докато придобивате увереност.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Надуваема vs твърда дъска',
      intro:
        'Двете семейства конструкция печелят в различни сценарии. Ето честното сравнение за рекреативните гребци, клубовете и операторите за наемане.',
    },
    {
      slug: 'safety-tips',
      title: 'Съвети за безопасност на водата',
      intro:
        'Безопасната сесия е приятна сесия. Тези основи важат еднакво за езера, реки и гребане по крайбрежието.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Как да изберете OEM завод за персонализирани SUP дъски',
      intro:
        'Купуването на надуваеми гребни дъски под собствена марка в крайна сметка се свежда до едно решение: на кой завод ще се доверите с първата си партида. Ето как да оцените производител на персонализирани SUP дъски, преди да изпратите PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Private label SUP: какво реално получавате от завода',
      intro:
        'Private label е най-бързият път до стартиране на SUP марка: вашето лого върху доказана платформа, без разходите и риска да проектирате дъска от нулата. Ето какво всъщност включва сътрудничеството с производител на персонализирани SUP дъски.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Купуване на SUP флотилии за наемане, курорти и клубове',
      intro:
        'Купувачите на флотилии се нуждаят от различни отговори от крайните потребители: издръжливост на сесия, стандартизирани резервни части, количества на ниво обем и доставчик, който доставя сезон след сезон. Ето какво да планирате, преди да поръчате първата си флотилия.',
    },
  ],
  sl: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Kako izbrati svoj SUP',
      intro:
        'Izbira vaše prve napihljive deske SUP se v osnovi izvede glede na velikost deske, širino, konstrukcijo in vsebino kompleta. Tukaj je, kaj je pomembno — v preprostem jeziku.',
    },
    {
      slug: 'beginner-guide',
      title: 'Vodnik za veslanje za začetnike',
      intro:
        'Vse, kar potrebujete za svoje prve ure na vodi: napihovanje, prvi pokončni stan, osnovni zamah in kako ostati varen, medtem ko pridobivate samozavest.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Napihljiva ali trda deska',
      intro:
        'Dve družini konstrukcij zmagata v različnih scenarijih. Tukaj je poštena primerjava za rekreativne veslače, klube in ponudnike najema.',
    },
    {
      slug: 'safety-tips',
      title: 'Nasveti za varnost na vodi',
      intro:
        'Varna seja je prijetna seja. Te osnove enako veljajo za jezera, reke in veslanje ob obali.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Kako izbrati tovarno OEM za deske SUP po meri',
      intro:
        'Nakup napihljivih veslaških desk pod lastno znamko se v osnovi izvede na eni odločitvi: kateri tovarni boste zaupali svojo prvo serijo. Tukaj je, kako oceniti proizvajalca desk SUP po meri, preden pošljete PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP zasebne znamke: kaj od tovarne dejansko dobite',
      intro:
        'Zasebna znamka je najhitrejša pot do zagona znamke SUP: vaš logotip na preizkušeni platformi, brez stroškov in tveganja načrtovanja deske iz nič. Tukaj je, kaj sodelovanje s proizvajalcem desk SUP po meri dejansko vključuje.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Nakup flot SUP za najem, letovišča in klube',
      intro:
        'Kupci flot potrebujejo drugačne odgovore kot končni uporabniki: vzdržljivost na sejo, standardizirani rezervni deli, količine na ravni prostornine in dobavitelja, ki dostavlja sezono za sezono. Tukaj je, kaj načrtovati, preden naročite prvo floto.',
    },
  ],
  sr: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Како изабрати свој SUP',
      intro:
        'Избор ваше прве надуване даске SUP у основи се своди на величину даске, ширину, конструкцију и садржај комплеата. Ево шта је важно — једноставним језиком.',
    },
    {
      slug: 'beginner-guide',
      title: 'Водич за веслање за почетнике',
      intro:
        'Све што вам треба за прве сате на води: надувавање, први усправни став, основни замах и како остати безбедан док стичете самопоуздање.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Надувана или чврста даска',
      intro:
        'Две породице конструкција побеђују у различитим сценаријима. Ево поштеног поређења за рекреативне веслаче, клубове и изнајмљиваче.',
    },
    {
      slug: 'safety-tips',
      title: 'Савети за безбедност на води',
      intro:
        'Безбедна сесија је пријатна сесија. Ове основе једнако важе за језера, реке и веслање уз обалу.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Како изабрати OEM фабрику за SUP даске по мери',
      intro:
        'Набавка надуваних веслачких дасака под сопственим брендом у основи се своди на једну одлуку: којој фабрици ћете поверити своју прву серију. Ево како оценити произвођача SUP дасака по мери пре него што пошаљете PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP приватног бренда: шта од фабрике заиста добијате',
      intro:
        'Приватни бренд најбржи је пут до покретања SUP бренда: ваш лого на провереној платформи, без трошкова и ризика планирања даске из нуле. Ево шта сарадња са произвођачем SUP дасака по мери заиста обухвата.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Набавка SUP флота за изнајмљивање, одмаралишта и клубове',
      intro:
        'Купци флота требају другачије одговоре од крајњих корисника: издржљивост по сесији, стандардизовани резервни делови, количине на нивоу запремине и добављач који испоручује сезону за сезоном. Ево шта планирати пре него што наручите прву флоту.',
    },
  ],
  he: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'איך לבחור את לוח ה-SUP שלכם',
      intro:
        'בחירת לוח ה-SUP המתנפח הראשון מסתכמת בגודל, ברוחב, במבנה ובתכולת החבילה. הנה מה שחשוב, בשפה פשוטה.',
    },
    {
      slug: 'beginner-guide',
      title: 'מדריך חתירה למתחילים',
      intro:
        'כל מה שצריך למפגשים הראשונים על המים: ניפוח, העמידה הראשונה, תנועת החתירה הבסיסית ואיך להישאר בטוחים.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'מתנפח מול לוח קשיח',
      intro:
        'לשתי משפחות המבנה יתרונות בתרחישים שונים. הנה ההשוואה הכנה לחותרים, למועדונים ולמפעילי השכרה.',
    },
    {
      slug: 'safety-tips',
      title: 'טיפים לבטיחות במים',
      intro:
        'מפגש בטוח הוא מפגש מהנה. היסודות האלה חלים באותה מידה על אגמים, נהרות וחתירה לחופים.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'איך לבחור מפעל OEM ללוחות SUP בהתאמה אישית',
      intro:
        'קניית לוחות מתנפחים תחת המותג שלכם מסתכמת בהחלטה אחת: לאיזה מפעל תבטחו את האצווה הראשונה. הנה איך להעריך יצרן לפני שאתם שולחים PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'מותג פרטי ל-SUP: מה באמת מקבלים ממפעל',
      intro:
        'מותג פרטי הוא הדרך המהירה להשיק מותג SUP: הלוגו שלכם על פלטפורמה מוכחת. הנה מה שעבודה עם יצרן בהתאמה אישית באמת כוללת.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'קניית ציי SUP להשכרה, לאתרי נופש ולמועדונים',
      intro:
        'קוני ציים צריכים תשובות שונות ממשתמשי קצה: עמידות למפגש, חלקי חילוף סטנדרטיים, כמויות ברמת נפח וספק שמספק עונה אחרי עונה.',
    },
  ],
  ms: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Cara Memilih Papan SUP Anda',
      intro:
        'Pemilihan papan SUP tiup pertama anda bergantung pada saiz, lebar, pembinaan dan kandungan pakej. Inilah perkara yang penting, dalam bahasa yang mudah.',
    },
    {
      slug: 'beginner-guide',
      title: 'Panduan Mengayuh untuk Pemula',
      intro:
        'Semua yang anda perlukan untuk sesi pertama anda di atas air: meniup, berdiri pertama kali, kayuhan asas dan cara kekal selamat.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Papan Tiup vs Papan Keras',
      intro:
        'Setiap keluarga pembinaan ini menang dalam senario berbeza. Inilah perbandingan jujur untuk pengayuh, kelab dan pengendali sewaan.',
    },
    {
      slug: 'safety-tips',
      title: 'Tip Keselamatan di Air',
      intro:
        'Sesi yang selamat ialah sesi yang menyeronokkan. Asas ini terpakai sama untuk tasik, sungai dan kayuhan pesisir pantai.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Cara Memilih Kilang OEM SUP Tersuai',
      intro:
        'Membeli papan tiup di bawah jenama anda berpusat pada satu keputusan: kilang mana yang anda percayai dengan kelompok pertama anda. Inilah cara menilai pengeluar sebelum anda menghantar PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'SUP Label Peribadi: Apakah yang Anda Benar-Benar Dapat Daripada Kilang',
      intro:
        'Label peribadi ialah cara terpantas untuk melancarkan jenama SUP: logo anda pada platform yang terbukti. Inilah yang sebenarnya termasuk apabila bekerja dengan pengeluar SUP tersuai.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'Membeli Armada SUP untuk Sewaan, Resort & Kelab',
      intro:
        'Pembeli armada memerlukan jawapan berbeza daripada pengguna akhir: ketahanan setiap sesi, alat ganti standard, kuantiti tahap volum dan pembekal yang menghantar musim demi musim.',
    },
  ],
  lt: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Kaip išsirinkti savo SUP lentą',
      intro:
        'Pirmosios pripučiamos SUP lentos pasirinkimą lemia lentos dydis, plotis, konstrukcija ir komplekto turinys. Štai kas iš tikrųjų svarbu — paprastais žodžiais.',
    },
    {
      slug: 'beginner-guide',
      title: 'Irklavimo vadovas pradedantiesiems',
      intro:
        'Viskas, ko jums reikia pirmosioms treniruotėms vandenyje: pripūtimas, pirmasis atsistojimas, pagrindinis mostas ir kaip išlikti saugiems, kol auga pasitikėjimas savimi.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Pripučiama ar kieta lenta',
      intro:
        'Abi konstrukcijų šeimos laimi skirtingose situacijose. Štai sąžiningas palyginimas poilsio irkluotojams, klubams ir nuomos operatoriams.',
    },
    {
      slug: 'safety-tips',
      title: 'Saugumo vandenyje patarimai',
      intro:
        'Saugi treniruotė yra maloni treniruotė. Šie pagrindai vienodai tinka ežerams, upėms ir pakrantės irklavimui.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Kaip išsirinkti OEM gamyklą individualioms SUP lentoms',
      intro:
        'Pripučiamų irklo lentų pirkimas savo prekės ženklu priklauso nuo vieno sprendimo: kuriai gamyklai patikėsite pirmąją partiją. Štai kaip įvertinti individualių SUP lentų gamintoją dar prieš siunčiant PO.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Privataus ženklinimo SUP: ką iš tikrųjų gaunate iš gamyklos',
      intro:
        'Privatus ženklinimas yra greičiausias būdas paleisti SUP prekės ženklą: jūsų logotipas ant patikrintos platformos. Štai ką iš tikrųjų apima darbas su individualių SUP lentų gamintoju.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP flotilių pirkimas nuomai, kurortams ir klubams',
      intro:
        'Flotilių pirkėjams reikia kitokių atsakymų nei galutiniams vartotojams: atsparumas kiekvienai treniruotei, standartizuotos atsarginės dalys, tūrio lygio kiekiai ir tiekėjas, pristatantis sezoną po sezono.',
    },
  ],
  lv: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Kā izvēlēties savu SUP dēli',
      intro:
        'Pirmā piepūšamā SUP dēļa izvēli nosaka dēļa izmērs, platums, konstrukcija un komplekta saturs. Lūk, kas patiesībā ir svarīgi — vienkāršos vārdos.',
    },
    {
      slug: 'beginner-guide',
      title: 'Airēšanas ceļvedis iesācējiem',
      intro:
        'Viss, kas jums vajadzīgs pirmajām nodarbībām uz ūdens: piepūšana, pirmā piecelšanās kājās, pamata vēziens un kā palikt drošībā, kamēr aug pašpaļāvība.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Piepūšamais vai cietais dēlis',
      intro:
        'Abas konstrukciju saimes uzvar dažādos scenārijos. Lūk, godīgs salīdzinājums atpūtas airētājiem, klubiem un nomas operatoriem.',
    },
    {
      slug: 'safety-tips',
      title: 'Drošības uz ūdens padomi',
      intro:
        'Droša nodarbe ir patīkama nodarbe. Šie pamati vienādi attiecas uz ezeriem, upēm un piekrastes airēšanu.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Kā izvēlēties pielāgotu SUP OEM rūpnīcu',
      intro:
        'Piepūšamo airu dēļu iepirkšana ar savu zīmolu nonāk pie viena lēmuma: kurai rūpnīcai uzticēt pirmo partiju. Lūk, kā novērtēt pielāgoto SUP ražotāju, pirms nosūtāt pirkuma pasūtījumu (PP).',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Privātā zīmola SUP: ko jūs patiesībā saņemat no rūpnīcas',
      intro:
        'Privātais zīmols ir ātrākais veids, kā palaist SUP zīmolu: jūsu logotips uz pārbaudītas platformas. Lūk, ko patiesībā ietver darbs ar pielāgoto SUP ražotāju.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP flotu iepirkšana nomām, kūortiem un klubiem',
      intro:
        'Flotes pircējiem vajag citas atbildes nekā gala lietotājiem: izturība katrai nodarbei, standartizētas rezerves daļas, apjoma līmeņa daudzumi un piegādātājs, kas piegādā sezonu pēc sezonas.',
    },
  ],
  et: [
    {
      slug: 'how-to-choose-your-sup',
      title: 'Kuidas valida oma SUP-lauda',
      intro:
        'Esimene täispuhutava SUP-laua valik taandub laua suurusele, laiusele, konstruktsioonile ja sellele, mis karbis on. Siin on see, mis loeb — lihtsas keeles.',
    },
    {
      slug: 'beginner-guide',
      title: 'Aerutamise juhend algajatele',
      intro:
        'Kõik, mida vajad esimesteks sessioonideks vees: täispuhumine, esimene püsti tõusmine, põhitõuge ja kuidas ohutust hoida, kuni enesekindlus kasvab.',
    },
    {
      slug: 'inflatable-vs-hard',
      title: 'Täispuhutav vs kõva laud',
      intro:
        'Mõlemad konstruktsioonipered võidavad erinevates stsenaariumides. Siin on aus võrdlus harrastussõudjatele, klubidele ja rendioperaatoritele.',
    },
    {
      slug: 'safety-tips',
      title: 'Ohutusnõuanded vees',
      intro:
        'Turvaline sessioon on nauditav sessioon. Need põhitõed kehtivad võrdselt järvedele, jõgedele ja rannikuaerutamisele.',
    },
    {
      slug: 'choosing-a-sup-oem-factory',
      title: 'Kuidas valida kohandatud SUP-i OEM-tehast',
      intro:
        'Täispuhutavate sõudelaudade ostmine enda brändi all taandub ühele otsusele: millist tehast sa oma esimese partiiga usaldad. Siin on, kuidas hinnata kohandatud SUP-i tootjat enne ostutellimuse (OT) saatmist.',
    },
    {
      slug: 'private-label-sup-guide',
      title: 'Privaatbrändi SUP: mida sa tehaseselt tegelikult saad',
      intro:
        'Privaatbränd on kiireim viis SUP-brändi käivitamiseks: sinu logo tõestatud platvormil. Siin on, mida koostöö kohandatud SUP-i tootjaga tegelikult hõlmab.',
    },
    {
      slug: 'sup-fleet-guide',
      title: 'SUP-laevastike ostmine rendiks, kuurortidele ja klubidele',
      intro:
        'Laevastike ostjad vajavad lõppkasutajatest erinevaid vastuseid: vastupidavus iga sessiooni kohta, standardiseeritud varuosad, mahutasandi kogused ja tarnija, kes toimetab hooajast hooajani.',
    },
  ],
}

export function guideCard(locale: 'en' | 'es' | string, slug: string): GuideCard | undefined {
  return (GUIDE_CARDS[locale] ?? GUIDE_CARDS.en).find((c) => c.slug === slug)
}
