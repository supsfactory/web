# Latvian (lv) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Latvian (latviešu valoda).
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Latvian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Latvian**: polite, confident manufacturer tone. Address the reader with the formal "jūs" — lowercase mid-sentence — and its possessives: jūsu zīmols, jūsu projekts, jūsu pasūtījums, jūsu logotips, atsūtiet mums savu logotipu, sazinieties ar mums. Never use the informal tu/tevi in B2B copy. (Mirror the register of `src/product/dictionary/lv-ui.ts` and `src/product/dictionary/lv-product.ts`.)
- Terminology authority: `src/product/dictionary/lv-ui.ts` and `src/product/dictionary/lv-product.ts`. Reuse their exact established terms verbatim and consistently across the corpus.
- Latvian is written in the **Latin script** with the Latvian diacritic letters ā č ē ģ ī ķ ļ ņ š ū ž — mandatory in all inflections. Standard ASCII punctuation (`.` `,` `?` `!`); no full-width characters.
- Keep Latin as-is, never translated: brands (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), B2B terms (`SUP`, `OEM`, `ODM`, `MOQ`, `B2B`, `SKU`, `EVA`, `PVC`, `TPU`, `BOM`, `UV`, `QC`, `PSI`, `NDA`, `RFQ`, `RF`, `T/T`, `drop-stitch`, `all-around`, `touring`), standards and certifications (`CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`).
- Translate the domain vocabulary: `board` → `dēlis`, `SUP board` → `SUP dēlis`, `paddle board` → `airu dēlis`, `factory` → `rūpnīca`, `manufacturer` → `ražotājs`, `quality` → `kvalitāte`, `quality control` → `kvalitātes kontrole`, `sample` → `paraugs`, `sampling` → `paraugu izgatavošana`, `lead time` → `izpildes termiņš`, `production lead time` → `ražošanas termiņš`, `warranty` → `garantija`, `inquiry` → `pieprasījums`, `mould` → `forma`, `material roll` → `materiālu rullis`, `tooling` → `formu izgatavošana`, `mass production` → `sērijveida ražošana`, `packaging` → `iepakojums`, `prototype` → `prototips`, `brand` → `zīmols`, `fleet` → `flote`, `delivery` → `piegāde`, `development` → `izstrāde`, `production` → `ražošana`, `material` → `materiāls`, `quantity` → `daudzums`, `price` → `cena`, `catalog` → `katalogs`, `guide` → `ceļvedis`, `proof` → `apstiprinājums`, `visual proof` → `vizuāls makets`, `company` → `uzņēmums`, `market` → `tirgus`, `buyer` → `pircējs`, `customer` → `klients`, `deposit` → `avansa maksājums` / `avanss`, `order` → `pasūtījums`, `offer/quote` → `piedāvājums`, `inspection` → `inspekcija`, `certification` → `sertifikācija`, `approved` → `apstiprināts`, `confirmed` → `apstiprināts`, `construction` → `konstrukcija`, `pressure` → `spiediens`.

## Terminology

