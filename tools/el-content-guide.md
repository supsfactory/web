# Greek (el) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Greek.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Greek-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Greek** (modern monotonic Greek): polite, confident manufacturer tone matching `el-ui.ts` / `el-product.ts`. Address the reader with formal plural or impersonal constructions (η εταιρεία σας, η παραγγελία σας). Use ελληνικά prose naturally — do not transliterate English.
- Terminology authority: `src/product/dictionary/el-ui.ts` and `src/product/dictionary/el-product.ts`. Reuse their exact established terms verbatim (εργοστάσιο, παραγωγή, ποιότητα, κατάλογος, δείγμα, εγγύηση, παραγγελία, προσφορά, προκαταβολή, ημέρες, εργάσιμη ημέρα, χρόνος παράδοσης, τεχνική προδιαγραφή, μονάδα OEM/ODM).
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `EVA`, `PVC`, `BOM`, `PO`, `RFQ`, `T/T`, `B2B`, `NDA`, `AQL`, `lead time`, `sample`, `warranty`, `packaging`, `graphics`, `artwork`, `mould`, `tooling`, `roll`, `board`, `prototype`, `mass production`, `pressure test`, `checklist`, `platform`, `private label`, `drop-stitch`, `fleet`, `brand`, `MOQ sheet`. The dictionary style keeps the English word inside Greek sentences where established; otherwise prefer the Greek term.
- Greek punctuation: use the Greek question mark `;` (U+037E) or the standard `?` — follow the dictionary (it uses `;` for questions inside Greek prose; check matches). Use «» or standard quotes only where the source uses quotes; match the th/de siblings' quoting style.
- Use proper Greek diacritics (monotonic: ά έ ή ί ό ύ ώ, plus ϋ ϊ where needed).

## Terminology (established in the el dictionaries)

| English | Greek |
|---|---|
| factory | εργοστάσιο |
| production | παραγωγή |
| manufacturing | κατασκευή / παραγωγή |
| manufacturer | κατασκευαστής |
| quality | ποιότητα |
| quantity | ποσότητα |
| price | τιμή |
| catalog | κατάλογος |
| guide | οδηγός |
| proof | απόδειξη |
| company | εταιρεία |
| market | αγορά |
| buyer/customer | αγοραστής / πελάτης |
| deposit | προκαταβολή |
| delivery | παράδοση |
| inspection | επιθεώρηση / έλεγχος |
| certification | πιστοποίηση |
| approved | εγκεκριμένος |
| confirmed | επιβεβαιωμένος |
| knowledge | γνώσεις |
| news | νέα |
| technology | τεχνολογία |
| development | ανάπτυξη |
| last updated | Τελευταία ενημέρωση |
| last verified | Τελευταία επαλήθευση |
| what is SUP | Τι είναι το Inflatable SUP; / Τι είναι το SUP; |
| within 1 business day | εντός μίας εργάσιμης ημέρας |
| 1 business day | 1 εργάσιμη ημέρα |
| day(s) | ημέρα/ημέρες |
| hour(s) | ώρα/ώρες |
| minute(s) | λεπτό/λεπτά |
| year | έτος / χρόνια |
| China | Κίνα |
| Qingdao | Qingdao (or Τσινγκτάο — prefer Latin Qingdao, matching dictionary) |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Greek (nominative, dictionary precedent `Τελευταία ενημέρωση: Αύγουστος 2026`): Ιανουάριος, Φεβρουάριος, Μάρτιος, Απρίλιος, Μάιος, Ιούνιος, Ιούλιος, Αύγουστος, Σεπτέμβριος, Οκτώβριος, Νοέμβριος, Δεκέμβριος. `September 2026` → `Σεπτέμβριος 2026`; `June 2026` → `Ιούνιος 2026`.
- readTime: `8 min read` → `8 λεπτά ανάγνωση`.
- Ranges: keep the en dash — `25–35 days` → `25–35 ημέρες`, `7–12 days` → `7–12 ημέρες`, `5–10 units` → `5–10 μονάδες`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — Greek thousands separator is the period: `12,500 m²` → `12.500 m²`; `120,000+` → `120.000+`; `1,000+` → `1.000+`. Keep decimals as-is: `18.0 PSI`, `0.50 PSI`, `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm`.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards are `μονάδες` (units) or `board`; keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.el.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `Σεπτέμβριος 2026` (Greek nominative month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.el.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.el.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.el.md`) and case-use (`src/content/site/case-use/*.md` → `*.el.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.el.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
