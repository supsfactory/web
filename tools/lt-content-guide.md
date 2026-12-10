# Lithuanian (lt) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Lithuanian (lietuvių kalba).
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Lithuanian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Lithuanian**: polite, confident manufacturer tone. Address the reader with the formal "jūs" — lowercase mid-sentence — and its possessives: jūsų prekės ženklas, jūsų projektas, jūsų užsakymas, jūsų logotipas, atsiųskite mums, susisiekite su mumis, pasidalykite savo logotipu. Never use the informal tu/tavimi in B2B copy. (Mirror the register of `src/product/dictionary/lt-ui.ts` and `src/product/dictionary/lt-product.ts`.)
- Terminology authority: `src/product/dictionary/lt-ui.ts` and `src/product/dictionary/lt-product.ts`. Reuse their exact established terms verbatim and consistently across the corpus.
- Lithuanian is written in the **Latin script** with the Lithuanian diacritic letters ą č ę ė į š ų ū ž — mandatory in all inflections. Standard ASCII punctuation (`.` `,` `?` `!`); no full-width characters.
- Keep Latin as-is, never translated: brands (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), B2B terms (`SUP`, `OEM`, `ODM`, `MOQ`, `B2B`, `SKU`, `EVA`, `PVC`, `TPU`, `BOM`, `UV`, `QC`, `PSI`, `PO`, `NDA`, `RFQ`, `RF`, `T/T`, `drop-stitch`, `all-around`, `touring`), standards and certifications (`CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`).
- Translate the domain vocabulary: `board` → `lenta`, `SUP board` → `SUP lenta`, `paddle board` → `irklo lenta`, `factory` → `gamykla`, `manufacturer` → `gamintojas`, `quality` → `kokybė`, `quality control` → `kokybės kontrolė`, `sample` → `pavyzdys`, `sampling` → `pavyzdžių kūrimas`, `lead time` → `terminas`, `production lead time` → `gamybos terminas`, `warranty` → `garantija`, `inquiry` → `užklausa`, `mould` → `forma`, `material roll` → `medžiagų ritinys`, `tooling` → `įrankinė`, `mass production` → `serijinė gamyba`, `packaging` → `pakavimas` / `pakuotė`, `prototype` → `prototipas`, `brand` → `prekės ženklas`, `fleet` → `flotilė`, `delivery` → `pristatymas`, `development` → `plėtra`, `production` → `gamyba`, `material` → `medžiaga`, `quantity` → `kiekis`, `price` → `kaina`, `catalog` → `katalogas`, `guide` → `vadovas`, `proof` → `įrodymas`, `visual proof` → `vizualus maketas`, `company` → `įmonė`, `market` → `rinka`, `buyer` → `pirkėjas`, `customer` → `klientas`, `deposit` → `avansas`, `order` → `užsakymas`, `offer/quote` → `pasiūlymas` / `kainos pasiūlymas`, `inspection` → `inspekcija`, `certification` → `sertifikavimas`, `approved` → `patvirtintas`, `confirmed` → `patvirtintas`, `construction` → `konstrukcija`, `pressure` → `slėgis`.

## Terminology

| English | Lithuanian |
|---|---|
| board | lenta |
| SUP board | SUP lenta |
| paddle board | irklo lenta |
| paddle | irklas |
| factory | gamykla |
| manufacturer | gamintojas |
| quality | kokybė |
| quality control | kokybės kontrolė |
| sample | pavyzdys |
| sampling | pavyzdžių kūrimas |
| inquiry | užklausa |
| warranty | garantija |
| deadline / lead time | terminas |
| production lead time | gamybos terminas |
| delivery | pristatymas |
| stock | atsargos |
| brand | prekės ženklas |
| development | plėtra |
| production | gamyba |
| material | medžiaga |
| material roll | medžiagų ritinys |
| mould | forma |
| tooling | įrankinė |
| quantity | kiekis |
| price | kaina |
| catalog | katalogas |
| guide | vadovas |
| proof | įrodymas |
| visual proof | vizualus maketas |
| company | įmonė |
| market | rinka |
| buyer | pirkėjas |
| customer | klientas |
| deposit | avansas |
| order | užsakymas |
| offer / quote | pasiūlymas / kainos pasiūlymas |
| minimum order quantity | minimalus užsakymo kiekis (MOQ) |
| inspection | inspekcija |
| certification | sertifikavimas |
| approved / confirmed | patvirtintas |
| construction | konstrukcija |
| pressure | slėgis |
| customization | pritaikymas |
| custom | individualus |
| knowledge | žinios |
| news | naujienos |
| technology | technologijos |
| case study | atvejų studija |
| fleet | flotilė |
| rental | nuoma |
| resort | kurortas |
| club | klubas |
| school | mokykla |
| distributor | platintojas |
| retailer | mažmenininkas |
| fabric | audinys |
| fin | pelekas |
| deck | denis |
| EVA deck pad | EVA denio pagalvėlė |
| last updated | Paskutinį kartą atnaujinta |
| last verified | Paskutinį kartą patikrinta |
| what is SUP | Kas yra pripučiama SUP? |
| within 1 business day | per vieną darbo dieną |
| 1 business day | 1 darbo diena |
| day(s) | diena / dienos |
| hour(s) | valanda / valandos |
| minute(s) | minutė |
| year | metai |
| MOQ guide | MOQ vadovas |
| units (boards) | vnt. |
| China | Kinija |
| Qingdao | Čingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Čingdao).

## Formats