| English | Latvian |
|---|---|
| board | dēlis |
| SUP board | SUP dēlis |
| paddle board | airu dēlis |
| paddle | airs |
| factory | rūpnīca |
| manufacturer | ražotājs |
| quality | kvalitāte |
| quality control | kvalitātes kontrole (KV) |
| sample | paraugs |
| sampling | paraugu izgatavošana |
| inquiry | pieprasījums |
| warranty | garantija |
| deadline / lead time | izpildes termiņš |
| production lead time | ražošanas termiņš |
| delivery | piegāde |
| stock | krājumi |
| brand | zīmols |
| development | izstrāde |
| production | ražošana |
| material | materiāls |
| material roll | materiālu rullis |
| mould | forma |
| tooling | formu izgatavošana |
| quantity | daudzums |
| price | cena |
| catalog | katalogs |
| guide | ceļvedis |
| proof | apstiprinājums |
| visual proof | vizuāls makets |
| company | uzņēmums |
| market | tirgus |
| buyer | pircējs |
| customer | klients |
| deposit | avansa maksājums (avanss) |
| order | pasūtījums |
| offer / quote | piedāvājums |
| purchase order | pirkuma pasūtījums (PP after first use) |
| minimum order quantity | minimālais pasūtījuma daudzums (MOQ) |
| inspection | inspekcija |
| certification | sertifikācija |
| approved / confirmed | apstiprināts |
| construction | konstrukcija |
| pressure | spiediens |
| customization | pielāgošana |
| custom | pielāgots |
| knowledge | zināšanas |
| news | ziņas |
| technology | tehnoloģijas |
| case study | prakses studija |
| fleet | flote |
| rental | īre / noma |
| resort | kūorts |
| club | klubs |
| school | skola |
| distributor | izplatītājs |
| retailer | mazumtirgotājs |
| fabric | audums |
| fin | spura |
| deck | klājums |
| EVA deck pad | EVA paliktnis |
| last updated | Pēdējoreiz atjaunināts |
| last verified | Pēdējoreiz pārbaudīts |
| what is SUP | Kas ir piepūšams SUP? |
| within 1 business day | vienas darba dienas laikā |
| 1 business day | 1 darba diena |
| day(s) | diena / dienas |
| hour(s) | stunda / stundas |
| minute(s) | minūte |
| year | gads |
| MOQ guide | MOQ ceļvedis |
| units (boards) | gab. |
| China | Ķīna |
| Qingdao | Cindao |

- `OEM` stays `OEM` in B2B strings; in explanatory prose the expansion `oriģinālo iekārtu ražotājs` is allowed after the first OEM use. `ODM` stays `ODM`.
- `PO` → `pirkuma pasūtījums`; the abbreviation `PP` may be used after the first full mention (dictionary precedent: "apstiprināta PP un avansa").
- `MOQ` → `minimālais pasūtījuma daudzums`; keep the Latin abbreviation `MOQ` (dictionary precedent: "MOQ ceļvedī", "standarta apjoms 90–100+ gab.").
- `SUP` stays `SUP` (stand-up paddle). `B2B` stays `B2B`.
- `private label` → `privātā zīmola` (e.g. privātā zīmola programma, privātā zīmola SUP).
- `drop stitch` → `droš šuvuma audums` where prose allows; keep `drop-stitch` where no established term fits (dictionary precedent keeps `drop-stitch konstrukcija`).
- Quality-system shorthand per the dictionaries: quality management system → `VKS` (kvalitātes vadības sistēma); quality control → `kvalitātes kontrole` (`KV` only where the dictionaries use it).
- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Cindao).

## Formats

