# Slovak (sk) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Slovak.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Slovak-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Slovak** (standard Slovak Latin script): polite, confident manufacturer tone matching `sk-ui.ts` / `sk-product.ts`. Address the reader with the formal "vy" form and possessives — lowercase "vy/váš/vaša/vaše" mid-sentence per modern Slovak convention and dictionary precedent (váš projekt, vaša objednávka, vaša značka, váš trh); capitalize only at sentence start. Use natural Slovak prose — do not calque English and do not drift into Czech (deska, von, která are Czech — Slovak is doska, bez, ktorá).
- Terminology authority: `src/product/dictionary/sk-ui.ts` and `src/product/dictionary/sk-product.ts`. Reuse their exact established terms verbatim (továreň, výroba, výrobca, kvalita, katalóg, sprievodca, vzorka, objednávka, ponuka, akonta, lehota, dodacia lehota, výrobná lehota, technická špecifikácia, záruka, doska, platforma, značka, balenie, forma, nástroje, sériová výroba, inšpekcia, certifikát, kontrola kvality, pracovný deň).
- Slovak is written in the Latin script with the diacritics **á ä č ď é í ľ ň ó ô š ť ú ý ž** — always use the real characters, never ASCII lookalikes (no `a` for `á`, no `c` for `č`, no `l` for `ľ`, no `t` for `ť`). Write `objednávka`, `kvalita`, `špecifikácia`, `príslušenstvo`, `množstvo`, `zaisťuje`.
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `EVA`, `PVC`, `BOM`, `PO`, `RFQ`, `T/T`, `B2B`, `NDA`, `AQL`, `drop-stitch`, `checklist`, `sourcing`, `branding`, `pilot` (pilotné série), `follow-up`. The dictionaries translate `board` → `doska`, `lead time` → `lehota` / `dodacia lehota` / `výrobná lehota`, `sample` → `vzorka`, `artwork` → `grafika` (or `grafický podklad`), `tooling` → `nástroje` / `výroba nástrojov`, `mass production` → `sériová výroba`, `warranty` → `záruka`, `packaging` → `balenie`, `private label` → `súkromná značka`, `prototype` → `prototyp`, `fleet` → `flotila`, `brand` → `značka`, `mould` → `forma` — prefer the Slovak term except where the dictionary keeps the English word.
- Slovak punctuation: standard `?` question mark, standard quotes. Use the em/en dash styles of the source; match the th/de/hr siblings' quoting style.

## Terminology (established in the sk dictionaries)

| English | Slovak |
|---|---|
| factory | továreň / závod |
| production | výroba |
| manufacturing | výroba / výrobný |
| manufacturer | výrobca |
| quality | kvalita |
| quantity | množstvo |
| price | cena |
| catalog | katalóg |
| guide | sprievodca |
| proof | dôkaz |
| company | spoločnosť |
| market | trh |
| buyer/customer | kupujúci / zákazník / klient |
| deposit | akonta |
| delivery | dodanie / dodávka |
| lead time | lehota / dodacia lehota |
| sample lead time | lehota vzorky |
| inspection | inšpekcia / kontrola |
| certification | certifikácia / certifikát |
| approved | schválený |
| confirmed | potvrdený |
| knowledge | vedomosti |
| news | novinky |
| technology | technológia |
| development | vývoj |
| last updated | Naposledy aktualizované: |
| last verified | Posledné overenie |
| what is SUP | Čo je nafukovací SUP? |
| within 1 business day | do jedného pracovného dňa |
| 1 business day | 1 pracovný deň |
| day(s) | deň / dni / dní |
| hour(s) | hodina / hodiny / hodín |
| minute(s) | minúta / minúty / minút |
| year | rok |
| board | doska |
| units (boards) | ks / kusy |
| China | Čína |
| Qingdao | Qingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Slovak (lowercase, dictionary precedent `Naposledy aktualizované: august 2026`): január, február, marec, apríl, máj, jún, júl, august, september, október, november, december. `September 2026` → `september 2026`; `August 2026` → `august 2026`.
- readTime: `8 min read` → `8 min čítania`.
- Ranges: keep the en dash — `25–35 days` → `25–35 dní`, `7–12 days` → `7–12 dní`, `5–10 units` → `5–10 ks`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — the Slovak thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+` (dictionary precedent `12 500 m²`, `1 000+ ks / rok`). The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards are `ks` (pieces) or `doska` per dictionary style (`90–100+ ks`, `pilotné série od 20–50 ks`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.sk.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `september 2026` (Slovak lowercase month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.sk.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.sk.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.sk.md`) and case-use (`src/content/site/case-use/*.md` → `*.sk.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.sk.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Common pitfalls

- Never strip diacritics — write `objednávka`, `kvalita`, `príslušenstvo`, `špecifikácia`, `riešenie`, `ďalší`, `žiadny` with the real characters á ä č ď é í ľ ň ó ô š ť ú ý ž.
- Do not drift into Czech vocabulary or spelling: `doska` (not deska), `ktorý/ktorá` (not který/která), `vlastný` endings per Slovak declension (vlastná forma, vlastné balenie), `čo je` (not co je) — when unsure, prefer the exact form used in the sk dictionaries.
- Decimal comma and space thousands: `18,0 PSI`, `0,50 PSI`, `120 000+`, `12 500 m²` — never `18.0` or `120,000+`.
- Lowercase "vy" addressing mid-sentence (vaša značka, váš projekt); only sentence-initial "Vy/Vaša" is capitalized.
- Keep the established English terms the dictionaries keep (`checklist`, `sourcing`, `branding`, `drop-stitch`, `pilot`, `MOQ`); translate `board` → `doska`, `artwork` → `grafika`, `tooling` → `nástroje`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
