import type { Locale } from '@/features/i18n/locale'
import type { Localized } from './content'

/**
 * Knowledge Center (/knowledge/*). Informational articles answer the
 * question-style queries around SUP product development and manufacturing —
 * the queries buyers research before ever reaching out.
 */

export interface KnowledgeArticle {
  slug: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  kicker: string
  h1: string
  intro: string
  sections: { title: string; body: string[] }[]
}

export const knowledge: Localized<KnowledgeArticle[]> = {
  en: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'How Custom SUP Boards Are Developed',
      metaTitle: 'How Custom SUP Boards Are Developed | iSupfactory',
      metaDescription:
        'How a custom SUP moves from idea to factory: specification, design, prototyping, sampling and production — explained step by step.',
      kicker: 'Knowledge',
      h1: 'How Custom SUP Boards Are Developed',
      intro:
        'Before a custom paddle board ships to your customers, it travels a defined development path. Knowing each stage helps you brief the factory correctly, set realistic timelines, and avoid the classic mistakes first-time buyers make.',
      sections: [
        {
          title: 'Step 1: Define the Requirement',
          body: [
            'Every development project starts with the use case: who rides the board, where, and how often. A rental fleet board differs from a brand launch board or a school board — stability, durability and cost targets all shift with the answer.',
            'Write down quantity, target price, and must-have features before contacting a factory. Clear requirements produce better first quotes and shorter back-and-forth.',
          ],
        },
        {
          title: 'Step 2: Fix the Specification',
          body: [
            'The specification turns the requirement into measurable values: length, width, thickness, volume, materials (drop-stitch density, fabric weight), fin setup, weight limit, and packaging.',
            'This is the document that both sides quote against. Changes later in the process are slower and more expensive — a frozen spec is the cheapest thing you can control.',
          ],
        },
        {
          title: 'Step 3: Design and Graphics',
          body: [
            'With the spec fixed, design work begins: shape adjustments, color schemes, logo placement, deck pad graphics, and accessory matching (leash, paddle, fin, bag).',
            'Manufacturers can produce digital mockups so you approve the look before any physical sample is made — cheaper and faster than iterating on hardware.',
          ],
        },
        {
          title: 'Step 4: Prototype and Sample',
          body: [
            'The sample is the first physical proof. For inflatable boards this means a hand-built or pilot-run board that you can ride and test against the specification.',
            'Test the sample as your end user will: stability, stiffness, tracking, weight, and how the graphics hold up. One thorough sample round typically catches most issues before production.',
          ],
        },
        {
          title: 'Step 5: Production and Delivery',
          body: [
            'After sample approval, production runs in batches with QC checkpoints. Factory inspection before shipment — photos, videos or third-party inspection — protects the batch you receive.',
            'A good project schedule works backward from your launch date, not forward from the order.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Inflatable SUP Construction Explained',
      metaTitle: 'Inflatable SUP Construction: Materials & Layers | iSupfactory',
      metaDescription:
        'What an inflatable SUP is made of — PVC layers, drop-stitch fabric, rails and quality indicators — to specify better boards for your project.',
      kicker: 'Knowledge',
      h1: 'Inflatable SUP Construction Explained',
      intro:
        'Most custom SUP projects today are inflatable boards. They are lighter, easier to store and ship, and more forgiving for beginners. This guide explains the construction so you can specify quality with confidence.',
      sections: [
        {
          title: 'The Core: Drop-Stitch Fabric',
          body: [
            'An inflatable board is built around drop-stitch fabric: thousands of polyester threads connecting the top and bottom PVC layers. When inflated, those threads keep the board at a fixed thickness — this is what gives an iSUP its shape and rigidity.',
            'Higher thread density (stitches per square inch) means a firmer, more stable board at the same pressure. Budget boards use lower densities; premium boards use higher ones.',
          ],
        },
        {
          title: 'PVC Layers and Rails',
          body: [
            'The fabric is sandwiched between PVC layers, which protect it from abrasion, UV and impacts. Heavier PVC (more mils or mm) resists punctures better but adds weight.',
            'The rails — the edges of the board — absorb the most impact in everyday use. Double- or triple-layer rail construction is a strong indicator of durability and rental suitability.',
          ],
        },
        {
          title: 'What Adds Weight vs. What Adds Strength',
          body: [
            'Weight is a trade-off: thicker PVC adds durability and weight; lighter layups suit riders who carry their boards far. This is one of the clearest ways a custom spec is tuned to the buyer\u2019s reality.',
            'Quality indicators to ask for: inflation pressure rating, seam construction, valve type, and the drop-stitch density. Reputable factories publish these numbers.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'How Organizations Choose SUP Equipment',
      metaTitle: 'How Resorts, Clubs and Schools Choose SUP Equipment',
      metaDescription:
        'How resorts, clubs and schools choose SUP equipment: fleet sizing, board types, durability, storage and budgeting for a program that lasts.',
      kicker: 'Knowledge',
      h1: 'How Organizations Choose SUP Equipment',
      intro:
        'Resorts, clubs and schools buy differently from consumer brands: equipment must survive daily use, serve mixed skill levels, and fit a program budget. This framework covers the decisions that matter.',
      sections: [
        {
          title: 'Size the Fleet Around Usage',
          body: [
            'Count how many riders will be on the water simultaneously, not how many guests you have. A resort renting in rotation needs fewer boards than a school running simultaneous classes — and more spares.',
            'A good rule of thumb: one board per simultaneous rider, plus 10–15% spare capacity for maintenance and growth.',
          ],
        },
        {
          title: 'Match Board Types to Skill Levels',
          body: [
            'Beginners benefit from wider, more voluminous boards that feel stable; experienced riders prefer narrower boards that paddle faster. A mixed fleet — mostly beginner-friendly with a few performance boards — serves most programs.',
            'Multi-person boards earn their place in schools and group experiences: they let instructors teach and can replace several single boards in class rotations.',
          ],
        },
        {
          title: 'Durability Is a Budget Decision',
          body: [
            'Rental-grade construction costs more upfront and saves money over two to three seasons. Ask about rail reinforcement, PVC thickness, and what warranty the factory provides on fleet orders.',
            'Also plan storage and inflation: compressors, racks, and packing routines set how much daily work the program is. Fleet-friendly suppliers include these in the package.',
          ],
        },
        {
          title: 'Plan the Program, Not Just the Order',
          body: [
            'The best equipment orders are part of a program plan: instructor training, maintenance routines, and a replacement cycle for worn boards. Organizations that plan the program renew equipment on schedule; those that don\u2019t buy emergency replacements at full price.',
          ],
        },
      ],
    },
  ],
  es: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Cómo se desarrollan las tablas de SUP personalizadas',
      metaTitle: 'Cómo se desarrollan tablas de SUP personalizadas | iSupfactory',
      metaDescription:
        'Cómo pasa un producto SUP personalizado de la idea a la fábrica: requisitos, especificaciones, diseño, muestras y producción en serie — paso a paso.',
      kicker: 'Centro de conocimiento',
      h1: 'Cómo se desarrollan las tablas de SUP personalizadas',
      intro:
        'Antes de que tu tabla personalizada llegue a tu cliente, recorre una ruta de desarrollo clara. Comprender cada fase te permite comunicar bien tus requisitos a la fábrica, fijar plazos realistas y evitar los errores más comunes de las primeras compras.',
      sections: [
        {
          title: 'Paso 1: Define el requisito',
          body: [
            'Todo proyecto de desarrollo empieza por el caso de uso: quién usa la tabla, dónde y con qué frecuencia. Las flotas de alquiler, las tablas de lanzamiento de marca y las tablas escolares tienen requisitos distintos: la estabilidad, la durabilidad y el objetivo de coste cambian con cada uno.',
            'Antes de contactar con la fábrica, escribe la cantidad, el precio objetivo y las funciones imprescindibles. Un requisito claro consigue mejores cotizaciones en la primera ronda y ciclos de comunicación más cortos.',
          ],
        },
        {
          title: 'Paso 2: Fija las especificaciones',
          body: [
            'Las especificaciones convierten el requisito en números medibles: largo, ancho, grosor, volumen, materiales (densidad del tejido, gramaje de la lona), configuración de quillas, capacidad de peso y embalaje.',
            'Ambas partes cotizan sobre este documento. Cuanto más tarde cambies las especificaciones, más lento y caro será: congelar las especificaciones es tu palanca de ahorro más potente.',
          ],
        },
        {
          title: 'Paso 3: Diseño y arte',
          body: [
            'Con las especificaciones fijadas, llega el diseño: ajuste de la forma, colores, posición del logo, arte del piso y accesorios a juego (leash, remo, quillas, bolsa).',
            'La fábrica puede ofrecer renderizados digitales para confirmar el aspecto antes de fabricar la muestra física: más barato y rápido que iterar sobre el hardware.',
          ],
        },
        {
          title: 'Paso 4: Prototipo y muestra',
          body: [
            'La muestra es la primera prueba física. Las muestras de tablas hinchables suelen fabricarse a mano o en series pequeñas, así puedes probarlas en el agua y verificarlas contra las especificaciones.',
            'Prueba la muestra como lo haría un usuario final: estabilidad, rigidez, planeo en línea recta, peso y durabilidad del arte. Una buena ronda de aprobación de muestras descubre la mayoría de los problemas antes de la producción.',
          ],
        },
        {
          title: 'Paso 5: Producción y entrega',
          body: [
            'Con la muestra aprobada, la producción avanza por lotes con puntos de control de calidad. La inspección previa al envío — fotos, vídeo o verificación por terceros — protege la calidad del lote completo que recibes.',
            'Planifica la logística: la mayor parte del volumen viaja por mar; los pedidos urgentes y pequeños, por aire. Un buen plan de proyecto se calcula hacia atrás desde tu fecha de lanzamiento, no hacia delante desde la fecha del pedido.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'La estructura de los SUP hinchables, explicada',
      metaTitle: 'La estructura de los SUP hinchables: materiales y capas',
      metaDescription:
        'De qué está hecho un SUP hinchable: capas de PVC, tejido, rails e indicadores de calidad, para especificar mejores tablas en tu proyecto.',
      kicker: 'Centro de conocimiento',
      h1: 'La estructura de los SUP hinchables, explicada',
      intro:
        'La mayoría de los proyectos SUP personalizados actuales son hinchables. Son más ligeros, más fáciles de almacenar y transportar, y más amables con los principiantes. Este artículo desglosa su construcción para que especifiques calidad con confianza.',
      sections: [
        {
          title: 'El núcleo: la estructura de tejido',
          body: [
            'Los hinchables se construyen alrededor de una estructura de tejido: miles de hilos de poliéster unen las dos capas de PVC. Al inflar, esos hilos mantienen la tabla a un grosor fijo: así es como un iSUP gana su forma y su rigidez.',
            'Cuanto mayor es la densidad de hilos (puntadas por pulgada cuadrada), más rígida y estable es la tabla a la misma presión. Las tablas de entrada usan densidades más bajas; las premium, más altas.',
          ],
        },
        {
          title: 'Capas de PVC y rails',
          body: [
            'El tejido va intercalado entre capas de PVC que lo protegen de la abrasión, los rayos UV y los impactos. Un PVC más grueso resiste mejor los pinchazos, pero añade peso.',
            'Los rails son la zona que más impactos recibe en el uso diario. Una construcción de doble o triple capa en los rails es una señal fuerte de durabilidad y aptitud para alquiler.',
          ],
        },
        {
          title: 'Qué añade peso y qué añade resistencia',
          body: [
            'El peso es una compensación: un PVC más grueso aumenta la durabilidad y también el peso; las combinaciones ligeras sirven a quienes cargan la tabla durante largas distancias. Aquí es donde la especificación personalizada mejor se adapta a la realidad del comprador.',
            'Indicadores de calidad que vale la pena preguntar: presión de inflado nominal, construcción de las costuras, tipo de válvula y densidad del tejido. Las fábricas serias publican estas cifras.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Cómo eligen las organizaciones el equipamiento SUP',
      metaTitle: 'Cómo eligen el equipamiento SUP resorts, clubes y escuelas',
      metaDescription:
        'Cómo elegir equipamiento SUP para resorts, clubes y escuelas: tamaño de la flota, tipos de tabla, durabilidad, almacenamiento y presupuesto.',
      kicker: 'Centro de conocimiento',
      h1: 'Cómo eligen las organizaciones el equipamiento SUP',
      intro:
        'Resorts, clubes y escuelas compran distinto a las marcas de consumo: el equipamiento debe aguantar el uso diario, servir a niveles mixtos y encajar en un presupuesto de programa. Este marco cubre las decisiones que importan.',
      sections: [
        {
          title: 'Dimensiona la flota según el uso',
          body: [
            'Cuenta cuántos remadores estarán en el agua a la vez, no cuántos huéspedes tienes. Un resort que alquila en rotación necesita menos tablas que una escuela con clases simultáneas — y más de repuesto.',
            'Una buena regla: una tabla por remador simultáneo, más un 10–15% de capacidad extra para mantenimiento y crecimiento.',
          ],
        },
        {
          title: 'Ajusta los tipos de tabla a los niveles',
          body: [
            'Los principiantes se benefician de tablas más anchas y voluminosas que resultan estables; los remadores experimentados prefieren tablas más estrechas que reman más rápido. Una flota mixta — sobre todo apta para principiantes, con unas pocas tablas de rendimiento — sirve a la mayoría de los programas.',
            'Las tablas multiusuario valen su lugar en escuelas y experiencias grupales: permiten enseñar y pueden sustituir a varias tablas individuales en las rotaciones de clase.',
          ],
        },
        {
          title: 'La durabilidad es una decisión de presupuesto',
          body: [
            'La construcción de grado alquiler cuesta más por adelantado y ahorra dinero a lo largo de dos o tres temporadas. Pregunta por el refuerzo de los rails, el grosor del PVC y la garantía que ofrece la fábrica en los pedidos de flota.',
            'También planifica almacenamiento e inflado: compresores, estanterías y rutinas de embalaje determinan el trabajo diario del programa. Los proveedores orientados a flotas incluyen esto en el paquete.',
          ],
        },
        {
          title: 'Planifica el programa, no solo el pedido',
          body: [
            'Los mejores pedidos de equipamiento forman parte de un plan de programa: formación de instructores, rutinas de mantenimiento y un ciclo de sustitución para las tablas desgastadas. Las organizaciones que planifican el programa renuevan el equipamiento según calendario; las que no, compran sustituciones de emergencia a precio completo.',
          ],
        },
      ],
    },
  ],
  fr: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Comment les planches de SUP personnalisées sont développées',
      metaTitle: 'Comment les planches de SUP personnalisées sont développées | iSupfactory',
      metaDescription:
        "Comment un SUP personnalisé passe de l'idée à l'usine : spécifications, design, prototypage, échantillonnage et production — expliqué étape par étape.",
      kicker: 'Connaissances',
      h1: 'Comment les planches de SUP personnalisées sont développées',
      intro:
        "Avant qu'un paddle board personnalisé ne soit expédié à vos clients, il suit un parcours de développement bien défini. Connaître chaque étape permet de brief correctement l'usine, de fixer des délais réalistes et d'éviter les erreurs classiques des premiers acheteurs.",
      sections: [
        {
          title: 'Étape 1 : Définir le besoin',
          body: [
            "Chaque projet de développement commence par l'usage : qui utilise la planche, où et à quelle fréquence. Une planche pour parc de location diffère d'une planche de lancement de marque ou d'une planche scolaire — les objectifs de stabilité, de durabilité et de coût changent tous avec la réponse.",
            "Notez la quantité, le prix cible et les caractéristiques indispensables avant de contacter une usine. Des besoins clairs produisent de meilleurs premiers devis et réduisent les allers-retours.",
          ],
        },
        {
          title: 'Étape 2 : Fixer la spécification',
          body: [
            "La spécification transforme le besoin en valeurs mesurables : longueur, largeur, épaisseur, volume, matériaux (densité du tissu, grammage), configuration des ailerons, charge maximale et emballage.",
            "C'est le document sur lequel les deux parties font leur devis. Les modifications plus tard dans le processus sont plus lentes et plus coûteuses — une spécification figée est la chose la moins chère que vous puissiez contrôler.",
          ],
        },
        {
          title: 'Étape 3 : Design et graphismes',
          body: [
            "Une fois la spécification fixée, le travail de design commence : ajustements de forme, schémas de couleurs, placement du logo, graphismes du deck pad et choix des accessoires assortis (leash, pagaie, aileron, sac).",
            "Les fabricants peuvent produire des maquettes numériques pour que vous approuviez le rendu avant qu'aucun échantillon physique ne soit fabriqué — plus économique et plus rapide que d'itérer sur le matériel.",
          ],
        },
        {
          title: 'Étape 4 : Prototype et échantillon',
          body: [
            "L'échantillon est la première preuve physique. Pour les planches gonflables, cela signifie une planche fabriquée à la main ou issue d'un pilote que vous pouvez utiliser et tester par rapport à la spécification.",
            "Testez l'échantillon comme le ferait votre utilisateur final : stabilité, rigidité, tenue de cap, poids et résistance des graphismes. Un cycle d'échantillonnage approfondi permet généralement de détecter la plupart des problèmes avant la production.",
          ],
        },
        {
          title: 'Étape 5 : Production et livraison',
          body: [
            "Après approbation de l'échantillon, la production se déroule par lots avec des points de contrôle qualité. L'inspection en usine avant expédition — photos, vidéos ou inspection par un tiers — protège le lot que vous recevez.",
            "Un bon calendrier de projet se calcule à rebours depuis votre date de lancement, et non pas en avant depuis la commande.",
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'La construction des SUP gonflables, expliquée',
      metaTitle: 'Construction des SUP gonflables : matériaux et couches | iSupfactory',
      metaDescription:
        "De quoi est fait un SUP gonflable — couches de PVC, tissu drop-stitch, boudins et indicateurs de qualité — pour mieux spécifier vos planches de projet.",
      kicker: 'Connaissances',
      h1: 'La construction des SUP gonflables, expliquée',
      intro:
        "La plupart des projets SUP personnalisés actuels sont des planches gonflables. Elles sont plus légères, plus faciles à stocker et à expédier, et plus indulgentes pour les débutants. Ce guide explique leur construction afin que vous puissiez spécifier la qualité en toute confiance.",
      sections: [
        {
          title: 'Le cœur : le tissu drop-stitch',
          body: [
            "Une planche gonflable est construite autour d'un tissu drop-stitch : des milliers de fils de polyester relient les couches de PVC supérieure et inférieure. Une fois gonflés, ces fils maintiennent la planche à une épaisseur fixe — c'est ce qui donne à un iSUP sa forme et sa rigidité.",
            "Une densité de fils plus élevée (points par pouce carré) signifie une planche plus ferme et plus stable à pression égale. Les planches d'entrée de gamme utilisent des densités plus faibles ; les planches haut de gamme, des densités plus élevées.",
          ],
        },
        {
          title: 'Couches de PVC et boudins',
          body: [
            "Le tissu est pris en sandwich entre des couches de PVC, qui le protègent contre l'abrasion, les UV et les chocs. Un PVC plus épais (plus de mils ou de mm) résiste mieux aux perforations, mais ajoute du poids.",
            "Les boudins — les bords de la planche — absorbent le plus de chocs en usage quotidien. Une construction à double ou triple épaisseur des boudins est un indicateur fort de durabilité et de convenance à la location.",
          ],
        },
        {
          title: "Ce qui ajoute du poids contre ce qui ajoute de la résistance",
          body: [
            "Le poids est un compromis : un PVC plus épais ajoute de la durabilité et du poids ; les stratifications plus légères conviennent aux pratiquants qui transportent leur planche loin. C'est l'un des moyens les plus clairs par lesquels une spécification personnalisée est adaptée à la réalité de l'acheteur.",
            "Indicateurs de qualité à demander : pression d'inflation nominale, construction des coutures, type de valve et densité du drop-stitch. Les usines réputées publient ces chiffres.",
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Comment les organisations choisissent leur équipement SUP',
      metaTitle: 'Comment les resorts, clubs et écoles choisissent leur équipement SUP',
      metaDescription:
        "Comment les resorts, clubs et écoles choisissent leur équipement SUP : dimensionnement de la flotte, types de planches, durabilité, stockage et budget pour un programme durable.",
      kicker: 'Connaissances',
      h1: 'Comment les organisations choisissent leur équipement SUP',
      intro:
        "Les resorts, clubs et écoles achètent différemment des marques grand public : l'équipement doit supporter un usage quotidien, convenir à des niveaux variés et s'adapter au budget du programme. Ce cadre couvre les décisions qui comptent.",
      sections: [
        {
          title: 'Dimensionner la flotte selon l\u2019usage',
          body: [
            "Comptez combien de pratiquants seront sur l'eau en même temps, et non combien de clients vous avez. Un resort qui loue en rotation a besoin de moins de planches qu'une école qui organise des cours simultanés — et plus de pièces de rechange.",
            "Une bonne règle empirique : une planche par pratiquant simultané, plus 10–15 % de capacité de réserve pour la maintenance et la croissance.",
          ],
        },
        {
          title: 'Adapter les types de planches aux niveaux',
          body: [
            "Les débutants profitent de planches plus larges et plus volumineuses qui paraissent stables ; les pratiquants expérimentés préfèrent des planches plus étroites qui pagayent plus vite. Une flotte mixte — principalement adaptée aux débutants, avec quelques planches de performance — convient à la plupart des programmes.",
            "Les planches multi-personnes ont toute leur place dans les écoles et les expériences de groupe : elles permettent aux instructeurs d'enseigner et peuvent remplacer plusieurs planches individuelles lors des rotations de cours.",
          ],
        },
        {
          title: 'La durabilité est une décision budgétaire',
          body: [
            "Une construction de qualité location coûte plus cher à l'achat mais permet d'économiser sur deux à trois saisons. Renseignez-vous sur le renforcement des boudins, l'épaisseur du PVC et la garantie que l'usine offre sur les commandes de flotte.",
            "Prévoyez aussi le stockage et le gonflage : compresseurs, râteliers et routines de rangement déterminent la charge de travail quotidienne du programme. Les fournisseurs orientés flotte incluent tout cela dans le package.",
          ],
        },
        {
          title: 'Planifier le programme, pas seulement la commande',
          body: [
            "Les meilleures commandes d'équipement s'inscrivent dans un plan de programme : formation des instructeurs, routines de maintenance et cycle de remplacement des planches usées. Les organisations qui planifient le programme renouvellent leur équipement selon le calendrier ; celles qui ne le font pas achètent des remplacements d'urgence à plein tarif.",
          ],
        },
      ],
    },
  ],
  de: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Wie maßgefertigte SUP-Boards entwickelt werden',
      metaTitle: 'Wie maßgefertigte SUP-Boards entwickelt werden | iSupfactory',
      metaDescription:
        'So entsteht ein individuelles SUP von der Idee bis zur Fabrik: Spezifikation, Design, Prototyp, Muster und Produktion — Schritt für Schritt erklärt.',
      kicker: 'Wissen',
      h1: 'Wie maßgefertigte SUP-Boards entwickelt werden',
      intro:
        'Bevor ein individuelles Paddelboard zu Ihren Kunden ausgeliefert wird, durchläuft es einen klar definierten Entwicklungsprozess. Wer jede Phase kennt, brief die Fabrik richtig, setzt realistische Zeitpläne und vermeidet die klassischen Fehler von Erstkäufern.',
      sections: [
        {
          title: 'Schritt 1: Die Anforderung definieren',
          body: [
            'Jedes Entwicklungsprojekt beginnt mit dem Einsatzszenario: Wer fährt das Board, wo und wie häufig? Ein Board für eine Verleihflotte unterscheidet sich von einem Board für einen Marken-Launch oder für eine Schule — Stabilität, Langlebigkeit und Kostenvorgaben hängen direkt von der Antwort ab.',
            'Halten Sie Menge, Zielpreis und unverzichtbare Eigenschaften fest, bevor Sie eine Fabrik kontaktieren. Klare Anforderungen führen zu besseren ersten Angeboten und weniger Hin und Her.',
          ],
        },
        {
          title: 'Schritt 2: Die Spezifikation festlegen',
          body: [
            'Die Spezifikation überführt die Anforderung in messbare Werte: Länge, Breite, Dicke, Volumen, Materialien (Drop-Stitch-Dichte, Stoffgewicht), Finnen-Konfiguration, Gewichtslimit und Verpackung.',
            'Das ist das Dokument, auf dessen Basis beide Seiten kalkulieren. Spätere Änderungen sind langsamer und teurer — eine eingefrorene Spezifikation ist das günstigste Mittel, das Sie kontrollieren können.',
          ],
        },
        {
          title: 'Schritt 3: Design und Grafiken',
          body: [
            'Mit festgelegter Spezifikation beginnt die Designarbeit: Formanpassungen, Farbkonzepte, Logo-Platzierung, Deckpad-Grafiken und abgestimmtes Zubehör (Leash, Paddel, Finne, Tasche).',
            'Hersteller können digitale Mockups erstellen, damit Sie das Aussehen freigeben, bevor ein physisches Muster gefertigt wird — günstiger und schneller als mehrere Hardware-Runden.',
          ],
        },
        {
          title: 'Schritt 4: Prototyp und Muster',
          body: [
            'Das Muster ist der erste physische Nachweis. Bei aufblasbaren Boards bedeutet das ein handgefertigtes Board oder ein Board aus einer Pilot-Produktion, das Sie fahren und gegen die Spezifikation testen können.',
            'Testen Sie das Muster so, wie es Ihre Endkunden tun würden: Stabilität, Steifigkeit, Kurshaltung, Gewicht und Haltbarkeit der Grafiken. Eine gründliche Musterrunde deckt in der Regel die meisten Probleme vor der Produktion auf.',
          ],
        },
        {
          title: 'Schritt 5: Produktion und Lieferung',
          body: [
            'Nach der Musterfreigabe läuft die Produktion in Chargen mit Qualitätskontroll-Punkten. Eine Werksprüfung vor dem Versand — Fotos, Videos oder eine Prüfung durch Dritte — schützt die Charge, die Sie erhalten.',
            'Ein guter Projektplan wird von Ihrem Starttermin rückwärts gerechnet und nicht vom Auftrag aus vorwärts.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Die Konstruktion aufblasbarer SUP-Boards erklärt',
      metaTitle: 'Konstruktion aufblasbarer SUP-Boards: Materialien und Schichten | iSupfactory',
      metaDescription:
        'Aus welchen Bestandteilen ein aufblasbares SUP besteht — PVC-Schichten, Drop-Stitch-Gewebe, Rails und Qualitätsmerkmale — um für Ihr Projekt bessere Boards zu spezifizieren.',
      kicker: 'Wissen',
      h1: 'Die Konstruktion aufblasbarer SUP-Boards erklärt',
      intro:
        'Die meisten aktuellen Custom-SUP-Projekte sind aufblasbare Boards. Sie sind leichter, einfacher zu lagern und zu versenden und verzeihen Anfängern mehr Fehler. Dieser Leitfaden erklärt die Konstruktion, damit Sie Qualität mit Sicherheit spezifizieren.',
      sections: [
        {
          title: 'Der Kern: Drop-Stitch-Gewebe',
          body: [
            'Ein aufblasbares Board ist um ein Drop-Stitch-Gewebe herum gebaut: Tausende Polyesterfäden verbinden die obere und die untere PVC-Schicht. Wenn das Board aufgepumpt ist, halten diese Fäden es auf einer festen Dicke — so erhält ein iSUP seine Form und Steifigkeit.',
            'Eine höhere Fadendichte (Stiche pro Quadratzoll) bedeutet bei gleichem Druck ein festeres, stabileres Board. Günstigere Boards verwenden geringere Dichten, Premium-Boards höhere.',
          ],
        },
        {
          title: 'PVC-Schichten und Rails',
          body: [
            'Das Gewebe liegt zwischen PVC-Schichten, die es vor Abrieb, UV-Strahlung und Stößen schützen. Schwereres PVC (mehr Mils oder mm) widersteht Stichen besser, erhöht aber das Gewicht.',
            'Die Rails — die Kanten des Boards — nehmen im Alltag die meisten Stöße auf. Eine Rail-Konstruktion in zwei oder drei Lagen ist ein starkes Zeichen für Langlebigkeit und Verleihtauglichkeit.',
          ],
        },
        {
          title: 'Was Gewicht hinzufügt — und was Festigkeit',
          body: [
            'Das Gewicht ist ein Kompromiss: Dickeres PVC erhöht Langlebigkeit und Gewicht; leichtere Layups eignen sich für Rider, die ihre Boards weit tragen. Das ist einer der deutlichsten Punkte, an denen eine individuelle Spezifikation auf die Realität des Käufers zugeschnitten wird.',
            'Qualitätsmerkmale, nach denen Sie fragen sollten: angegebener Fülldruck, Nahtkonstruktion, Ventiltyp und Drop-Stitch-Dichte. Seriöse Fabriken veröffentlichen diese Zahlen.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Wie Organisationen SUP-Ausrüstung auswählen',
      metaTitle: 'Wie Resorts, Clubs und Schulen SUP-Ausrüstung auswählen',
      metaDescription:
        'Wie Resorts, Clubs und Schulen SUP-Ausrüstung auswählen: Flottengröße, Board-Typen, Langlebigkeit, Lagerung und Budget für ein nachhaltiges Programm.',
      kicker: 'Wissen',
      h1: 'Wie Organisationen SUP-Ausrüstung auswählen',
      intro:
        'Resorts, Clubs und Schulen kaufen anders ein als Konsummarken: Die Ausrüstung muss tägliche Nutzung überstehen, unterschiedliche Könnensstufen abdecken und in ein Programm-Budget passen. Dieser Rahmen behandelt die Entscheidungen, die zählen.',
      sections: [
        {
          title: 'Die Flotte am Einsatzzweck ausrichten',
          body: [
            'Zählen Sie, wie viele Rider gleichzeitig auf dem Wasser sind — nicht, wie viele Gäste Sie haben. Ein Resort, das im Rotationsprinzip verleiht, braucht weniger Boards als eine Schule mit parallelen Kursen — und mehr Reserven.',
            'Eine gute Faustregel: ein Board pro gleichzeitigem Rider plus 10–15 % Reserve für Wartung und Wachstum.',
          ],
        },
        {
          title: 'Board-Typen an die Könnensstufen anpassen',
          body: [
            'Anfänger profitieren von breiteren, voluminöseren Boards, die sich stabil anfühlen; erfahrene Rider bevorzugen schmalere Boards, die schneller paddeln. Eine Mischflotte — überwiegend anfängergeeignet mit einigen Performance-Boards — deckt die meisten Programme ab.',
            'Mehrpersonen-Boards haben in Schulen und Gruppenangeboten ihren festen Platz: Sie ermöglichen Unterricht durch Instruktoren und können in Kursrotationen mehrere Einzel-Boards ersetzen.',
          ],
        },
        {
          title: 'Langlebigkeit ist eine Budgetentscheidung',
          body: [
            'Eine verleihtaugliche Konstruktion kostet am Anfang mehr und spart über zwei bis drei Saisons Geld. Fragen Sie nach Rail-Verstärkung, PVC-Dicke und der Garantie, die die Fabrik für Flottenaufträge gewährt.',
            'Planen Sie auch Lagerung und Aufpumpen ein: Kompressoren, Gestelle und Verpackungsroutinen bestimmen den täglichen Arbeitsaufwand des Programms. Flottenorientierte Lieferanten beziehen dies in das Paket ein.',
          ],
        },
        {
          title: 'Das Programm planen, nicht nur den Auftrag',
          body: [
            'Die besten Ausrüstungsaufträge sind Teil eines Programmplans: Instruktorenschulung, Wartungsroutinen und ein Ersatzzyklus für abgenutzte Boards. Organisationen, die das Programm planen, erneuern ihre Ausrüstung planmäßig; die anderen kaufen Notfall-Ersatz zum vollen Preis.',
          ],
        },
      ],
    },
  ],
  it: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Come vengono sviluppati i SUP personalizzati',
      metaTitle: 'Come vengono sviluppati i SUP personalizzati | iSupfactory',
      metaDescription:
        "Come un SUP personalizzato passa dall\u2019idea alla fabbrica: specifiche, design, prototipazione, campioni e produzione — spiegato passo dopo passo.",
      kicker: 'Conoscenza',
      h1: 'Come vengono sviluppati i SUP personalizzati',
      intro:
        'Prima che un paddleboard personalizzato venga spedito ai tuoi clienti, percorre un percorso di sviluppo ben definito. Conoscere ogni fase ti consente di impostare correttamente la richiesta in fabbrica, fissare tempi realistici ed evitare gli errori classici di chi acquista per la prima volta.',
      sections: [
        {
          title: 'Fase 1: definire il fabbisogno',
          body: [
            "Ogni progetto di sviluppo inizia dal caso d\u2019uso: chi usa la tavola, dove e con quale frequenza. Una tavola per una flotta di noleggio è diversa da una tavola per un lancio di marca o per una scuola: stabilità, durata e obiettivi di costo cambiano tutti in base alla risposta.",
            'Annota quantità, prezzo obiettivo e caratteristiche imprescindibili prima di contattare una fabbrica. Requisiti chiari producono preventivi migliori già al primo giro e meno andirivieni.',
          ],
        },
        {
          title: 'Fase 2: fissare le specifiche',
          body: [
            'Le specifiche trasformano i requisiti in valori misurabili: lunghezza, larghezza, spessore, volume, materiali (densità del drop-stitch, grammatura del tessuto), configurazione delle pinne, limite di peso e imballo.',
            'È il documento sulla base del quale entrambe le parti calcolano i costi. Le modifiche in un secondo momento sono più lente e più costose: una specifica congelata è lo strumento più economico che puoi controllare.',
          ],
        },
        {
          title: 'Fase 3: design e grafiche',
          body: [
            'A specifiche fissate, inizia il lavoro di design: regolazioni della forma, combinazioni di colori, posizionamento del logo, grafiche del deck pad e accessori coordinati (leash, pagaia, pinna, borsa).',
            "I produttori possono realizzare mockup digitali per farti approvare l\u2019aspetto prima di produrre un qualsiasi campione fisico: più economico e più rapido che iterare sull\u2019hardware.",
          ],
        },
        {
          title: 'Fase 4: prototipo e campione',
          body: [
            'Il campione è la prima prova fisica. Per le tavole gonfiabili significa una tavola realizzata a mano o proveniente da una produzione pilota, che puoi provare e testare rispetto alle specifiche.',
            'Testa il campione come farebbe il tuo utente finale: stabilità, rigidità, tenuta di rotta, peso e resa delle grafiche. Un ciclo di campionamento approfondito di norma individua la maggior parte dei problemi prima della produzione.',
          ],
        },
        {
          title: 'Fase 5: produzione e consegna',
          body: [
            "Dopo l\u2019approvazione del campione, la produzione procede a lotti con checkpoint di controllo qualità. L\u2019ispezione in fabbrica prima della spedizione — foto, video o ispezione di terze parti — protegge il lotto che ricevi.",
            "Un buon piano di progetto si calcola a ritroso dalla data di lancio, non in avanti dalla data dell\u2019ordine.",
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'La costruzione dei SUP gonfiabili, spiegata',
      metaTitle: 'Costruzione dei SUP gonfiabili: materiali e strati | iSupfactory',
      metaDescription:
        'Di cosa è fatto un SUP gonfiabile — strati di PVC, tessuto drop-stitch, rails e indicatori di qualità — per specificare tavole migliori per il tuo progetto.',
      kicker: 'Conoscenza',
      h1: 'La costruzione dei SUP gonfiabili, spiegata',
      intro:
        'La maggior parte dei progetti SUP personalizzati di oggi sono tavole gonfiabili. Sono più leggere, più facili da immagazzinare e spedire e più indulgenti con i principianti. Questa guida spiega la costruzione, così puoi specificare la qualità con sicurezza.',
      sections: [
        {
          title: 'Il cuore: il tessuto drop-stitch',
          body: [
            'Una tavola gonfiabile è costruita attorno a un tessuto drop-stitch: migliaia di fili di poliestere collegano lo strato di PVC superiore e quello inferiore. Quando è gonfiata, questi fili mantengono la tavola a uno spessore fisso — è ciò che dà a un iSUP forma e rigidità.',
            'Una densità di fili più elevata (punti per pollice quadrato) significa una tavola più rigida e stabile a parità di pressione. Le tavole economiche usano densità inferiori; quelle premium, densità superiori.',
          ],
        },
        {
          title: 'Strati di PVC e rails',
          body: [
            'Il tessuto è interposto tra strati di PVC, che lo proteggono da abrasioni, raggi UV e urti. Un PVC più pesante (più mils o mm) resiste meglio alle forature ma aumenta il peso.',
            "I rails — i bordi della tavola — assorbono il maggior numero di urti nell\u2019uso quotidiano. Una costruzione dei rails a doppio o triplo strato è un forte indicatore di durata e idoneità al noleggio.",
          ],
        },
        {
          title: 'Cosa aggiunge peso — e cosa aggiunge resistenza',
          body: [
            'Il peso è un compromesso: un PVC più spesso aumenta durata e peso; le stratificazioni più leggere si adattano ai rider che trasportano le tavole per lunghe distanze. È uno dei punti in cui una specifica personalizzata viene calibrata sulla realtà del compratore.',
            'Indicatori di qualità da richiedere: pressione di gonfiaggio nominale, costruzione delle cuciture, tipo di valvola e densità del drop-stitch. Le fabbriche serie pubblicano questi numeri.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: "Come le organizzazioni scelgono l\u2019attrezzatura SUP",
      metaTitle: "Come resort, club e scuole scelgono l\u2019attrezzatura SUP",
      metaDescription:
        "Come resort, club e scuole scelgono l\u2019attrezzatura SUP: dimensionamento della flotta, tipi di tavola, durata, stoccaggio e budget per un programma che duri nel tempo.",
      kicker: 'Conoscenza',
      h1: "Come le organizzazioni scelgono l\u2019attrezzatura SUP",
      intro:
        "Resort, club e scuole acquistano in modo diverso dai marchi di consumo: l\u2019attrezzatura deve reggere l\u2019uso quotidiano, servire diversi livelli di abilità e rientrare nel budget del programma. Questo quadro copre le decisioni che contano.",
      sections: [
        {
          title: "Dimensionare la flotta in base all\u2019utilizzo",
          body: [
            "Conta quanti rider saranno sull\u2019acqua contemporaneamente, non quanti ospiti hai. Un resort che noleggia a rotazione ha bisogno di meno tavole di una scuola con corsi simultanei — e di più ricambi.",
            'Una buona regola pratica: una tavola per ogni rider simultaneo, più una riserva del 10–15 % per manutenzione e crescita.',
          ],
        },
        {
          title: 'Abbinare i tipi di tavola ai livelli di abilità',
          body: [
            'I principianti traggono beneficio da tavole più larghe e voluminose che risultano stabili; i rider esperti preferiscono tavole più strette che pagaiano più velocemente. Una flotta mista — prevalentemente adatta ai principianti con alcune tavole performance — copre la maggior parte dei programmi.',
            'Le tavole multiposto hanno il loro posto nelle scuole e nelle esperienze di gruppo: consentono agli istruttori di insegnare e possono sostituire più tavole singole nelle rotazioni dei corsi.',
          ],
        },
        {
          title: 'La durata è una decisione di budget',
          body: [
            "Una costruzione adatta al noleggio costa di più all\u2019inizio e fa risparmiare nel corso di due o tre stagioni. Chiedi informazioni sul rinforzo dei rails, sullo spessore del PVC e sulla garanzia che la fabbrica offre per gli ordini di flotta.",
            'Prevedi anche stoccaggio e gonfiaggio: compressori, cavalletti e routine di imballaggio determinano il carico di lavoro quotidiano del programma. I fornitori orientati alle flotte includono tutto questo nel pacchetto.',
          ],
        },
        {
          title: "Pianificare il programma, non solo l\u2019ordine",
          body: [
            "I migliori ordini di attrezzatura fanno parte di un piano di programma: formazione degli istruttori, routine di manutenzione e un ciclo di sostituzione per le tavole usurate. Le organizzazioni che pianificano il programma rinnovano l\u2019attrezzatura secondo scadenze prestabilite; le altre comprano sostituzioni di emergenza a prezzo pieno.",
          ],
        },
      ],
    },
  ],
  pt: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Como são desenvolvidos os SUP personalizados',
      metaTitle: 'Como são desenvolvidos os SUP personalizados | iSupfactory',
      metaDescription:
        'Como um SUP personalizado passa da ideia à fábrica: especificações, design, prototipagem, amostras e produção — explicado passo a passo.',
      kicker: 'Conhecimento',
      h1: 'Como são desenvolvidos os SUP personalizados',
      intro:
        'Antes de uma prancha personalizada ser enviada aos teus clientes, percorre um caminho de desenvolvimento bem definido. Conhecer cada fase permite-te enquadrar corretamente o pedido à fábrica, definir prazos realistas e evitar os erros clássicos de quem compra pela primeira vez.',
      sections: [
        {
          title: 'Fase 1: definir a necessidade',
          body: [
            'Cada projeto de desenvolvimento começa pelo caso de utilização: quem usa a prancha, onde e com que frequência. Uma prancha para uma frota de aluguer é diferente de uma prancha para um lançamento de marca ou para uma escola: estabilidade, durabilidade e objetivos de custo mudam todos consoante a resposta.',
            'Anota quantidades, preço-alvo e características indispensáveis antes de contactares uma fábrica. Requisitos claros produzem melhores orçamentos logo na primeira ronda e menos idas e vindas.',
          ],
        },
        {
          title: 'Fase 2: fixar as especificações',
          body: [
            'As especificações transformam os requisitos em valores mensuráveis: comprimento, largura, espessura, volume, materiais (densidade do drop-stitch, gramagem do tecido), configuração das aletas, limite de peso e embalagem.',
            'É o documento com base no qual ambas as partes calculam os custos. As alterações posteriores são mais lentas e mais caras: uma especificação congelada é a ferramenta mais económica que tens à tua disposição.',
          ],
        },
        {
          title: 'Fase 3: design e gráficas',
          body: [
            'Com as especificações definidas, começa o trabalho de design: ajustes de forma, combinações de cores, posicionamento do logótipo, gráficas do pad do deck e acessórios coordenados (leash, pá, aleta, bolsa).',
            'Os fabricantes podem criar mockups digitais para aprovares o aspeto antes de produzir qualquer amostra física: mais económico e mais rápido do que iterar sobre o hardware.',
          ],
        },
        {
          title: 'Fase 4: protótipo e amostra',
          body: [
            'A amostra é a primeira prova física. Para pranchas insufláveis significa uma prancha feita à mão ou proveniente de uma produção piloto, que podes experimentar e testar face às especificações.',
            'Testa a amostra como faria o teu utilizador final: estabilidade, rigidez, alinhamento, peso e resultado das gráficas. Um ciclo de amostragem aprofundado normalmente deteta a maioria dos problemas antes da produção.',
          ],
        },
        {
          title: 'Fase 5: produção e entrega',
          body: [
            'Após a aprovação da amostra, a produção avança em lotes com pontos de verificação de controlo de qualidade. A inspeção em fábrica antes do envio — fotos, vídeo ou inspeção por terceiros — protege o lote que recebes.',
            'Um bom plano de projeto calcula-se a partir da data de lançamento para trás, não para a frente a partir da data do pedido.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'A construção dos SUP insufláveis, explicada',
      metaTitle: 'Construção dos SUP insufláveis: materiais e camadas | iSupfactory',
      metaDescription:
        'Do que é feito um SUP insuflável — camadas de PVC, tecido drop-stitch, rails e indicadores de qualidade — para especificar melhores pranchas para o teu projeto.',
      kicker: 'Conhecimento',
      h1: 'A construção dos SUP insufláveis, explicada',
      intro:
        'A maioria dos projetos SUP personalizados de hoje são pranchas insufláveis. São mais leves, mais fáceis de arrumar e enviar e mais tolerantes para iniciantes. Este guia explica a construção, para que possas especificar a qualidade com confiança.',
      sections: [
        {
          title: 'O coração: o tecido drop-stitch',
          body: [
            'Uma prancha insuflável é construída em torno de um tecido drop-stitch: milhares de fios de poliéster ligam a camada de PVC superior e a inferior. Quando insuflada, esses fios mantêm a prancha a uma espessura fixa — é isso que dá a um iSUP forma e rigidez.',
            'Uma densidade de fios mais elevada (pontos por polegada quadrada) significa uma prancha mais rígida e estável à mesma pressão. As pranchas económicas usam densidades inferiores; as premium, densidades superiores.',
          ],
        },
        {
          title: 'Camadas de PVC e rails',
          body: [
            'O tecido é interposto entre camadas de PVC, que o protegem de abrasões, raios UV e impactos. Um PVC mais pesado (mais mils ou mm) resiste melhor a perfurações mas aumenta o peso.',
            'Os rails — os bordos da prancha — absorvem a maioria dos impactos no uso diário. Uma construção dos rails de dupla ou tripla camada é um forte indicador de durabilidade e de aptidão para o aluguer.',
          ],
        },
        {
          title: 'O que acrescenta peso — e o que acrescenta resistência',
          body: [
            'O peso é um compromisso: um PVC mais espesso aumenta durabilidade e peso; as laminações mais leves adequam-se a praticantes que transportam as pranchas por longas distâncias. É um dos pontos em que uma especificação personalizada se calibra com a realidade do comprador.',
            'Indicadores de qualidade a exigir: pressão de insuflação nominal, construção das costuras, tipo de válvula e densidade do drop-stitch. As fábricas sérias publicam estes números.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Como as organizações escolhem o equipamento SUP',
      metaTitle: 'Como resorts, clubes e escolas escolhem o equipamento SUP',
      metaDescription:
        'Como resorts, clubes e escolas escolhem o equipamento SUP: dimensionamento da frota, tipos de prancha, durabilidade, arrumação e orçamento para um programa que dure no tempo.',
      kicker: 'Conhecimento',
      h1: 'Como as organizações escolhem o equipamento SUP',
      intro:
        'Resorts, clubes e escolas compram de forma diferente das marcas de consumo: o equipamento tem de aguentar o uso diário, servir vários níveis de aptidão e caber no orçamento do programa. Este panorama cobre as decisões que contam.',
      sections: [
        {
          title: 'Dimensionar a frota em função da utilização',
          body: [
            'Conta quantos praticantes estarão na água ao mesmo tempo, não quantos hóspedes tens. Um resort com aluguer por rotação precisa de menos pranchas do que uma escola com cursos simultâneos — e de mais peças sobresselentes.',
            'Uma boa regra prática: uma prancha por praticante simultâneo, mais uma reserva de 10–15 % para manutenção e crescimento.',
          ],
        },
        {
          title: 'Adequar os tipos de prancha aos níveis de aptidão',
          body: [
            'Os iniciantes beneficiam de pranchas mais largas e volumosas, que se revelam estáveis; os praticantes experientes preferem pranchas mais estreitas que remam mais depressa. Uma frota mista — maioritariamente adequada a iniciantes com algumas pranchas de performance — cobre a maioria dos programas.',
            'As pranchas multi-lugar têm o seu lugar nas escolas e nas experiências de grupo: permitem aos instrutores ensinar e podem substituir várias pranchas individuais nas rotações dos cursos.',
          ],
        },
        {
          title: 'A durabilidade é uma decisão de orçamento',
          body: [
            'Uma construção adequada ao aluguer custa mais no início e faz poupar ao longo de duas ou três épocas. Pede informações sobre o reforço dos rails, a espessura do PVC e a garantia que a fábrica oferece nos pedidos de frota.',
            'Prevê também arrumação e insuflação: compressores, cavaletes e rotinas de embalagem determinam a carga de trabalho diária do programa. Os fornecedores orientados para frotas incluem tudo isto no pacote.',
          ],
        },
        {
          title: 'Planear o programa, não apenas o pedido',
          body: [
            'Os melhores pedidos de equipamento fazem parte de um plano de programa: formação dos instrutores, rotinas de manutenção e um ciclo de substituição para as pranchas desgastadas. As organizações que planeiam o programa renovam o equipamento segundo prazos pré-definidos; as outras compram substituições de emergência a preço inteiro.',
          ],
        },
      ],
    },
  ],
  nl: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Hoe gepersonaliseerde SUP\'s worden ontwikkeld',
      metaTitle: 'Hoe gepersonaliseerde SUP\'s worden ontwikkeld | iSupfactory',
      metaDescription:
        'Hoe een gepersonaliseerde SUP van idee naar fabriek gaat: specificaties, ontwerp, prototyping, monsters en productie — stap voor stap uitgelegd.',
      kicker: 'Kennis',
      h1: 'Hoe gepersonaliseerde SUP\'s worden ontwikkeld',
      intro:
        'Voordat een gepersonaliseerd paddleboard naar jouw klanten wordt verzonden, doorloopt het een duidelijk gedefinieerd ontwikkelingspad. Elke fase kennen stelt je in staat om de aanvraag correct bij de fabriek neer te leggen, realistische tijdslijnen vast te stellen en de klassieke fouten van eerste kopers te vermijden.',
      sections: [
        {
          title: 'Fase 1: de behoefte definiëren',
          body: [
            'Elk ontwikkelingsproject begint met het gebruiksscenario: wie gebruikt de plank, waar en hoe vaak. Een plank voor een verhuurvloot is anders dan een plank voor een merklancering of voor een school: stabiliteit, levensduur en kosten doelen verschuiven allemaal met het antwoord.',
            'Noteer aantallen, een doelprijs en onmisbare kenmerken voordat je contact opneemt met een fabriek. Duidelijke vereisten leveren al in de eerste ronde betere offertes op en minder heen-en-weer.',
          ],
        },
        {
          title: 'Fase 2: de specificaties vastleggen',
          body: [
            'De specificaties zetten de vereisten om in meetbare waarden: lengte, breedte, dikte, volume, materialen (drop-stitch-dichtheid, stofgewicht), vinconfiguratie, gewichtslimiet en verpakking.',
            'Dit is het document op basis waarvan beide partijen de kosten berekenen. Wijzigingen later in het proces zijn trager en duurder: een vastgelegde specificatie is het goedkoopste instrument dat je kunt beheersen.',
          ],
        },
        {
          title: 'Fase 3: ontwerp en graphics',
          body: [
            'Met de specificaties vastgelegd begint het ontwerpwerk: vormaanpassingen, kleurcombinaties, logopositionering, graphics van het dekpad en gecoördineerde accessoires (leash, peddel, vin, tas).',
            'Fabrikanten kunnen digitale mock-ups maken zodat je het uiterlijk goedkeurt voordat er een fysiek monster wordt geproduceerd: goedkoper en sneller dan itereren op de hardware.',
          ],
        },
        {
          title: 'Fase 4: prototype en monster',
          body: [
            'Het monster is het eerste fysieke bewijs. Voor opblaasbare planken betekent dat een met de hand gemaakte plank of een plank uit een pilotproductie, die je kunt uitproberen en testen tegen de specificaties.',
            'Test het monster zoals jouw eindgebruiker dat zou doen: stabiliteit, stijfheid, koersstabiliteit, gewicht en het resultaat van de graphics. Een grondige monsternamecyclus vindt normaal gesproken de meeste problemen vóór de productie.',
          ],
        },
        {
          title: 'Fase 5: productie en levering',
          body: [
            'Na de goedkeuring van het monster gaat de productie in partijen verder met kwaliteitscontrolecheckpoints. De fabrieksinspectie vóór de verzending — foto\'s, video of een inspectie door derden — beschermt de partij die je ontvangt.',
            'Een goed projectplan reken je terug vanaf de lanceringsdatum, niet vooruit vanaf de besteldatum.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'De constructie van opblaasbare SUP\'s, uitgelegd',
      metaTitle: 'Constructie van opblaasbare SUP\'s: materialen en lagen | iSupfactory',
      metaDescription:
        'Waar een opblaasbare SUP van gemaakt is — PVC-lagen, drop-stitch-weefsel, rails en kwaliteitsindicatoren — om betere planken te specificeren voor jouw project.',
      kicker: 'Kennis',
      h1: 'De constructie van opblaasbare SUP\'s, uitgelegd',
      intro:
        'De meeste gepersonaliseerde SUP-projecten van vandaag zijn opblaasbare planken. Ze zijn lichter, eenvoudiger op te slaan en te verzenden en vergevingsgezinder voor beginners. Deze gids legt de constructie uit, zodat je de kwaliteit met vertrouwen kunt specificeren.',
      sections: [
        {
          title: 'Het hart: het drop-stitch-weefsel',
          body: [
            'Een opblaasbare plank is opgebouwd rond een drop-stitch-weefsel: duizenden polyesterdraden verbinden de bovenste en onderste PVC-laag. Wanneer de plank is opgepompt, houden deze draden de plank op een vaste dikte — dat geeft een iSUP vorm en stijfheid.',
            'Een hogere draaddichtheid (punten per vierkante inch) betekent een stijvere, stabielere plank bij dezelfde druk. Goedkope planken gebruiken lagere dichtheden; premium planken hogere.',
          ],
        },
        {
          title: 'PVC-lagen en rails',
          body: [
            'Het weefsel zit tussen PVC-lagen, die het beschermen tegen slijtage, uv-straling en stoten. Zwaarder PVC (meer mils of mm) is beter bestand tegen doorboringen, maar verhoogt het gewicht.',
            'De rails — de randen van de plank — absorberen de meeste stoten bij dagelijks gebruik. Een railconstructie met dubbele of driedubbele laag is een sterke indicator van duurzaamheid en geschiktheid voor verhuur.',
          ],
        },
        {
          title: 'Wat gewicht toevoegt — en wat sterkte toevoegt',
          body: [
            'Gewicht is een compromis: dikker PVC verhoogt de levensduur en het gewicht; lichtere lamineringen passen bij riders die hun planken over lange afstanden dragen. Dit is een van de punten waarop een gepersonaliseerde specificatie wordt afgestemd op de realiteit van de koper.',
            'Kwaliteitsindicatoren om te eisen: nominale ophlaasdruk, constructie van de naden, type ventiel en drop-stitch-dichtheid. Serieuze fabrieken publiceren deze cijfers.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Hoe organisaties SUP-uitrusting kiezen',
      metaTitle: 'Hoe resorts, clubs en scholen SUP-uitrusting kiezen',
      metaDescription:
        'Hoe resorts, clubs en scholen SUP-uitrusting kiezen: vlootomvang, boardtypen, levensduur, opslag en budget voor een programma dat standhoudt.',
      kicker: 'Kennis',
      h1: 'Hoe organisaties SUP-uitrusting kiezen',
      intro:
        'Resorts, clubs en scholen kopen anders dan consumentenmerken: de uitrusting moet dagelijks gebruik aankunnen, verschillende vaardigheidsniveaus bedienen en binnen het programmabudget blijven. Dit overzicht behandelt de beslissingen die ertoe doen.',
      sections: [
        {
          title: 'De vlootomvang afstemmen op het gebruik',
          body: [
            'Tel hoeveel riders er tegelijkertijd op het water zijn, niet hoeveel gasten je hebt. Een resort dat met rotatie verhuurt heeft minder planken nodig dan een school met gelijktijdige cursussen — en meer reserveonderdelen.',
            'Een goede vuistregel: één plank per gelijktijdige rider, plus een reserve van 10–15 % voor onderhoud en groei.',
          ],
        },
        {
          title: 'Boardtypen afstemmen op vaardigheidsniveaus',
          body: [
            'Beginners hebben baat bij bredere, volumineuzere planken die stabiel liggen; ervaren riders geven de voorkeur aan smallere planken die sneller peddelen. Een gemengde vloot — voornamelijk geschikt voor beginners met enkele performanceboards — dekt de meeste programma\'s.',
            'Boards voor meerdere personen hebben hun plek in scholen en bij groepsbelevenissen: ze stellen instructeurs in staat om les te geven en kunnen meerdere individuele boards vervangen in de cursusrotaties.',
          ],
        },
        {
          title: 'Levensduur is een budgetbeslissing',
          body: [
            'Een constructie die geschikt is voor verhuur kost in het begin meer en levert besparingen op over twee of drie seizoenen. Vraag naar de versterking van de rails, de dikte van het PVC en de garantie die de fabriek biedt op vlootbestellingen.',
            'Reken ook op opslag en oppompen: compressoren, schragen en verpakkingsroutines bepalen de dagelijkse werkbelasting van het programma. Op vloten gerichte leveranciers nemen dit alles in het pakket op.',
          ],
        },
        {
          title: 'Het programma plannen, niet alleen de bestelling',
          body: [
            'De beste uitrustingsbestellingen maken deel uit van een programmaplan: instructeurtraining, onderhoudsroutines en een vervangingscyclus voor versleten planken. Organisaties die het programma plannen, vernieuwen de uitrusting volgens vastgestelde termijnen; de andere kopen noodvervangingen tegen de volle prijs.',
          ],
        },
      ],
    },
  ],
  sv: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Så utvecklas skräddarsydda SUP-brädor',
      metaTitle: 'Så utvecklas skräddarsydda SUP-brädor | iSupfactory',
      metaDescription:
        'Hur en skräddarsydd SUP går från idé till fabrik: specifikation, design, prototyp, prov och produktion — förklarat steg för steg.',
      kicker: 'Kunskap',
      h1: 'Så utvecklas skräddarsydda SUP-brädor',
      intro:
        'Innan en skräddarsydd SUP-bräda skickas till dina kunder genomgår den en tydlig utvecklingsprocess. Att känna till varje steg hjälper dig att briefa fabriken rätt, sätta realistiska tidsplaner och undvika de klassiska felen som förstagångsköpare gör.',
      sections: [
        {
          title: 'Steg 1: Definiera behovet',
          body: [
            'Varje utvecklingsprojekt börjar med användningsscenariot: vem rider brädan, var och hur ofta. En bräda för en uthyrningsflotta skiljer sig från en bräda för en varumärkeslansering eller en skolbräda — stabilitet, hållbarhet och kostnadsmål skiftar alla med svaret.',
            'Skriv ner kvantitet, målpris och oumbärliga funktioner innan du kontaktar en fabrik. Tydliga krav ger bättre första offerter och mindre fram och tillbaka.',
          ],
        },
        {
          title: 'Steg 2: Lås specifikationen',
          body: [
            'Specifikationen förvandlar behovet till mätbara värden: längd, bredd, tjocklek, volym, material (drop-stitch-densitet, tygvikt), fenuppsättning, viktgräns och förpackning.',
            'Detta är dokumentet som båda parter räknar offerter mot. Ändringar senare i processen är långsammare och dyrare — en fryst spec är det billigaste du kan styra över.',
          ],
        },
        {
          title: 'Steg 3: Design och grafik',
          body: [
            'Med specen låst börjar designarbetet: formjusteringar, färgscheman, logoplacering, däckpad-grafik och matchande tillbehör (leash, paddel, fena, väska).',
            'Tillverkare kan ta fram digitala mockups så att du godkänner utseendet innan något fysiskt prov görs — billigare och snabbare än att iterera på hårdvara.',
          ],
        },
        {
          title: 'Steg 4: Prototyp och prov',
          body: [
            'Provet är det första fysiska beviset. För uppblåsbara brädor innebär det en handbyggd bräda eller en bräda från en pilotproduktion som du kan rida och testa mot specifikationen.',
            'Testa provet som din slutkund skulle: stabilitet, styvhet, kursstabilitet, vikt och hur grafiken håller. En ordentlig provomgång hittar oftast de flesta problemen före produktion.',
          ],
        },
        {
          title: 'Steg 5: Produktion och leverans',
          body: [
            'Efter provgodkännande drivs produktionen i batcher med QC-kontrollpunkter. Fabriksinspektion före leverans — foton, videor eller tredjepartsinspektion — skyddar den batch du tar emot.',
            'En bra projekttidsplan räknas bakåt från ditt lanseringsdatum, inte framåt från beställningen.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Uppblåsbar SUP-konstruktion, förklarad',
      metaTitle: 'Konstruktion av uppblåsbara SUP-brädor: material och lager | iSupfactory',
      metaDescription:
        'Vad en uppblåsbar SUP är gjord av — PVC-lager, drop-stitch-tyg, rails och kvalitetsindikatorer — för att specificera bättre brädor för ditt projekt.',
      kicker: 'Kunskap',
      h1: 'Uppblåsbar SUP-konstruktion, förklarad',
      intro:
        'De flesta skräddarsydda SUP-projekt idag är uppblåsbara brädor. De är lättare, lättare att lagra och frakta, och mer förlåtande för nybörjare. Den här guiden förklarar konstruktionen så att du kan specificera kvalitet med tillförsikt.',
      sections: [
        {
          title: 'Kärnan: drop-stitch-tyget',
          body: [
            'En uppblåsbar bräda är byggd kring drop-stitch-tyg: tusentals polyestertrådar förbinder topp- och bottenlagren av PVC. När brädan är uppblåst håller dessa trådar brädan på en fast tjocklek — det är det som ger en iSUP form och styvhet.',
            'Högre trådtäthet (stygn per kvadrattum) innebär en fastare, stabilare bräda vid samma tryck. Budgetbrädor använder lägre täthet; premiumbrädor högre.',
          ],
        },
        {
          title: 'PVC-lager och rails',
          body: [
            'Tyget är inbäddat mellan PVC-lager som skyddar mot nötning, UV och stötar. Tyngre PVC (fler mils eller mm) tål punkteringar bättre men väger mer.',
            'Railen — brädans kanter — tar emot mest stötar i daglig användning. Railkonstruktion i dubbel eller trippel lager är en stark indikator på hållbarhet och lämplighet för uthyrning.',
          ],
        },
        {
          title: 'Vad som tillför vikt vs. vad som tillför styrka',
          body: [
            'Vikt är en avvägning: tjockare PVC ökar hållbarheten och vikten; lättare uppbyggnad passar ridare som bär brädan långt. Detta är ett av de tydligaste sätten en skräddarsydd spec anpassas till köparens verklighet.',
            'Kvalitetsindikatorer att fråga efter: nominellt lufttryck, sömskonstruktion, typ av ventil och drop-stitch-densitet. Seriösa fabriker publicerar dessa siffror.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Hur organisationer väljer SUP-utrustning',
      metaTitle: 'Så väljer resorter, klubbar och skolor SUP-utrustning',
      metaDescription:
        'Så väljer resorter, klubbar och skolor SUP-utrustning: flottstorlek, brädtyper, hållbarhet, förvaring och budget för ett program som håller.',
      kicker: 'Kunskap',
      h1: 'Hur organisationer väljer SUP-utrustning',
      intro:
        'Resorter, klubbar och skolor köper annorlunda än konsumentmärken: utrustningen måste tåla daglig användning, passa blandade färdighetsnivåer och rymmas inom en programbudget. Den här ramen täcker de beslut som spelar roll.',
      sections: [
        {
          title: 'Anpassa flottstorleken till användningen',
          body: [
            'Räkna hur många ridare som är på vattnet samtidigt, inte hur många gäster du har. En resort som hyr ut i rotation behöver färre brädor än en skola med parallella kurser — och fler reservdelar.',
            'En bra tumregel: en bräda per samtidig ridare, plus 10–15 % reservkapacitet för underhåll och tillväxt.',
          ],
        },
        {
          title: 'Matcha brädtyper mot färdighetsnivåer',
          body: [
            'Nybörjare gynnas av bredare, voluminösare brädor som känns stabila; erfarna ridare föredrar smalare brädor som paddlar snabbare. En blandad flotta — mestadels nybörjarvänlig med några prestationsbrädor — tjänar de flesta program.',
            'Flersitsbrädor förtjänar sin plats i skolor och gruppupplevelser: de låter instruktörer undervisa och kan ersätta flera enskilda brädor i klassrotationer.',
          ],
        },
        {
          title: 'Hållbarhet är ett budgetbeslut',
          body: [
            'Konstruktion i uthyrningsklass kostar mer i förväg och sparar pengar över två till tre säsonger. Fråga om railförstärkning, PVC-tjocklek och vilken garanti fabriken ger på flottbeställningar.',
            'Planera även förvaring och uppblåsning: kompressorer, ställ och packningsrutiner avgör programmets dagliga arbete. Flottorienterade leverantörer inkluderar detta i paketet.',
          ],
        },
        {
          title: 'Planera programmet, inte bara beställningen',
          body: [
            'De bästa utrustningsbeställningarna är en del av en programplan: instruktörsutbildning, underhållsrutiner och en ersättningscykel för slitna brädor. Organisationer som planerar programmet förnyar utrustning enligt schema; de som inte gör det köper akutersättningar till fullpris.',
          ],
        },
      ],
    },
  ],
  no: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Så utvikles skreddersydde SUP-brett',
      metaTitle: 'Så utvikles skreddersydde SUP-brett | iSupfactory',
      metaDescription:
        'Hvordan et skreddersydt SUP-brett går fra idé til fabrikk: spesifikasjon, design, prototyp, prøver og produksjon — forklart steg for steg.',
      kicker: 'Kunnskap',
      h1: 'Så utvikles skreddersydde SUP-brett',
      intro:
        'Før et skreddersydt paddleboard sendes til kundene dine, gjennomgår det en definert utviklingsvei. Å kjenne hvert trinn hjelper deg med å briefe fabrikken riktig, sette realistiske tidsplaner og unngå de klassiske feilene førstegangsbestillere gjør.',
      sections: [
        {
          title: 'Trinn 1: Definer behovet',
          body: [
            'Hvert utviklingsprosjekt starter med brukssituasjonen: hvem skal bruke brettet, hvor og hvor ofte. Et brett til en utleieflåte skiller seg fra et brett til en merkelansering eller et skolebrett — stabilitet, holdbarhet og kostnadsmål flytter seg alle med svaret.',
            'Skriv ned kvantum, målpris og påkrevde funksjoner før du kontakterer en fabrikk. Tydelige krav gir bedre første tilbud og mindre frem og tilbake.',
          ],
        },
        {
          title: 'Trinn 2: Lås spesifikasjonen',
          body: [
            'Spesifikasjonen gjør behovet om til målbare verdier: lengde, bredde, tykkelse, volum, materialer (drop-stitch-tetthet, stoffvekt), finneoppsett, vektgrense og emballasje.',
            'Dette er dokumentet begge parter oppgir tilbud mot. Endringer senere i prosessen går langsommere og koster mer — en frosset spesifikasjon er det billigste du kan styre.',
          ],
        },
        {
          title: 'Trinn 3: Design og grafikk',
          body: [
            'Med spesifikasjonen låst starter designarbeidet: formjusteringer, fargeskjemaer, logoplassering, dekksputegrafikk og matchende tilbehør (leash, paddle, finne, sekk).',
            'Produsenter kan lage digitale mockups slik at du godkjenner utseendet før noe fysisk lages — billigere og raskere enn å iterere på maskinvare.',
          ],
        },
        {
          title: 'Trinn 4: Prototyp og prøve',
          body: [
            'Prøven er det første fysiske beviset. For oppblåsbare brett betyr det et håndbygd brett eller et brett fra en pilotproduksjon som du kan padle på og teste mot spesifikasjonen.',
            'Test prøven som sluttkunden din ville gjort: stabilitet, stivhet, kursstabilitet, vekt og hvordan grafikken holder. En ordentlig prøverunde finner vanligvis de fleste problemene før produksjon.',
          ],
        },
        {
          title: 'Trinn 5: Produksjon og levering',
          body: [
            'Etter prøvegodkjenning drives produksjonen i batcher med kvalitetskontrollpunkter. Fabrikkinspeksjon før levering — bilder, videoer eller tredjepartsinspeksjon — beskytter batchen du mottar.',
            'En god prosjekttidsplan regnes bakover fra lanseringsdatoen din, ikke framover fra bestillingen.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Oppblåsbar SUP-konstruksjon, forklart',
      metaTitle: 'Konstruksjon av oppblåsbare SUP-brett: materialer og lag | iSupfactory',
      metaDescription:
        'Hva et oppblåsbart SUP-brett er laget av — PVC-lag, drop-stitch-stoff, kanter og kvalitetsindikatorer — slik at du kan spesifisere bedre brett for prosjektet ditt.',
      kicker: 'Kunnskap',
      h1: 'Oppblåsbar SUP-konstruksjon, forklart',
      intro:
        'De fleste skreddersydde SUP-prosjektene i dag er oppblåsbare brett. De er lettere, enklere å lagre og frakte, og mer tilgivende for nybegynnere. Denne guiden forklarer konstruksjonen slik at du kan spesifisere kvalitet med omhu.',
      sections: [
        {
          title: 'Kjernen: drop-stitch-stoffet',
          body: [
            'Et oppblåsbart brett er bygget rundt drop-stitch-stoff: tusenvis av polyestertråder forbinder topp- og bunnlagene av PVC. Når brettet er blåst opp, holder disse trådene brettet på en fast tykkelse — det er det som gir en SUP form og stivhet.',
            'Høyere trådtetthet (sømmer per kvadrattomme) gir et stivere og mer stabilt brett ved samme trykk. Budsjettbrett bruker lavere tetthet; premiumbrett høyere.',
          ],
        },
        {
          title: 'PVC-lag og kanter',
          body: [
            'Stoffet er innlemmet mellom PVC-lag som beskytter mot slitasje, UV og støt. Tykkere PVC (flere mils eller mm) tåler punkteringer bedre, men veier mer.',
            'Kanten — brettets sidekanter — tar opp de fleste støyene i daglig bruk. Kantkonstruksjon i dobbelt eller trippelt lag er en sterk indikator på holdbarhet og egnethet for utleie.',
          ],
        },
        {
          title: 'Hva som gir vekt vs. hva som gir styrke',
          body: [
            'Vekt er en avveining: tykkere PVC øker både holdbarheten og vekten; lettere oppbygging passer padlere som bærer brettet langt. Dette er ett av de tydeligste eksemplene på hvordan en skreddersydd spesifikasjon tilpasses kjøperens virkelighet.',
            'Kvalitetsindikatorer du bør be om: nominelt lufttrykk, sømkonstruksjon, ventiltype og drop-stitch-tetthet. Seriøse fabrikker offentliggjør disse tallene.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Hvordan organisasjoner velger SUP-utstyr',
      metaTitle: 'Så velger resorts, klubber og skoler SUP-utstyr',
      metaDescription:
        'Så velger resorts, klubber og skoler SUP-utstyr: flåtestørrelse, bretttyper, holdbarhet, oppbevaring og budsjett for et program som varer.',
      kicker: 'Kunnskap',
      h1: 'Hvordan organisasjoner velger SUP-utstyr',
      intro:
        'Resorts, klubber og skoler kjøper annerledes enn forbrukermerker: utstyret må tåle daglig bruk, passe blandde nivåer og rommes innenfor et programbudsjett. Denne rammen dekker beslutningene som betyr noe.',
      sections: [
        {
          title: 'Tilpass flåtestørrelsen til bruken',
          body: [
            'Regn ut hvor mange padlere som er på vannet samtidig, ikke hvor mange gjester du har. Et resort som utleier på rotasjon trenger færre brett enn en skole med parallelle kurs — og flere reservedeler.',
            'En god tommelfingerregel: ett brett per samtidig padler, pluss 10–15 % reserstekapasitet for vedlikehold og vekst.',
          ],
        },
        {
          title: 'Match bretttypene til ferdighetsnivåene',
          body: [
            'Nybegynnere har nytte av bredere brett med mer volum som føles stabile; erfarne padlere foretrekker smalere brett som padler raskere. En blandet flåte — hovedsakelig nybegynnervennlig med noen ytelsesbrett — passer de fleste programmer.',
            'Flerpersonbrett fortjener sin plass i skoler og gruppeopplevelser: de lar instruktører undervise og kan erstatte flere enkelte brett i klasserotasjoner.',
          ],
        },
        {
          title: 'Holdbarhet er et budsjettvalg',
          body: [
            'Konstruksjon i utleieklasse koster mer på forhånd og sparer penger over to til tre sesonger. Spør om kantforsterkning, PVC-tykkelse og hvilken garanti fabrikken gir på flåtebestillinger.',
            'Planlegg også oppbevaring og oppblåsing: kompressorer, stativ og pakkerutiner avgjør programmets daglige arbeid. Flåteorienterte leverandører inkluderer dette i pakken.',
          ],
        },
        {
          title: 'Planlegg programmet, ikke bare bestillingen',
          body: [
            'De beste utstyrsbestillingene er en del av en programplan: instruktørtrening, vedlikeholdsrutiner og en erstatningssyklus for slitte brett. Organisasjoner som planlegger programmet, fornyer utstyret etter fastsatte frister; de andre kjøper nødreservedeler til full pris.',
          ],
        },
      ],
    },
  ],
  pl: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Jak powstają deski SUP na zamówienie',
      metaTitle: 'Jak powstają deski SUP na zamówienie | iSupfactory',
      metaDescription:
        'Jak deska SUP na zamówienie przechodzi od pomysłu do fabryki: specyfikacja, projekt, prototyp, próbki i produkcja — krok po kroku.',
      kicker: 'Wiedza',
      h1: 'Jak powstają deski SUP na zamówienie',
      intro:
        'Zanim deska SUP na zamówienie trafi do Twoich klientów, przechodzi ustaloną ścieżkę rozwoju. Znajomość każdego etapu pomaga Ci przygotować brief dla fabryki, zaplanować realne terminy i uniknąć typowych błędów przy pierwszych zamówieniach.',
      sections: [
        {
          title: 'Etap 1: Zdefiniuj potrzebę',
          body: [
            'Każdy projekt rozwojowy zaczyna się od scenariusza użycia: kto ma korzystać z deski, gdzie i jak często. Deska do floty wypożyczalniczej różni się od deski na premierę marki własnej lub deski szkolnej — stabilność, trwałość i cele kosztowe zmieniają się wraz z odpowiedzią.',
            'Zapisz ilości, docelową cenę i wymagane funkcje, zanim skontaktujesz się z fabryką. Jasne wymagania przekładają się na lepszą pierwszą ofertę i mniej pracy w obie strony.',
          ],
        },
        {
          title: 'Etap 2: Zatwierdź specyfikację',
          body: [
            'Specyfikacja zamienia potrzebę na mierzalne wartości: długość, szerokość, grubość, objętość, materiały (gęstość drop-stitch, gramatura tkaniny), układ płetw, limit obciążenia i opakowanie.',
            'To dokument, względem którego obie strony składają ofertę. Późniejsze zmiany idą wolniej i kosztują więcej — zamrożona specyfikacja jest najtańsza w utrzymaniu.',
          ],
        },
        {
          title: 'Etap 3: Projekt i grafika',
          body: [
            'Po zatwierdzeniu specyfikacji zaczyna się praca nad projektem: kształt deski, schematy kolorystyczne, rozmieszczenie logo, grafika pokładu oraz dopasowane akcesoria (smycz, wiosło, płetwa, plecak).',
            'Producenci mogą przygotować cyfrowe makiety, dzięki czemu zatwierdzisz wygląd, zanim cokolwiek zostanie wyprodukowane — taniej i szybciej niż iterowanie na fizycznych prototypach.',
          ],
        },
        {
          title: 'Etap 4: Prototyp i próbka',
          body: [
            'Próbka to pierwszy fizyczny dowód. W przypadku nadmuchiwanych desek oznacza to deskę wykonaną ręcznie albo pochodzącą z produkcji pilotażowej, na której można pływać i testować ją względem specyfikacji.',
            'Testuj próbkę tak, jak zrobiłby to Twoi klienci: stabilność, sztywność, stabilność kierunkowa, waga i to, jak grafica się sprawuje. Solidna runda prób zwykle wyłapuje większość problemów przed produkcją.',
          ],
        },
        {
          title: 'Etap 5: Produkcja i dostawa',
          body: [
            'Po akceptacji próbki produkcję prowadzi się partiami z punktami kontroli jakości. Inspekcja w fabryce przed wysyłką — zdjęcia, wideo lub inspekcja strony trzeciej — chroni partię, którą otrzymujesz.',
            'Dobry harmonogram projektu liczy się wstecz od daty premiery, a nie w przód od daty zamówienia.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Budowa nadmuchiwanej deski SUP, wyjaśniona',
      metaTitle: 'Budowa nadmuchiwanej deski SUP: materiały i warstwy | iSupfactory',
      metaDescription:
        'Z czego składa się nadmuchiwana deska SUP — warstwy PCV, tkanina drop-stitch, listwy krawędziowe i wskaźniki jakości — abyś mógł trafniej określić wymagania dla swojego projektu.',
      kicker: 'Wiedza',
      h1: 'Budowa nadmuchiwanej deski SUP, wyjaśniona',
      intro:
        'Większość dzisiejszych projektów z deskami SUP na zamówienie to deski nadmuchiwane. Są lżejsze, łatwiejsze w przechowywaniu i transporcie, a przy tym bardziej wybaczające dla początkujących. Ten przewodnik wyjaśnia budowę, abyś mógł świadomie określać wymagania jakościowe.',
      sections: [
        {
          title: 'Rdzeń: tkanina drop-stitch',
          body: [
            'Deska nadmuchiwana jest zbudowana wokół tkaniny drop-stitch: tysiące nitek poliestrowych łączy warstwę górną i dolną z PCV. Po napompowaniu deski nity utrzymują ją na stałej grubości — to one nadają desce SUP kształt i sztywność.',
            'Wyższa gęstość nitek (liczba szwów na cal kwadratowy) daje sztywniejszą i stabilniejszą deskę przy tym samym ciśnieniu. Deski budżetowe stosują niższą gęstość, deski premium — wyższą.',
          ],
        },
        {
          title: 'Warstwy PCV i listwy krawędziowe',
          body: [
            'Tkanina jest osadzona między warstwami PCV, które chronią przed ścieraniem, promieniowaniem UV i uderzeniami. Grubsze PCV (więcej mils lub milimetrów) lepiej znosi przebicia, ale waży więcej.',
            'Listwa krawędziowa — boki deski — przejmuje większość obciążeń w codziennym użytkowaniu. Listwa z warstwy podwójnej lub potrójnej to mocny wskaźnik trwałości i przydatności do wypożyczalni.',
          ],
        },
        {
          title: 'Co daje wagę, a co wytrzymałość',
          body: [
            'Waga to kompromis: grubsze PCV zwiększa zarówno trwałość, jak i masę; lżejsza konstrukcja sprawdza się u osób, które dalej noszą deskę. To jeden z najwyraźniejszych przykładów dopasowania specyfikacji na zamówienie do realiów kupującego.',
            'Wskaźniki jakości, o które warto poprosić: ciśnienie znamionowe, konstrukcja szwów, rodzaj zaworów i gęstość drop-stitch. Poważne fabryki publikują te dane.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Jak organizacje wybierają sprzęt SUP',
      metaTitle: 'Jak ośrodki, kluby i szkoły wybierają sprzęt SUP',
      metaDescription:
        'Jak ośrodki, kluby i szkoły wybierają sprzęt SUP: wielkość floty, rodzaje desek, trwałość, przechowywanie i budżet programu, który ma działać długo.',
      kicker: 'Wiedza',
      h1: 'Jak organizacje wybierają sprzęt SUP',
      intro:
        'Ośrodki, kluby i szkoły kupują inaczej niż marki konsumenckie: sprzęt musi wytrzymać codzienne użytkowanie, odpowiadać mieszanym poziomom zaawansowania i mieścić się w budżecie programu. Ten schemat obejmuje decyzje, które mają realne znaczenie.',
      sections: [
        {
          title: 'Dopasuj wielkość floty do sposobu użytkowania',
          body: [
            'Policz, ilu wioślarzy jest na wodzie jednocześnie, a nie ilu masz gości. Ośrodek, który wypożycza rotacyjnie, potrzebuje mniej desek niż szkoła prowadząca zajęcia równoległe — i więcej części zamiennych.',
            'Dobra reguła kciuka: jedna deska na jednego wioślarza w danej chwili plus 10–15% rezerwy na konserwację i rozbudowę.',
          ],
        },
        {
          title: 'Dopasuj rodzaje desek do poziomów zaawansowania',
          body: [
            'Początkującym najbardziej służą szersze deski o większej objętości, które sprawiają wrażenie stabilnych; doświadczeni wioślarze preferują węższe deski pływające szybciej. Flota mieszana — głównie przyjazna początkującym, z kilkoma deskami sportowymi — pasuje do większości programów.',
            'Deski wieluosobowe zasługują na miejsce w szkołach i programach grupowych: pozwalają instruktorom prowadzić zajęcia i mogą zastąpić kilka pojedynczych desek w rotacji klas.',
          ],
        },
        {
          title: 'Trwałość to decyzja budżetowa',
          body: [
            'Konstrukcja klasy wypożyczalniczej kosztuje więcej na start, ale oszczędza pieniądze w ciągu dwóch–trzech sezonów. Zapytaj o wzmocnienie krawędzi, grubość PCV i jaką gwarancję fabryka daje na zamówienia flotowe.',
            'Zaplanuj też przechowywanie i pompowanie: sprężarki, stojaki i procedury pakowania decydują o codziennej pracy programu. Dostawcy flot włączają to w pakiet.',
          ],
        },
        {
          title: 'Zaplanuj program, a nie tylko zamówienie',
          body: [
            'Najlepsze zamówienia sprzętu są częścią planu programu: szkolenia instruktorów, procedury konserwacji i cykl wymiany zużytych desek. Organizacje, które planują program, odnawiają sprzęt w ustalonych terminach; pozostałe kupują awaryjne części zamienne po pełnej cenie.',
          ],
        },
      ],
    },
  ],
  da: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Sådan udvikles SUP-bræt på bestilling',
      metaTitle: 'Sådan udvikles SUP-bræt på bestilling | iSupfactory',
      metaDescription:
        'Sådan et SUP-bræt på bestilling rejser fra ide til fabrik: specifikation, design, prototype, prøvebræt og produktion — trin for trin.',
      kicker: 'Viden',
      h1: 'Sådan udvikles SUP-bræt på bestilling',
      intro:
        'Før et paddleboard på bestilling sendes ud til dine kunder, gennemgår det en fastlagt udviklingsvej. At kende hvert trin hjælper dig med at briefe fabrikken korrekt, sætte realistiske tidsplaner og undgå de klassiske fejl, førstegangsindkøbere laver.',
      sections: [
        {
          title: 'Trin 1: Fastlæg behovet',
          body: [
            'Ethvert udviklingsprojekt starter med anvendelsen: hvem skal bruge brættet, hvor og hvor ofte. Et bræt til en udlejningsflåde er ikke det samme som et bræt til en brandlancering eller et skolebræt — stabilitet, holdbarhed og pris mål ændrer sig med svaret.',
            'Skriv antal, målpris og must-have-funktioner ned, før du kontakter en fabrik. Klare krav giver et bedre første tilbud og færre mails frem og tilbage.',
          ],
        },
        {
          title: 'Trin 2: Lås specifikationen',
          body: [
            'Specifikationen gør behovet til målbare værdier: længde, bredde, tykkelse, volumen, materialer (drop-stitch-tæthed, stofvægt), finoplæg, vægtgrænse og emballage.',
            'Det er dokumentet, begge parter giver tilbud ud fra. Ændringer senere i processen går langsommere og koster mere — en låst specifikation er det billigste, du kan styre.',
          ],
        },
        {
          title: 'Trin 3: Design og grafik',
          body: [
            'Når specifikationen er låst, begynder designarbejdet: justering af formen, farvevalg, placering af logo, grafik på dækpad og matchende tilbehør (leash, pagaj, finne, taske).',
            'Producenter kan lave digitale mockups, så du godkender udtrykket, før der laves en fysisk prøve — billigere og hurtigere end at iterere på fysiske bræt.',
          ],
        },
        {
          title: 'Trin 4: Prototype og prøvebræt',
          body: [
            'Prøvebrættet er det første fysiske bevis. For oppustelige bræt betyder det et håndbygget bræt eller et bræt fra en pilotproduktion, som du kan padle på og teste mod specifikationen.',
            'Test prøven som din slutbruger vil: stabilitet, stivhed, retningsstabilitet, vægt, og hvordan grafiken holder. En grundig prøverunde fanger som regel de fleste problemer før produktionen.',
          ],
        },
        {
          title: 'Trin 5: Produktion og levering',
          body: [
            'Efter godkendelse af prøven kører produktionen i batche med kvalitetskontrolpunkter. Fabrikinspektion før afsendelse — fotos, video eller tredjepartsinspektion — sikrer den batch, du modtager.',
            'En god projekttidsplan regnes baglæns fra lanceringsdatoen, ikke fremad fra ordredatoen.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Oppusteligt SUP forklaret',
      metaTitle: 'Konstruktion af oppusteligt SUP: materialer og lag | iSupfactory',
      metaDescription:
        'Hvad et oppusteligt SUP er bygget af — PVC-lag, drop-stitch-stof, kantlister og kvalitetsindikatorer — så du kan specificere bedre bræt til dit projekt.',
      kicker: 'Viden',
      h1: 'Oppusteligt SUP forklaret',
      intro:
        'De fleste projekter med SUP på bestilling i dag er oppustelige bræt. De er lettere, nemmere at opbevare og sende og mere tilgivende for begyndere. Denne guide gennemgår konstruktionen, så du kan specificere kvalitet med sikkerhed.',
      sections: [
        {
          title: 'Kernen: drop-stitch-stof',
          body: [
            'Et oppusteligt bræt er bygget op omkring drop-stitch-stof: tusindvis af polyestersømme, der forbinder det øverste og nederste PVC-lag. Når brættet pumpes op, holder sømmene det på en fast tykkelse — det er det, der giver en iSUP sin form og stivhed.',
            'Højere trådtæthed (sømme pr. tomme i) giver et fastere og mere stabilt bræt ved samme tryk. Budgetbræt bruger lavere tæthed, premiumbræt bruger højere.',
          ],
        },
        {
          title: 'PVC-lag og kantlister',
          body: [
            'Stoffet er sandwichet mellem PVC-lag, der beskytter mod slitage, UV og stød. Tykkere PVC (flere mils eller millimeter) modstår punkteringer bedre, men øger vægten.',
            'Kantlisterne — brættets kanter — tager størst belastning i daglig brug. Dobbelt- eller trelags kantlister er et stærkt tegn på holdbarhed og egnethed til udlejning.',
          ],
        },
        {
          title: 'Hvad der giver vægt, og hvad der giver styrke',
          body: [
            'Vægt er en afvejning: tykkere PVC giver både holdbarhed og vægt, mens lettere opbygning passer til ryttere, der bærer brættet langt. Det er et af de klareste eksempler på, hvordan en specifikation på bestilling tilpasses køberens virkelighed.',
            'Kvalitetsindikatorer, du bør bede om: nominelt oppumpningstryk, sømmekonstruktion, ventiltype og drop-stitch-tæthed. Seriøse fabrikker offentliggør disse tal.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Sådan vælger organisationer SUP-udstyr',
      metaTitle: 'Sådan vælger resorts, klubber og skoler SUP-udstyr | iSupfactory',
      metaDescription:
        'Sådan vælger resorts, klubber og skoler SUP-udstyr: flådens størrelse, brætstyper, holdbarhed, opbevaring og budget til et program, der holder.',
      kicker: 'Viden',
      h1: 'Sådan vælger organisationer SUP-udstyr',
      intro:
        'Resorts, klubber og skoler køber anderledes end forbrugermærker: udstyret skal klare daglig brug, håndtere blandede niveauer og passe i et programbudget. Denne struktur dækker de beslutninger, der betyder noget.',
      sections: [
        {
          title: 'Dimensioner flåden efter brugen',
          body: [
            'Tæl, hvor mange ryttere der er på vandet samtidig — ikke hvor mange gæster du har. Et resort, der udlejer i rotation, skal bruge færre bræt end en skole med samtidige hold — og flere reservedele.',
            'En god tommelfingerregel: et bræt pr. rytter ad gangen plus 10–15 % reserver til vedligeholdelse og vækst.',
          ],
        },
        {
          title: 'Match brætstyper med niveauer',
          body: [
            'Begyndere har glæde af bredere bræt med større volumen, der føles stabile; erfarne ryttere foretrækker smallere bræt, der padler hurtigere. En blandet flåde — mest begyndervenlige med få ydelsesbræt — passer til de fleste programmer.',
            'Flerspersonsbræt har deres plads i skoler og gruppeoplevelser: De gør det muligt for instruktører at undervise og kan erstatte flere enkeltbræt i holdrotationer.',
          ],
        },
        {
          title: 'Holdbarhed er en budgetbeslutning',
          body: [
            'Konstruktion i udlejningskvalitet koster mere upfront, men sparer penge over to til tre sæsoner. Spørg om forstærkede kantlister, PVC-tykkelse, og hvilken garanti fabrikken giver på flådeordrer.',
            'Planlæg også opbevaring og oppumpning: kompressorer, stativer og pakkerutiner afgør, hvor meget dagligt arbejde programmet indebærer. Flådeleverandører indbygger dette i pakken.',
          ],
        },
        {
          title: 'Planlæg programmet, ikke kun ordren',
          body: [
            'De bedste udstyrsordrer er en del af en programplan: instruktørtræning, vedligeholdelsesrutiner og en udskiftningscyklus for slidte bræt. Organisationer, der planlægger programmet, fornyer udstyret efter plan; de øvrige køber nødindkøb til fuld pris.',
          ],
        },
      ],
    },
  ],
  fi: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Näin räätälöityjä SUP-lautoja kehitetään',
      metaTitle: 'Näin räätälöityjä SUP-lautoja kehitetään | iSupfactory',
      metaDescription:
        'Näin räätälöity SUP-lauta etenee ideasta tehtaalle: spesifikaatio, suunnittelu, prototyyppi, näyte ja tuotanto — vaihe vaiheelta.',
      kicker: 'Tietämys',
      h1: 'Näin räätälöityjä SUP-lautoja kehitetään',
      intro:
        'Ennen kuin räätälöity melontalauta lähtee asiakkaille, se käy läpi määritellyn kehityspolun. Jokaisen vaiheen tunteminen auttaa antamaan tehtaalle oikeat ohjeet, asettamaan realistiset aikataulut ja välttämään ensikertaisten ostajien tyypilliset virheet.',
      sections: [
        {
          title: 'Vaihe 1: Määritä vaatimus',
          body: [
            'Jokainen kehitysprojekti alkaa käyttötarkoituksesta: kuka lautaa, missä ja kuinka usein. Vuokrauslaudan vaatimukset poikkeavat brändin lanseerauslaudan tai koululaudan vaatimuksista — vakaus, kestävyys ja hintatavoitteet muuttuvat vastauksen mukaan.',
            'Kirjaa määrä, tavoitehinta ja välttämättömät ominaisuudet ylös ennen kuin otat yhteyttä tehtaaseen. Selkeät vaatimukset tuottavat paremman ensimmäisen tarjouksen ja vähemmän edestakaisista sähköposteja.',
          ],
        },
        {
          title: 'Vaihe 2: Lukitse spesifikaatio',
          body: [
            'Spesifikaatio muuntaa vaatimuksen mitattaviksi arvoiksi: pituus, leveys, paksuus, tilavuus, materiaalit (drop-stitch-tiheys, kankaan paino), eväasennus, painoraja sekä pakkaus.',
            'Tämä on asiakirja, jonka molemmat osapuolet antavat tarjouksensa. Myöhemmät muutokset ovat hitaita ja kalliita — lukittu spesifikaatio on halvin asia, jota hallitset.',
          ],
        },
        {
          title: 'Vaihe 3: Suunnittelu ja grafiikka',
          body: [
            'Kun spesifikaatio on lukittu, alkaa suunnittelutyö: muodon viimeistely, värivalinnat, logon sijainti, kansityynyn grafiikka ja siihen sopivat lisävarusteet (hihna, mela, vakain, laukku).',
            'Valmistajat voivat tehdä digitaalisia mallinnuksia, jolloin hyväksyt ilme ennen fyysistä näytettä — halvempaa ja nopeampaa kuin iteroida fyysisillä laudoilla.',
          ],
        },
        {
          title: 'Vaihe 4: Prototyyppi ja näyte',
          body: [
            'Näyte on ensimmäinen fyysinen todiste. Puhallettavilla laudoilla tämä tarkoittaa käsityönä valmistettua lautaa tai pilottituotannosta peräisin olevaa lautaa, jolla voit meloa ja testata sitä spesifikaatiota vasten.',
            'Testaa näyte loppukäyttäjän tavoin: vakaus, jäykkyys, suuntavakaus, paino ja se, miten grafiikka kestää. Huolellinen näytekerta poimii yleensä suurimman osan ongelmista ennen tuotantoa.',
          ],
        },
        {
          title: 'Vaihe 5: Tuotanto ja toimitus',
          body: [
            'Näytteen hyväksynnän jälkeen tuotanto kulkee erinä, joissa on laadunvalvontapisteitä. Tehtaan tarkastus ennen lähetystä — kuvat, video tai kolmannen osapuolen tarkastus — varmistaa erän, jonka vastaanotat.',
            'Hyvä projekti-aikataulu lasketaan taaksepäin lanseerauspäivästä, ei eteenpäin tilauspäivästä.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Puhallettava SUP selitettynä',
      metaTitle: 'Puhallettavan SUP:n rakenne: materiaalit ja kerrokset | iSupfactory',
      metaDescription:
        'Mistä puhallettava SUP koostuu — PVC-kerrokset, drop-stitch-kangas, kantisapsot ja laatuindikaattorit — jotta voit määritellä laudan omalle projektillesi paremmin.',
      kicker: 'Tietämys',
      h1: 'Puhallettava SUP selitettynä',
      intro:
        'Useimmat tämän päivän räätälöityjen SUPien projektit ovat puhallettavia lautoja. Ne ovat kevyempiä, helpommin säilytettäviä ja lähetettäviä sekä anteeksiantavampia aloittelijalle. Tämä katsaus käy läpi rakenteen, jotta voit määritellä laadun varmuudella.',
      sections: [
        {
          title: 'Ydin: drop-stitch-kangas',
          body: [
            'Puhallettava lauta rakentuu drop-stitch-kankaan ympärille: tuhansia polyesterisomuita, jotka yhdistävät ylemän ja alemman PVC-kerroksen. Kun lauta täytetään ilmaan, ompelut pitävät sen vakaalla paksuudella — juuri ne antavat iSUP-laudalle muotonsa ja jäykkyytensä.',
            'Suurempi lankatiheys (ompeluita tuumaa kohti) antaa samalla paineella jäykemmän ja vakaamman laudan. Budjettilaudat käyttävät pienempää tiheyttä, premium-laudat suurempaa.',
          ],
        },
        {
          title: 'PVC-kerrokset ja kantisapsot',
          body: [
            'Kangas on PVC-kerrosten välissä, jotka suojaavat kulumiselta, UV-säteiltä ja iskuilta. Paksumpi PVC (useita millejä tai millimetrejä) kestää pistokkeita paremmin, mutta lisää painoa.',
            'Kantisapsot — laudan reunat — kantavat suurimman kuormituksen päivittäisessä käytössä. Kaksi- tai kolmikerroksiset kantisapsot ovat vahva merkki kestävyydestä ja vuokrauskäyttöön soveltuvuudesta.',
          ],
        },
        {
          title: 'Mikä antaa painoa ja mikä lujuutta',
          body: [
            'Paino on tasapainottaja: paksumpi PVC antaa sekä kestävyyttä että painoa, kun ta kevyempi rakenne sopii melijoille, jotka kantavat lautaa pitkälle. Se on yksi selkeimmistä esimerkeistä siitä, miten räätälöity spesifikaatio sovitetaan ostajan todellisuuteen.',
            'Laatuindikaattorit, jotka kannattaa pyytää: nimellinen täyttöpaine, ompelurakenne, venttiilityyppi ja drop-stitch-tiheys. Vakavat tehtaat julkaisevat nämä luvut.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Näin organisaatiot valitsevat SUP-varusteet',
      metaTitle: 'Näin resortit, seurat ja koulut valitsevat SUP-varusteet | iSupfactory',
      metaDescription:
        'Näin resortit, seurat ja koulut valitsevat SUP-varusteet: laivueen koko, laudatyypit, kestävyys, säilytys ja ohjelman budjetti.',
      kicker: 'Tietämys',
      h1: 'Näin organisaatiot valitsevat SUP-varusteet',
      intro:
        'Resortit, seurat ja koulut ostavat eri tavalla kuin kuluttajabrändit: varusteiden on kestettävä päivittäistä käyttöä, selviydyttävä vaihtelevista taitotasosta ja mahtuttava ohjelman budjettiin. Tämä rakenne käsittelee niitä päätöksiä, joilla on merkitystä.',
      sections: [
        {
          title: 'Mitoita laivue käytön mukaan',
          body: [
            'Laske, kuinka monta melijaa on vedellä samaan aikaan — älä sitä, kuinka monta vierasta sinulla on. Kiertävästi vuokraava resortti tarvitsee vähemmän lautoja kuin koulu, jossa kokoonnutaan rinnakkain — ja enemmän varaosia.',
            'Hyvä nyrkkisääntö: yksi lauta melijaa kohden kerrallaan plus 10–15 % varakkapakettia huoltoon ja kasvuun.',
          ],
        },
        {
          title: 'Sovita laudatyypit taitotasoihin',
          body: [
            'Aloittelijat hyötyvät leveämmistä laudoista, joissa on suurempi tilavuus ja jotka tuntuvat vakaoilta; kokeneet melijat suosivat kapeampia lautoja, joilla melotaan nopeammin. Sekalainen laivue — enimmäkseen aloittelijaystävällisiä ja muutama suorituskykyyn taitettu lauta — sopii useimpiin ohjelmiin.',
            'Monen hengen laudoilla on oma paikkansa kouluissa ja ryhmäopetuksessa: ne helpottavat ohjaajien opetusta ja voivat korvata useita yksilölaudoja ryhmäkierroksissa.',
          ],
        },
        {
          title: 'Kestävyys on budjettipäätös',
          body: [
            'Vuokrauslaatuisen rakenne maksaa enemmän etukäteen, mutta säästää rahaa kahden tai kolmen kauden aikana. Kysy vahvistetuista kantisapsoista, PVC:n paksuudesta ja siitä, minkä takuun tehtää antaa laivueille.',
            'Suunnittele myös säilytys ja täyttö: kompressorit, telineet ja pakkauskäytännöt määrittävät, kuinka paljon päivittäistä työtä ohjelma aiheuttaa. Laivueiden toimittajat sisällyttävät tämän pakettiin.',
          ],
        },
        {
          title: 'Suunnittele ohjelma, älä vain tilausta',
          body: [
            'Parhaat varustetilaukset ovat osa ohjelmasuunnitelmaa: ohjaajakoulutusta, huoltorutiineja ja kuluneiden lautojen vaihtosykliä. Ohjelman suunnittelevat organisaatiot uusivat varusteet suunnitelman mukaan; muut ostavat hätäosia täydellä hinnalla.',
          ],
        },
      ],
    },
  ],
  ru: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Как разрабатываются индивидуальные SUP-доски',
      metaTitle: 'Как разрабатываются индивидуальные SUP-доски | iSupfactory',
      metaDescription:
        'Как индивидуальная SUP-доска проходит путь от идеи до фабрики: спецификация, дизайн, прототип, образец и производство — по шагам.',
      kicker: 'База знаний',
      h1: 'Как разрабатываются индивидуальные SUP-доски',
      intro:
        'До того как индивидуальная SUP-доска отправится вашим клиентам, она проходит определённый путь разработки. Знание каждого этапа помогает корректно поставить задачу фабрике, задать реалистичные сроки и избежать типичных ошибок, которые допускают покупатели-новички.',
      sections: [
        {
          title: 'Шаг 1: сформулируйте требование',
          body: [
            'Каждый проект разработки начинается со сценария использования: кто катается, где и как часто. Доска для прокатного парка отличается от доски для запуска бренда или школьной доски — устойчивость, долговечность и ценовые ориентиры меняются в зависимости от ответа.',
            'Запишите количество, целевую цену и обязательные функции до того, как свяжетесь с фабрикой. Чёткие требования дают более точное первое предложение и сокращают переписку.',
          ],
        },
        {
          title: 'Шаг 2: зафиксируйте спецификацию',
          body: [
            'Спецификация переводит требование в измеримые значения: длина, ширина, толщина, объём, материалы (плотность drop-stitch, плотность ткани), конфигурация плавника, предельная нагрузка и упаковка.',
            'Именно на этот документ опираются обе стороны при расчёте цены. Изменения на более поздних этапах медленнее и дороже — зафиксированная спецификация самый дешёвый элемент, которым вы можете управлять.',
          ],
        },
        {
          title: 'Шаг 3: дизайн и графика',
          body: [
            'После фиксации спецификации начинается дизайн: корректировка формы, цветовые схемы, размещение логотипа, графика коврика на палубе и подбор аксессуаров (поводок, весло, плавник, сумка).',
            'Производители могут подготовить цифровые макеты, чтобы вы утвердили внешний вид до изготовления физического образца — это дешевле и быстрее, чем итерации по готовым изделиям.',
          ],
        },
        {
          title: 'Шаг 4: прототип и образец',
          body: [
            'Образец — первое физическое подтверждение. Для надувных досок это собранная вручную доска или изделие из пилотной партии, на котором можно кататься и проверить соответствие спецификации.',
            'Испытывайте образец так же, как конечный пользователь: устойчивость, жёсткость, курсовая устойчивость, вес и то, как держится графика. Один тщательный цикл испытаний обычно выявляет большинство проблем до начала серийного производства.',
          ],
        },
        {
          title: 'Шаг 5: производство и поставка',
          body: [
            'После утверждения образца производство идёт партиями с контрольными точками качества. Инспекция фабрики перед отгрузкой — фотографии, видео или инспекция третьей стороны — защищает партию, которую вы получите.',
            'Грамотный график проекта рассчитывается от плановой даты запуска, а не от даты заказа.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Конструкция надувной SUP-доски',
      metaTitle: 'Конструкция надувной SUP-доски: материалы и слои | iSupfactory',
      metaDescription:
        'Из чего состоит надувная SUP-доска — слои ПВХ, drop-stitch ткань, кромки и показатели качества, — чтобы вы точнее задавали спецификацию досок для своего проекта.',
      kicker: 'База знаний',
      h1: 'Конструкция надувной SUP-доски',
      intro:
        'Большинство сегодняшних проектов индивидуальных SUP-досок — это надувные доски. Они легче, их проще хранить и перевозить, а новичкам они прощают ошибки. Это руководство объясняет конструкцию, чтобы вы могли уверенно задавать требования к качеству.',
      sections: [
        {
          title: 'Основа: drop-stitch ткань',
          body: [
            'Надувная доска строится вокруг drop-stitch ткани: тысячи полиэстеровых нитей соединяют верхний и нижний слои ПВХ. При накачивании эти нити удерживают заданную толщину — именно они придают iSUP форму и жёсткость.',
            'Более высокая плотность нитей (строчек на квадратный дюйм) даёт более жёсткую и устойчивую доску при том же давлении. Бюджетные доски используют меньшую плотность, премиальные — большую.',
          ],
        },
        {
          title: 'Слои ПВХ и кромки',
          body: [
            'Ткань заключена между слоями ПВХ, которые защищают её от истирания, УФ-излучения и ударов. Более толстый ПВХ (больше мил или мм) лучше противостоит проколам, но добавляет веса.',
            'Кромки — края доски — принимают на себя основную нагрузку при ежедневной эксплуатации. Двух- и трёхслойная конструкция кромки надёжный показатель долговечности и пригодности для проката.',
          ],
        },
        {
          title: 'Что добавляет веса, а что — прочности',
          body: [
            'Вес — это компромисс: более толстый ПВХ добавляет и долговечности, и веса, а более лёгкая конструкция подходит гребцам, которые далеко несут доску. Это один из самых наглядных примеров того, как индивидуальная спецификация подстраивается под реальность покупателя.',
            'Показатели качества, которые стоит запросить: номинальное давление накачки, конструкция швов, тип клапана и плотность drop-stitch. Надёжные фабрики публикуют эти значения.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Как организации выбирают оснащение SUP',
      metaTitle: 'Как курорты, клубы и школы выбирают оснащение SUP | iSupfactory',
      metaDescription:
        'Как курорты, клубы и школы выбирают оснащение SUP: расчёт парка, типы досок, долговечность, хранение и бюджет программы.',
      kicker: 'База знаний',
      h1: 'Как организации выбирают оснащение SUP',
      intro:
        'Курорты, клубы и школы покупают иначе, чем потребительские бренды: оснащение должно выдерживать ежедневную эксплуатацию, подходить гребцам разного уровня и укладываться в бюджет программы. Эта схема охватывает решения, которые действительно важны.',
      sections: [
        {
          title: 'Рассчитывайте парк по нагрузке',
          body: [
            'Считайте, сколько гребцов будут на воде одновременно, а не сколько у вас гостей. Курорт, сдающий доски по очереди, нуждается в меньшем парке, чем школа с одновременными занятиями, — и в большем числе запасных досок.',
            'Хорошее правило: одна доска на каждого гребца одновременно плюс 10–15% запаса на обслуживание и рост.',
          ],
        },
        {
          title: 'Соотносите типы досок с уровнем подготовки',
          body: [
            'Новичкам подходят более широкие доски с большим объёмом, которые кажутся устойчивыми; опытные гребцы предпочитают более узкие доски, на которых быстрее идёт гребля. Смешанный парк — в основном дружелюбные к новичкам доски и несколько производительных — подходит большинству программ.',
            'Доски для нескольких человек незаменимы в школах и групповых занятиях: они помогают инструктору вести обучение и могут заменить несколько одиночных досок при ротации групп.',
          ],
        },
        {
          title: 'Долговечность — это решение по бюджету',
          body: [
            'Конструкция прокатного класса стоит дороже на старте, но окупается за два-три сезона. Спросите об усилении кромок, толщине ПВХ и о том, какую гарантию фабрика даёт на парковые заказы.',
            'Также запланируйте хранение и накачку: компрессоры, стеллажи и порядок упаковки определяют, сколько ежедневной работы создаёт программа. Поставщики, ориентированные на парки, включают это в комплект.',
          ],
        },
        {
          title: 'Планируйте программу, а не только заказ',
          body: [
            'Лучшие заказы оснащения — часть плана программы: обучение инструкторов, регламенты обслуживания и цикл замены изношенных досок. Организации, планирующие программу, обновляют оснащение по графику; остальные покупают экстренные замены по полной цене.',
          ],
        },
      ],
    },
  ],
  cs: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Jak se vyvíjejí SUP desky na míru',
      metaTitle: 'Jak se vyvíjejí SUP desky na míru | iSupfactory',
      metaDescription:
        'Jak SUP deska na míru postupuje od nápadu k továrně: specifikace, design, prototyp, vzorek a výroba — krok za krokem.',
      kicker: 'Znalosti',
      h1: 'Jak se vyvíjejí SUP desky na míru',
      intro:
        'Než se SUP deska na míru dostane k vašim zákazníkům, projde definovanou cestou vývoje. Znalost každé fáze vám pomůže správně zadat zadání továrně, stanovit realistické termíny a vyhnout se typickým chybám, které dělají noví nakupující.',
      sections: [
        {
          title: 'Krok 1: Definujte požadavek',
          body: [
            'Každý vývojový projekt začíná scénářem použití: kdo na desce jede, kde a jak často. Deska pro pronájemní flotu se liší od desky pro uvedení značky na trh nebo školní desky — stabilita, životnost a cenové cíle se podle odpovědi posouvají.',
            'Zapište si množství, cílovou cenu a nezbytné funkce dříve, než se obrátíte na továrnu. Jasné požadavky přinášejí přesnější první nabídku a zkracují jednání.',
          ],
        },
        {
          title: 'Krok 2: Zapište specifikaci',
          body: [
            'Specifikace převádí požadavek na měřitelné hodnoty: délka, šířka, tloušťka, objem, materiály (hustota drop-stitch, gramáž tkaniny), konfigurace žebra, maximální zatížení a obal.',
            'Právě podle tohoto dokumentu obě strany počítají cenu. Změny v pozdějších fázích probíhají pomaleji a stojí více — zafixovaná specifikace je nejlevnější položkou, kterou můžete řídit.',
          ],
        },
        {
          title: 'Krok 3: Design a grafika',
          body: [
            'Po zafixování specifikace začíná design: úprava tvaru, barevná schémata, umístění loga, grafika podložky na palubě a výběr příslušenství (kotevní řemínek, veslo, žebro, taška).',
            'Výrobci mohou připravit digitální makety, abyste schválili vzhled před zhotovením fyzického vzorku — je to levnější a rychlejší než iterace nad hotovými výrobky.',
          ],
        },
        {
          title: 'Krok 4: Prototyp a vzorek',
          body: [
            'Vzorek je prvním fyzickým potvrzením. U nafukovacích desek jde o ručně složenou desku nebo výrobek z pilotní dávky, na kterém můžete jezdit a ověřit shodu se specifikací.',
            'Vzorek testujte stejně jako koncový uživatel: stabilita, tuhost, držení směru, hmotnost a to, jak se drží grafika. Jedno důkladné zkouškové kolo obvykle odhalí většinu problémů před sériovou výrobou.',
          ],
        },
        {
          title: 'Krok 5: Výroba a dodávka',
          body: [
            'Po schválení vzorku probíhá výroba po dávkách s kontrolními body kvality. Inspekce továrny před odesláním — fotografie, video nebo inspekce třetí strany — chrání šarži, kterou obdržíte.',
            'Dobře sestavený plán projektu se počítá od plánovaného data uvedení na trh, nikoli od data objednávky.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Konstrukce nafukovací SUP desky',
      metaTitle: 'Konstrukce nafukovací SUP desky: materiály a vrstvy | iSupfactory',
      metaDescription:
        'Z čeho se skládá nafukovací SUP deska — vrstvy PVC, tkanina drop-stitch, hrany a ukazatele kvality, — abyste přesněji určili specifikaci desek pro svůj projekt.',
      kicker: 'Znalosti',
      h1: 'Konstrukce nafukovací SUP desky',
      intro:
        'Většina dnešních projektů SUP desek na míru jsou nafukovací desky. Jsou lehčí, snáze se skladují a převážejí a jsou odpouštějící vůči začátečníkům. Tato příručka vysvětluje konstrukci, abyste mohli s jistotou určit požadavky na kvalitu.',
      sections: [
        {
          title: 'Základ: tkanina drop-stitch',
          body: [
            'Nafukovací deska je postavena kolem tkaniny drop-stitch: tisíce polyesterových nití spojuje horní a spodní vrstvu PVC. Při nafouknutí tyto nitě drží předepsanou tloušťku — právě ony dávají iSUP tvar a tuhost.',
            'Vyšší hustota nití (stehů na čtvereční palec) dává při stejném tlaku tužší a stabilnější desku. Cenově dostupné desky používají nižší hustotu, prémiové vyšší.',
          ],
        },
        {
          title: 'Vrstvy PVC a hrany',
          body: [
            'Tkanina je vsazena mezi vrstvy PVC, které ji chrání před oděrem, UV zářením a nárazy. Silnější PVC (více milů či milimetrů) lépe odolává propíchnutí, ale přidává na hmotnosti.',
            'Hrany — okraje desky — při každodenním používání přebírají většinu zatížení. Dvoj- a trojvrstvé provedení hrany je spolehlivým ukazatelem životnosti a vhodnosti pro pronájem.',
          ],
        },
        {
          title: 'Co přidává hmotnost a co pevnost',
          body: [
            'Hmotnost je kompromis: silnější PVC přidává na životnosti i na váze, zatímco lehčí konstrukce vyhovuje paddleářům, kteří desku daleko nesou. Je to jeden z nejnázornějších příkladů toho, jak se specifikace na míru přizpůsobuje skutečnosti nakupujícího.',
            'Ukazatele kvality, které stojí za to vyžádat si: jmenovitý tlak dofukování, provedení švů, typ ventilku a hustota drop-stitch. Solidní továrny tyto hodnoty zveřejňují.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Jak organizace vybírají SUP vybavení',
      metaTitle: 'Jak resorty, kluby a školy vybírají SUP vybavení | iSupfactory',
      metaDescription:
        'Jak resorty, kluby a školy vybírají SUP vybavení: velikost floty, typy desek, životnost, skladování a rozpočet programu.',
      kicker: 'Znalosti',
      h1: 'Jak organizace vybírají SUP vybavení',
      intro:
        'Resorty, kluby a školy nakupují jinak než spotřebitelské značky: vybavení musí odolávat každodennímu provozu, vyhovovat paddleářům různé úrovně a vejít se do rozpočtu programu. Tento přehled zachycuje rozhodnutí, na kterých záleží.',
      sections: [
        {
          title: 'Velikost floty přizpůsobte provozu',
          body: [
            'Počítejte, kolik paddleářů bude současně na vodě, ne kolik máte hostů. Resort, který půjčuje postupně, potřebuje menší flotu než škola s paralelními hodinami — a větší počet náhradních desek.',
            'Dobré pravidlo: jedna deska na každého současně paddleujícího plus 10–15% rezervy na údržbu a růst.',
          ],
        },
        {
          title: 'Typy desek přizpůsobte úrovni',
          body: [
            'Začátečníkům vyhovují širší desky s větším objemem, které působí stabilně; zkušení paddleáři dávají přednost užším deskám, na kterých se pádluje rychleji. Smíšená flota — převážně začátečníky přátelské desky a několik výkonných — vyhovuje většině programů.',
            'Víceosobové desky jsou ve školách a skupinových lekcích nenahraditelné: umožňují instruktorovi vést výuku a při střídání skupin mohou nahradit několik jednotlivých desek.',
          ],
        },
        {
          title: 'Životnost je rozpočtové rozhodnutí',
          body: [
            'Konstrukce v pronájemní třídě stojí na začátku více, ale za dvě až tři sezony se vrátí. Zeptejte se na zesílení hran, tloušťku PVC a na to, jakou záruku továrna poskytuje u flotových objednávek.',
            'Plánujte také skladování a dofukování: kompresory, stojany a postup balení určují, kolik denní práce program vytváří. Dodavatelé orientovaní na floty to zahrnují do balíčku.',
          ],
        },
        {
          title: 'Plánujte program, ne jen objednávku',
          body: [
            'Nejlepší objednávky vybavení jsou součástí plánu programu: školení instruktorů, pravidla údržby a cyklus výměny opotřebovaných desek. Organizace, které program plánují, obnovují vybavení podle harmonogramu; ostatní nakupují havarijní náhrady za plnou cenu.',
          ],
        },
      ],
    },
  ],
  tr: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Özel SUP Tahtaları Nasıl Geliştirilir',
      metaTitle: 'Özel SUP Tahtaları Nasıl Geliştirilir | iSupfactory',
      metaDescription:
        'Özel bir SUP fikirden fabrikaya nasıl geçer: spesifikasyon, tasarım, prototip, numune ve üretim — adım adım.',
      kicker: 'Bilgi',
      h1: 'Özel SUP Tahtaları Nasıl Geliştirilir',
      intro:
        'Özel bir kürek tahtası müşterilerinize ulaşmadan önce tanımlı bir geliştirme yolundan geçer. Her aşamayı bilmek, fabrikaya doğru brifing vermenize, gerçekçi takvim belirlemenize ve ilk kez sipariş verenlerin yaptığı klasik hatalardan kaçınmanıza yardımcı olur.',
      sections: [
        {
          title: 'Adım 1: İhtiyacı tanımlayın',
          body: [
            'Her geliştirme projesi kullanım senaryosuyla başlar: tahtayı kim kullanacak, nerede ve ne sıklıkta. Bir kiralık filo tahtası, bir marka lansmanı tahtası veya bir okul tahtası birbirinden farklıdır — stabilite, dayanıklılık ve maliyet hedefleri cevaba göre değişir.',
            'Bir fabrikayla iletişime geçmeden önce adedi, hedef fiyatı ve olmazsa olmaz özellikleri yazın. Net gereksinimler daha isabetli ilk teklifler ve daha kısa geri tekrarlar sağlar.',
          ],
        },
        {
          title: 'Adım 2: Spesifikasyonu sabitleyin',
          body: [
            'Spesifikasyon, ihtiyacı ölçülebilir değerlere dönüştürür: uzunluk, genişlik, kalınlık, hacim, malzemeler (drop-stitch yoğunluğu, kumaş gramajı), fin düzeni, ağırlık limiti ve ambalaj.',
            'Her iki taraf da bu belge üzerinden fiyat verir. Sürecin ilerleyen aşamalarındaki değişiklikler daha yavaş ve daha pahalıdır — sabitlenmiş bir spesifikasyon kontrol edebileceğiniz en ucuz kalemdir.',
          ],
        },
        {
          title: 'Adım 3: Tasarım ve grafikler',
          body: [
            'Spesifikasyon sabitlendiğinde tasarım çalışması başlar: form ayarları, renk şemaları, logo yerleşimi, güverte pedi grafikleri ve aksesuar uyumu (leash, kürek, fin, çanta).',
            'Üreticiler, herhangi bir fiziksel numune üretilmeden önce görünümü onaylamanız için dijital maket hazırlayabilir — donanım üzerinde iterasyon yapmaktan daha ucuz ve daha hızlıdır.',
          ],
        },
        {
          title: 'Adım 4: Prototip ve numune',
          body: [
            'Numune ilk fiziksel kanıttır. Şişirilebilir tahtalar için bu, kendinizle paddle edip spesifikasyona karşı test edebildiğiniz elle yapılmış veya pilot üretim bir tahta demektir.',
            'Numuneyi nihai kullanıcı gibi test edin: stabilite, rijitlik, yönlendirme, ağırlık ve grafiklerin dayanıklılığı. Kapsamlı bir numune turu, üretim öncesi sorunların büyük kısmını yakalar.',
          ],
        },
        {
          title: 'Adım 5: Üretim ve teslimat',
          body: [
            'Numune onaylandıktan sonra üretim, kalite kontrol noktalarıyla partiler halinde yürür. Sevkiyat öncesi fabrika kontrolü — fotoğraflar, videolar veya üçüncü taraf denetimi — aldığınız partiyi korur.',
            'İyi bir proje takvimi sipariş tarihinden ileriye değil, lansman tarihinizden geriye doğru planlanır.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Şişirilebilir SUP Yapısı Anlatıldı',
      metaTitle: 'Şişirilebilir SUP Yapısı: Malzemeler ve Katmanlar | iSupfactory',
      metaDescription:
        'Şişirilebilir bir SUP nelerden oluşur — PVC katmanları, drop-stitch kumaş, kenarlar ve kalite göstergeleri — projeniz için daha iyi tahta spesifikasyonu yapmak üzere.',
      kicker: 'Bilgi',
      h1: 'Şişirilebilir SUP Yapısı Anlatıldı',
      intro:
        'Bugün özel SUP projelerinin çoğu şişirilebilir tahtalardır. Daha hafiftirler, depolanması ve sevkiyatı daha kolaydır ve başlangıç için daha toleranslıdır. Bu kılavuz, yapıyı açıklayarak kaliteyi güvenle spesifikasyona dönüştürmenizi sağlar.',
      sections: [
        {
          title: 'Temel: drop-stitch kumaş',
          body: [
            'Şişirilebilir bir tahta, üst ve alt PVC katmanlarını birbirine bağlayan binlerce polyester iplikten oluşan drop-stitch kumaşın çevresinde kurulur. Şişirildiğinde bu iplikler tahtayı sabit bir kalınlıkta tutar — iSUP\'ye şeklini ve rijitliğini veren şey budur.',
            'Daha yüksek iplik yoğunluğu (inç kare başına dikiş sayısı), aynı basınçta daha sert ve daha stabil bir tahta anlamına gelir. Bütçe dostu tahtalar düşük, premium tahtalar yüksek yoğunluk kullanır.',
          ],
        },
        {
          title: 'PVC katmanları ve kenarlar',
          body: [
            'Kumaş, onu aşınmaya, UV ışığına ve darbelere karşı koruyan PVC katmanları arasına yerleştirilir. Daha kalın PVC (daha fazla mil veya mm) delinmelere daha iyi dayanır ama ağırlık ekler.',
            'Kenarlar — tahtanın kenar kısımları — günlük kullanımda en çok darbeyi alır. Çift veya üç katmanlı kenar yapısı, dayanıklılığın ve kiraya uygunluğun güçlü bir göstergesidir.',
          ],
        },
        {
          title: 'Ağırlık mı, güç mü ekler?',
          body: [
            'Ağırlık bir denge meselesidir: daha kalın PVC dayanıklılık ve ağırlık ekler; daha hafif yapılar ise tahtasını uzun mesafe taşıyan kullanıcılara uygundur. Bu, özel bir spesifikasyonun alıcının gerçekliğine göre nasıl ayarlandığını gösteren en açık yollardan biridir.',
            'İsteyeceğiniz kalite göstergeleri: şişirme basıncı değeri, dikiş yapısı, supap tipi ve drop-stitch yoğunluğu. Güvenilir fabrikalar bu değerleri açıklar.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kuruluşlar SUP Ekipmanını Nasıl Seçer',
      metaTitle: 'Resortlar, Kulüpler ve Okullar SUP Ekipmanını Nasıl Seçer',
      metaDescription:
        'Resortlar, kulüpler ve okullar SUP ekipmanını nasıl seçer: filo boyutlandırma, tahta tipleri, dayanıklılık, depolama ve uzun soluklu bir program için bütçeleme.',
      kicker: 'Bilgi',
      h1: 'Kuruluşlar SUP Ekipmanını Nasıl Seçer',
      intro:
        'Resortlar, kulüpler ve okullar tüketici markalarından farklı satın alır: ekipman günlük kullanıma dayanmalı, farklı seviyelerdeki kullanıcılara hizmet vermeli ve program bütçesine sığmalıdır. Bu çerçeve, önemli olan kararları kapsar.',
      sections: [
        {
          title: 'Filo boyutunu kullanıma göre belirleyin',
          body: [
            'Misafir sayınızı değil, aynı anda suda kaç kürekçinin olacağını hesaplayın. Sırayla kiralama yapan bir resort, eşzamanlı dersler yürüten bir okuldan daha az tahtaya ihtiyaç duyar — ve daha fazla yedek tahtaya.',
            'İyi bir kural: her eşzamanlı kürekçi için bir tahta, artı bakım ve büyüme için %10–15 yedek kapasite.',
          ],
        },
        {
          title: 'Tahta tiplerini seviyeye göre eşleştirin',
          body: [
            'Başlangıççılar, stabil hissettiren daha geniş ve hacimli tahtalardan fayda görür; deneyimli kürekçiler ise daha hızlı kürek çekilen dar tahtaları tercih eder. Karışık bir filo — ağırlıklı olarak başlangıca uygun birkaç performans tahtasıyla birlikte — çoğu programa uygundur.',
            'Çok kişilik tahtalar okullarda ve grup deneyimlerinde yerini hak eder: eğitmenlerin eğitim vermesini sağlar ve sınıf rotasyonlarında birkaç tek tahtanın yerini alabilir.',
          ],
        },
        {
          title: 'Dayanıklılık bir bütçe kararıdır',
          body: [
            'Kiralık sınıfı yapı başlangıçta daha pahalıdır ama iki ila üç sezonda para kazandırır. Kenar güçlendirmesini, PVC kalınlığını ve fabrikanın filo siparişlerine verdiği garantiyi sorun.',
            'Depolama ve şişirmeyi de planlayın: kompresörler, raflar ve paketleme rutini, programın günlük ne kadar iş yarattığını belirler. Filo dostu tedarikçiler bunları pakete dahil eder.',
          ],
        },
        {
          title: 'Sadece siparişi değil, programı planlayın',
          body: [
            'En iyi ekipman siparişleri bir program planının parçasıdır: eğitmen eğitimi, bakım rutinleri ve aşınmış tahtalar için bir değiştirme döngüsü. Programı planlayan kuruluşlar ekipmanını takvime göre yeniler; planlamayanlar ise tam fiyata acil değiştirmeler alır.',
          ],
        },
      ],
    },
  ],
  ro: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Cum sunt dezvoltate plăcile SUP personalizate',
      metaTitle: 'Cum sunt dezvoltate plăcile SUP personalizate | iSupfactory',
      metaDescription:
        'Cum ajunge un SUP personalizat de la idee la fabrică: specificații, design, prototip, mostre și producție — explicat pas cu pas.',
      kicker: 'Centru de cunoștințe',
      h1: 'Cum sunt dezvoltate plăcile SUP personalizate',
      intro:
        'Înainte ca o placă de vâslit personalizată să ajungă la clienții dumneavoastră, ea parcurge un traseu de dezvoltare bine definit. Cunoașterea fiecărei etape vă permite să comunicați cerințele corect către fabrică, să stabiliți termene realiste și să evitați greșelile tipice ale primilor cumpărători.',
      sections: [
        {
          title: 'Pasul 1: definiți cerința',
          body: [
            'Fiecare proiect de dezvoltare începe cu cazul de utilizare: cine folosește placa, unde și cât de des. O placă pentru o flotă de închiriere diferă de o placă pentru lansarea unei mărci sau de o placă școlară — stabilitatea, durabilitatea și obiectivele de cost se schimbă în funcție de răspuns.',
            'Notați cantitatea, prețul țintă și caracteristicile obligatorii înainte de a contacta o fabrică. Cerințele clare produc oferte mai bune la prima rundă și mai puține discuții de clarificare.',
          ],
        },
        {
          title: 'Pasul 2: fixați specificațiile',
          body: [
            'Specificațiile transformă cerința în valori măsurabile: lungime, lățime, grosime, volum, materiale (densitatea țesăturii drop-stitch, greutatea materialului), configurația aripioarelor, limita de greutate și ambalajul.',
            'Acesta este documentul pe baza căruia ambele părți stabilesc prețul. Modificările făcute mai târziu în proces sunt mai lente și mai scumpe — o specificație fixată este cel mai ieftin element pe care îl puteți controla.',
          ],
        },
        {
          title: 'Pasul 3: design și grafică',
          body: [
            'După fixarea specificațiilor începe munca de design: ajustări de formă, scheme de culori, poziționarea logo-ului, grafica pe suprafața antislip și potrivirea accesoriilor (coardă de siguranță, vâslă, aripioară, husă).',
            'Producătorii pot realiza machete digitale pentru a aproba aspectul înainte de fabricarea unei mostre fizice — mai ieftin și mai rapid decât iterațiile realizate pe produsul fizic.',
          ],
        },
        {
          title: 'Pasul 4: prototip și mostră',
          body: [
            'Mostra este prima dovadă fizică. Pentru plăcile umflabile, aceasta înseamnă o placă realizată manual sau dintr-o producție pilot, pe care o puteți folosi și testa față de specificații.',
            'Testați mostra așa cum ar face utilizatorul final: stabilitate, rigiditate, direcționare, greutate și rezistența graficii. O rundă de testare amănunțită a mostrei identifică, de regulă, majoritatea problemelor înainte de producție.',
          ],
        },
        {
          title: 'Pasul 5: producție și livrare',
          body: [
            'După aprobarea mostrei, producția se desfășoară în loturi, cu puncte de control al calității. Inspecția în fabrică înainte de expediție — fotografii, înregistrări video sau inspecție realizată de o terță parte — protejează lotul pe care îl primiți.',
            'Un calendar de proiect bine construit se calculează înapoi de la data lansării dumneavoastră, nu înainte de la data comenzii.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Construcția SUP-urilor umflabile, explicată',
      metaTitle: 'Construcția SUP-urilor umflabile: materiale și straturi | iSupfactory',
      metaDescription:
        'Din ce este alcătuit un SUP umflabil — straturi de PVC, țesătură drop-stitch, margini și indicatori de calitate — pentru a specifica mai bine plăci în proiectul dumneavoastră.',
      kicker: 'Centru de cunoștințe',
      h1: 'Construcția SUP-urilor umflabile, explicată',
      intro:
        'Majoritatea proiectelor SUP personalizate de astăzi sunt plăci umflabile. Acestea sunt mai ușoare, mai ușor de depozitat și de transportat și mai iertătoare pentru începători. Acest ghid explică construcția, pentru a putea specifica calitatea cu încredere.',
      sections: [
        {
          title: 'Nucleul: țesătura drop-stitch',
          body: [
            'O placă umflabilă este construită în jurul unei țesături drop-stitch: mii de fire de poliester leagă stratul superior de PVC de cel inferior. Când este umflată, aceste fire mențin placa la o grosime fixă — acesta este elementul care îi conferă unui iSUP forma și rigiditatea.',
            'O densitate mai mare a firelor (cusături pe inch pătrat) înseamnă o placă mai fermă și mai stabilă la aceeași presiune. Plăcile economice folosesc densități mai mici; plăcile premium, densități mai mari.',
          ],
        },
        {
          title: 'Straturile de PVC și marginile',
          body: [
            'Țesătura este încapsulată între straturi de PVC, care o protejează de abraziune, de radiațiile UV și de impacturi. Un PVC mai gros (mai mulți mili sau mm) rezistă mai bine la perforări, dar adaugă greutate.',
            'Marginile — bordurile plăcii — absorb cele mai multe impacturi în utilizarea de zi cu zi. O construcție a marginilor în două sau trei straturi este un indicator puternic al durabilității și al adecvării pentru închiriere.',
          ],
        },
        {
          title: 'Ce adaugă greutate și ce adaugă rezistență',
          body: [
            'Greutatea este un compromis: un PVC mai gros adaugă durabilitate și greutate; structurile mai ușoare sunt potrivite pentru practicanți care își transportă plăcile pe distanțe lungi. Aceasta este una dintre cele mai clare modalități prin care o specificație personalizată este adaptată realității cumpărătorului.',
            'Indicatori de calitate pe care să îi cereți: presiunea nominală de umflare, construcția sudurilor, tipul supapei și densitatea drop-stitch. Fabricile serioase publică aceste valori.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Cum aleg organizațiile echipamentul SUP',
      metaTitle: 'Cum aleg resorturile, cluburile și școlile echipamentul SUP',
      metaDescription:
        'Cum aleg resorturile, cluburile și școlile echipamentul SUP: dimensionarea flotei, tipurile de plăci, durabilitatea, depozitarea și bugetarea unui program de durată.',
      kicker: 'Centru de cunoștințe',
      h1: 'Cum aleg organizațiile echipamentul SUP',
      intro:
        'Resorturile, cluburile și școlile cumpără altfel decât mărcile de consum: echipamentul trebuie să reziste utilizării zilnice, să deservească niveluri mixte de pregătire și să se încadreze în bugetul unui program. Acest cadru acoperă deciziile care contează.',
      sections: [
        {
          title: 'Dimensionați flota în funcție de utilizare',
          body: [
            'Numărați câți practicanți vor fi simultan pe apă, nu câți oaspeți aveți. Un resort care închiriază pe rând are nevoie de mai puține plăci decât o școală care organizează ore simultane — și de mai multe rezerve.',
            'O regulă practică: o placă pentru fiecare practicant simultan, plus o capacitate de rezervă de 10–15% pentru mentenanță și creștere.',
          ],
        },
        {
          title: 'Potriviți tipurile de plăci cu nivelurile de pregătire',
          body: [
            'Începătorii beneficiază de plăci mai late și cu volum mai mare, care par stabile; practicanții cu experiență preferă plăci mai înguste, care vâslesc mai repede. O flotă mixtă — predominant potrivită începătorilor, cu câteva plăci de performanță — deservește majoritatea programelor.',
            'Plăcile multipersoane își au locul în școli și în experiențele de grup: permit instruire de către instructori și pot înlocui mai multe plăci individuale în rotațiile dintre ore.',
          ],
        },
        {
          title: 'Durabilitatea este o decizie de buget',
          body: [
            'O construcție de grad de închiriere costă mai mult la început și economisește bani pe parcursul a două-trei sezoane. Întrebați despre întărirea marginilor, grosimea PVC-ului și garanția oferită de fabrică pentru comenzile de flotă.',
            'Planificați atât depozitarea, cât și umflarea: compresoarele, rastelele și rutine de ambalare determină volumul de muncă zilnică al programului. Furnizorii orientați spre flote includ toate acestea în pachet.',
          ],
        },
        {
          title: 'Planificați programul, nu doar comanda',
          body: [
            'Cele mai bune comenzi de echipament fac parte dintr-un plan de program: formarea instructorilor, rutine de mentenanță și un ciclu de înlocuire pentru plăcile uzate. Organizațiile care planifică programul își reînnoiesc echipamentul conform graficului; celelalte cumpără înlocuiri de urgență la preț de piață.',
          ],
        },
      ],
    },
  ],
  ar: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'كيف نطوّر ألواح SUP المخصصة',
      metaTitle: 'كيف نطوّر ألواح SUP المخصصة | iSupfactory',
      metaDescription:
        'كيف ينتقل لوح SUP المخصص من الفكرة إلى المصنع: المواصفات والتصميم والنموذج الأولي والعينات والإنتاج — خطوة بخطوة.',
      kicker: 'مركز المعرفة',
      h1: 'كيف نطوّر ألواح SUP المخصصة',
      intro:
        'قبل أن يصل لوح التجديف المخصص إلى عملائك، يمر بسلسلة تطوير محدّدة بدقة. ومعرفة كل مرحلة تتيح لك توصيل متطلباتك إلى المصنع بدقة، ووضع جداول زمنية واقعية، وتجنّب الأخطاء الشائعة التي يقع فيها مشترو الطلب الأول.',
      sections: [
        {
          title: 'الخطوة 1: حدّد المتطلب',
          body: [
            'يبدأ أي مشروع تطوير من حالة الاستخدام: من سيستخدم اللوح، وأين، وبأي وتيرة. فاللوح المخصّص لأسطول تأجير يختلف عن لوح يُطلق به علامة تجارية أو لوح مدرسي — فالاست والمتانة وهدف الميزانية رهن بالإجابة.',
            'قبل التواصل مع مصنع، دوّن الكمية وسعر البيع المستهدف والخصائص الإلزامية. المتطلبات الدقيقة تنتج عروضًا أفضل من الجولة الأولى، وتحتاج إلى توضيح أقل.',
          ],
        },
        {
          title: 'الخطوة 2: ثبّت المواصفة',
          body: [
            'المواصفة تحوّل المتطلب إلى قيم قابلة للقياس: الطول والعرض والسماكة والحجم والخامات (كثافة نسيج drop-stitch ووزن المادة)، وتهيئة زعنفة الذيل، وحدّ حمل الراكب، والتغليف.',
            'هذه هي الوثيقة التي يُحدَّد على أساسها السعر. وأي تعديل يُجرى في مراحل لاحقة من العملية يكون أبطأ وأغلى — والمواصفة الثابتة هي أرخص بند تتحكم فيه.',
          ],
        },
        {
          title: 'الخطوة 3: التصميم والرسومات',
          body: [
            'بعد تثبيت المواصفة يبدأ العمل التصميمي: تحسين الشكل، ومخططات الألوان، وموضع الشعار، ورسومات سطح منع الانزلاق، وتهيئة الملحقات (حبل الأمان والمجداف وزعنفة التوجيه ورباط الكتف).',
            'يمكن للمصنعين تقديم نموذج رقمي (mockup) لاعتماد المظهر قبل تصنيع العينة الفعلية — بأقل تكلفة وسرعة أكبر من تكرار العمل على المنتج المادي.',
          ],
        },
        {
          title: 'الخطوة 4: النموذج الأولي والعينة',
          body: [
            'العينة هي أول دليل مادي. وفي ألواح SUP القابلة للنفخ تعني هذه لوحًا مصنوعًا يدويًا أو من دفعة تجريبية يمكنك استخدامه واختباره وفق المواصفة.',
            'اختبر العينة كما يفعل المستخدم النهائي: الثبات والصلابة وسهولة التوجيه والوزن ومقاومة الرسومات للتآكل. ويكشف الفحص الدقيق للعينة غالبية المشكلات قبل بدء الإنتاج.',
          ],
        },
        {
          title: 'الخطوة 5: الإنتاج والشحن',
          body: [
            'بعد اعتماد العينة، يجري الإنتاج على دفعات مع نقاط فحص جودة. ويفحص المصنع قبل الشحن — صور أو تسجيلات فيديو أو فحص من طرف ثالث — ما يثبت أن الدفعة التي تستلمها مطابقة للمواصفة.',
            'المشروع المُصمَّم بعناية يُحسب رجوعًا من تاريخ إطلاقك في السوق، لا تقديمًا من تاريخ الطلب.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'بنية اللوح SUP القابل للنفخ بالتفصيل',
      metaTitle: 'بنية اللوح SUP القابل للنفخ: الخامات والطبقات | iSupfactory',
      metaDescription:
        'مكوّنات اللوح SUP القابل للنفخ — طبقات PVC ونسيج drop-stitch والحواف ومؤشرات الجودة — لتحدد ألواح مشروعك بدقة أعلى.',
      kicker: 'مركز المعرفة',
      h1: 'بنية اللوح SUP القابل للنفخ بالتفصيل',
      intro:
        'معظم مشاريع ألواح SUP المخصصة اليوم هي ألواح قابلة للنفخ. فهي أسهل وأبسط في التخزين والنقل، وألطف على المبتدئين. ويشرح هذا الدليل البنية كي تتمكّن من تحديد الجودة بثقة.',
      sections: [
        {
          title: 'القلب: نسيج drop-stitch',
          body: [
            'يُبنى اللوح القابل للنفخ حول نسيج drop-stitch: آلاف الخيوط البوليسترية تربط الطبقة العلوية من PVC بالسفلية. وعند النفخ تحافظ هذه الخيوط على سماكة ثابتة — وهذا العنصر هو ما يمنح لوح iSUP شكله وصلابته.',
            'كلما زادت كثافة الخيوط (عدد الغرزات لكل بوصة مربعة) زاد تصلّب اللوح وثباته عند الضغط نفسه. وتستخدم الألواح الاقتصادية كثافة أقل، بينما تستخدم الألواح الفاخرة كثافة أعلى.',
          ],
        },
        {
          title: 'طبقات PVC والحواف',
          body: [
            'يُغلق نسيج drop-stitch بطبقات PVC تحميه من الاحتكاك والأشعة فوق البنفسجية والصدمات. وPVC السميك (ملّيمترات إضافية) يقاوم الثقب أفضل لكنه يزيد الوزن.',
            'الحواف — أطراف اللوح — تمتص معظم الصدمات في الاستخدام اليومي. وتصميم الحافة المزدوجة أو الثلاثي إشارة قوية إلى المتانة والصلاحية لأغراض التأجير.',
          ],
        },
        {
          title: 'ما الذي يزيد الوزن وما الذي يزيد المقاومة',
          body: [
            'الوزن مقايضة: PVC السميك يزيد المتانة والوزان معًا؛ في حين تناسب البنى الأخف الرياضيين الذين يحملون ألواحهم مسافات أطول. وهذه من أوضح الطرق لتكييف المواصفة المخصصة مع واقع المشتري.',
            'مؤشرات الجودة التي يجدر طلبها: ضغط النفخ الاسمي، وشكل اللحامات، ونوع الصمام، وكثافة drop-stitch. والمصانع الجادة تنشر هذه البيانات.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'كيف تختار المؤسسات معدات SUP',
      metaTitle: 'كيف تختار المنتجعات والأندية والمدارس معدات SUP',
      metaDescription:
        'كيف تختار المنتجعات والأندية والمدارس معدات SUP: تحديد حجم الأسطول، وأنواع الألواح، والمتانة، والتخزين، وميزانية برنامج أطول.',
      kicker: 'مركز المعرفة',
      h1: 'كيف تختار المؤسسات معدات SUP',
      intro:
        'تشتري المنتجعات والأندية والمدارس بطريقة مختلفة عن العلامات الاستهلاكية: يجب أن تتحمل المعدات الاستخدام اليومي، وأن تخدم مستويات مهارة متباينة، وأن تبقى ضمن ميزانية البرنامج. ويغطي هذا الإطار القرارات المهمة.',
      sections: [
        {
          title: 'تحديد حجم الأسطول بناءً على الاستخدام',
          body: [
            'احسب عدد من سيكونون على الماء في الوقت نفسه، لا عدد ضيوفك. فالمنتجع الذي يؤجّر بالتسلسل يحتاج ألواحًا أقل من المدرسة التي تنظّم حصصًا متزامنة — ويحتاج إلى مخزون إحاطي أكبر.',
            'قاعدة عملية: لوح واحد لكل مستخدم في الوقت نفسه، إضافة إلى 10–15% طاقة احتياطية للصيانة والنمو.',
          ],
        },
        {
          title: 'مقارنة أنواع الألواح ومستويات المهارة',
          body: [
            'تفضّل المبتدئون الألواح الأعرض والأكبر حجمًا ذات المظهر المستقر؛ بينما يفضّل الرياضيون المتمرّسون ألواحًا أضيق وأسرع في التجديف. والأسطول المختلط — الذي تغلب فيه ألواح المبتدئين مع عدد من ألواح الأداء — يخدم معظم البرامج.',
            'للألواح متعددة الأشخاص مكانها في المدارس والتجارب الجماعية: تتيح تدريبًا يقوده المدرّبون، ويمكن أن تحلّ محل عدة ألواح فردية عند التنقّل بين الحصص.',
          ],
        },
        {
          title: 'المتانة قرار ميزانية',
          body: [
            'التصميم بمستوى التأجير يكلّف أكثر في البداية لكنه يوفّر المال خلال موسمين إلى ثلاثة. اسأل عن تقوية الحواف، وسماكة PVC، والضمان الذي تمنحه المصنع على طلبيات الأسطول.',
            'خطّط للتخزين والنفخ أيضًا: الضاغطات والرفوف وروتين التغليف تحدّد العمل اليومي الذي يتطلبه البرنامج. والمورّدون المتخصّصون في الأساطيل يضمنون كل ذلك في الحزمة.',
          ],
        },
        {
          title: 'خطّط للبرنامج لا للطلب فقط',
          body: [
            'أفضل طلبيات المعدات جزء من خطة برنامج: تدريب المدرّبين، وروتينات الصيانة، وجدول استبدال الألواح المتآكلة. والمنظمات التي تخطّط البرنامج تحدّث معدّاتها وفق الجدول؛ والبقية تشتري البدائل العاجلة بسعر السوق.',
          ],
        },
      ],
    },
  ],
  hu: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Hogyan fejlesztjük az egyéni SUP táblákat',
      metaTitle: 'Hogyan fejlesztjük az egyéni SUP táblákat | iSupfactory',
      metaDescription:
        'Hogyan jut el az egyéni SUP az ötlettől a gyárig: specifikációk, dizájn, prototípus, minták és gyártás — lépésről lépésre.',
      kicker: 'Tudásközpont',
      h1: 'Hogyan fejlesztjük az egyéni SUP táblákat',
      intro:
        'Mielőtt az egyéni evezőlap az ügyfeleihez kerülne, egy jól meghatározott fejlesztési folyamaton megy keresztül. Az egyes szakaszok ismerete lehetővé teszi, hogy pontosan kommunikálja a gyár felé az igényeit, reális határidőket állapítson meg, és elkerülje az első vásárlókra jellemző tipikus hibákat.',
      sections: [
        {
          title: '1. lépés: határozza meg az igényt',
          body: [
            'Minden fejlesztési projekt a felhasználási esettel indul: ki használja a táblát, hol és milyen gyakran. A kölcsönzési flotta számára készülő tábla más, mint egy márka bevezetéséhez szánt tábla vagy egy iskolai tábla — a stabilitás, a tartósság és a költségvetési cél a választól függ.',
            'Mielőtt kapcsolatba lépne egy gyárral, jegyezze fel a mennyiséget, a célárat és a kötelező tulajdonságokat. A pontos igények már az első körben jobb ajánlatokat eredményeznek, és kevesebb pontosító egyeztetést igényelnek.',
          ],
        },
        {
          title: '2. lépés: rögzítse a specifikációt',
          body: [
            'A specifikáció mérhető értékekké alakítja az igényt: hossz, szélesség, vastagság, térfogat, alapanyagok (a drop-stitch szövet sűrűsége, az alapanyag súlya), a fin konfigurációja, a súlykorlát és a csomagolás.',
            'Ez az a dokumentum, amelynek alapján a felek meghatározzák az árat. A folyamat későbbi szakaszában eszközölt módosítások lassabbak és drágábbak — a rögzített specifikáció a legolcsóbb elem, amely fölött Ön rendelkezhet.',
          ],
        },
        {
          title: '3. lépés: dizájn és grafika',
          body: [
            'A specifikáció rögzítése után kezdődik a dizájnmunka: formajavítások, színskémák, a logó elhelyezése, a csúszásgátló felület grafikája és a tartozékok (biztonsági kötél, ező, uszony, huzat) illesztése.',
            'A gyártók készíthetnek digitális maketttel a megjelenés jóváhagyására, még a fizikai minta legyártása előtt — olcsóbban és gyorsabban, mint a fizikai terméken végzett iterációk.',
          ],
        },
        {
          title: '4. lépés: prototípus és minta',
          body: [
            'A minta az első fizikai bizonyíték. A felfújható tábláknál ez egy kézzel készített vagy kísérleti gyártásból származó táblát jelent, amelyet Ön használhat, és a specifikáció szerint tesztelhet.',
            'Tesztelje a mintát úgy, ahogy a végfelhasználó tenné: stabilitás, merevség, irányíthatóság, súly és a grafika kopásállósága. A minta alapos vizsgálata általában a gyártás előtt feltárja a problémák többségét.',
          ],
        },
        {
          title: '5. lépés: gyártás és szállítás',
          body: [
            'A minta jóváhagyása után a gyártás tételekben, minőségi ellenőrzési pontokkal zajlik. A szállítás előtti gyári vizsgálat — fényképek, videófelvételek vagy harmadik fél által végzett vizsgálat — védi az Ön által átvett tételt.',
            'A jól felépített projektterv az Ön piacra lépésének dátumától számol vissza, nem a rendelés dátumától számol előre.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'A felfújható SUP-k felépítése, részletesen',
      metaTitle: 'A felfújható SUP-k felépítése: alapanyagok és rétegek | iSupfactory',
      metaDescription:
        'Miből áll egy felfújható SUP — PVC rétegek, drop-stitch szövet, élek és minőségi mutatók —, hogy projektjében jobban specifikálhassa a táblákat.',
      kicker: 'Tudásközpont',
      h1: 'A felfújható SUP-k felépítése, részletesen',
      intro:
        'A mai egyéni SUP projektek többsége felfújható tábla. Ezek könnyebbek, egyszerűbb tárolni és szállítani, és kegyesebbek a kezdők számára. Ez az útmutató ismerteti a felépítést, hogy magabiztosan tudja specifikálni a minőséget.',
      sections: [
        {
          title: 'A mag: a drop-stitch szövet',
          body: [
            'A felfújható tábla egy drop-stitch szövet körül épül fel: több ezer poliészterfonal köti össze a felső PVC réteget az alsóval. Felfújáskor ezek a fonalak állandó vastagságnál tartják a táblát — ez az elem adja az iSUP alakját és merevségét.',
            'A nagyobb fonalsűrűség (varrás négyzethüvelykenként) merevebb és stabilabb táblát jelent ugyanazon nyomás mellett. A gazdaságos táblák kisebb, a prémium táblák nagyobb sűrűséget használnak.',
          ],
        },
        {
          title: 'A PVC rétegek és az élek',
          body: [
            'A szövetet PVC rétegek zárják közre, amelyek védik a kopástól, az UV-sugárzástól és az ütésektől. A vastagabb PVC (több mil vagy mm) jobban ellenáll a lyukasodásnak, de növeli a súlyt.',
            'Az élek — a tábla peremei — nyelik el a napi használat során a legtöbb ütést. A kétszeres vagy háromszoros élkialakítás erős jelzés a tartósságra és a kölcsönzési célra való alkalmasságra.',
          ],
        },
        {
          title: 'Mi növeli a súlyt és mi növeli az ellenállóságot',
          body: [
            'A súly kompromisszum: a vastagabb PVC növeli a tartósságot és a tömeget; a könnyebb szerkezetek azoknak a sportolóknak való, akik hosszabb távon szállítják a tábláikat. Ez az egyik legtisztább módja annak, hogy az egyéni specifikációt a vevő valóságához igazítsák.',
            'A minőségi mutatók, amelyeket érdemes bekérni: a nominális felfújási nyomás, a hegesztések kialakítása, a szelep típusa és a drop-stitch sűrűség. A komolyan vevő gyárak közzéteszik ezeket az adatokat.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Hogyan választanak a szervezetek SUP felszerelést',
      metaTitle: 'Hogyan választanak a resortok, klubok és iskolák SUP felszerelést',
      metaDescription:
        'Hogyan választanak a resortok, klubok és iskolák SUP felszerelést: a flotta méretezése, a táblatípusok, a tartósság, a tárolás és egy hosszabb program költségvetése.',
      kicker: 'Tudásközpont',
      h1: 'Hogyan választanak a szervezetek SUP felszerelést',
      intro:
        'A resortok, a klubok és az iskolák másképpen vásárolnak, mint a fogyasztói márkák: a felszerelésnek ellen kell állnia a napi használatnak, vegyes felkészültségi szintet kell kiszolgálnia, és egy program költségvetésén belül kell maradnia. Ez a keretrendszer lefedi azokat a döntéseket, amelyek számítanak.',
      sections: [
        {
          title: 'A flotta méretezése a használat alapján',
          body: [
            'Azt számolja meg, hány sportoló lesz egyszerre a vízen, nem azt, hány vendége van. Az a resort, amely sorrendben ad kölcsön, kevesebb táblára van szüksége, mint az az iskola, amely egyidejű foglalkozásokat szervez — és több tartalékra.',
            'Gyakorlati szabály: minden egyidejű sportolóhoz egy tábla, továbbá 10–15% tartalékkapacitás a karbantartáshoz és a növekedéshez.',
          ],
        },
        {
          title: 'A táblatípusok és a felkészültségi szintek összevetése',
          body: [
            'A kezdőknek a szélesebb, nagyobb térfogatú táblák kedveznek, amelyek stabilnak tűnnek; a tapasztalt sportolók a keskenyebb, gyorsabban evező táblákat részesítik előnybe. A vegyes flotta — amelyben a kezdőknek való táblák vannak többségben, néhány teljesítménytáblával — a programok többségét kiszolgálja.',
            'A többpersones tábláknak helyük van az iskolákban és a csoportos élményekben: lehetővé teszik az oktatók által vezetett tréninget, és a foglalkozások közötti váltáskor több egyéni táblát helyettesíthetnek.',
          ],
        },
        {
          title: 'A tartósság költségvetési döntés',
          body: [
            'A kölcsönzési minőségű kialakítás kezdetben többet kínál, de két-három szezon alatt pénzt takarít meg. Érdeklődjön az élerősítésről, a PVC vastagságáról és a gyár flotta-rendelésekre vállalt garanciájáról.',
            'A tárolást és a felfújást is tervezze meg: a kompresszorok, az állványok és a csomagolási rutinok határozzák meg a program napi munkaigényét. A flottára szakosodott beszállítók mindezeket a csomagba foglalják.',
          ],
        },
        {
          title: 'Tervezze meg a programot, ne csak a rendelést',
          body: [
            'A legjobb felszerelési rendelések egy programterv részei: az oktatók képzése, a karbantartási rutinok és a kopott táblák cseréjének ütemezése. Azok a szervezetek, amelyek megtervezik a programot, az ütemezés szerint újítják a felszerelésüket; a többi piaci áron vásárol sürgősségi cserét.',
          ],
        },
      ],
    },
  ],
  ja: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'カスタムSUPボードの開発方法',
      metaTitle: 'カスタムSUPボードの開発方法 | iSupfactory',
      metaDescription:
        'カスタムSUPがアイデアから工場へ至るまでの道のり: 仕様策定、デザイン、試作、サンプリング、生産をステップごとに解説します。',
      kicker: 'ナレッジセンター',
      h1: 'カスタムSUPボードの開発方法',
      intro:
        'カスタムパドルボードがお客様のもとへ出荷される前に、明確に定義された開発プロセスを経ます。各段階を知ることで、工場に正しく要望を伝え、現実的なスケジュールを設定し、初めて購入されるバイヤーが陥りがちな典型的な失敗を回避できます。',
      sections: [
        {
          title: 'ステップ1: 要件を定義する',
          body: [
            'すべての開発プロジェクトはユースケースから始まります: 誰が、どこで、どのくらいの頻度でボードに乗るか。レンタルフリート向けのボードは、ブランドローンチ向けやスクール向けのボードとは異なり — 安定性、耐久性、コスト目標はすべてその答えによって変わります。',
            '工場に連絡する前に、数量、目標価格、必須機能を書き出してください。明確な要件は、初回の見積もりをより良いものにし、やり取りを短縮します。',
          ],
        },
        {
          title: 'ステップ2: 仕様を確定する',
          body: [
            '仕様は要件を測定可能な値に変換します: 長さ、幅、厚さ、体積、材料（drop-stitch密度、生地の重量）、フィン構成、耐荷重、包装。',
            'これが両者が見積もりの基準とする文書です。工程の後半での変更はより遅く、より高コストになります — 確定した仕様は、お客様が管理できる最も安価な要素です。',
          ],
        },
        {
          title: 'ステップ3: デザインとグラフィック',
          body: [
            '仕様が確定するとデザイン作業が始まります: シェイプの調整、カラースキーム、ロゴの配置、デッキパッドのグラフィック、アクセサリーのマッチング（リーシュ、パドル、フィン、バッグ）。',
            'メーカーはデジタルモックアップを作成できるため、実物のサンプルが製作される前に見た目を承認できます — ハードウェアで繰り返すより安く、早い方法です。',
          ],
        },
        {
          title: 'ステップ4: 試作とサンプル',
          body: [
            'サンプルは最初の物理的証拠です。インフレータブルボードの場合、これは手作業またはパイロットロットで製作され、乗って仕様に対して試験できるボードを意味します。',
            'サンプルはエンドユーザーと同じように試してください: 安定性、剛性、直進性、重量、そしてグラフィックの耐久性。入念なサンプル確認の1巡で、生産前にほとんどの問題を発見できます。',
          ],
        },
        {
          title: 'ステップ5: 生産と納品',
          body: [
            'サンプル承認後、生産はQCチェックポイント付きのバッチで実行されます。出荷前の工場検査 — 写真、動画、または第三者検査 — は、お客様が受け取るロットを守ります。',
            '優れたプロジェクトスケジュールは、発注日から順算するのではなく、発売日から逆算して作られます。',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'インフレータブルSUPの構造を解説',
      metaTitle: 'インフレータブルSUPの構造: 材料とレイヤー | iSupfactory',
      metaDescription:
        'インフレータブルSUPが何でできているか — PVCレイヤー、drop-stitch生地、レール、品質指標 — を知り、プロジェクトに適したボードを仕様化しましょう。',
      kicker: 'ナレッジセンター',
      h1: 'インフレータブルSUPの構造を解説',
      intro:
        '今日のカスタムSUPプロジェクトの大半はインフレータブルボードです。より軽く、保管や輸送が容易で、初心者にも寛容です。本ガイドでは、品質を自信を持って仕様化できるよう構造を解説します。',
      sections: [
        {
          title: 'コア: drop-stitch生地',
          body: [
            'インフレータブルボードはdrop-stitch生地を中心に構築されます: 数千本のポリエステル糸が上下のPVC層をつないでいます。加圧すると、これらの糸がボードを一定の厚さに保ちます — これがiSUPのシェイプと剛性を生む仕組みです。',
            '糸の密度（1平方インチあたりのステッチ数）が高いほど、同じ圧力でより硬く、安定したボードになります。低価格帯のボードは低密度を、プレミアムボードは高密度を使用します。',
          ],
        },
        {
          title: 'PVCレイヤーとレール',
          body: [
            '生地はPVC層で挟まれ、摩耗、紫外線、衝撃から保護されます。より重いPVC（mil数またはmmが大きい）は耐ピンホール性に優れますが、重量が増します。',
            'レール — ボードの縁 — は日常使用で最も多くの衝撃を受けます。2層または3層のレール構造は、耐久性とレンタル適性を示す強い指標です。',
          ],
        },
        {
          title: '重量を増やすものと強度を増やすもの',
          body: [
            '重量はトレードオフです: 厚いPVCは耐久性と重量を増やし、軽い積層はボードを長距離運ぶライダーに適します。ここは、カスタム仕様がバイヤーの実情に合わせられる最も明確な部分の一つです。',
            '確認すべき品質指標: 加圧時の圧力定格、シーム構造、バルブの種類、そしてdrop-stitch密度。信頼できる工場はこれらの数値を公開しています。',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: '組織がSUP設備を選ぶ方法',
      metaTitle: 'リゾート、クラブ、スクールがSUP設備を選ぶ方法',
      metaDescription:
        'リゾート、クラブ、スクールがSUP設備を選ぶ方法: フリートサイズの算定、ボードタイプ、耐久性、保管、そして長く続くプログラムのための予算計画。',
      kicker: 'ナレッジセンター',
      h1: '組織がSUP設備を選ぶ方法',
      intro:
        'リゾート、クラブ、スクールはコンシューマーブランドとは異なる買い方をします: 設備は日常使用に耐え、さまざまなスキルレベルに対応し、プログラム予算に収まらなければなりません。このフレームワークは、重要な意思決定を網羅します。',
      sections: [
        {
          title: '使用状況に合わせてフリートを算定する',
          body: [
            'ゲスト数ではなく、同時に水上にいるライダー数を数えてください。回転制でレンタルするリゾートは、クラスを同時進行で運営するスクールより少ないボードで済みます — その分、予備がより多く必要です。',
            '経験則: 同時ライダー1人につき1枚のボードに、メンテナンスと成長のための10〜15%の予備容量を加えます。',
          ],
        },
        {
          title: 'ボードタイプをスキルレベルに合わせる',
          body: [
            '初心者には安定感のある幅広で体積の大きいボードが有利で、経験豊富なライダーは速く漕げる細めのボードを好みます。ミックスフリート — 主体は初心者向けに、数枚のパフォーマンスボードを交える — がほとんどのプログラムに対応します。',
            '複数人乗りボードはスクールやグループ体験で存在価値を発揮します: インストラクターの指導を可能にし、クラスのローテーションでは複数の単独ボードを置き換えられます。',
          ],
        },
        {
          title: '耐久性は予算の意思決定である',
          body: [
            'レンタルグレードの構造は初期コストが高く、2〜3シーズンで元を取れます。レールの補強、PVCの厚さ、そしてフリート注文に対する工場の保証について尋ねてください。',
            '保管と加圧も計画してください: コンプレッサー、ラック、梱包手順がプログラムの日常業務量を決めます。フリート対応のサプライヤーはこれらをパッケージに含めます。',
          ],
        },
        {
          title: '注文だけでなくプログラムを計画する',
          body: [
            '最良の設備発注はプログラム計画の一部です: インストラクター研修、メンテナンス手順、摩耗ボードの交換サイクル。プログラムを計画する組織は予定どおり設備を更新しますが、しない組織は定価で緊急の代替品を購入することになります。',
          ],
        },
      ],
    },
  ],
  ko: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: '커스텀 SUP 보드의 개발 과정',
      metaTitle: '커스텀 SUP 보드의 개발 과정 | iSupfactory',
      metaDescription:
        '커스텀 SUP가 아이디어에서 공장으로 이어지는 과정: 사양 수립, 디자인, 프로토타이핑, 샘플링, 생산을 단계별로 설명합니다.',
      kicker: '지식 센터',
      h1: '커스텀 SUP 보드의 개발 과정',
      intro:
        '커스텀 패들보드는 고객님에게 출하되기 전에 명확히 정의된 개발 경로를 거칩니다. 각 단계를 알면 공장에 올바르게 요구사항을 전달하고, 현실적인 일정을 설정하며, 처음 구매하는 바이어가 흔히 저지르는 전형적인 실수를 피할 수 있습니다.',
      sections: [
        {
          title: '1단계: 요구사항 정의',
          body: [
            '모든 개발 프로젝트는 사용 사례에서 시작합니다: 누가, 어디서, 얼마나 자주 보드를 타는지. 렌탈 함대용 보드는 브랜드 론칭용 보드나 학교용 보드와 다릅니다 — 안정성, 내구성, 비용 목표가 모두 그 답에 따라 달라집니다.',
            '공장에 연락하기 전에 수량, 목표 가격, 필수 기능을 적어 두세요. 명확한 요구사항은 더 나은 첫 견적과 더 짧은 커뮤니케이션을 만들어 냅니다.',
          ],
        },
        {
          title: '2단계: 사양 확정',
          body: [
            '사양은 요구사항을 측정 가능한 값으로 바꿉니다: 길이, 폭, 두께, 체적, 재료(drop-stitch 밀도, 원단 무게), 핀 구성, 하중 한도, 포장.',
            '이것이 양측이 견적의 기준으로 삼는 문서입니다. 공정 후반부의 변경은 더 느리고 더 비쌉니다 — 확정된 사양은 고객이 통제할 수 있는 가장 저렴한 수단입니다.',
          ],
        },
        {
          title: '3단계: 디자인과 그래픽',
          body: [
            '사양이 확정되면 디자인 작업이 시작됩니다: 셰이프 조정, 색상 구성, 로고 배치, 데크패드 그래픽, 액세서리 매칭(리시, 패들, 핀, 백).',
            '제조업체는 디지털 목업을 제작할 수 있으므로 실물 샘플이 만들어지기 전에 외관을 승인할 수 있습니다 — 하드웨어로 반복하는 것보다 저렴하고 빠릅니다.',
          ],
        },
        {
          title: '4단계: 프로토타입과 샘플',
          body: [
            '샘플은 첫 번째 실물 증거입니다. 인플래터블 보드의 경우 이는 수작업 또는 파일럿 생산으로 제작되어 직접 타 보고 사양에 대해 시험해 볼 수 있는 보드를 의미합니다.',
            '샘플은 최종 사용자가 사용할 방식 그대로 시험하세요: 안정성, 강성, 직진성, 무게, 그리고 그래픽이 얼마나 유지되는지. 철저한 샘플 확인 한 차례로 생산 전에 대부분의 문제를 발견할 수 있습니다.',
          ],
        },
        {
          title: '5단계: 생산과 납품',
          body: [
            '샘플 승인 후 생산은 QC 체크포인트를 갖춘 배치 단위로 진행됩니다. 출하 전 공장 검사 — 사진, 동영상 또는 제3자 검사 — 는 고객이 받는 배치를 보호합니다.',
            '좋은 프로젝트 일정은 발주일부터 순방향이 아니라 출시일부터 역산하여 수립됩니다.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: '인플래터블 SUP 구조 해설',
      metaTitle: '인플래터블 SUP 구조: 재료와 레이어 | iSupfactory',
      metaDescription:
        '인플래터블 SUP가 무엇으로 만들어지는지 — PVC 레이어, drop-stitch 원단, 레일, 품질 지표 — 를 알고 프로젝트에 더 적합한 보드를 사양화하세요.',
      kicker: '지식 센터',
      h1: '인플래터블 SUP 구조 해설',
      intro:
        '오늘날 대부분의 커스텀 SUP 프로젝트는 인플래터블 보드입니다. 더 가볍고, 보관과 선적이 쉬우며, 초보자에게 더 관대합니다. 이 가이드는 구조를 설명하여 자신 있게 품질을 사양화할 수 있도록 돕습니다.',
      sections: [
        {
          title: '핵심: drop-stitch 원단',
          body: [
            '인플래터블 보드는 drop-stitch 원단을 중심으로 제작됩니다: 수천 개의 폴리에스터 실이 상하부 PVC 레이어를 연결합니다. 가압하면 이 실들이 보드를 일정한 두께로 유지합니다 — 이것이 iSUP의 형태와 강성을 만들어 냅니다.',
            '실의 밀도(제곱인치당 스티치 수)가 높을수록 같은 압력에서 더 단단하고 안정적인 보드가 됩니다. 보급형 보드는 낮은 밀도를, 프리미엄 보드는 높은 밀도를 사용합니다.',
          ],
        },
        {
          title: 'PVC 레이어와 레일',
          body: [
            '원단은 PVC 레이어 사이에 샌드위치되어 있으며, 이 레이어가 마모, 자외선, 충격으로부터 원단을 보호합니다. 더 무거운 PVC(mil 또는 mm 수치가 큰)는 펑크에 더 잘 견디지만 무게가 늘어납니다.',
            '레일 — 보드의 가장자리 — 은 일상 사용에서 가장 많은 충격을 받습니다. 2중 또는 3중 레일 구조는 내구성과 렌탈 적합성을 나타내는 강력한 지표입니다.',
          ],
        },
        {
          title: '무게를 더하는 것과 강도를 더하는 것',
          body: [
            '무게는 트레이드오프입니다: 두꺼운 PVC는 내구성과 무게를 더하고, 가벼운 적층은 보드를 멀리까지 운반하는 라이더에게 적합합니다. 이 부분은 커스텀 사양이 바이어의 실제 상황에 맞춰 조정되는 가장 명확한 지점 중 하나입니다.',
            '확인해야 할 품질 지표: 가압 압력 등급, 시임 구조, 밸브 유형, 그리고 drop-stitch 밀도. 신뢰할 수 있는 공장은 이러한 수치를 공개합니다.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: '기관이 SUP 장비를 선택하는 방법',
      metaTitle: '리조트, 클럽, 학교가 SUP 장비를 선택하는 방법',
      metaDescription:
        '리조트, 클럽, 학교가 SUP 장비를 선택하는 방법: 함대 규모 산정, 보드 유형, 내구성, 보관, 그리고 오래 지속되는 프로그램을 위한 예산 수립.',
      kicker: '지식 센터',
      h1: '기관이 SUP 장비를 선택하는 방법',
      intro:
        '리조트, 클럽, 학교는 소비자 브랜드와 다른 방식으로 구매합니다: 장비는 일상적인 사용을 견뎌야 하고, 다양한 실력 수준을 지원하며, 프로그램 예산에 맞아야 합니다. 이 프레임워크는 중요한 의사결정을 다룹니다.',
      sections: [
        {
          title: '사용량에 맞춘 함대 규모 산정',
          body: [
            '보유한 고객 수가 아니라 동시에 물 위에 있는 라이더 수를 세세요. 회전제로 렌탈하는 리조트는 동시에 수업을 진행하는 학교보다 적은 보드로 충분합니다 — 대신 예비 물량이 더 많이 필요합니다.',
            '좋은 경험 법칙: 동시 라이더 1명당 보드 1대, 여기에 유지보수와 성장을 위한 10–15%의 예비 물량을 더합니다.',
          ],
        },
        {
          title: '보드 유형을 실력 수준에 맞추기',
          body: [
            '초보자는 안정감을 주는 더 넓고 부피가 큰 보드에서 이점을 얻고, 숙련된 라이더는 더 빨리 패들링되는 좁은 보드를 선호합니다. 혼합 함대 — 대부분 초보자 친화적 보드에 몇 대의 퍼포먼스 보드 — 는 대부분의 프로그램에 적합합니다.',
            '다인승 보드는 학교와 단체 체험에서 존재 가치를 발휘합니다: 강사의 지도를 가능하게 하고, 수업 로테이션에서 여러 단독 보드를 대체할 수 있습니다.',
          ],
        },
        {
          title: '내구성은 예산의 결정 사항입니다',
          body: [
            '렌탈용 구조는 초기 비용이 더 높지만 2–3시즌에 걸쳐 비용을 절감합니다. 레일 보강, PVC 두께, 그리고 함대 주문에 대해 공장이 제공하는 보증을 문의하세요.',
            '보관과 가압도 계획하세요: 컴프레서, 랙, 포장 루틴이 프로그램의 일상 업무량을 결정합니다. 함대 친화적 공급업체는 이러한 항목을 패키지에 포함합니다.',
          ],
        },
        {
          title: '주문뿐 아니라 프로그램을 계획하기',
          body: [
            '가장 좋은 장비 주문은 프로그램 계획의 일부입니다: 강사 교육, 유지보수 루틴, 마모된 보드의 교체 주기. 프로그램을 계획하는 기관은 일정에 따라 장비를 교체하지만, 그렇지 않은 기관은 정가로 긴급 대체품을 구매하게 됩니다.',
          ],
        },
      ],
    },
  ],
  id: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Bagaimana Papan SUP Kustom Dikembangkan',
      metaTitle: 'Bagaimana Papan SUP Kustom Dikembangkan | iSupfactory',
      metaDescription:
        'Bagaimana SUP kustom bergerak dari ide ke pabrik: spesifikasi, desain, prototyping, sampling, dan produksi — dijelaskan langkah demi langkah.',
      kicker: 'Pengetahuan',
      h1: 'Bagaimana Papan SUP Kustom Dikembangkan',
      intro:
        'Sebelum papan paddle kustom dikirim kepada pelanggan Anda, papan tersebut menempuh jalur pengembangan yang terdefinisi. Mengetahui setiap tahap membantu Anda memberikan brief kepada pabrik dengan benar, menetapkan linimasa yang realistis, dan menghindari kesalahan klasik yang dilakukan pembeli pertama kali.',
      sections: [
        {
          title: 'Langkah 1: Definisikan Kebutuhan',
          body: [
            'Setiap proyek pengembangan dimulai dari kasus penggunaan: siapa yang mengendarai papan, di mana, dan seberapa sering. Papan untuk armada sewa berbeda dari papan peluncuran merek atau papan sekolah — stabilitas, daya tahan, dan target biaya semuanya bergeser mengikuti jawabannya.',
            'Tuliskan kuantitas, harga target, dan fitur wajib sebelum menghubungi pabrik. Kebutuhan yang jelas menghasilkan penawaran pertama yang lebih baik dan komunikasi bolak-balik yang lebih singkat.',
          ],
        },
        {
          title: 'Langkah 2: Tetapkan Spesifikasi',
          body: [
            'Spesifikasi mengubah kebutuhan menjadi nilai yang terukur: panjang, lebar, ketebalan, volume, material (kepadatan drop-stitch, berat kain), konfigurasi fin, batas berat, dan pengemasan.',
            'Ini adalah dokumen yang menjadi dasar penawaran kedua pihak. Perubahan pada tahap lanjutan proses lebih lambat dan lebih mahal — spesifikasi yang dikunci adalah hal termurah yang dapat Anda kendalikan.',
          ],
        },
        {
          title: 'Langkah 3: Desain dan Grafis',
          body: [
            'Dengan spesifikasi yang ditetapkan, pekerjaan desain dimulai: penyesuaian bentuk, skema warna, penempatan logo, grafis pad dek, dan pencocokan aksesori (leash, dayung, fin, tas).',
            'Produsen dapat membuat mockup digital sehingga Anda menyetujui tampilannya sebelum sampel fisik apa pun dibuat — lebih murah dan lebih cepat daripada melakukan iterasi pada perangkat keras.',
          ],
        },
        {
          title: 'Langkah 4: Prototipe dan Sampel',
          body: [
            'Sampel adalah bukti fisik pertama. Untuk papan tiup, ini berarti papan yang dibuat secara manual atau berasal dari produksi pilot yang dapat Anda kendarai dan uji terhadap spesifikasi.',
            'Uji sampel seperti yang akan dilakukan pengguna akhir Anda: stabilitas, kekakuan, pelacakan arah, berat, dan bagaimana grafisnya bertahan. Satu putaran sampel yang menyeluruh biasanya menangkap sebagian besar masalah sebelum produksi.',
          ],
        },
        {
          title: 'Langkah 5: Produksi dan Pengiriman',
          body: [
            'Setelah sampel disetujui, produksi berjalan dalam batch dengan titik pemeriksaan QC. Inspeksi pabrik sebelum pengiriman — foto, video, atau inspeksi pihak ketiga — melindungi batch yang Anda terima.',
            'Jadwal proyek yang baik disusun mundur dari tanggal peluncuran Anda, bukan maju dari tanggal pesanan.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Konstruksi SUP Tiup Dijelaskan',
      metaTitle: 'Konstruksi SUP Tiup: Material & Lapisan | iSupfactory',
      metaDescription:
        'Dari apa SUP tiup dibuat — lapisan PVC, material drop-stitch, rail, dan indikator kualitas — untuk menspesifikasikan papan yang lebih baik bagi proyek Anda.',
      kicker: 'Pengetahuan',
      h1: 'Konstruksi SUP Tiup Dijelaskan',
      intro:
        'Sebagian besar proyek SUP kustom saat ini adalah papan tiup. Papan ini lebih ringan, lebih mudah disimpan dan dikirim, serta lebih memaafkan bagi pemula. Panduan ini menjelaskan konstruksinya agar Anda dapat menspesifikasikan kualitas dengan percaya diri.',
      sections: [
        {
          title: 'Inti: Material Drop-Stitch',
          body: [
            'Papan tiup dibangun di sekeliling material drop-stitch: ribuan benang poliester yang menghubungkan lapisan PVC atas dan bawah. Saat ditiup, benang tersebut menjaga papan pada ketebalan tetap — inilah yang memberi iSUP bentuk dan kekakuannya.',
            'Kepadatan benang yang lebih tinggi (jahitan per inci persegi) menghasilkan papan yang lebih padat dan lebih stabil pada tekanan yang sama. Papan kelas bawah menggunakan kepadatan lebih rendah; papan premium menggunakan kepadatan lebih tinggi.',
          ],
        },
        {
          title: 'Lapisan PVC dan Rail',
          body: [
            'Material tersebut berada di antara lapisan PVC, yang melindunginya dari abrasi, UV, dan benturan. PVC yang lebih tebal (lebih banyak mils atau mm) lebih tahan tusukan tetapi menambah berat.',
            'Rail — tepi papan — menyerap sebagian besar benturan dalam penggunaan sehari-hari. Konstruksi rail dua atau tiga lapis adalah indikator kuat daya tahan dan kesesuaian untuk sewa.',
          ],
        },
        {
          title: 'Yang Menambah Berat vs. Yang Menambah Kekuatan',
          body: [
            'Berat adalah pertukaran: PVC yang lebih tebal menambah daya tahan dan berat; susunan lapisan yang lebih ringan cocok untuk rider yang membawa papan mereka jauh. Ini adalah salah satu cara paling jelas sebuah spesifikasi kustom disesuaikan dengan realitas pembeli.',
            'Indikator kualitas yang perlu ditanyakan: peringkat tekanan inflasi, konstruksi sambungan, jenis valve, dan kepadatan drop-stitch. Pabrik yang bereputasi mempublikasikan angka-angka ini.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Bagaimana Organisasi Memilih Peralatan SUP',
      metaTitle: 'Bagaimana Resor, Klub, dan Sekolah Memilih Peralatan SUP',
      metaDescription:
        'Bagaimana resor, klub, dan sekolah memilih peralatan SUP: penentuan ukuran armada, jenis papan, daya tahan, penyimpanan, dan penganggaran untuk program yang bertahan lama.',
      kicker: 'Pengetahuan',
      h1: 'Bagaimana Organisasi Memilih Peralatan SUP',
      intro:
        'Resor, klub, dan sekolah membeli secara berbeda dari merek konsumen: peralatan harus tahan penggunaan harian, melayani tingkat keterampilan yang beragam, dan sesuai anggaran program. Kerangka kerja ini mencakup keputusan-keputusan yang penting.',
      sections: [
        {
          title: 'Tentukan Ukuran Armada Berdasarkan Penggunaan',
          body: [
            'Hitung berapa rider yang akan berada di air secara bersamaan, bukan berapa tamu yang Anda miliki. Resor yang menyewakan secara bergiliran membutuhkan lebih sedikit papan daripada sekolah yang menjalankan kelas bersamaan — dan lebih banyak papan cadangan.',
            'Aturan praktis yang baik: satu papan per rider simultan, plus 10–15% kapasitas cadangan untuk perawatan dan pertumbuhan.',
          ],
        },
        {
          title: 'Sesuaikan Jenis Papan dengan Tingkat Keterampilan',
          body: [
            'Pemula diuntungkan oleh papan yang lebih lebar dan bervolume lebih besar yang terasa stabil; rider berpengalaman lebih menyukai papan yang lebih sempit yang lebih cepat dikayuh. Armada campuran — sebagian besar ramah pemula dengan beberapa papan performa — melayani sebagian besar program.',
            'Papan multiperson layak mendapat tempatnya di sekolah dan pengalaman grup: papan ini memungkinkan instruktur mengajar dan dapat menggantikan beberapa papan tunggal dalam rotasi kelas.',
          ],
        },
        {
          title: 'Daya Tahan Adalah Keputusan Anggaran',
          body: [
            'Konstruksi kelas sewa membutuhkan biaya lebih besar di awal dan menghemat uang selama dua hingga tiga musim. Tanyakan tentang penguatan rail, ketebalan PVC, dan garansi apa yang diberikan pabrik untuk pesanan armada.',
            'Rencanakan juga penyimpanan dan inflasi: kompresor, rak, dan rutinitas pengemasan menentukan besarnya pekerjaan harian program. Pemasok yang ramah armada menyertakan hal-hal ini dalam paketnya.',
          ],
        },
        {
          title: 'Rencanakan Programnya, Bukan Hanya Pesanannya',
          body: [
            'Pesanan peralatan terbaik adalah bagian dari rencana program: pelatihan instruktur, rutinitas perawatan, dan siklus penggantian untuk papan yang aus. Organisasi yang merencanakan programnya memperbarui peralatan sesuai jadwal; yang tidak merencanakannya membeli pengganti darurat dengan harga penuh.',
          ],
        },
      ],
    },
  ],
  th: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'บอร์ด SUP พิเศษถูกพัฒนาอย่างไร',
      metaTitle: 'บอร์ด SUP พิเศษถูกพัฒนาอย่างไร | iSupfactory',
      metaDescription:
        'เส้นทางของ SUP พิเศษตั้งแต่ไอเดียจนถึงสายการผลิต: การกำหนดสเปก การออกแบบ การทำต้นแบบ การทำตัวอย่าง และการผลิต — อธิบายทีละขั้นตอน',
      kicker: 'ความรู้',
      h1: 'บอร์ด SUP พิเศษถูกพัฒนาอย่างไร',
      intro:
        'ก่อนบอร์ดพาเดิลพิเศษจะถูกส่งถึงลูกค้าของคุณ บอร์ดต้องผ่านเส้นทางการพัฒนาที่ชัดเจน การรู้แต่ละขั้นตอนช่วยให้คุณสื่อสารความต้องการกับโรงงานได้ถูกต้อง ตั้งกำหนดการที่สมจริง และหลีกเลี่ยงข้อผิดพลาดคลาสสิกที่ผู้ซื้อมือใหม่มักพลาด',
      sections: [
        {
          title: 'ขั้นตอนที่ 1: กำหนดความต้องการ',
          body: [
            'ทุกโปรเจกต์พัฒนาเริ่มจากการใช้งาน: ใครเป็นผู้พายบอร์ด ใช้ที่ไหน และบ่อยแค่ไหน บอร์ดสำหรับกองเรือให้เช่าต่างจากบอร์ดเปิดตัวแบรนด์หรือบอร์ดโรงเรียน — ความเสถียร ความทนทาน และเป้าหมายด้านต้นทุนล้วนเปลี่ยนไปตามคำตอบ',
            'จดจำนวน ราคาเป้าหมาย และฟีเจอร์ที่ต้องมีก่อนติดต่อโรงงาน ความต้องการที่ชัดเจนทำให้ได้ใบเสนอราคารอบแรกที่ดีกว่าและลดการสื่อสารไปมา',
          ],
        },
        {
          title: 'ขั้นตอนที่ 2: ล็อกสเปก',
          body: [
            'สเปกเปลี่ยนความต้องการให้เป็นค่าที่วัดได้: ความยาว ความกว้าง ความหนา ปริมาตร วัสดุ (ความหนาแน่นดรอปสติตช์ น้ำหนักผ้า) การจัดครีบ น้ำหนักที่รับได้ และบรรจุภัณฑ์',
            'นี่คือเอกสารที่ทั้งสองฝ่ายใช้ออกใบเสนอราคา การเปลี่ยนแปลงในขั้นตอนที่ลึกขึ้นจะช้าและแพงกว่า — สเปกที่ล็อกแล้วคือสิ่งที่คุณควบคุมได้โดยใช้ต้นทุนต่ำที่สุด',
          ],
        },
        {
          title: 'ขั้นตอนที่ 3: ออกแบบและกราฟิก',
          body: [
            'เมื่อล็อกสเปกแล้ว งานออกแบบจึงเริ่มขึ้น: การปรับรูปทรง ชุดสี ตำแหน่งโลโก้ กราฟิกแผ่นรองดีค และการจับคู่อุปกรณ์เสริม (เชือกผูกข้อ พาย ครีบ ถุง)',
            'ผู้ผลิตสามารถทำม็อกอัปดิจิทัลให้คุณอนุมัติรูปลักษณ์ก่อนทำตัวอย่างจริง — ถูกกว่าและเร็วกว่าการไล่แก้ของจริง',
          ],
        },
        {
          title: 'ขั้นตอนที่ 4: ต้นแบบและตัวอย่าง',
          body: [
            'ตัวอย่างคือหลักฐานจริงชิ้นแรก สำหรับบอร์ดเปิดปีก หมายถึงบอร์ดที่ประกอบด้วยมือหรือจากการผลิตนำร่องที่คุณพายและทดสอบเทียบกับสเปกได้',
            'ทดสอบตัวอย่างเหมือนที่ผู้ใช้ปลายทางของคุณจะใช้: ความเสถียร ความแข็งแรง การรักษาทิศทาง น้ำหนัก และความคงทนของกราฟิก การทดสอบตัวอย่างอย่างละเอียดหนึ่งรอบมักจะจับปัญหาส่วนใหญ่ได้ก่อนการผลิต',
          ],
        },
        {
          title: 'ขั้นตอนที่ 5: ผลิตและส่งมอบ',
          body: [
            'หลังอนุมัติตัวอย่าง การผลิตจะทำเป็นล็อตพร้อมจุดตรวจ QC การตรวจสอบโรงงานก่อนจัดส่ง — ภาพถ่าย วิดีโอ หรือการตรวจสอบโดยบุคคลที่สาม — ช่วยปกป้องล็อตที่คุณรับ',
            'กำหนดการโปรเจกต์ที่ดีย้อนจากวันเปิดตัวของคุณ ไม่ใช่นับไปข้างหน้าจากวันสั่งซื้อ',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'โครงสร้าง SUP เปิดปีกอธิบาย',
      metaTitle: 'โครงสร้าง SUP เปิดปีก: วัสดุและชั้น | iSupfactory',
      metaDescription:
        'SUP เปิดปีกทำจากอะไร — ชั้น PVC ผ้าดรอปสติตช์ rail และตัวชี้วัดคุณภาพ — เพื่อสั่งบอร์ดที่ดีกว่าสำหรับโปรเจกต์ของคุณ',
      kicker: 'ความรู้',
      h1: 'โครงสร้าง SUP เปิดปีกอธิบาย',
      intro:
        'ปัจจุบันโปรเจกต์ SUP พิเศษส่วนใหญ่เป็นบอร์ดเปิดปีก บอร์ดประเภทนี้เบากว่า เก็บรักษาและจัดส่งง่ายกว่า และให้อภัยผู้เริ่มต้นมากกว่า คู่มือนี้อธิบายโครงสร้างเพื่อให้คุณสั่งคุณภาพได้อย่างมั่นใจ',
      sections: [
        {
          title: 'แกนกลาง: ผ้าดรอปสติตช์',
          body: [
            'บอร์ดเปิดปีกสร้างขึ้นรอบผ้าดรอปสติตช์: เส้นใยโพลีเอสเทอร์นับพันเส้นเชื่อมชั้น PVC ด้านบนและด้านล่างเข้าด้วยกัน เมื่อสูบลม เส้นใยเหล่านี้จะรักษาความหนาของบอร์ดให้คงที่ — นี่คือสิ่งที่ให้รูปทรงและความแข็งแกร่งแก่ iSUP',
            'ความหนาแน่นของเส้นใยที่สูงกว่า (จำนวนรอยเย็บต่อตารางนิ้ว) ยิ่งได้บอร์ดที่แน่นและเสถียรกว่าที่แรงดันเดียวกัน บอร์ดระดับประหยัดใช้ความหนาแน่นต่ำกว่า บอร์ดพรีเมียมใช้ความหนาแน่นสูงกว่า',
          ],
        },
        {
          title: 'ชั้น PVC และ Rail',
          body: [
            'ผ้าดังกล่าวถูกแซนด์วิชระหว่างชั้น PVC ซึ่งปกป้องจากการสึกหรอ รังสี UV และการกระแทก PVC ที่หนากว่า (มิลหรือมม. มากกว่า) ทนรอยทะลุได้ดีกว่าแต่หนักกว่า',
            'Rail หรือขอบบอร์ดรับแรงกระแทกมากที่สุดในการใช้งานประจำวัน โครงสร้าง rail สองหรือสามชั้นเป็นตัวบ่งชี้ความทนทานและความเหมาะสมกับการให้เช่าที่ชัดเจน',
          ],
        },
        {
          title: 'สิ่งที่เพิ่มน้ำหนัก vs. สิ่งที่เพิ่มความแข็งแรง',
          body: [
            'น้ำหนักคือการแลกเปลี่ยน: PVC ที่หนากว่าเพิ่มทั้งความทนทานและน้ำหนัก การวางชั้นที่เบากว่าเหมาะกับผู้พายที่ต้องแบกบอร์ดไปไกล นี่คือหนึ่งในวิธีที่ชัดเจนที่สุดที่สเปกพิเศษถูกปรับให้เข้ากับความเป็นจริงของผู้ซื้อ',
            'ตัวชี้วัดคุณภาพที่ควรถาม: ค่าแรงดันสูบลมสูงสุด โครงสร้างรอยต่อ ชนิดวาล์ว และความหนาแน่นดรอปสติตช์ โรงงานที่น่าเชื่อถือเผยแพร่ตัวเลขเหล่านี้',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'องค์กรเลือกอุปกรณ์ SUP อย่างไร',
      metaTitle: 'รีสอร์ท คลับ และโรงเรียนเลือกอุปกรณ์ SUP อย่างไร',
      metaDescription:
        'รีสอร์ท คลับ และโรงเรียนเลือกอุปกรณ์ SUP อย่างไร: การกำหนดขนาดกองเรือ ชนิดบอร์ด ความทนทาน การจัดเก็บ และการจัดงบประมาณเพื่อโปรแกรมที่ยั่งยืน',
      kicker: 'ความรู้',
      h1: 'องค์กรเลือกอุปกรณ์ SUP อย่างไร',
      intro:
        'รีสอร์ท คลับ และโรงเรียนซื้อแบบต่างจากแบรนด์ผู้บริโภค: อุปกรณ์ต้องทนการใช้งานประจำวัน รองรับผู้ใช้หลายระดับทักษะ และเข้ากับงบประมาณของโปรแกรม กรอบการตัดสินใจนี้ครอบคลุมประเด็นสำคัญทั้งหมด',
      sections: [
        {
          title: 'กำหนดขนาดกองเรือตามการใช้งาน',
          body: [
            'นับจำนวนผู้พายที่จะอยู่ในน้ำพร้อมกัน ไม่ใช่จำนวนแขกที่มี รีสอร์ทที่ให้เช่าแบบหมุนเวียนต้องการบอร์ดน้อยกว่าโรงเรียนที่เปิดคลาสพร้อมกัน — และต้องการบอร์ดสำรองมากกว่า',
            'กฎพื้นฐานที่ดี: หนึ่งบอร์ดต่อผู้พายพร้อมกันหนึ่งคน บวกกำลังการผลิตสำรอง 10–15% สำหรับการบำรุงรักษาและการเติบโต',
          ],
        },
        {
          title: 'จับคู่ชนิดบอร์ดกับระดับทักษะ',
          body: [
            'ผู้เริ่มต้นได้ประโยชน์จากบอร์ดที่กว้างและมีปริมาตรมากกว่าซึ่งให้ความรู้สึกมั่นคง ผู้พายที่ชำนาญนิยมบอร์ดแคบกว่าที่พายได้เร็วกว่า กองเรือแบบผสม — ส่วนใหญ่เป็นบอร์ดที่เป็นมิตรกับผู้เริ่มต้นพร้อมบอร์ดสมรรถนะเล็กน้อย — เหมาะกับโปรแกรมส่วนใหญ่',
            'บอร์ดหลายคนพายมีคุณค่าในโรงเรียนและกิจกรรมกลุ่ม: ช่วยให้ผู้สอนสอนได้และแทนบอร์ดเดี่ยวได้หลายลำในการหมุนเวียนคลาส',
          ],
        },
        {
          title: 'ความทนทานคือการตัดสินใจด้านงบประมาณ',
          body: [
            'โครงสร้างระดับให้เช่าลงทุนมากกว่าตอนแรกแต่ประหยัดเงินในสองถึงสามฤดูกาล ถามเรื่องการเสริม rail ความหนา PVC และการรับประกันที่โรงงานให้กับคำสั่งซื้อกองเรือ',
            'วางแผนการจัดเก็บและการสูบลมด้วย: คอมเพรสเซอร์ ชั้นวาง และกิจวัตรการบรรจุกำหนดปริมาณงานประจำวันของโปรแกรม ผู้จัดหาที่เป็นมิตรกับกองเรือรวมสิ่งเหล่านี้ไว้ในแพ็กเกจ',
          ],
        },
        {
          title: 'วางแผนโปรแกรม ไม่ใช่แค่คำสั่งซื้อ',
          body: [
            'คำสั่งซื้ออุปกรณ์ที่ดีที่สุดเป็นส่วนหนึ่งของแผนโปรแกรม: การอบรมผู้สอน กิจวัตรบำรุงรักษา และรอบการเปลี่ยนบอร์ดที่สึกหรอ องค์กรที่วางแผนโปรแกรมจะต่ออายุอุปกรณ์ตามกำหนด ส่วนองค์กรที่ไม่วางแผนต้องซื้อทดแทนฉุกเฉินในราคาเต็ม',
          ],
        },
      ],
    },
  ],
  tl: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Paano Ginagawa ang mga Custom SUP Board',
      metaTitle: 'Paano Ginagawa ang mga Custom SUP Board | iSupfactory',
      metaDescription:
        'Paano gumagalaw ang isang custom SUP mula sa ideya hanggang sa pabrika: specification, disenyo, prototyping, sampling at produksyon — naipapaliwanag hakbang-hakbang.',
      kicker: 'Kaalaman',
      h1: 'Paano Ginagawa ang mga Custom SUP Board',
      intro:
        'Bago maipadala ang isang custom paddle board sa iyong mga customer, dumadaan ito sa isang tinukoy na landas ng pag-unlad. Ang pag-alam sa bawat yugto ay tumutulong sa iyo na maibigay nang tama ang brief sa pabrika, magtakda ng makatotohanang timeline, at maiwasan ang mga klasikong pagkakamali ng mga first-time na mamimili.',
      sections: [
        {
          title: 'Hakbang 1: Tukuyin ang Kinakailangan',
          body: [
            'Ang bawat proyekto ng pag-unlad ay nagsisimula sa use case: sino ang sumasakay sa board, saan, at gaano kadalas. Ang board para sa rental fleet ay iba sa board para sa paglulunsad ng brand o board ng paaralan — ang stability, tibay at target ng gastos ay lahat nagbabago ayon sa sagot.',
            'Isulat ang dami, target na presyo, at mga must-have na feature bago makipag-ugnayan sa pabrika. Ang malinaw na mga kinakailangan ay lumilikha ng mas mahusay na unang quotation at mas maikling back-and-forth.',
          ],
        },
        {
          title: 'Hakbang 2: I-fix ang Specification',
          body: [
            'Ginagawang nasusukat na halaga ng specification ang kinakailangan: haba, lapad, kapal, volume, mga materyal (drop-stitch density, timbang ng tela), setup ng fin, limitasyon sa timbang, at packaging.',
            'Ito ang dokumentong pinagbabatayan ng quotation ng parehong panig. Ang mga pagbabago sa mga sumusunod na yugto ay mas mabagal at mas mahal — ang naka-freeze na spec ang pinakamurang bagay na kaya mong kontrolin.',
          ],
        },
        {
          title: 'Hakbang 3: Disenyo at Graphics',
          body: [
            'Kapag na-fix ang spec, nagsisimula ang trabaho sa disenyo: pagsasaayos ng hugis, mga color scheme, pagkakalagay ng logo, graphics ng deck pad, at pagtutugma ng accessory (leash, paddle, fin, bag).',
            'Kaya ng mga tagagawa ang gumawa ng digital mockup upang maaprubahan mo ang itsura bago gumawa ng anumang pisikal na sample — mas mura at mas mabilis kaysa sa paulit-ulit na pagbabago sa aktwal na board.',
          ],
        },
        {
          title: 'Hakbang 4: Prototype at Sample',
          body: [
            'Ang sample ang unang pisikal na patunay. Para sa mga inflatable board, ibig sabihin nito ay board na ginawa ng kamay o mula sa pilot run na pwede mong sakyan at subukan laban sa specification.',
            'Subukan ang sample gaya ng paggamit ng iyong end user: stability, tigas, tracking, timbang, at kung gaano katagal tatagal ang graphics. Ang isang masusing pagsubok sa sample ay karaniwang nahuhuli ang karamihan ng isyu bago ang produksyon.',
          ],
        },
        {
          title: 'Hakbang 5: Produksyon at Paghahatid',
          body: [
            'Pagkatapos maaprubahan ang sample, tumatakbo ang produksyon sa mga batch na may QC checkpoint. Ang pagsusuri ng pabrika bago mag-shipped — mga litrato, video o third-party inspection — ay pumoprotekta sa batch na matatanggap mo.',
            'Ang magandang iskedyul ng proyekto ay binubuo pabalik mula sa petsa ng iyong paglulunsad, hindi pasulong mula sa order.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Naiipaliwanag ang Konstruksyon ng Inflatable SUP',
      metaTitle: 'Konstruksyon ng Inflatable SUP: Mga Materyal at Layer | iSupfactory',
      metaDescription:
        'Ano ang ginagawa ang isang inflatable SUP — mga layer ng PVC, drop-stitch fabric, rail at mga indicator ng kalidad — upang matukoy ang mas mahusay na board para sa iyong proyekto.',
      kicker: 'Kaalaman',
      h1: 'Naiipaliwanag ang Konstruksyon ng Inflatable SUP',
      intro:
        'Karamihan sa mga custom SUP project ngayon ay inflatable board. Mas magaan ang mga ito, mas madaling iimbak at ipadala, at mas mapagpatawad sa mga baguhan. Ipinaliwanag ng gabay na ito ang konstruksyon upang makapagtukoy ka ng kalidad nang may kumpiyansa.',
      sections: [
        {
          title: 'Ang Core: Drop-Stitch Fabric',
          body: [
            'Ang isang inflatable board ay nabubuo sa paligid ng drop-stitch fabric: libu-libong polyester thread na nag-uugnay sa itaas at ilalim na layer ng PVC. Kapag pinresyon, pinapanatili ng mga thread na ito ang nakapirmeng kapal ng board — ito ang nagbibigay sa iSUP ng hugis at tigas nito.',
            'Ang mas mataas na density ng thread (mga tahi kada square inch) ay nangangahulugan ng mas matigas at mas matatag na board sa parehong presyon. Gumagamit ang mga budget board ng mas mababang density; gumagamit ang mga premium board ng mas mataas.',
          ],
        },
        {
          title: 'Mga Layer ng PVC at Rail',
          body: [
            'Ang tela ay nasa gitna ng mga layer ng PVC na pumoprotekta rito sa abrasion, UV at impact. Ang mas mabigat na PVC (mas maraming mil o mm) ay mas lumalaban sa puncture ngunit nagdaragdag ng timbang.',
            'Ang mga rail — ang mga gilid ng board — ang sumasapo ng pinakamalaking impact sa pang-araw-araw na paggamit. Ang double- o triple-layer na konstruksyon ng rail ay malakas na indicator ng tibay at angkop sa rental.',
          ],
        },
        {
          title: 'Ano ang Nagdaragdag ng Timbang kumpara sa Ano ang Nagdaragdag ng Tibay',
          body: [
            'Ang timbang ay isang trade-off: ang mas makapal na PVC ay nagdaragdag ng tibay at timbang; ang mas magaan na layup ay angkop sa mga rider na malayo dinadala ang kanilang board. Ito ang isa sa pinakamalinaw na paraan ng pag-angkop ng custom spec sa realidad ng mamimili.',
            'Mga indicator ng kalidad na dapat itanong: rating ng presyon ng pag-i-inflate, konstruksyon ng seam, uri ng valve, at drop-stitch density. Inilalathala ng mga respetadong pabrika ang mga numerong ito.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Paano Pumipili ang mga Organisasyon ng Kagamitang SUP',
      metaTitle: 'Paano Pumipili ang mga Resort, Club at Paaralan ng Kagamitang SUP',
      metaDescription:
        'Paano pumipili ang mga resort, club at paaralan ng kagamitang SUP: pagtatakdang laki ng fleet, mga uri ng board, tibay, pag-iimbak at pagbabadyet para sa isang pang-matagalang programa.',
      kicker: 'Kaalaman',
      h1: 'Paano Pumipili ang mga Organisasyon ng Kagamitang SUP',
      intro:
        'Bumibili nang iba ang mga resort, club at paaralan kaysa sa mga consumer brand: dapat makayanan ng kagamitan ang pang-araw-araw na paggamit, makinabang ang mga magkakaibang antas ng kasanayan, at umangkop sa badyet ng programa. Saklaw ng framework na ito ang mga desisyon na mahalaga.',
      sections: [
        {
          title: 'Itakda ang Laki ng Fleet ayon sa Paggamit',
          body: [
            'Bilangin kung ilang rider ang sabay-sabay na nasa tubig, hindi kung ilan ang mga bisita mo. Ang resort na nagre-renta nang rota ay nangangailangan ng mas kaunting board kaysa sa paaralang sabay-sabay nagpapatakbo ng mga klase — at mas maraming spare.',
            'Isang mabuting patakaran: isang board kada sabay na rider, dagdag ang 10–15% na spare capacity para sa maintenance at paglaki.',
          ],
        },
        {
          title: 'Itugma ang mga Uri ng Board sa mga Antas ng Kasanayan',
          body: [
            'Nakikinabang ang mga baguhan sa mas malapad at mas maraming volume na board na parang matatag; mas gusto ng mga bihasang rider ang mas makitid na board na mas mabilis i-paddle. Ang halo-halong fleet — karamihan ay beginner-friendly na may ilang performance board — ay naglilingkod sa karamihan ng programa.',
            'Nakakamtan ng mga multi-person board ang kanilang lugar sa mga paaralan at group na karanasan: pinapayagan nilang magturo ang mga instructor at maaaring pumalit sa ilang solong board sa rota ng klase.',
          ],
        },
        {
          title: 'Ang Tibay ay Isang Desisyon sa Badyet',
          body: [
            'Ang rental-grade na konstruksyon ay mas magastos sa simula ngunit nakakatipid sa loob ng dalawa hanggang tatlong season. Magtanong tungkol sa reinforcement ng rail, kapal ng PVC, at anong warranty ang ibinibigay ng pabrika sa mga fleet order.',
            'Plano rin ang pag-iimbak at pag-i-inflate: mga compressor, rack, at gawi sa packing ang nagtatakda kung gaano karaming pang-araw-araw na trabaho ang programa. Sinasama ng mga fleet-friendly na supplier ang mga ito sa package.',
          ],
        },
        {
          title: 'Plano ang Programa, Hindi Lamang ang Order',
          body: [
            'Ang pinakamahusay na order ng kagamitan ay bahagi ng plano ng programa: pagsasanay sa instructor, mga gawi sa maintenance, at cycle ng pagpapalit para sa mga gasgas na board. Ang mga organisasyong nagpaplano ng programa ay nagre-renew ng kagamitan ayon sa iskedyul; ang mga hindi nagpaplano ay bumibili ng emergency na kapalit sa buong presyo.',
          ],
        },
      ],
    },
  ],
  el: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Πώς αναπτύσσονται τα προσαρμοσμένα σανίδια SUP',
      metaTitle: 'Πώς αναπτύσσονται τα προσαρμοσμένα σανίδια SUP | iSupfactory',
      metaDescription:
        'Πώς ένα προσαρμοσμένο SUP περνά από την ιδέα στο εργοστάσιο: προδιαγραφή, σχεδίαση, πρωτότυπο, δειγματοληψία και παραγωγή — εξηγείται βήμα προς βήμα.',
      kicker: 'Γνώση',
      h1: 'Πώς αναπτύσσονται τα προσαρμοσμένα σανίδια SUP',
      intro:
        'Πριν ένα προσαρμοσμένο paddle board αποσταλεί στους πελάτες σας, ακολουθεί μια καθορισμένη πορεία ανάπτυξης. Η γνώση κάθε σταδίου σας βοηθά να δώσετε σωστές οδηγίες στο εργοστάσιο, να θέσετε ρεαλιστικά χρονοδιαγράμματα και να αποφύγετε τα κλασικά λάθη των αγοραστών που προμηθεύονται για πρώτη φορά.',
      sections: [
        {
          title: 'Βήμα 1: Ορίστε την απαίτηση',
          body: [
            'Κάθε έργο ανάπτυξης ξεκινά από την περίπτωση χρήσης: ποιος ιππεύει το σανίδι, πού και πόσο συχνά. Ένα σανίδι για στόλο ενοικίασης διαφέρει από ένα σανίδι λανσαρίσματος επωνυμίας ή ένα σχολικό σανίδι — η σταθερότητα, η ανθεκτικότητα και οι στόχοι κόστους μεταβάλλονται ανάλογα με την απάντηση.',
            'Σημειώστε την ποσότητα, την τιμή-στόχο και τα απαραίτητα χαρακτηριστικά πριν επικοινωνήσετε με εργοστάσιο. Οι σαφείς απαιτήσεις εξασφαλίζουν καλύτερες πρώτες προσφορές και συντομότερη διαδικασία διαλόγου.',
          ],
        },
        {
          title: 'Βήμα 2: Καθορίστε την προδιαγραφή',
          body: [
            'Η προδιαγραφή μετατρέπει την απαίτηση σε μετρήσιμες τιμές: μήκος, πλάτος, πάχος, όγκος, υλικά (πυκνότητα drop-stitch, βάρος υφάσματος), διάταξη πτερυγίων, όριο βάρους και συσκευασία.',
            'Αυτό είναι το έγγραφο με βάση το οποίο υπολογίζονται οι προσφορές των δύο πλευρών. Οι αλλαγές σε μεταγενέστερα στάδια είναι πιο αργές και πιο ακριβές — μια οριστικοποιημένη προδιαγραφή είναι το φθηνότερο στοιχείο που μπορείτε να ελέγξετε.',
          ],
        },
        {
          title: 'Βήμα 3: Σχεδίαση και γραφικά',
          body: [
            'Μόλις οριστικοποιηθεί η προδιαγραφή, ξεκινά η εργασία σχεδίασης: προσαρμογές σχήματος, χρωματικοί συνδυασμοί, τοποθέτηση λογότυπου, γραφικά pad πάτου και συνδυασμός αξεσουάρ (λουρί, κουπί, πτερύγιο, τσάντα).',
            'Οι κατασκευαστές μπορούν να δημιουργήσουν ψηφιακά mockup, ώστε να εγκρίνετε την εμφάνιση πριν κατασκευαστεί οποιοδήποτε φυσικό δείγμα — φθηνότερα και ταχύτερα από τις επαναλήψεις πάνω στο πραγματικό προϊόν.',
          ],
        },
        {
          title: 'Βήμα 4: Πρωτότυπο και δείγμα',
          body: [
            'Το δείγμα είναι η πρώτη φυσική απόδειξη. Για τα φουσκωτά σανίδια αυτό σημαίνει ένα σανίδι χειροκίνητης κατασκευής ή πιλοτικής παραγωγής που μπορείτε να ιππεύσετε και να αντιπαραβάλετε με την προδιαγραφή.',
            'Δοκιμάστε το δείγμα όπως θα το χρησιμοποιούσε ο τελικός χρήστης: σταθερότητα, ακαμψία, ευθύτητα πορείας, βάρος και πώς αντέχουν τα γραφικά. Μία ενδελεχής γύρα δειγμάτων εντοπίζει συνήθως τα περισσότερα προβλήματα πριν από την παραγωγή.',
          ],
        },
        {
          title: 'Βήμα 5: Παραγωγή και παράδοση',
          body: [
            'Μετά την έγκριση του δείγματος, η παραγωγή εκτελείται σε παρτίδες με σημεία ελέγχου QC. Η επιθεώρηση στο εργοστάσιο πριν από την αποστολή — φωτογραφίες, βίντεο ή επιθεώρηση από τρίτους — προστατεύει την παρτίδα που θα λάβετε.',
            'Ένα καλό χρονοδιάγραμμα έργου υπολογίζεται αντίστροφα από την ημερομηνία λανσαρίσμάτός σας και όχι μπροστά από την παραγγελία.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Πώς κατασκευάζονται τα φουσκωτά SUP',
      metaTitle: 'Κατασκευή φουσκωτών SUP: Υλικά και στρώσεις | iSupfactory',
      metaDescription:
        'Από τι αποτελείται ένα φουσκωτό SUP — στρώσεις PVC, ύφασμα drop-stitch, rails και δείκτες ποιότητας — για να προσδιορίσετε καλύτερα σανίδια για το έργο σας.',
      kicker: 'Γνώση',
      h1: 'Πώς κατασκευάζονται τα φουσκωτά SUP',
      intro:
        'Τα περισσότερα έργα προσαρμοσμένων SUP σήμερα αφορούν φουσκωτά σανίδια. Είναι πιο ελαφριά, πιο εύκολα στην αποθήκευση και την αποστολή και πιο ανεκτικά στα λάθη των αρχαρίων. Αυτός ο οδηγός εξηγεί την κατασκευή, ώστε να προσδιορίζετε την ποιότητα με σιγουριά.',
      sections: [
        {
          title: 'Ο πυρήνας: Το ύφασμα drop-stitch',
          body: [
            'Ένα φουσκωτό σανίδι χτίζεται γύρω από ύφασμα drop-stitch: χιλιάδες νήματα πολυεστέρα που συνδέουν την άνω και την κάτω στρώση PVC. Όταν φουσκώσει, αυτά τα νήματα διατηρούν το σανίδι σε σταθερό πάχος — αυτό δίνει στο iSUP το σχήμα και την ακαμψία του.',
            'Υψηλότερη πυκνότητα νημάτων (ράμματα ανά τετραγωνική ίντσα) σημαίνει πιο σκληρό και πιο σταθερό σανίδι στην ίδια πίεση. Τα οικονομικά σανίδια χρησιμοποιούν χαμηλότερες πυκνότητες, τα premium υψηλότερες.',
          ],
        },
        {
          title: 'Στρώσεις PVC και rails',
          body: [
            'Το ύφασμα παρεμβάλλεται μεταξύ στρώσεων PVC, που το προστατεύουν από τριβές, UV και κρούσεις. Το βαρύτερο PVC (περισσότερα mil ή mm) αντέχει καλύτερα στις διατρήσεις, αλλά προσθέτει βάρος.',
            'Τα rails — οι ακμές του σανιδιού — δέχονται τις περισσότερες κρούσεις στην καθημερινή χρήση. Η κατασκευή rails διπλής ή τριπλής στρώσης είναι ισχυρός δείκτης ανθεκτικότητας και καταλληλότητας για ενοικίαση.',
          ],
        },
        {
          title: 'Τι προσθέτει βάρος και τι αντοχή',
          body: [
            'Το βάρος είναι ζήτημα ισορροπίας: το πιο παχύ PVC προσθέτει ανθεκτικότητα και βάρος, ενώ οι ελαφρύτερες διαστρώσεις ταιριάζουν σε αναβάτες που μεταφέρουν το σανίδι τους για μεγάλη απόσταση. Αυτός είναι ένας από τους πιο σαφείς τρόπους με τους οποίους μια προσαρμοσμένη προδιαγραφή προσαρμόζεται στην πραγματικότητα του αγοραστή.',
            'Δείκτες ποιότητας που πρέπει να ζητήσετε: βαθμολογία πίεσης φουσκώματος, κατασκευή ραφών, τύπος βαλβίδας και πυκνότητα drop-stitch. Τα αξιόπιστα εργοστάσια δημοσιεύουν αυτούς τους αριθμούς.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Πώς επιλέγουν οι οργανισμοί εξοπλισμό SUP',
      metaTitle: 'Πώς επιλέγουν θέρετρα, σύλλογοι και σχολεία εξοπλισμό SUP',
      metaDescription:
        'Πώς επιλέγουν θέρετρα, σύλλογοι και σχολεία εξοπλισμό SUP: διάσταση στόλου, τύποι σανιδιών, ανθεκτικότητα, αποθήκευση και προϋπολογισμός για ένα πρόγραμμα με διάρκεια.',
      kicker: 'Γνώση',
      h1: 'Πώς επιλέγουν οι οργανισμοί εξοπλισμό SUP',
      intro:
        'Θέρετρα, σύλλογοι και σχολεία αγοράζουν με διαφορετικό τρόπο από τις καταναλωτικές επωνυμίες: ο εξοπλισμός πρέπει να αντέχει την καθημερινή χρήση, να εξυπηρετεί μικτά επίπεδα δεξιοτήτων και να εμπίπτει στον προϋπολογισμό του προγράμματος. Αυτό το πλαίσιο καλύπτει τις αποφάσεις που πραγματικά μετράνε.',
      sections: [
        {
          title: 'Προσδιορίστε το μέγεθος του στόλου με βάση τη χρήση',
          body: [
            'Μετρήστε πόσοι αναβάτες θα βρίσκονται ταυτόχρονα στο νερό, όχι πόσους επισκέπτες έχετε. Ένα θέρετρο που ενοικιάζει με εναλλαγή χρειάζεται λιγότερα σανίδια από ένα σχολείο που διεξάγει ταυτόχρονες τάξεις — και περισσότερα εφεδρικά.',
            'Ένας καλός εμπειρικός κανόνας: ένα σανίδι ανά ταυτόχρονο αναβάτη, συν 10–15% εφεδρική χωρητικότητα για συντήρηση και ανάπτυξη.',
          ],
        },
        {
          title: 'Ταιριάξτε τους τύπους σανιδιών με τα επίπεδα δεξιοτήτων',
          body: [
            'Οι αρχάριοι ωφελούνται από πιο φαρδύτερα και πιο ογκώδη σανίδια που προσφέρουν σταθερότητα, ενώ οι έμπειροι αναβάτες προτιμούν τα πιο στενά σανίδια που κωπηλατούν γρηγορότερα. Ένας μικτός στόλος — κατά βάση φιλικός προς τους αρχάριους, με μερικά performance σανίδια — εξυπηρετεί τα περισσότερα προγράμματα.',
            'Τα σανίδια πολλών ατόμων κερδίζουν τη θέση τους στα σχολεία και στις ομαδικές εμπειρίες: επιτρέπουν στους εκπαιδευτές να διδάσκουν και μπορούν να αντικαταστήσουν αρκετά μονά σανίδια στις εναλλαγές των τάξεων.',
          ],
        },
        {
          title: 'Η ανθεκτικότητα είναι απόφαση προϋπολογισμού',
          body: [
            'Η κατασκευή ποιότητας ενοικίασης κοστίζει περισσότερο εκ των προτέρων, αλλά εξοικονομεί χρήματα σε δύο έως τρεις σεζόν. Ρωτήστε για την ενίσχυση των rails, το πάχος του PVC και ποια εγγύηση παρέχει το εργοστάσιο σε παραγγελίες στόλων.',
            'Σχεδιάστε επίσης την αποθήκευση και το φούσκωμα: οι συμπιεστές, οι βάσεις φύλαξης και οι ρουτίνες πακεταρίσματος καθορίζουν πόσο καθημερινό έργο είναι το πρόγραμμα. Οι προμηθευτές που εξυπηρετούν στόλους περιλαμβάνουν αυτά στο πακέτο.',
          ],
        },
        {
          title: 'Σχεδιάστε το πρόγραμμα, όχι μόνο την παραγγελία',
          body: [
            'Οι καλύτερες παραγγελίες εξοπλισμού αποτελούν μέρος ενός σχεδίου προγράμματος: εκπαίδευση εκπαιδευτών, ρουτίνες συντήρησης και κύκλος αντικατάστασης για τα φθαρμένα σανίδια. Οι οργανισμοί που σχεδιάζουν το πρόγραμμα ανανεώνουν τον εξοπλισμό σύμφωνα με το χρονοδιάγραμμα, ενώ όσοι δεν το κάνουν αγοράζουν αντικαταστάσεις έκτακτης ανάγκης στην πλήρη τιμή.',
          ],
        },
      ],
    },
  ],
  hr: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Kako se razvijaju prilagođene SUP daske',
      metaTitle: 'Kako se razvijaju prilagođene SUP daske | iSupfactory',
      metaDescription:
        'Kako prilagođeni SUP prolazi od ideje do tvornice: specifikacija, dizajn, prototipiranje, uzorkovanje i proizvodnja — objašnjeno korak po korak.',
      kicker: 'Znanje',
      h1: 'Kako se razvijaju prilagođene SUP daske',
      intro:
        'Prije nego što se prilagođena daska za veslanje otpremi vašim kupcima, prolazi definiranim razvojnim putem. Poznavanje svake faze pomaže vam ispravno uputiti tvornicu, postaviti realistične rokove i izbjeći klasične pogreške kupaca koji naručuju prvi put.',
      sections: [
        {
          title: 'Korak 1: Definirajte zahtjev',
          body: [
            'Svaki razvojni projekt počinje od slučaja uporabe: tko vozi dasku, gdje i koliko često. Daska za flotu za najam razlikuje se od daske za lansiranje brenda ili školske daske — stabilnost, trajnost i ciljani trošak mijenjaju se ovisno o odgovoru.',
            'Zapišite količinu, ciljanu cijenu i obvezne značajke prije nego što kontaktirate tvornicu. Jasni zahtjevi donose bolje prve ponude i kraću prepisku.',
          ],
        },
        {
          title: 'Korak 2: Fiksirajte specifikaciju',
          body: [
            'Specifikacija pretvara zahtjev u mjerljive vrijednosti: duljinu, širinu, debljinu, volumen, materijale (gustoća drop-stitch, gramatura tkanine), konfiguracija peraja, granica težine i pakiranje.',
            'To je dokument prema kojem obje strane izrađuju ponude. Promjene u kasnijim fazama sporije su i skuplje — fiksirana specifikacija najjeftinija je stvar kojom možete upravljati.',
          ],
        },
        {
          title: 'Korak 3: Dizajn i grafika',
          body: [
            'Kad je specifikacija fiksirana, počinje dizajnerski rad: prilagodbe oblika, kombinacije boja, smještaj logotipa, grafika podloge palube i usklađeni dodaci (leash, veslo, peraja, torba).',
            'Proizvođači mogu izraditi digitalne mockupove kako biste odobrili izgled prije izrade bilo kojeg fizičkog uzorka — jeftinije i brže nego iteriranje na hardveru.',
          ],
        },
        {
          title: 'Korak 4: Prototip i uzorak',
          body: [
            'Uzorak je prvi fizički dokaz. Za nadvodene daske to znači ručno izrađena daska ili daska iz pilot serije koju možete voziti i testirati prema specifikaciji.',
            'Testirajte uzorak onako kako će ga koristiti vaš krajnji korisnik: stabilnost, krutost, držanje smjera, težina i kako grafika izdržava. Jedan temeljit krug uzoraka obično otkriva većinu problema prije proizvodnje.',
          ],
        },
        {
          title: 'Korak 5: Proizvodnja i isporuka',
          body: [
            'Nakon odobrenja uzorka proizvodnja se odvija u serijama s QC kontrolnim točkama. Inspekcija u tvornici prije otpreme — fotografije, video ili inspekcija treće strane — štiti seriju koju primate.',
            'Dobar raspored projekta računa se unatrag od vašeg datuma lansiranja, a ne unaprijed od narudžbe.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Konstrukcija nadvodenih SUP-ova objašnjena',
      metaTitle: 'Konstrukcija nadvodenih SUP-ova: materijali i slojevi | iSupfactory',
      metaDescription:
        'Od čega je načinjen nadvodeni SUP — slojevi PVC-a, drop-stitch tkanina, rails i pokazatelji kvalitete — kako biste za svoj projekt specificirali bolje daske.',
      kicker: 'Znanje',
      h1: 'Konstrukcija nadvodenih SUP-ova objašnjena',
      intro:
        'Većina današnjih projekata prilagođenih SUP-ova čine nadvodene daske. Lakše su, jednostavnije za skladištenje i otpremu te blagonaklone prema početnicima. Ovaj vodič objašnjava konstrukciju kako biste kvalitetu mogli specificirati sa samopouzdanjem.',
      sections: [
        {
          title: 'Jezgra: drop-stitch tkanina',
          body: [
            'Nadvodena daska izgrađena je oko drop-stitch tkanine: tisuće poliesterskih niti povezuje gornji i donji sloj PVC-a. Kad se daska napuše, te niti je drže na fiksnoj debljini — upravo to daje iSUP-u njegov oblik i krutost.',
            'Veća gustoća niti (šavova po kvadratnom inču) znači čvršću i stabilniju dasku pri istom tlaku. Jeftinije daske koriste niže gustoće, premium daske više.',
          ],
        },
        {
          title: 'Slojevi PVC-a i rails',
          body: [
            'Tkanina je smještena između slojeva PVC-a, koji je štite od habanja, UV zračenja i udaraca. Deblji PVC (više mila ili mm) bolje odolijeva probijanju, ali dodaje težinu.',
            'Rails — rubovi daske — primaju najviše udaraca u svakodnevnoj uporabi. Rail konstrukcija s dva ili tri sloja snažan je pokazatelj trajnosti i pogodnosti za najam.',
          ],
        },
        {
          title: 'Što dodaje težinu, a što čvrstoću',
          body: [
            'Težina je pitanje kompromisa: deblji PVC povećava trajnost i težinu; lakši slojevi odgovaraju vozačima koji svoje daske nose na velike udaljenosti. Ovo je jedan od najjasnijih načina na koje se prilagođena specifikacija prilagođava stvarnosti kupca.',
            'Pokazatelji kvalitete koje treba zatražiti: nominalni tlak napuhivanja, izvedba šavova, vrsta ventila i gustoća drop-stitch. Ugledne tvornice objavljuju te brojke.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kako organizacije odabiru SUP opremu',
      metaTitle: 'Kako odmarališta, klubovi i škole odabiru SUP opremu',
      metaDescription:
        'Kako odmarališta, klubovi i škole odabiru SUP opremu: veličina flote, vrste daski, trajnost, skladištenje i budžetiranje za program koji traje.',
      kicker: 'Znanje',
      h1: 'Kako organizacije odabiru SUP opremu',
      intro:
        'Odmarališta, klubovi i škole kupuju drugačije od potrošačkih brendova: oprema mora izdržati svakodnevnu uporabu, služiti različitim razinama vještine i uklopiti se u budžet programa. Ovaj okvir obuhvaća odluke koje su bitne.',
      sections: [
        {
          title: 'Odredite veličinu flote prema uporabi',
          body: [
            'Izbrojite koliko će vozača istovremeno biti na vodi, a ne koliko imate gostiju. Odmaralište koje iznajmljuje u rotaciji treba manje daski od škole koja vodi istovremene satove — i više rezervnih.',
            'Dobro pravilo: jedna daska po istovremenom vozaču, plus 10–15% rezervnog kapaciteta za održavanje i rast.',
          ],
        },
        {
          title: 'Uskladite vrste daski s razinama vještine',
          body: [
            'Početnici imaju koristi od širih i voluminoznijih daski koje se osjećaju stabilno; iskusni vozači preferiraju uže daske koje se brže veslaju. Miješana flota — pretežno prilagođena početnicima uz nekoliko performantnih daski — odgovara većini programa.',
            'Daske za više osoba zaslužuju svoje mjesto u školama i grupnim iskustvima: instruktorima omogućuju podučavanje i mogu zamijeniti nekoliko pojedinačnih daski u rotaciji satova.',
          ],
        },
        {
          title: 'Trajnost je odluka o budžetu',
          body: [
            'Konstrukcija u razini najma košta više unaprijed i štedi novac tijekom dvije do tri sezone. Pitajte o ojačanju railova, debljini PVC-a i jamstvu koje tvornica pruža za narudžbe flota.',
            'Planirajte i skladištenje i napuhivanje: kompresori, nosači i rutine pakiranja određuju koliko svakodnevnog rada zahtijeva program. Dobavljači orijentirani na flote uključuju to u paket.',
          ],
        },
        {
          title: 'Planirajte program, a ne samo narudžbu',
          body: [
            'Najbolje narudžbe opreme dio su plana programa: obuka instruktora, rutine održavanja i ciklus zamjene za istrošene daske. Organizacije koje planiraju program obnavljaju opremu prema rasporedu; one koje to ne čine kupuju hitne zamjene po punoj cijeni.',
          ],
        },
      ],
    },
  ],
  sk: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Ako sa vyvíjajú vlastné dosky SUP',
      metaTitle: 'Ako sa vyvíjajú vlastné dosky SUP | iSupfactory',
      metaDescription:
        'Ako sa vlastný SUP dostáva od nápadu do továrne: špecifikácia, dizajn, prototypovanie, vzorkovanie a výroba — vysvetlené krok po kroku.',
      kicker: 'Vedomosti',
      h1: 'Ako sa vyvíjajú vlastné dosky SUP',
      intro:
        'Predtým, než sa vlastná pádlová doska odošle vašim zákazníkom, prejde definovanou vývojovou cestou. Poznanie každej etapy vám pomôže správne zadať požiadavky továrni, stanoviť realistické časové rámce a vyhnúť sa klasickým chybám, ktoré robia kupujúci pri prvej objednávke.',
      sections: [
        {
          title: 'Krok 1: Definujte požiadavku',
          body: [
            'Každý vývojový projekt začína prípadom použitia: kto na doske jazdí, kde a ako často. Doska pre prenájomnú flotilu sa odlišuje od dosky pre uvedenie značky na trh alebo školskej dosky — stabilita, odolnosť a cieľové náklady sa menia podľa odpovede.',
            'Zapíšte si množstvo, cieľovú cenu a povinné funkcie ešte pred kontaktovaním továrne. Jasné požiadavky prinášajú lepšie prvé ponuky a kratší back-and-forth.',
          ],
        },
        {
          title: 'Krok 2: Upevnite špecifikáciu',
          body: [
            'Špecifikácia premieta požiadavku do merateľných hodnôt: dĺžka, šírka, hrúbka, objem, materiály (hustota drop-stitch, gramáž látky), konfigurácia plutiev, limit hmotnosti a balenie.',
            'Je to dokument, proti ktorému obe strany tvoria ponuky. Zmeny v neskorších fázach sú pomalšie a drahšie — zamrznutá špecifikácia je najlacnejšia vec, ktorú máte pod kontrolou.',
          ],
        },
        {
          title: 'Krok 3: Dizajn a grafika',
          body: [
            'Po upevnení špecifikácie začína dizajnérska práca: úpravy tvaru, farebné kombinácie, umiestnenie loga, grafika palubnej podložky a zladené príslušenstvo (leash, pádlo, plutva, vak).',
            'Výrobcovia dokážu vytvoriť digitálne mockupy, aby ste schválili vzhľad ešte pred vyrobením akejkoľvek fyzickej vzorky — lacnejšie a rýchlejšie než opakované úpravy na skutočnom produkte.',
          ],
        },
        {
          title: 'Krok 4: Prototyp a vzorka',
          body: [
            'Vzorka je prvý fyzický dôkaz. Pre nafukovacie dosky to znamená ručne vyrobenú dosku alebo dosku z pilotnej série, na ktorej môžete jazdiť a testovať ju voči špecifikácii.',
            'Testujte vzorku tak, ako ju bude používať váš koncový používateľ: stabilita, tuhosť, držanie smeru, hmotnosť a ako odoláva grafika. Jedno dôkladné kolo vzoriek zvyčajne odhalí väčšinu problémov ešte pred výrobou.',
          ],
        },
        {
          title: 'Krok 5: Výroba a dodanie',
          body: [
            'Po schválení vzorky prebieha výroba v sériách s kontrolnými bodmi QC. Inšpekcia v továrni pred odoslaním — fotografie, videá alebo inšpekcia treťou stranou — chráni šaržu, ktorú dostanete.',
            'Dobrý projektový harmonogram sa počíta spätne od vášho dátumu uvedenia na trh, nie dopredu od objednávky.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Konštrukcia nafukovacích SUP vysvetlená',
      metaTitle: 'Konštrukcia nafukovacích SUP: materiály a vrstvy | iSupfactory',
      metaDescription:
        'Z čoho je nafukovací SUP vyrobený — vrstvy PVC, drop-stitch látka, bočnice a ukazovatele kvality — aby ste pre svoj projekt špecifikovali lepšie dosky.',
      kicker: 'Vedomosti',
      h1: 'Konštrukcia nafukovacích SUP vysvetlená',
      intro:
        'Väčšina dnešných projektov vlastných SUP tvoria nafukovacie dosky. Sú ľahšie, jednoduchšie sa skladujú a prepravujú a sú zhovievavejšie voči začiatočníkom. Tento sprievodca vysvetľuje konštrukciu, aby ste kvalitu vedeli špecifikovať s istotou.',
      sections: [
        {
          title: 'Jadro: drop-stitch látka',
          body: [
            'Nafukovacia doska je postavená okolo drop-stitch látky: tisíce polyesterových vlákien spája hornú a spodnú vrstvu PVC. Po nafúknutí tieto vlákna udržiavajú dosku v pevnej hrúbke — práve to dáva iSUP jeho tvar a tuhosť.',
            'Vyššia hustota vlákien (stehov na štvorcový palec) znamená tuhšiu a stabilnejšiu dosku pri rovnakom tlaku. Rozpočtové dosky používajú nižšie hustoty, prémiové vyššie.',
          ],
        },
        {
          title: 'Vrstvy PVC a bočnice',
          body: [
            'Látka je uložená medzi vrstvami PVC, ktoré ju chránia pred odieraním, UV žiarením a nárazmi. Ťažšie PVC (viac mil alebo mm) lepšie odoláva prederaveniu, ale pridáva hmotnosť.',
            'Bočnice — hrany dosky — pohlcujú najviac nárazov pri každodennom používaní. Dvoj- alebo trojvrstvová konštrukcia bočníc je silným ukazovateľom odolnosti a vhodnosti na prenájom.',
          ],
        },
        {
          title: 'Čo pridáva hmotnosť a čo pevnosť',
          body: [
            'Hmotnosť je kompromis: hrubšie PVC zvyšuje odolnosť aj hmotnosť; ľahšie vrstvenie vyhovuje jazdcom, ktorí prenášajú svoje dosky na dlhé vzdialenosti. Toto je jeden z najjasnejších spôsobov, akým sa vlastná špecifikácia prispôsobuje realite kupujúceho.',
            'Ukazovatele kvality, o ktoré sa oplatí pýtať: nominálny tlak nafúknutia, prevedenie švov, typ ventilu a hustota drop-stitch. Renomované továrne tieto čísla zverejňujú.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Ako organizácie vyberajú vybavenie SUP',
      metaTitle: 'Ako rezorty, kluby a školy vyberajú vybavenie SUP',
      metaDescription:
        'Ako rezorty, kluby a školy vyberajú vybavenie SUP: veľkosť flotily, typy dosiek, odolnosť, skladovanie a rozpočtovanie pre dlhodobý program.',
      kicker: 'Vedomosti',
      h1: 'Ako organizácie vyberajú vybavenie SUP',
      intro:
        'Rezorty, kluby a školy nakupujú inak ako spotrebiteľské značky: vybavenie musí zvládnuť každodenné používanie, obslúžiť rôzne úrovne zručností a zmestiť sa do rozpočtu programu. Tento rámec pokrýva rozhodnutia, na ktorých skutočne záleží.',
      sections: [
        {
          title: 'Určite veľkosť flotily podľa používania',
          body: [
            'Spočítajte, koľko jazdcov bude súčasne na vode, nie koľko máte hostí. Rezort, ktorý požičiava v rotácii, potrebuje menej dosiek než škola vedúca súčasné hodiny — a viac náhradných.',
            'Dobré pravidlo: jedna doska na jedného súčasného jazdca plus 10–15 % rezervnej kapacity na údržbu a rast.',
          ],
        },
        {
          title: 'Zladte typy dosiek s úrovňami zručností',
          body: [
            'Začiatočníkom prospejú širšie a objemnejšie dosky, ktoré pôsobia stabilne; skúsení jazdci uprednostňujú užšie dosky, ktoré sa rýchlejšie pádlujú. Zmiešaná flotila — prevažne priateľská začiatočníkom s niekoľkými výkonnostnými doskami — vyhovuje väčšine programov.',
            'Dosky pre viac osôb si zaslúžia svoje miesto v školách a skupinových zážitkoch: inštruktorom umožňujú výučbu a v rotácii hodín môžu nahradiť niekoľko jednotlivých dosiek.',
          ],
        },
        {
          title: 'Odolnosť je rozpočtové rozhodnutie',
          body: [
            'Konštrukcia v prenájomnej triede stojí viac vopred a šetrí peniaze počas dvoch až troch sezón. Pýtajte sa na zosilnenie bočníc, hrúbku PVC a záruku, ktorú továreň pri objednávkach flotíl poskytuje.',
            'Naplánujte aj skladovanie a nafúknutie: kompresory, stojany a rutiny balenia určujú, koľko každodennej práce program vyžaduje. Dodávatelia zameraní na flotily to zahrnú do balíka.',
          ],
        },
        {
          title: 'Naplánujte program, nielen objednávku',
          body: [
            'Najlepšie objednávky vybavenia sú súčasťou plánu programu: zaškolenie inštruktorov, rutiny údržby a cyklus výmeny opotrebovaných dosiek. Organizácie, ktoré plánujú program, obnovujú vybavenie podľa harmonogramu; tie, ktoré neplánujú, kupujú núdzové náhrady za plnú cenu.',
          ],
        },
      ],
    },
  ],
  bg: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Как се разработват персонализирани SUP дъски',
      metaTitle: 'Как се разработват персонализирани SUP дъски | iSupfactory',
      metaDescription:
        'Как персонализираният SUP преминава от идея до завода: спецификация, дизайн, прототипиране, образци и производство — обяснени стъпка по стъпка.',
      kicker: 'Знания',
      h1: 'Как се разработват персонализирани SUP дъски',
      intro:
        'Преди персонализирана дъска за гребане да пристигне при вашите клиенти, тя преминава по определен път на разработка. Познаването на всеки етап ви помага да опишете правилно изискванията си към завода, да зададете реалистични срокове и да избегнете типичните грешки, които допускат купувачите при първа поръчка.',
      sections: [
        {
          title: 'Стъпка 1: Определете изискването',
          body: [
            'Всеки проект за разработка започва от случая на употреба: кой кара дъската, къде и колко често. Дъската за флот под наем се различава от дъската за стартиране на марка или от училищната дъска — стабилността, издръжливостта и целевите разходи се изместват според отговора.',
            'Запишете количество, целева цена и задължителни функции, преди да се свържете със завод. Ясните изисквания водят до по-добри първи оферти и по-кратка последваща кореспонденция.',
          ],
        },
        {
          title: 'Стъпка 2: Фиксирайте спецификацията',
          body: [
            'Спецификацията превръща изискването в измерими стойности: дължина, ширина, дебелина, обем, материали (плътност на drop-stitch, тегло на тъканта), конфигурация на перките, ограничение за тегло и опаковка.',
            'Това е документът, срещу който двете страни изготвят офертите си. Промените в по-късните етапи са по-бавни и по-скъпи — замразената спецификация е най-евтиното, което можете да контролирате.',
          ],
        },
        {
          title: 'Стъпка 3: Дизайн и графики',
          body: [
            'С фиксирана спецификация започва дизайнерската работа: корекции на формата, цветови комбинации, разположение на логото, графики на палубната подложка и съчетаване на аксесоарите (leash, гребло, перка, торба).',
            'Производителите могат да изготвят дигитални макети, така че да одобрите вида преди изработването на какъвто и да е физически образец — по-евтино и по-бързо от промени по реалния продукт.',
          ],
        },
        {
          title: 'Стъпка 4: Прототип и образец',
          body: [
            'Образецът е първото физическо доказателство. За надуваемите дъски това означава ръчно изработена дъска или дъска от пилотна серия, на която можете да карате и да я изпитате срещу спецификацията.',
            'Изпитайте образеца така, както ще го използва вашият краен потребител: стабилност, твърдост, задържане на посоката, тегло и как се държат графиките. Един задълбочен кръг с образци обикновено разкрива повечето проблеми преди производството.',
          ],
        },
        {
          title: 'Стъпка 5: Производство и доставка',
          body: [
            'След одобряване на образца производството се изпълнява на партиди с контролни точки за QC. Инспекция в завода преди изпращането — снимки, видеа или инспекция от трета страна — пази партидата, която получавате.',
            'Добрият график на проекта се изчислява обратно от датата на старта, а не напред от поръчката.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Конструкцията на надуваемите SUP обяснена',
      metaTitle: 'Конструкция на надуваем SUP: материали и слоеве | iSupfactory',
      metaDescription:
        'От какво е направен надуваемият SUP — PVC слоеве, drop-stitch тъкан, ръбове и показатели за качество — за да зададете по-добри дъски за вашия проект.',
      kicker: 'Знания',
      h1: 'Конструкцията на надуваемите SUP обяснена',
      intro:
        'Повечето днешни проекти за персонализирани SUP са с надуваеми дъски. Те са по-леки, по-лесни за съхранение и изпращане и по-прощаващи към начинаещите. Това ръководство обяснява конструкцията, за да можете уверено да задавате изисквания за качество.',
      sections: [
        {
          title: 'Ядрото: drop-stitch тъкан',
          body: [
            'Надуваемата дъска е изградена около drop-stitch тъкан: хиляди полиестерни нишки свързват горния и долния PVC слой. При надуване тези нишки поддържат дъската на фиксирана дебелина — именно това придава на iSUP формата и твърдостта.',
            'По-високата плътност на нишките (бодове на квадратен инч) означава по-твърда и по-стабилна дъска при едно и също налягане. Бюджетните дъски използват по-ниска плътност, премиум дъските — по-висока.',
          ],
        },
        {
          title: 'PVC слоеве и ръбове',
          body: [
            'Тъканта е поставена между PVC слоеве, които я предпазват от износване, UV лъчи и удари. По-тежкият PVC (повече mils или mm) устоява по-добре на пробиване, но добавя тегло.',
            'Ръбовете — краищата на дъската — поемат най-много удари при ежедневна употреба. Двойно- или тройнослойната конструкция на ръбовете е силен показател за издръжливост и пригодност за отдаване под наем.',
          ],
        },
        {
          title: 'Какво добавя тегло и какво — якост',
          body: [
            'Теглото е компромис: по-дебелият PVC увеличава издръжливостта и теглото; по-леките конструкции подхождат на гребци, които пренасят дъските си на далечни разстояния. Това е един от най-ясните начини, по които персонализираната спецификация се настройва според реалността на купувача.',
            'Показатели за качество, за които да питате: номинално налягане при надуване, изпълнение на шевовете, тип на клапана и плътност на drop-stitch. Реномираните заводи публикуват тези числа.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Как организациите избират SUP оборудване',
      metaTitle: 'Как курорти, клубове и училища избират SUP оборудване',
      metaDescription:
        'Как курорти, клубове и училища избират SUP оборудване: размер на флота, типове дъски, издръжливост, съхранение и бюджетиране за дълготрайна програма.',
      kicker: 'Знания',
      h1: 'Как организациите избират SUP оборудване',
      intro:
        'Курорти, клубове и училища купуват различно от потребителските марки: оборудването трябва да издържи на ежедневна употреба, да обслужва различни нива на умения и да се впише в бюджета на програмата. Тази рамка обхваща решенията, които имат значение.',
      sections: [
        {
          title: 'Определете размера на флота според употребата',
          body: [
            'Пребройте колко гребци ще бъдат едновременно на водата, а не колко гости имате. Курорт, който дава дъските на ротация, се нуждае от по-малко дъски от училище с едновременни занятия — и от повече резервни.',
            'Добро правило: една дъска на едновременен гребец, плюс 10–15% резервен капацитет за поддръжка и растеж.',
          ],
        },
        {
          title: 'Съчетайте типовете дъски с нивата на умения',
          body: [
            'Начинаещите се възползват от по-широки и по-обемни дъски, които се усещат стабилни; опитните гребци предпочитат по-тесни дъски, които се гребат по-бързо. Смесен флот — предимно подходящ за начинаещи с няколко високопроизводителни дъски — отговаря на повечето програми.',
            'Многоместните дъски заслужават своето място в училищата и груповите занимания: позволяват на инструкторите да преподават и могат да заменят няколко единични дъски в ротацията на занятията.',
          ],
        },
        {
          title: 'Издръжливостта е решение за бюджета',
          body: [
            'Конструкцията от клас за отдаване под наем струва повече в началото и спестява средства през две до три сезона. Питайте за подсилването на ръбовете, дебелината на PVC и гаранцията, която заводът предоставя за поръчки за флотилии.',
            'Планирайте и съхранението, и надуването: компресорите, стелажите и рутините за опаковане определят колко ежедневен труд изисква програмата. Доставчиците, ориентирани към флотилии, включват това в пакета.',
          ],
        },
        {
          title: 'Планирайте програма, а не само поръчка',
          body: [
            'Най-добрите поръчки за оборудване са част от план за програмата: обучение на инструкторите, рутини за поддръжка и цикъл на подмяна на износените дъски. Организациите, които планират програмата, подновяват оборудването по график; тези, които не планират, купуват спешни замени на пълна цена.',
          ],
        },
      ],
    },
  ],
  sl: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Kako nastajajo SUP deske po meri',
      metaTitle: 'Kako nastajajo SUP deske po meri | iSupfactory',
      metaDescription:
        'Kako SUP deska po meri potuje od ideje do tovarne: specifikacija, dizajn, prototipiranje, vzorčenje in proizvodnja — razloženo korak za korakom.',
      kicker: 'Znanje',
      h1: 'Kako nastajajo SUP deske po meri',
      intro:
        'Preden deska po meri prispe do vaših strank, prepotuje določeno pot razvoja. Poznavanje vsake faze vam pomaga pravilno predstaviti zahteve tovarni, postaviti realne roke in se izogniti klasičnim napakam kupcev ob prvem naročilu.',
      sections: [
        {
          title: '1. korak: Določite zahtevo',
          body: [
            'Vsak razvojni projekt se začne s primerom uporabe: kdo vozi desko, kje in kako pogosto. Deska za najemno floto se razlikuje od deske za lansiranje nove znamke ali šolske deske — stabilnost, obstojnost in cenovni cilji se premaknejo glede na odgovor.',
            'Zapišite količino, ciljno ceno in obvezne funkcije, preden stopite v stik s tovarno. Jasne zahteve prinesejo boljše prve ponudbe in manj kasnejšega dopisovanja.',
          ],
        },
        {
          title: '2. korak: Določite specifikacijo',
          body: [
            'Specifikacija pretvori zahtevo v merljive vrednosti: dolžina, širina, debelina, prostornina, materiali (gostota drop-stitch, teža tkanine), postavitev plavuti, nosilnost in embalaža.',
            'To je dokument, na podlagi katerega obe strani pripravljata ponudbe. Spremembe v kasnejših fazah so počasnejše in dražje — zamrznjena specifikacija je najcenejše, kar lahko nadzorujete.',
          ],
        },
        {
          title: '3. korak: Dizajn in grafika',
          body: [
            'S fiksno specifikacijo se začne oblikovalno delo: prilagoditve oblike, barvne sheme, postavitev logotipa, grafika palubne blazinice in usklajevanje dodatkov (leash, veslo, plavut, torba).',
            'Proizvajalci lahko izdelajo digitalne makete, tako da videz odobrite še pred izdelavo kakršnega koli fizičnega vzorca — ceneje in hitreje kot ponavljanje na fizičnem izdelku.',
          ],
        },
        {
          title: '4. korak: Prototip in vzorec',
          body: [
            'Vzorec je prvi fizični dokaz. Za napihljive deske to pomeni ročno izdelano desko ali desko iz poskusne serije, ki jo lahko vozite in preizkusite glede na specifikacijo.',
            'Vzorec preizkusite tako, kot ga bo vaš končni uporabnik: stabilnost, togost, držanje smeri, težo in kako se obnese grafika. En temeljit krog z vzorci običajno razkrije večino težav pred proizvodnjo.',
          ],
        },
        {
          title: '5. korak: Proizvodnja in dostava',
          body: [
            'Po odobritvi vzorca se proizvodnja izvaja v serijah s kontrolnimi točkami QC. Inšpekcija v tovarni pred odpošiljanjem — fotografije, videoposnetki ali inšpekcija tretje osebe — varuje serijo, ki jo prejmete.',
            'Dober projektni urnik se računa nazaj od datuma lansiranja, ne naprej od naročila.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Konstrukcija napihljivih SUP razložena',
      metaTitle: 'Konstrukcija napihljive SUP: materiali in plasti | iSupfactory',
      metaDescription:
        'Iz česar je narejen napihljivi SUP — plasti PVC, drop-stitch tkanina, robovi in kazalniki kakovosti — da lahko za svoj projekt zahtevate boljše deske.',
      kicker: 'Znanje',
      h1: 'Konstrukcija napihljivih SUP razložena',
      intro:
        'Večina današnjih projektov SUP desk po meri temelji na napihljivih deskah. Lažje so, lažje jih je shraniti in poslati ter so bolj odpuščajoče do začetnikov. Ta vodnik razlaga konstrukcijo, da lahko samozavestno zahtevate kakovostne specifikacije.',
      sections: [
        {
          title: 'Jedro: drop-stitch tkanina',
          body: [
            'Napihljiva deska je zgrajena okoli drop-stitch tkanine: tisoče poliesternih nitic povezuje zgornjo in spodnjo plast PVC. Ob napihovanju te nitice držijo desko na fiksni debelini — prav to daje iSUP obliko in togost.',
            'Višja gostota nitic (število šivov na kvadratni palec) pomeni tršo in bolj stabilno desko pri enakem tlaku. Cenovno ugodnejše deske uporabljajo nižjo gostoto, premium deske višjo.',
          ],
        },
        {
          title: 'Plasti PVC in robovi',
          body: [
            'Tkanina je položena med plasti PVC, ki jo ščitijo pred obrabo, UV žarki in udarci. Težji PVC (več mil ali mm) bolje prenese preboje, a doda težo.',
            'Robovi — robovi deske — sprejmejo največ udarcev pri vsakodnevni uporabi. Dvojna ali trojna konstrukcija robov je močan kazalnik obstojnosti in primernosti za najem.',
          ],
        },
        {
          title: 'Kaj doda težo in kaj trdnost',
          body: [
            'Teža je kompromis: debelejši PVC poveča obstojnost in težo; lažje konstrukcije ustrezajo veslačem, ki svoje deske nosijo na dolge razdalje. To je eden najjasnejših načinov, kako specifikacija po meri sledi realnosti kupca.',
            'Kazalniki kakovosti, po katerih se splača vprašati: nominalni tlak napihovanja, izvedba šivov, tip ventila in gostota drop-stitch. Ugledne tovarne te številke objavljajo.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kako organizacije izbirajo SUP opremo',
      metaTitle: 'Kako resorti, klubi in šole izbirajo SUP opremo',
      metaDescription:
        'Kako resorti, klubi in šole izbirajo SUP opremo: velikost flote, tipi desk, obstojnost, shranjevanje in načrtovanje proračuna za dolgoročen program.',
      kicker: 'Znanje',
      h1: 'Kako organizacije izbirajo SUP opremo',
      intro:
        'Resorti, klubi in šole nakupujejo drugače kot potrošniške znamke: oprema mora zdržati vsakodnevno uporabo, omogočati različne ravni znanja in se prilegati proračunu programa. Ta okvir pokriva odločitve, ki se res štejejo.',
      sections: [
        {
          title: 'Določite velikost flote glede na uporabo',
          body: [
            'Preštejte, koliko veslačev bo hkrati na vodi, ne koliko gostov imate. Resort, ki deske izposoja v rotaciji, potrebuje manj desk kot šola z istočasnimi urami — in več nadomestnih.',
            'Dobro pravilo: ena deska na vsakega istočasnega veslača, plus 10–15% rezervne kapacitete za vzdrževanje in rast.',
          ],
        },
        {
          title: 'Uskladite tipe desk z ravnmi znanja',
          body: [
            'Začetnikom ustrezajo širše in prostornnejše deske, ki se zdijo bolj stabilne; izkušeni veslači imajo raje ožje deske, ki se hitreje veslajo. Mešana flota — večinoma prijazna začetnikom z nekaj zmogljivostnimi deskami — ustreza večini programov.',
            'Večosedne deske si zaslužijo svoje mesto v šolah in skupinskih doživetjih: inštruktorjem omogočajo poučevanje in lahko v rotaciji ur nadomestijo več posameznih desk.',
          ],
        },
        {
          title: 'Obstojnost je proračunska odločitev',
          body: [
            'Konstrukcija v najemnem razredu stane več vnaprej in prihrani sredstva v dveh do treh sezonah. Vprašajte za ojačitev robov, debelino PVC in garancijo, ki jo tovarna nudi za naročila flot.',
            'Načrtujte tudi shranjevanje in napihovanje: kompresorji, stojala in rutine pakiranja določajo, koliko vsakodnevnega dela program zahteva. Dobavitelji, osredotočeni na flote, to vključijo v paket.',
          ],
        },
        {
          title: 'Načrtujte program, ne le naročilo',
          body: [
            'Najboljša naročila opreme so del načrta programa: usposabljanje inštruktorjev, rutine vzdrževanja in cikel zamenjave obrabljenih desk. Organizacije, ki načrtujejo program, obnavljajo opremo po urniku; tiste, ki ne načrtujejo, kupujejo nujne nadomestke po polni ceni.',
          ],
        },
      ],
    },
  ],
  sr: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Како настају SUP даске по мери',
      metaTitle: 'Како настају SUP даске по мери | iSupfactory',
      metaDescription:
        'Како SUP даска по мери путује од идеје до фабрике: спецификација, дизајн, прототиповање, узорковање и производња — објашњено корак по корак.',
      kicker: 'Знање',
      h1: 'Како настају SUP даске по мери',
      intro:
        'Пре него што даска по мери стигне до ваших клијената, она прође дефинисан развојни пут. Познавање сваке фазе помаже вам да фабрици пренесете тачне захтеве, поставите реалне рокове и избегнете класичне грешке купаца при првој поруџбини.',
      sections: [
        {
          title: '1. корак: Дефинишите захтев',
          body: [
            'Сваки развојни пројекат почиње случајем употребе: ко вози даску, где и колико често. Даска за флоту за изнајмљивање разликује се од даске за лансирање бренда или школске даске — стабилност, издржљивост и ценовни циљеви се померају у зависности од одговора.',
            'Запишите количину, циљну цену и обавезне функције пре него што контактирате фабрику. Јасни захтеви доносе боље прве понуде и краћу преписку.',
          ],
        },
        {
          title: '2. корак: Утврдите спецификацију',
          body: [
            'Спецификација претвара захтев у мерљиве вредности: дужина, ширина, дебљина, запремина, материјали (густина drop-stitch, тежина тканине), поставка пераја, носивост и паковање.',
            'Ово је документ на основу којег обе стране припремају понуде. Измене у каснијим фазама су спорије и скупље — замрзнута спецификација је најјефтинија ствар коју можете контролисати.',
          ],
        },
        {
          title: '3. корак: Дизајн и графика',
          body: [
            'Са фиксном спецификацијом почиње дизајнерски рад: прилагођавања облика, боје, постављање логотипа, графика подлоге палубе и усаглашавање опреме (leash, весло, пераја, торба).',
            'Произвођачи могу да израде дигиталне макете тако да изглед одобрите пре израде било ког физичког узорка — јефтиније и брже него понављање на физичком производу.',
          ],
        },
        {
          title: '4. корак: Прототип и узорак',
          body: [
            'Узорак је први физички доказ. За надуване даске то значи ручно израђена даска или даска из пробне серије коју можете возити и тестирати према спецификацији.',
            'Тестирајте узорак онако како ће га ваш крајњи корисник: стабилност, крутост, држање правца, тежина и како графика издржава. Један темељит круг узорака обично открива већину проблема пре производње.',
          ],
        },
        {
          title: '5. корак: Производња и испорука',
          body: [
            'После одобрења узорка производња се одвија у серијама са QC контролним тачкама. Инспекција у фабрици пре отпреме — фотографије, видео снимци или инспекција треће стране — штити серију коју примате.',
            'Добар пројектни распоред рачуна се уназад од датума лансирања, а не унапред од поруџбине.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Конструкција надуваних SUP објашњена',
      metaTitle: 'Конструкција надуваног SUP: материјали и слојеви | iSupfactory',
      metaDescription:
        'Од чега је направљен надувани SUP — слојеви PVC, drop-stitch тканина, ивице и показатељи квалитета — да бисте за свој пројекат тражили боље даске.',
      kicker: 'Знање',
      h1: 'Конструкција надуваних SUP објашњена',
      intro:
        'Већина данашњих пројеката SUP дасака по мери заснива се на надуваним даскама. Лакше су, лакше се чувају и шаљу и праштају грешке почетницима. Овај водич објашњава конструкцију да бисте са самопоуздањем тражили квалитетне спецификације.',
      sections: [
        {
          title: 'Језгро: drop-stitch тканина',
          body: [
            'Надувана даска је изграђена око drop-stitch тканине: хиљаде полиестерских нити повезује горњи и доњи слој PVC. При надувавању те нити држе даску на фиксној дебљини — управо то даје iSUP облик и крутост.',
            'Већа густина нити (шавова по квадратном инчу) значи чвршћу и стабилнију даску при истом притиску. Јефтиније даске користе мању густину, premium даске већу.',
          ],
        },
        {
          title: 'Слојеви PVC и ивице',
          body: [
            'Тканина је положена између слојева PVC, који је штите од хабања, UV зрака и удараца. Тежи PVC (више mils или mm) боље одолева пробијању, али додаје тежину.',
            'Ивице — обод даске — примају највише удараца у свакодневној употреби. Двострука или трострука конструкција ивица јак је показатељ издржљивости и погодности за изнајмљивање.',
          ],
        },
        {
          title: 'Шта додаје тежину, а шта чврстоћу',
          body: [
            'Тежина је компромис: дебљи PVC повећава издржљивост и тежину; лакше конструкције одговарају веслачима који своје даске носе на далеко. Ово је један од најјаснијих начина на који прилагођена спецификација прати стварност купца.',
            'Показатељи квалитета за које се исплати питати: номинални притисак надувавања, израда шавова, тип вентила и густина drop-stitch. Угледне фабрике објављују те бројке.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Како организације бирају SUP опрему',
      metaTitle: 'Како одмаралишта, клубови и школе бирају SUP опрему',
      metaDescription:
        'Како одмаралишта, клубови и школе бирају SUP опрему: величина флоте, врсте дасака, издржљивост, чување и планирање буџета за дугорочни програм.',
      kicker: 'Знање',
      h1: 'Како организације бирају SUP опрему',
      intro:
        'Одмаралишта, клубови и школе купују другачије од потрошачких брендова: опрема мора издржати свакодневну употребу, опслуживати различите нивое вештина и уклопити се у буџет програма. Овај оквир обухвата одлуке које су заиста важне.',
      sections: [
        {
          title: 'Одредите величину флоте према употреби',
          body: [
            'Пребројте колико ће веслача у исто време бити на води, а не колико гостију имате. Одмаралиште које даске изнајмљује у ротацији треба мање дасака од школе са истовременим часовима — а више резервних.',
            'Добро правило: једна даска по истовременом веслачу, плус 10–15% резервног капацитета за одржавање и раст.',
          ],
        },
        {
          title: 'Ускладите врсте дасака са нивоима вештина',
          body: [
            'Почетницима одговарају ширије и пространије даске које делују стабилно; искусни веслачи преферирају уже даске које се брже веслају. Мешовита флота — углавном прилагођена почетницима са неколико перформансних дасака — одговара већини програма.',
            'Даске за више особа заслужују своје место у школама и групним искуствима: омогућавају инструкторима да предају и могу заменити неколико појединачних дасака у ротацији часова.',
          ],
        },
        {
          title: 'Издржљивост је буџетска одлука',
          body: [
            'Конструкција у класи за изнајмљивање кошта више унапред и штеди новац током две до три сезоне. Питајте за ојачање ивица, дебљину PVC и гаранцију коју фабрика пружа за поруџбине флота.',
            'Испланирајте и чување и надувавање: компресори, сталци и рутине паковања одређују колико свакодневног посла програм захтева. Добављачи прилагођени флотама укључују то у пакет.',
          ],
        },
        {
          title: 'Испланирајте програм, а не само поруџбину',
          body: [
            'Најбоље поруџбине опреме су део плана програма: обука инструктора, рутине одржавања и циклус замене истрошених дасака. Организације које испланирају програм обнављају опрему по распореду; оне које то не ураде купују хитне замене по пуној цени.',
          ],
        },
      ],
    },
  ],
  he: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'כיצד מפותחים לוחות SUP מותאמים אישית',
      metaTitle: 'כיצד מפותחים לוחות SUP מותאמים אישית | iSupfactory',
      metaDescription:
        'כיצד לוח SUP מותאם אישית עובר מרעיון למפעל: מפרט, עיצוב, אב-טיפוס, דגימות וייצור — מוסבר שלב אחר שלב.',
      kicker: 'מרכז הידע',
      h1: 'כיצד מפותחים לוחות SUP מותאמים אישית',
      intro:
        'לפני שלוח SUP מותאם אישית נשלח אל הלקוחות שלכם, הוא עובר מסלול פיתוח מוגדר. הכרת כל שלב מסייעת לכם לתדרך את המפעל נכון, לקבוע לוחות זמנים ריאליים ולהימנע מהטעויות הקלאסיות של רוכשים בפעם הראשונה.',
      sections: [
        {
          title: 'שלב 1: הגדירו את הדרישה',
          body: [
            'כל פרויקט פיתוח מתחיל במקרה השימוש: מי רוכב על הלוח, היכן ובאיזו תדירות. לוח לצי השכרה שונה מלוח להשקת מותג או מלוח לבית ספר — יציבות, עמידות ויעדי עלות משתנים כולם בהתאם לתשובה.',
            'רשמו מראש את הכמות, מחיר היעד והתכונות החובה לפני יצירת קשר עם מפעל. דרישות ברורות מניבות הצעות מחיר ראשונות טובות יותר ופחות התכתבות הלוך ושוב.',
          ],
        },
        {
          title: 'שלב 2: קבעו את המפרט',
          body: [
            'המפרט הופך את הדרישה לערכים מדידים: אורך, רוחב, עובי, נפח, חומרים (צפיפות drop-stitch, משקל הבד), תצורת סנפירים, מגבלת משקל ואריזה.',
            'זהו המסמך ששני הצדדים מתמחרים לפיו. שינויים בשלבים מאוחרים יותר של התהליך איטיים ויקרים יותר — מפרט קפוא הוא הדבר הזול ביותר שבשליטתכם.',
          ],
        },
        {
          title: 'שלב 3: עיצוב וגרפיקה',
          body: [
            'עם קביעת המפרט מתחילה עבודת העיצוב: התאמות צורה, סכמות צבעים, מיקום הלוגו, גרפיקת משטח הדריכה ותיאום אביזרים (leash, משוט, סנפיר, תיק).',
            'יצרנים יכולים להפיק הדמיות דיגיטליות כדי שתאשרו את המראה לפני ייצור כל דגימה פיזית — זול ומהיר יותר מאיטרציות על מוצר פיזי.',
          ],
        },
        {
          title: 'שלב 4: אב-טיפוס ודגימה',
          body: [
            'הדגימה היא ההוכחה הפיזית הראשונה. עבור לוחות מתנפחים מדובר בלוח שנבנה בעבודת יד או בלוח מסדרת פיילוט, שאתם יכולים לרכוב עליו ולבחון אותו מול המפרט.',
            'בדקו את הדגימה כפי שהמשתמש הקצה שלכם יעשה: יציבות, נוקשות, שמירה על כיוון, משקל ועמידות הגרפיקה. סבב דגימות אחד ויסודי בדרך כלל מאתר את רוב הבעיות לפני הייצור.',
          ],
        },
        {
          title: 'שלב 5: ייצור ואספקה',
          body: [
            'לאחר אישור הדגימה, הייצור מתבצע באצוות עם נקודות ביקורת QC. פיקוח במפעל לפני המשלוח — תמונות, סרטונים או בדיקת צד שלישי — מגן על האצווה שאתם מקבלים.',
            'לוח זמנים פרויקט טוב נסגר לאחור מתאריך ההשקה שלכם, ולא קדימה מההזמנה.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'מבנה לוח SUP מתנפח מוסבר',
      metaTitle: 'מבנה לוח SUP מתנפח: חומרים ושכבות | iSupfactory',
      metaDescription:
        'ממה עשוי לוח SUP מתנפח — שכבות PVC, בד drop-stitch, הדפנות ומדדי איכות — כדי לדרוש לוחות טובים יותר לפרויקט שלכם.',
      kicker: 'מרכז הידע',
      h1: 'מבנה לוח SUP מתנפח מוסבר',
      intro:
        'רוב פרויקטי ה-SUP המותאמים אישית כיום הם לוחות מתנפחים. הם קלים יותר, קלים יותר לאחסון ולמשלוח, וסלחניים יותר למתחילים. מדריך זה מסביר את המבנה כדי שתוכלו לדרוש איכות בביטחון.',
      sections: [
        {
          title: 'הליבה: בד drop-stitch',
          body: [
            'לוח מתנפח בנוי סביב בד drop-stitch: אלפי חוטי פוליאסטר המחברים בין שכבת ה-PVC העליונה לתחתונה. בניפוח, החוטים האלה שומרים על עובי קבוע של הלוח — זה מה שנותן ל-iSUP את צורתו ונוקשותו.',
            'צפיפות חוטים גבוהה יותר (תפרים לאינץ׳ רבוע) משמעה לוח קשיח ויציב יותר באותו לחץ. לוחות זולים משתמשים בצפיפויות נמוכות; לוחות premium בצפיפויות גבוהות.',
          ],
        },
        {
          title: 'שכבות PVC והדפנות',
          body: [
            'הבד מוסנדח בין שכבות PVC, המגנות עליו מפני שחיקה, UV ומכות. PVC כבד יותר (יותר mils או mm) עמיד יותר לניקוב אך מוסיף משקל.',
            'ההדפנות — שפות הלוח — סופגות את מרב המכות בשימוש יומיומי. בניית הדפנות דו-שכבתית או תלת-שכבתית היא מדד חזק לעמידות ולהתאמה להשכרה.',
          ],
        },
        {
          title: 'מה מוסיף משקל ומה מוסיף חוזק',
          body: [
            'המשקל הוא פשרה: PVC עבה יותר מוסיף עמידות ומשקל; שכבות קלות יותר מתאימות לרוכבים שנושאים את לוחותיהם למרחקים ארוכים. זו אחת הדרכים הברורות ביותר שבהן מפרט מותאם אישית מכוונן למציאות של הקונה.',
            'מדדי איכות שכדאי לבקש: דירוג לחץ ניפוח, אופן בניית התפרים, סוג השסתום וצפיפות ה-drop-stitch. מפעלים מהימנים מפרסמים את המספרים האלה.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'כיצד ארגונים בוחרים ציוד SUP',
      metaTitle: 'כיצד אתרי נופש, מועדונים ובתי ספר בוחרים ציוד SUP',
      metaDescription:
        'כיצד אתרי נופש, מועדונים ובתי ספר בוחרים ציוד SUP: מידות צי, סוגי לוחות, עמידות, אחסון ותקצוב לתוכנית לטווח ארוך.',
      kicker: 'מרכז הידע',
      h1: 'כיצד ארגונים בוחרים ציוד SUP',
      intro:
        'אתרי נופש, מועדונים ובתי ספר קונים בצורה שונה ממותגי צריכה: הציוד חייב לשרוד שימוש יומיומי, לשרת רמות מיומנות מעורבות ולהשתלב בתקציב תוכנית. מסגרת זו עוסקת בהחלטות שחשובות באמת.',
      sections: [
        {
          title: 'מדדו את גודל הצי לפי השימוש',
          body: [
            'ספרו כמה רוכבים יהיו על המים בו-זמנית, לא כמה אורחים יש לכם. אתר נופש שמשכיר לוחות ברוטציה צריך פחות לוחות מבית ספר שמפעיל שיעורים בו-זמנית — ויותר לוחות חלופיים.',
            'כלל אצבע טוב: לוח אחד לכל רוכב בו-זמנית, ועוד 10–15% כושר עודף לתחזוקה ולצמיחה.',
          ],
        },
        {
          title: 'התאימו את סוגי הלוחות לרמות המיומנות',
          body: [
            'מתחילים נהנים מלוחות רחבים ונפחניים יותר שמרגישים יציבים; רוכבים מנוסים מעדיפים לוחות צרים יותר שמתקדמים מהר יותר בחתירה. צי מעורב — ברובו ידידותי למתחילים עם כמה לוחות ביצועים — משרת את רוב התוכניות.',
            'לוחות למספר רוכבים ראויים למקומם בבתי ספר ובחוויות קבוצתיות: הם מאפשרים למדריכים ללמד ויכולים להחליף כמה לוחות בודדים ברוטציית השיעורים.',
          ],
        },
        {
          title: 'עמידות היא החלטה תקציבית',
          body: [
            'בנייה בדרגת השכרה עולה יותר מראש וחוסכת כסף לאורך שתיים עד שלוש עונות. שאלו על חיזוק הדפנות, עובי ה-PVC והאחריות שהמפעל מספק על הזמנות צי.',
            'תכננו גם אחסון וניפוח: מדחסים, מתקני אחסון ושגרות אריזה קובעים כמה עבודה יומיומית התוכנית דורשת. ספקים המותאמים לציים כוללים את אלה בחבילה.',
          ],
        },
        {
          title: 'תכננו את התוכנית, לא רק את ההזמנה',
          body: [
            'הזמנות הציוד הטובות ביותר הן חלק מתוכנית פעולה: הכשרת מדריכים, שגרות תחזוקה ומחזור החלפה ללוחות בלויים. ארגונים שמתכננים את התוכנית מחדשים ציוד לפי לוח זמנים; אלה שלא — קונים תחליפי חירום במחיר מלא.',
          ],
        },
      ],
    },
  ],
  ms: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Bagaimana Papan SUP Tersuai Dibangunkan',
      metaTitle: 'Bagaimana Papan SUP Tersuai Dibangunkan | iSupfactory',
      metaDescription:
        'Bagaimana papan SUP tersuai bergerak daripada idea ke kilang: spesifikasi, reka bentuk, prototaip, pensampelan dan pengeluaran — dijelaskan langkah demi langkah.',
      kicker: 'Pusat Pengetahuan',
      h1: 'Bagaimana Papan SUP Tersuai Dibangunkan',
      intro:
        'Sebelum papan dayung tersuai dihantar kepada pelanggan anda, ia melalui laluan pembangunan yang ditetapkan. Mengetahui setiap peringkat membantu anda memberi taklimat kepada kilang dengan betul, menetapkan garis masa yang realistik dan mengelakkan kesilapan klasik yang kerap dilakukan pembeli kali pertama.',
      sections: [
        {
          title: 'Langkah 1: Tetapkan Keperluan',
          body: [
            'Setiap projek pembangunan bermula dengan kes penggunaan: siapa menunggang papan itu, di mana dan berapa kerap. Papan untuk armada sewaan berbeza daripada papan pelancaran jenama atau papan sekolah — kestabilan, ketahanan dan sasaran kos semuanya berubah mengikut jawapannya.',
            'Tuliskan kuantiti, harga sasaran dan ciri wajib sebelum menghubungi kilang. Keperluan yang jelas menghasilkan sebut harga pertama yang lebih baik serta komunikasi berbalas-balas yang lebih singkat.',
          ],
        },
        {
          title: 'Langkah 2: Tetapkan Spesifikasi',
          body: [
            'Spesifikasi menukar keperluan kepada nilai yang boleh diukur: panjang, lebar, ketebalan, volum, material (ketumpatan drop-stitch, berat fabrik), konfigurasi sirip, had berat dan pembungkusan.',
            'Inilah dokumen yang menjadi asas sebut harga kedua-dua pihak. Perubahan pada peringkat kemudian proses lebih lambat dan lebih mahal — spesifikasi yang dibekukan ialah perkara paling murah yang boleh anda kawal.',
          ],
        },
        {
          title: 'Langkah 3: Reka Bentuk dan Grafik',
          body: [
            'Setelah spesifikasi ditetapkan, kerja reka bentuk bermula: penyesuaian bentuk, skema warna, penempatan logo, grafik pad dek dan padanan aksesori (tali pengikat, dayung, sirip, beg).',
            'Pengeluar boleh menghasilkan mockup digital supaya anda meluluskan penampilannya sebelum sebarang sampel fizikal dibuat — lebih murah dan lebih cepat daripada membuat lelaran pada produk fizikal.',
          ],
        },
        {
          title: 'Langkah 4: Prototaip dan Sampel',
          body: [
            'Sampel ialah bukti fizikal pertama. Bagi papan tiup, ini bermaksud papan yang dibina secara manual atau papan daripada kumpulan pilot yang boleh anda tunggangi dan uji terhadap spesifikasi.',
            'Uji sampel seperti pengguna akhir anda akan melakukannya: kestabilan, kekakuan, penjejakan, berat dan ketahanan grafik. Satu pusingan pensampelan yang teliti lazimnya mengesan kebanyakan masalah sebelum pengeluaran.',
          ],
        },
        {
          title: 'Langkah 5: Pengeluaran dan Penghantaran',
          body: [
            'Selepas sampel diluluskan, pengeluaran dijalankan secara kelompok dengan titik semakan QC. Pemeriksaan kilang sebelum penghantaran — foto, video atau pemeriksaan pihak ketiga — melindungi kelompok yang anda terima.',
            'Jadual projek yang baik dikira ke belakang daripada tarikh pelancaran anda, bukan ke hadapan daripada pesanan.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Pembinaan Papan SUP Tiup Dijelaskan',
      metaTitle: 'Pembinaan SUP Tiup: Material & Lapisan | iSupfactory',
      metaDescription:
        'Daripada apa papan SUP tiup dibuat — lapisan PVC, fabrik drop-stitch, rel dan penunjuk kualiti — untuk menetapkan spesifikasi papan yang lebih baik bagi projek anda.',
      kicker: 'Pusat Pengetahuan',
      h1: 'Pembinaan Papan SUP Tiup Dijelaskan',
      intro:
        'Kebanyakan projek SUP tersuai hari ini adalah papan tiup. Papan ini lebih ringan, lebih mudah disimpan dan dihantar, serta lebih memaafkan bagi pemula. Panduan ini menjelaskan pembinaannya supaya anda boleh menetapkan spesifikasi kualiti dengan yakin.',
      sections: [
        {
          title: 'Teras: Fabrik Drop-Stitch',
          body: [
            'Papan tiup dibina di sekeliling fabrik drop-stitch: beribu-ribu benang polyester yang menghubungkan lapisan PVC atas dan bawah. Apabila ditip, benang-benang ini mengekalkan ketebalan papan yang tetap — inilah yang memberikan iSUP bentuk dan kekakuannya.',
            'Ketumpatan benang yang lebih tinggi (jahitan setiap inci persegi) bermaksud papan yang lebih tegar dan stabil pada tekanan yang sama. Papan bajet menggunakan ketumpatan lebih rendah; papan premium menggunakan ketumpatan lebih tinggi.',
          ],
        },
        {
          title: 'Lapisan PVC dan Rel',
          body: [
            'Fabrik ini terletak di antara lapisan PVC, yang melindunginya daripada lelasan, UV dan hentaman. PVC yang lebih berat (lebih banyak mils atau mm) lebih tahan tusukan tetapi menambah berat.',
            'Rel — tepi papan — menyerap paling banyak hentaman dalam penggunaan harian. Pembinaan rel dua atau tiga lapisan ialah penunjuk kuat ketahanan dan kesesuaian untuk sewaan.',
          ],
        },
        {
          title: 'Apa yang Menambah Berat vs. Apa yang Menambah Kekuatan',
          body: [
            'Berat adalah satu pertukaran: PVC lebih tebal menambah ketahanan dan berat; susunan lapisan yang lebih ringan sesuai untuk penunggang yang membawa papan mereka jauh. Ini adalah antara cara paling jelas spesifikasi tersuai ditala kepada realiti pembeli.',
            'Penunjuk kualiti yang patut diminta: kadaran tekanan peniupan, pembinaan jahitan, jenis injap dan ketumpatan drop-stitch. Kilang yang bereputasi menerbitkan nombor-nombor ini.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Bagaimana Organisasi Memilih Peralatan SUP',
      metaTitle: 'Bagaimana Resort, Kelab dan Sekolah Memilih Peralatan SUP',
      metaDescription:
        'Bagaimana resort, kelab dan sekolah memilih peralatan SUP: pensaizan armada, jenis papan, ketahanan, penyimpanan dan perbelanjawan untuk program yang bertahan lama.',
      kicker: 'Pusat Pengetahuan',
      h1: 'Bagaimana Organisasi Memilih Peralatan SUP',
      intro:
        'Resort, kelab dan sekolah membeli dengan cara yang berbeza daripada jenama pengguna: peralatan mesti bertahan dalam penggunaan harian, melayan tahap kemahiran bercampur dan sesuai dengan belanjawan program. Rangka kerja ini meliputi keputusan yang benar-benar penting.',
      sections: [
        {
          title: 'Saizkan Armada Berdasarkan Penggunaan',
          body: [
            'Kira berapa ramai penunggang akan berada di atas air pada satu masa, bukan berapa ramai tetamu anda. Resort yang menyewa secara putaran memerlukan lebih sedikit papan berbanding sekolah yang mengendalikan kelas serentak — dan lebih banyak papan ganti.',
            'Panduan praktikal yang baik: satu papan bagi setiap penunggang serentak, tambah 10–15% kapasiti lebih untuk penyelenggaraan dan pertumbuhan.',
          ],
        },
        {
          title: 'Padankan Jenis Papan dengan Tahap Kemahiran',
          body: [
            'Pemula mendapat manfaat daripada papan yang lebih lebar dan bervolum yang terasa stabil; penunggang berpengalaman lebih menyukai papan lebih sempit yang boleh didayung lebih laju. Armada bercampur — kebanyakannya mesra pemula dengan beberapa papan prestasi — melayan kebanyakan program.',
            'Papan berbilang penumpang beroleh tempatnya di sekolah dan pengalaman berkumpulan: papan ini membolehkan instruktur mengajar dan boleh menggantikan beberapa papan tunggal dalam putaran kelas.',
          ],
        },
        {
          title: 'Ketahanan Adalah Keputusan Belanjawan',
          body: [
            'Pembinaan gred sewaan lebih mahal pada awalnya dan menjimatkan wang sepanjang dua hingga tiga musim. Tanyakan tentang pengukuhan rel, ketebalan PVC dan jaminan yang disediakan kilang untuk pesanan armada.',
            'Rancang juga penyimpanan dan peniupan: pemampat, rak dan rutin pembungkusan menentukan jumlah kerja harian program tersebut. Pembekal yang sesuai untuk armada memasukkan semua ini dalam pakej.',
          ],
        },
        {
          title: 'Rancang Programnya, Bukan Sekadar Pesanannya',
          body: [
            'Pesanan peralatan yang terbaik adalah sebahagian daripada pelan program: latihan instruktur, rutin penyelenggaraan dan kitaran penggantian untuk papan yang haus. Organisasi yang merancang programnya memperbaharui peralatan mengikut jadual; yang tidak, membeli penggantian kecemasan pada harga penuh.',
          ],
        },
      ],
    },
  ],
  lt: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Kaip kuriamos individualios SUP lentos',
      metaTitle: 'Kaip kuriamos individualios SUP lentos | iSupfactory',
      metaDescription:
        'Kaip individuali SUP keliauja nuo idėjos iki gamyklos: specifikacija, dizainas, prototipavimas, pavyzdžių kūrimas ir gamyba — paaiškinta žingsnis po žingsnio.',
      kicker: 'Žinių centras',
      h1: 'Kaip kuriamos individualios SUP lentos',
      intro:
        'Prieš individualiai irklo lentai iškeliaujant pas jūsų klientus, ji praeina nustatytą plėtros kelią. Žinodami kiekvieną etapą, galite teisingai pateikti užduotį gamyklai, nustatyti realius terminus ir išvengti klasikinių klaidų, kurias daro pirmąjį kartą perkantys pirkėjai.',
      sections: [
        {
          title: '1 žingsnis: apibrėžkite reikalavimą',
          body: [
            'Kiekvienas plėtros projektas prasideda nuo naudojimo atvejo: kas važiuoja lenta, kur ir kaip dažnai. Nuomos flotilės lenta skiriasi nuo prekės ženklo paleidimo lentos ar mokyklos lentos — stabilumo, patvarumo ir kainos tikslai keičiasi pagal atsakymą.',
            'Užrašykite kiekį, tikslinę kainą ir būtinas savybes prieš susisiekdami su gamykla. Aiškūs reikalavimai lemia geresnį pirmąjį kainos pasiūlymą ir trumpesnį susirašinėjimą.',
          ],
        },
        {
          title: '2 žingsnis: užfiksuokite specifikaciją',
          body: [
            'Specifikacija reikalavimą paverčia į išmatuojamas vertes: ilgis, plotis, storis, tūris, medžiagos (drop-stitch tankis, audinio svoris), peleko konfigūracija, svorio riba ir pakavimas.',
            'Tai dokumentas, pagal kurį abi pusės rengia kainos pasiūlymus. Pakitimai vėlesniuose proceso etapuose yra lėtesni ir brangesni — užfiksuota specifikacija yra pigiausia, ką galite kontroliuoti.',
          ],
        },
        {
          title: '3 žingsnis: dizainas ir grafika',
          body: [
            'Užfiksavus specifikaciją prasideda dizaino darbai: formos derinimas, spalvų schemos, logotipo išdėstymas, denio pagalvėlės grafika ir priedų derinimas (pavadėlis, irklas, pelekas, maišas).',
            'Gamintojai gali parengti skaitmeninius maketus, kad patvirtintumėte išvaizdą dar prieš gaminant bet kokį fizinį pavyzdį — pigiau ir greičiau nei tobulinti fiziniame produkte.',
          ],
        },
        {
          title: '4 žingsnis: prototipas ir pavyzdys',
          body: [
            'Pavyzdys yra pirmasis fizinis įrodymas. Pripučiamoms lentoms tai reiškia rankomis surinktą arba pilotinės partijos lentą, kurią galite išbandyti vandenyje ir palyginti su specifikacija.',
            'Išbandykite pavyzdį taip, kaip jį naudos jūsų galutinis vartotojas: stabilumas, standumas, eiga tiesia kryptimi, svoris ir grafikos patvarumas. Vienas kruopštus pavyzdžių etapas paprastai atskleidžia daugumą problemų dar prieš gamybą.',
          ],
        },
        {
          title: '5 žingsnis: gamyba ir pristatymas',
          body: [
            'Patvirtinus pavyzdį, gamyba vykdoma partijomis su kokybės kontrolės patikros taškais. Gamyklos inspekcija prieš siuntimą — nuotraukos, vaizdo įrašai ar trečiosios šalies inspekcija — apsaugo partiją, kurią gausite.',
            'Geras projekto grafikas skaičiuojamas atgal nuo jūsų paleidimo datos, o ne pirmyn nuo užsakymo.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Pripučiamos SUP konstrukcija paaiškinta',
      metaTitle: 'Pripučiamos SUP konstrukcija: medžiagos ir sluoksniai | iSupfactory',
      metaDescription:
        'Iš ko pagaminta pripučiama SUP — PVC sluoksniai, drop-stitch audinys, bortai ir kokybės rodikliai — kad galėtumėte tiksliau aprašyti lentas savo projektui.',
      kicker: 'Žinių centras',
      h1: 'Pripučiamos SUP konstrukcija paaiškinta',
      intro:
        'Dauguma individualių SUP projektų šiandien yra pripučiamos lentos. Jos lengvesnės, patogiau saugomos ir siunčiamos, atlaidesnės pradedantiesiems. Šis vadovas paaiškina konstrukciją, kad galėtumėte drąsiai reikalauti kokybės.',
      sections: [
        {
          title: 'Pagrindas: drop-stitch audinys',
          body: [
            'Pripučiama lenta statoma aplink drop-stitch audinį: tūkstančiai poliestero siūlų, jungiančių viršutinį ir apatinį PVC sluoksnius. Pripūtus lentą šie siūlai palaiko pastovų storį — būtent tai suteikia iSUP formą ir standumą.',
            'Didesnis siūlų tankis (dygsnių kvadratiniam coliui) reiškia standesnę ir stabilesnę lentą tuo pačiu slėgiu. Biudžetinės lentos naudoja mažesnį tankį; premium lentos — didesnį.',
          ],
        },
        {
          title: 'PVC sluoksniai ir bortai',
          body: [
            'Audinys yra įterptas tarp PVC sluoksnių, kurie apsaugo jį nuo dilimo, UV spindulių ir smūgių. Sunkesnis PVC (daugiau milų ar mm) geriau atsparus pradūrimui, tačiau prideda svorio.',
            'Bortai — lentos kraštai — kasdieniame naudojime sugeria daugiausia smūgių. Dviejų ar trijų sluoksnių bortų konstrukcija yra stiprus patvarumo ir tinkamumo nuomai rodiklis.',
          ],
        },
        {
          title: 'Kas prideda svorio ir kas prideda stiprumo',
          body: [
            'Svoris yra kompromisas: storesnis PVC prideda patvarumo ir svorio; lengvesni sluoksnių deriniai tinka irkluotojams, kurie neša savo lentas toli. Tai vienas aiškiausių būdų, kaip individuali specifikacija priderinama prie pirkėjo realybės.',
            'Kokybės rodikliai, kurių reikia klausti: pripūtimo slėgio įvertinimas, siūlių konstrukcija, vožtuvo tipas ir drop-stitch tankis. Patikimos gamyklos skelbia šiuos skaičius.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kaip organizacijos renkasi SUP įrangą',
      metaTitle: 'Kaip kurortai, klubai ir mokyklos renkasi SUP įrangą',
      metaDescription:
        'Kaip kurortai, klubai ir mokyklos renkasi SUP įrangą: flotilės dydžio nustatymas, lentų tipai, patvarumas, saugojimas ir biudžetas ilgai trunkančiai programai.',
      kicker: 'Žinių centras',
      h1: 'Kaip organizacijos renkasi SUP įrangą',
      intro:
        'Kurortai, klubai ir mokyklos perka kitaip nei vartotojų prekės ženklai: įranga turi atlaikyti kasdienį naudojimą, tarnauti skirtingų įgūdžių lygiams ir tilpti į programos biudžetą. Ši sistema apima sprendimus, kurie iš tiesų svarbūs.',
      sections: [
        {
          title: 'Nustatykite flotilės dydį pagal naudojimą',
          body: [
            'Skaičiuokite, kiek irkluotojų vienu metu bus vandenyje, o ne kiek turite svečių. Kurortas, nuomojantis lentas pamainomis, reikalauja mažiau lentų nei mokykla, vedanti vienu metu vykstančias pamokas — ir daugiau atsarginių.',
            'Gera praktinė taisyklė: po vieną lentą kiekvienam vienu metu vandenyje esančiam irkluotojui, pridėjus 10–15 % atsarginio pajėgumo priežiūrai ir augimui.',
          ],
        },
        {
          title: 'Derinkite lentų tipus su įgūdžių lygiais',
          body: [
            'Pradedantiesiems naudingos platesnės ir talpesnės lentos, kurios jaučiasi stabilios; patyrę irkluotojai labiau mėgsta siauresnes lentas, kuriomis irkluojama greičiau. Mišri flotilė — daugiausia pradedantiesiems pritaikytų lentų ir kelios sportinės lentos — tinka daugumai programų.',
            'Kelių asmenų lentos įsitvirtina mokyklose ir grupinėse veiklose: su jomis instruktoriai gali mokyti, ir pamokų rotacijoje jos gali pakeisti kelias vienvietes lentas.',
          ],
        },
        {
          title: 'Patvarumas yra biudžeto sprendimas',
          body: [
            'Nuomos lygio konstrukcija iš pradžių kainuoja daugiau ir sutaupo pinigų per du–tris sezonus. Klauskite apie bortų sutvirtinimą, PVC storį ir kokią garantiją gamykla suteikia flotilės užsakymams.',
            'Taip pat planuokite saugojimą ir pripūtimą: kompresoriai, stovai ir pakavimo procedūros nulemia, kiek kasdienio darbo reikalauja programa. Flotilėms tinkantys tiekėjai įtraukia tai į paketą.',
          ],
        },
        {
          title: 'Suplanuokite programą, o ne tik užsakymą',
          body: [
            'Geriausi įrangos užsakymai yra programos plano dalis: instruktorių mokymai, priežiūros procedūros ir susidėvėjusių lentų keitimo ciklas. Organizacijos, planuojančios programą, atnaujina įrangą pagal grafiką; tos, kurios to nedaro, perka avarinius pakaitalus už visą kainą.',
          ],
        },
      ],
    },
  ],
  lv: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Kā tiek izstrādāti pielāgoti SUP dēļi',
      metaTitle: 'Kā tiek izstrādāti pielāgoti SUP dēļi | iSupfactory',
      metaDescription:
        'Kā pielāgots SUP ceļo no idejas līdz rūpnīcai: specifikācija, dizains, prototips, paraugu izgatavošana un ražošana — izskaidrots soli pa solim.',
      kicker: 'Zināšanu centrs',
      h1: 'Kā tiek izstrādāti pielāgoti SUP dēļi',
      intro:
        'Pirms pielāgotais airu dēlis tiek nosūtīts jūsu klientiem, tas iziet noteiktu izstrādes ceļu. Zinot katru posmu, jūs varat rūpnīcai pareizi formulēt uzdevumu, noteikt reālus termiņus un izvairīties no klasiskajām kļūdām, kuras pieļauj pircēji, kas pērk pirmo reizi.',
      sections: [
        {
          title: '1. solis: definējiet prasību',
          body: [
            'Katrs izstrādes projekts sākas ar lietojuma gadījumu: kas ar dēli brauc, kur un cik bieži. Nomas flotes dēlis atšķiras no zīmola palaišanas dēļa vai skolas dēļa — stabilitātes, izturības un cenas mērķi mainās līdzi atbildei.',
            'Pierakstiet daudzumu, mērķa cenu un obligātās īpašības, pirms sazinieties ar rūpnīcu. Skaidras prasības dod labāku pirmo piedāvājumu un īsāku saraksti.',
          ],
        },
        {
          title: '2. solis: fiksējiet specifikāciju',
          body: [
            'Specifikācija pārvērš prasību izmērāmās vērtībās: garums, platums, biezums, tilpums, materiāli (drop-stitch blīvums, auduma svars), spuru konfigurācija, svara robeža un iepakojums.',
            'Šis ir dokuments, pēc kura abas puses gatavo piedāvājumus. Izmaiņas vēlākos procesa posmos ir lēnākas un dārgākas — fiksēta specifikācija ir lētākais, ko jūs varat kontrolēt.',
          ],
        },
        {
          title: '3. solis: dizains un grafika',
          body: [
            'Pēc specifikācijas fiksēšanas sākas dizaina darbi: formas pielāgošana, krāsu shēmas, logotipa izvietojums, EVA palikņa grafika un piederumu saderināšana (pavade, airs, spura, soma).',
            'Ražotāji var sagatavot digitālus maketus, lai jūs apstiprinātu izskatu vēl pirms jebkāda fiziska parauga izgatavošanas — lētāk un ātrāk nekā pilnveidošana uz fiziska produkta.',
          ],
        },
        {
          title: '4. solis: prototips un paraugs',
          body: [
            'Paraugs ir pirmais fiziskais apstiprinājums. Piepūšamajiem dēļiem tas nozīmē ar rokām saliktu vai pilotpartijas dēli, kuru varat izmēģināt ūdenī un salīdzināt ar specifikāciju.',
            'Izmēģiniet paraugu tā, kā to izmantos jūsu gala lietotājs: stabilitāte, stingrība, eja taisnā virzienā, svars un grafikas noturība. Viens rūpīgs paraugu posms parasti atklāj vairumu problēmu vēl pirms ražošanas.',
          ],
        },
        {
          title: '5. solis: ražošana un piegāde',
          body: [
            'Pēc parauga apstiprināšanas ražošana notiek partijās ar kvalitātes kontroles pārbaudes punktiem. Rūpnīcas inspekcija pirms nosūtīšanas — fotogrāfijas, videoieraksti vai trešās puses inspekcija — aizsargā partiju, kuru saņemsiet.',
            'Labs projekta grafiks tiek rēķināts atpakaļ no jūsu palaišanas datuma, nevis uz priekšu no pasūtījuma.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Piepūšamās SUP konstrukcija izskaidrota',
      metaTitle: 'Piepūšamās SUP konstrukcija: materiāli un slāņi | iSupfactory',
      metaDescription:
        'No kā ir izgatavots piepūšamais SUP — PVC slāņi, drop-stitch audums, malas un kvalitātes rādītāji — lai jūs varētu savam projektam precīzāk aprakstīt dēļus.',
      kicker: 'Zināšanu centrs',
      h1: 'Piepūšamās SUP konstrukcija izskaidrota',
      intro:
        'Vairums pielāgoto SUP projektu šodien ir piepūšamie dēļi. Tie ir vieglāki, ērtāk uzglabājami un sūtāmi un iecietīgāki pret iesācējiem. Šis ceļvedis izskaidro konstrukciju, lai jūs varētu pārliecināti prasīt kvalitāti.',
      sections: [
        {
          title: 'Pamats: drop-stitch audums',
          body: [
            'Piepūšamā dēļa pamatā ir drop-stitch audums: tūkstošiem poliestera diegu, kas savieno augšējo un apakšējo PVC slāni. Uzpūšot dēli, šie diegi uztur nemainīgu biezumu — tieši tie piešķir iSUP formu un stingrību.',
            'Lielāks diegu blīvums (diegu uz kvadrātcollu) nozīmē stingrāku un stabilāku dēli pie tā paša spiediena. Budžeta dēļi izmanto zemāku blīvumu; premium dēļi — augstāku.',
          ],
        },
        {
          title: 'PVC slāņi un malas',
          body: [
            'Audums tiek ielikts starp PVC slāņiem, kas to sargā no dilšanas, UV starojuma un triecieniem. Smagāks PVC (vairāk milu vai mm) labāk iztur caurduršanu, taču pievieno svaru.',
            'Malas — dēļa šķautnes — ikdienas lietošanā uzņem visvairāk triecienu. Divslāņu vai trīsslāņu malu konstrukcija ir spēcīgs izturības un nomas piemērotības rādītājs.',
          ],
        },
        {
          title: 'Kas pievieno svaru un kas pievieno stiprību',
          body: [
            'Svars ir kompromiss: biezāks PVC pievieno izturību un svaru; vieglākas slāņu kombinācijas der airētājiem, kas nes savus dēļus tālu. Šis ir viens no skaidrākajiem veidiem, kā pielāgoto specifikāciju saderina ar pircēja realitāti.',
            'Kvalitātes rādītāji, par kuriem jājautā: uzpūšanas spiediena vērtējums, šuvju konstrukcija, vārsta tips un drop-stitch blīvums. Uzticamas rūpnīcas publicē šos skaitļus.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kā organizācijas izvēlas SUP aprīkojumu',
      metaTitle: 'Kā kūorti, klubi un skolas izvēlas SUP aprīkojumu',
      metaDescription:
        'Kā kūorti, klubi un skolas izvēlas SUP aprīkojumu: flotes izmēra noteikšana, dēļu tipi, izturība, uzglabāšana un budžets ilglaicīgai programmai.',
      kicker: 'Zināšanu centrs',
      h1: 'Kā organizācijas izvēlas SUP aprīkojumu',
      intro:
        'Kūorti, klubi un skolas pērk citādi nekā patērētāju zīmoli: aprīkojumam jāiztur ikdienas lietošana, jākalpo dažādiem prasmju līmeņiem un jāietilpst programmas budžetā. Šī sistēma aptver lēmumus, kas ir patiesi svarīgi.',
      sections: [
        {
          title: 'Noteiciet flotes izmēru pēc lietojuma',
          body: [
            'Rēķiniet, cik airētāju vienlaikus būs ūdenī, nevis cik jums ir viesu. Kūorts, kas izīrē dēļus maiņās, prasa mazāk dēļu nekā skola, kas vada vienlaicīgas nodarbības — un vairāk rezerves dēļu.',
            'Labs praktisks likums: pa vienam dēlim katram vienlaikus ūdenī esošam airētājam, pieskaitot 10–15 % rezerves jaudu apkopei un izaugsmei.',
          ],
        },
        {
          title: 'Saderiniet dēļu tipus ar prasmju līmeņiem',
          body: [
            'Iesācējiem noder plašāki un tilpumaināki dēļi, kas šķiet stabili; pieredzējušiem airētājiem vairāk patīk šaurāki dēļi, ar kuriem ātrāk airē. Jaukta flote — pārsvarā iesācējiem piemēroti dēļi un daži sporta dēļi — der vairākumam programmu.',
            'Vairāku personu dēļi iegūst vietu skolās un grupu nodarbībās: ar tiem instruktors var mācīt, un nodarbību rotācijā tie var aizstāt vairākus vienvietīgos dēļus.',
          ],
        },
        {
          title: 'Izturība ir budžeta lēmums',
          body: [
            'Nomas līmeņa konstrukcija sākotnēji maksā vairāk un ietaupa naudu divos–trīs sezonos. Jautājiet par malu pastiprinājumu, PVC biezumu un to, kādu garantiju rūpnīca sniedz flotes pasūtījumiem.',
            'Plānojiet arī uzglabāšanu un uzpūšanu: kompresori, statņi un iepakojanas procedūras nosaka, cik ikdienas darba prasa programma. Flotei piemēroti piegādātāji iekļauj to paketē.',
          ],
        },
        {
          title: 'Izplānojiet programmu, ne tikai pasūtījumu',
          body: [
            'Labākie aprīkojuma pasūtījumi ir daļa no programmas plāna: instruktoru apmācība, apkopes procedūras un nolietoto dēļu nomaiņas cikls. Organizācijas, kas plāno programmu, atjauno aprīkojumu pēc grafika; tās, kas to nedara, pērk avārijas aizvietojumus par pilnu cenu.',
          ],
        },
      ],
    },
  ],
  et: [
    {
      slug: 'how-custom-sup-boards-are-developed',
      navLabel: 'Kuidas arendatakse kohandatud SUP-laudu',
      metaTitle: 'Kuidas arendatakse kohandatud SUP-laudu | iSupfactory',
      metaDescription:
        'Kuidas kohandatud SUP liigub ideest tehasesse: spetsifikatsioon, disain, prototüüp, proovide arendus ja tootmine — selgitatud samm-sammult.',
      kicker: 'Teadmiste keskus',
      h1: 'Kuidas arendatakse kohandatud SUP-laudu',
      intro:
        'Enne kui kohandatud sõudelaud sinu klientideni jõuab, läbib see määratletud arendustee. Iga etapi tundmine aitab sul anda tehasele õige ülesande, seada realistlikud tähtajad ja vältida klassikalisi vigu, mida esmakordsed ostjad teevad.',
      sections: [
        {
          title: '1. samm: defineeri nõue',
          body: [
            'Iga arendusprojekt algab kasutusega: kes laual sõidab, kus ja kui tihti. Rendilaevastiku laud erineb brändi käivituse lauast või kooli lauast — stabiilsuse, vastupidavuse ja kulude sihid muutuvad vastuse järgi.',
            'Kirjuta kogus, siithind ja kohustuslikud omadused üles enne, kui tehasega ühendust võtad. Selged nõuded annavad parema esimese hinnapakkumise ja lühema kirjavahetuse.',
          ],
        },
        {
          title: '2. samm: fikseeri spetsifikatsioon',
          body: [
            'Spetsifikatsioon muudab nõude mõõdetavateks väärtusteks: pikkus, laius, paksus, maht, materjalid (drop-stitch tihedus, kanga kaal), uimede konfiguratsioon, kaalupiir ja pakend.',
            'See on dokument, mille põhjal mõlemad pooled hinnapakkumisi koostavad. Muudatused protsessi hilisemates etappides on aeglasemad ja kallimad — fikseeritud spetsifikatsioon on kõige odavam, mida sa kontrollida saad.',
          ],
        },
        {
          title: '3. samm: disain ja graafika',
          body: [
            'Kui spetsifikatsioon on fikseeritud, algab disainitöö: kuju kohandamine, värviskeemid, logo paigutus, tekkmati graafika ja lisavarustuse sobitamine (ohutusliin, aer, uim, kott).',
            'Tootjad saavad valmistada digitaalseid mustandeid, et sa kinnitaksid välimuse enne ühegi füüsilise proovi valmistamist — odavam ja kiirem kui täiustamine füüsilisel tootel.',
          ],
        },
        {
          title: '4. samm: prototüüp ja proov',
          body: [
            'Proov on esimene füüsiline tõend. Täispuhutavate laudade puhul tähendab see käsitsi ehitatud või pilotpartii lauda, mida saad vees testida ja spetsifikatsiooniga võrrelda.',
            'Testi proovi nii, nagu sinu lõppkasutaja seda teeb: stabiilsus, jäikus, sirge veeremine, kaal ja graafika vastupidavus. Üks põhjalik proovide ring paljastab tavaliselt enamiku probleemidest enne tootmist.',
          ],
        },
        {
          title: '5. samm: tootmine ja kohaletoimetamine',
          body: [
            'Pärast proovi kinnitamist toimub tootmine partiide kaupa kvaliteedikontrolli kontrollpunktidega. Tehase inspektsioon enne saatmist — fotod, videod või kolmanda osapoole inspektsioon — kaitseb partiid, mille sa kätte saad.',
            'Hea projektiajakava arvutatakse tagasi sinu käivituse kuupäevast, mitte edasi tellimusest.',
          ],
        },
      ],
    },
    {
      slug: 'inflatable-sup-construction-explained',
      navLabel: 'Täispuhutava SUP-i konstruktsioon selgitatud',
      metaTitle: 'Täispuhutava SUP-i konstruktsioon: materjalid ja kihid | iSupfactory',
      metaDescription:
        'Millest täispuhutav SUP on tehtud — PVC-kihid, drop-stitch kangas, äärised ja kvaliteedinäitajad — et sa saaksid oma projektile laudu täpsemalt spetsifitseerida.',
      kicker: 'Teadmiste keskus',
      h1: 'Täispuhutava SUP-i konstruktsioon selgitatud',
      intro:
        'Tänapäeval on enamik kohandatud SUP-projektidest täispuhutavad laud. Need on kergemad, hõlpsamini säilitatavad ja saadetavad ning algajate suhtes leebemad. See juhend selgitab konstruktsiooni, et sa saaksid kvaliteeti enesekindlalt spetsifitseerida.',
      sections: [
        {
          title: 'Alus: drop-stitch kangas',
          body: [
            'Täispuhutav laud on ehitatud drop-stitch kangase ümber: tuhanded polüesterlõimed ühendavad ülemise ja alumise PVC-kihi. Puhumisel hoiavad need lõimed laua kindlal paksusel — just need annavad iSUP-ile kuju ja jäikuse.',
            'Suurem lõimede tihedus (õmblusi ruuttolli kohta) tähendab samal rõhul jäigemat ja stabiilsemat lauda. Odavamad laud kasutavad madalamaid tihedusi; premium-lauad kõrgemaid.',
          ],
        },
        {
          title: 'PVC-kihid ja äärised',
          body: [
            'Kangas asub PVC-kihtide vahel, mis kaitsevad seda hõõrdumise, UV-kiirguse ja löökide eest. Raskem PVC (suurem mil- või mm-arv) peab läbistamisele paremini vastu, kuid lisab kaalu.',
            'Äärised — laua servad — võtavad igapäevases kasutuses endale kõige enam lööke. Kahe- või kolmekihilise äärise konstruktsioon on tugev vastupidavuse ja rendiks sobivuse näitaja.',
          ],
        },
        {
          title: 'Mis lisab kaalu ja mis tugevust',
          body: [
            'Kaal on kompromiss: paksem PVC lisab vastupidavust ja kaalu; kergemad kihikombinatsioonid sobivad sõudjatele, kes kannavad oma laudu kaugemale. See on üks selgemaid viise, kuidas kohandatud spetsifikatsiooni ostja reaalsusega sobitatakse.',
            'Kvaliteedinäitajad, mida küsida: puhumisrõhu hinnang, õmbluste konstruktsioon, ventiili tüüp ja drop-stitch tihedus. Usaldusväärsed tehased avaldavad need numbrid.',
          ],
        },
      ],
    },
    {
      slug: 'how-organizations-choose-sup-equipment',
      navLabel: 'Kuidas organisatsioonid SUP-i varustust valivad',
      metaTitle: 'Kuidas kuurordid, klubid ja koolid SUP-i varustust valivad',
      metaDescription:
        'Kuidas kuurordid, klubid ja koolid SUP-i varustust valivad: laevastiku suuruse määramine, lauatüübid, vastupidavus, säilitamine ja eelarvestamine püsiva programmi jaoks.',
      kicker: 'Teadmiste keskus',
      h1: 'Kuidas organisatsioonid SUP-i varustust valivad',
      intro:
        'Kuurordid, klubid ja koolid ostavad teisiti kui tarbijabrändid: varustus peab igapäevases kasutuses vastu pidama, teenindama erinevaid oskustasemeid ja mahtuma programmieelarvesse. See raamistik katab otsused, mis tõesti loevad.',
      sections: [
        {
          title: 'Määra laevastiku suurus kasutuse järgi',
          body: [
            'Loe kokku, kui palju sõudjat on korraga vees, mitte kui palju sul külalisi on. Vahelduva rendiga kuurort vajab vähem laudu kui kool, mis peab üheaegseid tunde — ning rohkem varusid.',
            'Hea rusikareegel: üks laud iga korraga vees oleva sõudja kohta, pluss 10–15 % varu hoolduseks ja kasvuks.',
          ],
        },
        {
          title: 'Sobita lauatüübid oskustasemetega',
          body: [
            'Algajad saavad kasu laiematest ja mahukamatest laudadest, mis tunduvad stabiilsed; kogenud sõudjad eelistavad kitsamaid laudu, millega on kiirem aerutada. Segalaevastik — valdavalt algajasõbralikud laud ja mõned jõudluslauad — teenindab enamikku programme.',
            'Mitmekohalised laud õigustavad oma koha koolides ja grupitegevustes: need lasevad instruktoril õpetada ja asendavad tunnirotatsioonis mitu ühekohalist lauda.',
          ],
        },
        {
          title: 'Vastupidavus on eelarveotsus',
          body: [
            'Renditaseme konstruktsioon maksab alguses rohkem ja säästab raha kahe–kolme hooajaga. Küsi ääriste tugevdamise, PVC paksuse ja selle kohta, millist garantiid tehas laevastiku tellimustele annab.',
            'Planeeri ka säilitamine ja puhumine: kompressorid, riiulid ja pakkimisrutiinid määravad, kui palju igapäevast tööd programm nõuab. Laevastikusõbralikud tarnijad lisavad need paketti.',
          ],
        },
        {
          title: 'Planeeri programm, mitte ainult tellimus',
          body: [
            'Parimad varustustellimused on osa programmiplaanist: instruktorite koolitus, hooldusprotseduurid ja kulunud laudade asendamise tsükkel. Organisatsioonid, kes programmi planeerivad, uuendavad varustust ajakava järgi; need, kes seda ei tee, ostavad avariiasendusi täishinnaga.',
          ],
        },
      ],
    },
  ],
}

export function getArticle(locale: Locale, slug: string): KnowledgeArticle | undefined {
  return (knowledge[locale] ?? knowledge.en).find((a) => a.slug === slug)
}

/** The article rendered after `slug` in the locale's reading order (undefined = last). */
export function nextArticle(locale: Locale, slug: string): KnowledgeArticle | undefined {
  const articles = knowledge[locale] ?? knowledge.en
  const index = articles.findIndex((a) => a.slug === slug)
  return index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined
}

export interface KnowledgeMeta {
  metaTitle: string
  metaDescription: string
  h1: string
}

export const knowledgeMeta: Localized<KnowledgeMeta> = {
  en: {
    metaTitle: 'Knowledge Center: SUP Product Development Guides | iSupfactory',
    metaDescription:
      'Practical guides on custom SUP product development, inflatable board construction, and choosing SUP equipment for resorts, clubs and schools.',
    h1: 'Knowledge Center — Product Development, Explained',
  },
  es: {
    metaTitle: 'Centro de conocimiento — guías de productos | iSupfactory',
    metaDescription:
      'Guías prácticas sobre desarrollo de productos SUP personalizados y construcción de tablas hinchables.',
    h1: 'Centro de conocimiento — desarrollo de producto, explicado',
  },
  fr: {
    metaTitle: 'Centre de connaissances — guides de développement de produits | iSupfactory',
    metaDescription:
      "Guides pratiques sur le développement de produits SUP personnalisés, la construction de planches gonflables et le choix d'un équipement SUP pour les resorts, clubs et écoles.",
    h1: 'Centre de connaissances — développement de produit, expliqué',
  },
  de: {
    metaTitle: 'Wissenszentrum: Leitfäden zur SUP-Produktentwicklung | iSupfactory',
    metaDescription:
      'Praktische Leitfäden zur Entwicklung individueller SUP-Produkte, zur Konstruktion aufblasbarer Boards und zur Auswahl von SUP-Ausrüstung für Resorts, Clubs und Schulen.',
    h1: 'Wissenszentrum — Produktentwicklung, erklärt',
  },
  it: {
    metaTitle: 'Centro di conoscenza: guide allo sviluppo di prodotti SUP | iSupfactory',
    metaDescription:
      "Guide pratiche sullo sviluppo di prodotti SUP personalizzati, sulla costruzione delle tavole gonfiabili e sulla scelta dell\u2019attrezzatura SUP per resort, club e scuole.",
    h1: 'Centro di conoscenza — sviluppo di prodotto, spiegato',
  },
  pt: {
    metaTitle: 'Centro de conhecimento: guias de desenvolvimento de produtos SUP | iSupfactory',
    metaDescription:
      'Guias práticas sobre o desenvolvimento de produtos SUP personalizados, sobre a construção das pranchas insufláveis e sobre a escolha do equipamento SUP para resorts, clubes e escolas.',
    h1: 'Centro de conhecimento — desenvolvimento de produto, explicado',
  },
  nl: {
    metaTitle: 'Kennisdatabase: gidsen over SUP-productontwikkeling | iSupfactory',
    metaDescription:
      'Praktische gidsen over maatwerk SUP-productontwikkeling, de constructie van opblaasbare boards en het kiezen van SUP-uitrusting voor resorts, clubs en scholen.',
    h1: 'Kennisdatabase — productontwikkeling, uitgelegd',
  },
  sv: {
    metaTitle: 'Kunskapsenter: guider för SUP-produktutveckling | iSupfactory',
    metaDescription:
      'Praktiska guider om skräddarsydd SUP-produktutveckling, konstruktion av uppblåsbara brädor och val av SUP-utrustning för resorter, klubbar och skolor.',
    h1: 'Kunskapscenter — produktutveckling, förklarad',
  },
  no: {
    metaTitle: 'Kunnskapssenter: guider for SUP-produktutvikling | iSupfactory',
    metaDescription:
      'Praktiske guider om skreddersydd SUP-produktutvikling, konstruksjon av oppblåsbare brett og val av SUP-utstyr for resorts, klubber og skoler.',
    h1: 'Kunnskapssenter — produktutvikling, forklart',
  },
  pl: {
    metaTitle: 'Centrum wiedzy: przewodniki rozwoju produktów SUP | iSupfactory',
    metaDescription:
      'Praktyczne przewodniki o rozwoju produktów SUP na zamówienie, o budowie nadmuchiwanych desek oraz o wyborze sprzętu SUP dla ośrodków, klubów i szkół.',
    h1: 'Centrum wiedzy — rozwój produktów, po polsku',
  },
  da: {
    metaTitle: 'Videnscenter: guider til SUP-produktudvikling | iSupfactory',
    metaDescription:
      'Praktiske guider om udvikling af SUP på bestilling, konstruktion af oppustelige bræt og valg af SUP-udstyr til resorts, klubber og skoler.',
    h1: 'Videnscenter — produktudvikling, forklaret',
  },
  fi: {
    metaTitle: 'Tietokeskus: SUP-tuotekehityksen oppaat | iSupfactory',
    metaDescription:
      'Käytännön oppaat räätälöityyn SUP-tuotekehitykseen, puhallettavien lautojen rakenteeseen sekä SUP-varusteiden valintaan resorteille, seuroille ja kouluille.',
    h1: 'Tietokeskus — tuotekehitys selitettynä',
  },
  ru: {
    metaTitle: 'База знаний: руководства по разработке продуктов SUP | iSupfactory',
    metaDescription:
      'Практические руководства по разработке индивидуальных продуктов SUP, конструкции надувных досок и выбору оснащения SUP для курортов, клубов и школ.',
    h1: 'База знаний — разработка продуктов',
  },
  cs: {
    metaTitle: 'Centrum znalostí: příručky vývoje produktů SUP | iSupfactory',
    metaDescription:
      'Praktické příručky k vývoji SUP produktů na míru, ke konstrukci nafukovacích desek a k výběru SUP vybavení pro resorty, kluby a školy.',
    h1: 'Centrum znalostí — vývoj produktů',
  },
  ar: {
    metaTitle: 'مركز المعرفة: أدلة تطوير منتجات SUP | iSupfactory',
    metaDescription:
      'أدلة عملية عن تطوير منتجات SUP المخصصة، وبنية الألواح القابلة للنفخ، واختيار معدات SUP للمنتجعات والأندية والمدارس.',
    h1: 'مركز المعرفة — تطوير المنتجات، بشرح مبسّط',
  },
  tr: {
    metaTitle: 'Bilgi Merkezi: SUP Ürün Geliştirme Rehberleri | iSupfactory',
    metaDescription:
      'Özel SUP ürün geliştirme, şişirilebilir tahta yapısı ve resortlar, kulüpler ile okullar için SUP ekipmanı seçimi hakkında pratik rehberler.',
    h1: 'Bilgi Merkezi — Ürün Geliştirme, Anlatıldı',
  },
  ro: {
    metaTitle: 'Centru de cunoștințe: ghiduri pentru dezvoltarea produselor SUP | iSupfactory',
    metaDescription:
      'Ghiduri practice despre dezvoltarea produselor SUP personalizate, construcția plăcilor umflabile și alegerea echipamentului SUP pentru resorturi, cluburi și școli.',
    h1: 'Centru de cunoștințe — dezvoltarea produselor, explicată',
  },
  hu: {
    metaTitle: 'Tudásközpont: útmutatók a SUP termékek fejlesztéséhez | iSupfactory',
    metaDescription:
      'Gyakorlati útmutatók az egyéni SUP termékek fejlesztéséről, a felfújható táblák felépítéséről és a SUP felszerelés kiválasztásáról resortok, klubok és iskolák számára.',
    h1: 'Tudásközpont — a termékfejlesztés, részletesen',
  },
  ja: {
    metaTitle: 'ナレッジセンター: SUP製品開発ガイド | iSupfactory',
    metaDescription:
      'カスタムSUP製品開発、インフレータブルボードの構造、リゾート・クラブ・スクール向けSUP設備の選定に関する実践的なガイド。',
    h1: 'ナレッジセンター — 製品開発を解説',
  },
  ko: {
    metaTitle: '지식 센터: SUP 제품 개발 가이드 | iSupfactory',
    metaDescription:
      '커스텀 SUP 제품 개발, 인플래터블 보드 구조, 리조트·클럽·학교를 위한 SUP 장비 선정에 관한 실용 가이드입니다.',
    h1: '지식 센터 — 제품 개발 해설',
  },
  id: {
    metaTitle: 'Pusat Pengetahuan: Panduan Pengembangan Produk SUP | iSupfactory',
    metaDescription:
      'Panduan praktis tentang pengembangan produk SUP kustom, konstruksi papan tiup, dan pemilihan peralatan SUP untuk resor, klub, dan sekolah.',
    h1: 'Pusat Pengetahuan — Pengembangan Produk, Dijelaskan',
  },
  th: {
    metaTitle: 'ศูนย์ความรู้: คู่มือพัฒนาผลิตภัณฑ์ SUP | iSupfactory',
    metaDescription:
      'คู่มือปฏิบัติเกี่ยวกับการพัฒนาผลิตภัณฑ์ SUP พิเศษ โครงสร้างบอร์ดเปิดปีก และการเลือกอุปกรณ์ SUP สำหรับรีสอร์ท คลับ และโรงเรียน',
    h1: 'ศูนย์ความรู้ — การพัฒนาผลิตภัณฑ์ อธิบายเข้าใจง่าย',
  },
  tl: {
    metaTitle: 'Knowledge Center: Mga Gabay sa Pag-develop ng SUP Product | iSupfactory',
    metaDescription:
      'Mga praktikal na gabay tungkol sa pag-develop ng custom SUP product, konstruksyon ng inflatable board, at pagpili ng kagamitang SUP para sa mga resort, club at paaralan.',
    h1: 'Knowledge Center — Pag-develop ng Produkto, Naiipaliwanag',
  },
  el: {
    metaTitle: 'Κέντρο γνώσης: Οδηγοί ανάπτυξης προϊόντων SUP | iSupfactory',
    metaDescription:
      'Πρακτικοί οδηγοί για την ανάπτυξη προσαρμοσμένων προϊόντων SUP, την κατασκευή φουσκωτών σανιδιών και την επιλογή εξοπλισμού SUP για θέρετρα, συλλόγους και σχολεία.',
    h1: 'Κέντρο γνώσης — Ανάπτυξη προϊόντος, εξηγείται',
  },
  hr: {
    metaTitle: 'Centar znanja: vodiči za razvoj SUP proizvoda | iSupfactory',
    metaDescription:
      'Praktični vodiči o razvoju prilagođenih SUP proizvoda, konstrukciji nadvodenih daski i odabiru SUP opreme za odmarališta, klubove i škole.',
    h1: 'Centar znanja — razvoj proizvoda, objašnjeno',
  },
  sk: {
    metaTitle: 'Centrum vedomostí: sprievodcovia vývojom produktov SUP | iSupfactory',
    metaDescription:
      'Praktickí sprievodcovia vývojom vlastných produktov SUP, konštrukciou nafukovacích dosiek a výberom vybavenia SUP pre rezorty, kluby a školy.',
    h1: 'Centrum vedomostí — vývoj produktov, vysvetlené',
  },
  bg: {
    metaTitle: 'Център за знания: ръководства за разработка на SUP продукти | iSupfactory',
    metaDescription:
      'Практически ръководства за разработката на персонализирани SUP продукти, конструкцията на надуваемите дъски и избора на SUP оборудване за курорти, клубове и училища.',
    h1: 'Център за знания — разработка на продукти, обяснена',
  },
  sl: {
    metaTitle: 'Center znanja: vodniki za razvoj izdelkov SUP | iSupfactory',
    metaDescription:
      'Praktični vodniki o razvoju izdelkov SUP po meri, konstrukciji napihljivih desk in izbiri SUP opreme za resorte, klube in šole.',
    h1: 'Center znanja — razvoj izdelkov, razložen',
  },
  sr: {
    metaTitle: 'Центар знања: водичи за развој SUP производа | iSupfactory',
    metaDescription:
      'Практични водичи о развоју SUP производа по мери, конструкцији надуваних дасака и избору SUP опреме за одмаралишта, клубове и школе.',
    h1: 'Центар знања — развој производа, објашњен',
  },
  he: {
    metaTitle: 'מרכז הידע: מדריכי פיתוח מוצרי SUP | iSupfactory',
    metaDescription:
      'מדריכים מעשיים על פיתוח מוצרי SUP מותאמים אישית, מבנה לוחות מתנפחים ובחירת ציוד SUP לאתרי נופש, מועדונים ובתי ספר.',
    h1: 'מרכז הידע — פיתוח מוצרים, מוסבר',
  },
  ms: {
    metaTitle: 'Pusat Pengetahuan: Panduan Pembangunan Produk SUP | iSupfactory',
    metaDescription:
      'Panduan praktikal tentang pembangunan produk SUP tersuai, pembinaan papan tiup dan pemilihan peralatan SUP untuk resort, kelab dan sekolah.',
    h1: 'Pusat Pengetahuan — Pembangunan Produk, Dijelaskan',
  },
  lt: {
    metaTitle: 'Žinių centras: SUP produktų plėtros vadovai | iSupfactory',
    metaDescription:
      'Praktiniai vadovai apie individualią SUP produktų plėtrą, pripučiamų lentų konstrukciją ir SUP įrangos pasirinkimą kurortams, klubams ir mokykloms.',
    h1: 'Žinių centras — produktų plėtra paaiškinta',
  },
  lv: {
    metaTitle: 'Zināšanu centrs: SUP produktu izstrādes ceļveži | iSupfactory',
    metaDescription:
      'Praktiski ceļveži par pielāgotu SUP produktu izstrādi, piepūšamo dēļu konstrukciju un SUP aprīkojuma izvēli kūortiem, klubiem un skolām.',
    h1: 'Zināšanu centrs — produktu izstrāde izskaidrota',
  },
  et: {
    metaTitle: 'Teadmiste keskus: SUP-toodete arenduse juhendid | iSupfactory',
    metaDescription:
      'Praktilised juhendid kohandatud SUP-toodete arenduse, täispuhutavate laudade konstruktsiooni ja SUP-i varustuse valiku kohta kuurortidele, klubidele ja koolidele.',
    h1: 'Teadmiste keskus — tootearendus, selgitatult',
  },
}