- Months in Latvian: janvāris, februāris, marts, aprīlis, maijs, jūnijs, jūlijs, augusts, septembris, oktobris, novembris, decembris. Latvian content dates use the `gada` construction: in content metadata `September 2026` → `2026. gada septembris`; `August 2026` → `2026. gada augusts`; `June 2026` → `2026. gada jūnijs` (dictionary precedent: `Pēdējoreiz atjaunināts: 2026. gada augusts`).
- readTime: `8 min read` → `8 min. lasīšanas`.
- Ranges: keep the en dash — `25–35 days` → `25–35 dienas`, `7–12 days` → `7–12 dienas`, `5–10 units` → `5–10 gab.`, `90–100+` stays. Use the dictionaries' established case forms.
- Numbers: Western (Arabic) digits. IMPORTANT — the Latvian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+` (dictionary precedent `12 500 m²`, `1 000+ gab. / gadā`). The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` is preceded by a (non-breaking) space per Latvian convention (`100 %`, `10 %`, `95 %`).
- Units: boards are `gab.` (gabals); keep `pcs` only where the source uses pcs in an established phrase.
- All figures stay identical to the English source: quantities, dimensions, pressures, capacities, dates, percentages.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.lv.yaml`): translate all human-readable VALUES only — structure, keys, key order and array lengths stay unchanged. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `2026. gada septembris` (Latvian month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.lv.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.lv.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.lv.md`) and case-use (`src/content/site/case-use/*.md` → `*.lv.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.lv.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers (readTime as `X min. lasīšanas`). Never touch `pages.yaml`.

## Latvian grammar notes for translators

- **Formal address**: "jūs" everywhere, lowercase mid-sentence — jūsu zīmols, jūsu pasūtījums, jūsu tirgus. Never tu.
- **No articles**: Latvian has no articles — never insert "tas" or calque English a/the.
- **Cases**: nouns, adjectives and numbers decline — glossary terms decline naturally by their role in the sentence (rūpnīca → rūpnīcas, rūpnīcā, rūpnīcu; dēlis → dēļa, dēlim, dēli, dēļu; paraugs → parauga, paraugam, paraugu). Keep the dictionary stems recognizable.
- **Numbers take case**: 2–9 and compounds ending 2–9 take the counting form (divas dienas, piecas dienas, 25 dienas), 10–20 and full tens take genitive plural (desmit dienu, divdesmit dienu; cf. dictionary `25–35 dienas`, `7–12 dienas` from apstiprināta PP). Mirror the dictionary forms.
- **Passive factory processes**: use reflexive/passive constructions for things the factory does to boards (tiek ražots, tiek testēts, tiek pārbaudīts, tiek iepakots, tiek apstiprināts, tiek automātiski noraidīts).
- **Verbal nouns, not English gerunds**: manufacturing → ražošana, sampling → paraugu izgatavošana, packaging → iepakojums; never calque English -ing forms.
- **Abbreviation adaptation**: follow the dictionaries — quality management system → VKS, quality control → kvalitātes kontrole (KV only where the dictionaries use it); purchase order → pirkuma pasūtījums (PP); when in doubt, spell it out.

## Script and language integrity

- Prose is Latin script only, with the Latvian diacritics ā č ē ģ ī ķ ļ ņ š ū ž. Beyond the kept-Latin B2B terms, brands, product names, standards, URLs, slugs and emails, no other script appears.
- Scripts Latvian never uses — their presence marks contamination: Cyrillic (а-я), Greek (α-ω), Hebrew, Arabic, Thai, Hangul, kana, CJK.
- Lithuanian is a separate language, not a source for Latvian copy. Lithuanian-only forms mark contamination and must never appear: gamykla (Latvian: rūpnīca), kokybė (kvalitāte), pavyzdys (paraugs), užsakymas (pasūtījums), savaitė (nedēļa — likewise avoid Estonian nädal). The corpus Latvian forms above are authoritative.

## Common pitfalls

- **Diacritics are mandatory on inflections**: rūpnīcā, kvalitātes, paraugiem, sertifikāciju, zīmola — never strip to ASCII ("kvalitate", "parauga" without proper diacritics where the form requires them are errors).
- **False friends**: `aktuals` means "topical/relevant", not "actual" — actual → īsts/faktisks; `fabrikācija` means "falsification", NEVER use it for manufacturing — manufacturing → ražošana; `kompetence` means "competence/authority", not just "skill"; `konkurss` means "contest", not "tender" — tender/order → pasūtījums.
- **Calques from English**: business day → darba diena (not "biznesa diena"); visual proof → vizuāls makets (not "vizuāls pierādījums" for the pre-production artwork proof); onboarding → ievadīšana (dictionary: "OEM ievadīšanas ceļvedis" style).
- **Avoid Russian loanwords and Soviet-era industrial register**: use rūpnīca (established corpus term for factory — not "fabrika"/"cehs" register), uzņēmums for company (not "kontora"), vadība for management; never transliterate Russian terms.
- `sample` → `paraugs` — never `eksemplārs` in manufacturing copy; `lead time` → `izpildes termiņš`, `production lead time` → `ražošanas termiņš`; `quote` → `piedāvājums`.
- Formal lowercase "jūs" address everywhere mid-sentence.
- Western digits with space thousands and comma decimals: `12 500 m²`, `120 000+`, `18,0 PSI`, `0,50 PSI` — never `12,500` or `18.0` (English style).
- readTime is `X min. lasīšanas`; months are Latvian names with the `2026. gada septembris` construction.
- Percent spaced (`100 %`), en-dash ranges preserved (`25–35 dienas`).
- Keep every `${...}` expression and `{placeholder}` token byte-identical.
- Use the read/write file tools for all file work — NEVER PowerShell cmdlets (they corrupt UTF-8).

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