- Months in Lithuanian: sausis, vasaris, kovas, balandis, gegužė, birželis, liepa, rugpjūtis, rugsėjis, spalis, lapkritis, gruodis. Lithuanian puts the year first with `m.`: in content metadata `September 2026` → `2026 m. rugsėjis`; `August 2026` → `2026 m. rugpjūtis`; `June 2026` → `2026 m. birželis`.
- readTime: `8 min read` → `8 min. skaitymo`.
- Ranges: keep the en dash — `25–35 days` → `25–35 dienos`, `7–12 days` → `7–12 dienų`, `5–10 units` → `5–10 vnt.`, `90–100+` stays. Use the dictionary's established case forms (`25–35 dienos`, `7–12 dienų`).
- Numbers: Western (Arabic) digits. IMPORTANT — the Lithuanian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+` (dictionary precedent `12 500 m²`, `1 000+ vnt. / metus`). The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` is preceded by a (non-breaking) space per Lithuanian convention and dictionary precedent (`100 %`, `10 %`, `95 %`).
- Units: boards are `vnt.` (vienetas); keep `pcs` only where the source uses pcs in an established phrase.
- All figures stay identical to the English source: quantities, dimensions, pressures, capacities, dates, percentages.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.lt.yaml`): translate all human-readable VALUES only — structure, keys, key order and array lengths stay unchanged. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `2026 m. rugsėjis` (Lithuanian month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.lt.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.lt.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.lt.md`) and case-use (`src/content/site/case-use/*.md` → `*.lt.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.lt.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers (readTime as `X min. skaitymo`). Never touch `pages.yaml`.

## Lithuanian grammar notes for translators

- **Formal address**: "jūs" everywhere, lowercase mid-sentence — jūsų prekės ženklas, jūsų užsakymas, jūsų rinka. Never tu.
- **No articles**: Lithuanian has no articles — never insert "tas" or calque English a/the.
- **Cases**: nouns, adjectives and numbers decline in seven cases — glossary terms decline naturally by their role in the sentence (gamykla → gamyklos, gamyklai, gamyklą; lenta → lentos, lentai, lentą; pavyzdys → pavyzdžio, pavyzdžiui, pavyzdį). Keep the dictionary stems recognizable.
- **Numbers take case**: 2–9 nominative plural (dvi dienos, penkios dienos), 10–19 and full tens genitive plural (dešimt dienų, dvidešimt dienų), compounds follow the final digit (21 diena, 25 dienos, 12 dienų). Mirror the dictionary forms.
- **Passive factory processes**: use present passive participles for things the factory does to boards (gaminama, tikrinama, išbandoma, pakuojama, patvirtinama, automatiškai atmetama).
- **Verbal nouns, not English gerunds**: manufacturing → gamyba, sampling → pavyzdžių kūrimas, packaging → pakavimas; never calque English -ing forms.
- **Abbreviation adaptation**: follow the dictionaries — quality management system → VKS, quality control → kokybės kontrolė (KV/KC only where the dictionaries use them); when in doubt, spell it out.

## Script and language integrity

- Prose is Latin script only, with the Lithuanian diacritics ą č ę ė į š ų ū ž. Beyond the kept-Latin B2B terms, brands, product names, standards, URLs, slugs and emails, no other script appears.
- Scripts Lithuanian never uses — their presence marks contamination: Cyrillic (а-я), Greek (α-ω), Hebrew, Arabic, Thai, Hangul, kana, CJK.
- Latvian is a separate language, not a source for Lithuanian copy. Latvian-only forms mark contamination and must never appear: rūpnīca (Lithuanian: gamykla), kvalitāte (kokybė), paraugs (pavyzdys), pasūtījums (užsakymas), nedēļa (savaitė). The corpus Lithuanian forms above are authoritative.

## Common pitfalls

- **Diacritics are mandatory on inflections**: gamyklą, kokybės, pavyzdžių, sertifikatą, prekės ženklo — never strip to ASCII (gamykla→"gamykla" is fine only in the nominative; "kokybes", "pavyzdziu", "terminas " without proper diacritics are errors).
- **False friends**: `aktualus` means "topical/relevant", not "actual" — actual → tikras/faktinis; `fabrikacija` means "falsification", NEVER use it for manufacturing — manufacturing → gamyba; `kompetencija` means "competence/authority", not just "skill"; `konkursas` means "contest", not "tender" — tender/order → užsakymas.
- **Calques from English**: business day → darbo diena (not "verslo diena"); visual proof → vizualus maketas (not "vizualus įrodymas" for the pre-production artwork proof); onboarding → įvedimas (dictionary: "OEM įvedimo vadovas").
- **Avoid Russian loanwords and Soviet-era industrial register**: use gamykla (established corpus term for factory — not "fabrikas"/"cechas" register), įmonė/bendrovė for company (not "kontora"), vadyba for management; never transliterate Russian terms.
- `sample` → `pavyzdys` — never `pavyzda` or `ekzemplyaras` in manufacturing copy; `lead time` → `terminas`, `production lead time` → `gamybos terminas`; `quote` → `kainos pasiūlymas`.
- Formal lowercase "jūs" address everywhere mid-sentence.
- Western digits with space thousands and comma decimals: `12 500 m²`, `120 000+`, `18,0 PSI`, `0,50 PSI` — never `12,500` or `18.0` (English style).
- readTime is `X min. skaitymo`; months are Lithuanian names with the year first (`2026 m. rugsėjis`).
- Percent spaced (`100 %`), en-dash ranges preserved (`25–35 dienos`).
- Keep every `${...}` expression and `{placeholder}` token byte-identical.
- Use the read/write file tools for all file work — NEVER PowerShell cmdlets (they corrupt UTF-8).

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
