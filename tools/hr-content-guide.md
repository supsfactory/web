# Croatian (hr) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Croatian.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Croatian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Croatian** (standard Croatian Latin script): polite, confident manufacturer tone matching `hr-ui.ts` / `hr-product.ts`. Address the reader with the formal "Vi" form and possessives (vaš projekt, vaša narudžba, vaš brend, vaše tržište). Use natural Croatian prose — do not calque English.
- Terminology authority: `src/product/dictionary/hr-ui.ts` and `src/product/dictionary/hr-product.ts`. Reuse their exact established terms verbatim (tvornica, proizvodnja, kvaliteta, katalog, vodič, uzorak, narudžba, ponuda, akontacija, rok isporuke, rok uzorkovanja, tehnička specifikacija, jamstvo, daska, platforma, brend, pakiranje, kalup, serijska proizvodnja, inspekcija, certifikat, radni dan).
- Croatian is written in the Latin script with the diacritics **č ć đ š ž** — always use the real characters, never ASCII lookalikes (no `c` for `č`, no `dj` for `đ`). Write `narudžba`, `kvaliteta`, `provjera`, `dodatak`, `cijena`, `vrsta`, `završava`.
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `EVA`, `PVC`, `BOM`, `PO`, `RFQ`, `T/T`, `B2B`, `NDA`, `AQL`, `private label`, `drop-stitch`, `checklist`, `MOQ lista`, `platform` (prefer `platforma` where the dictionary does), `pilot` (pilot serija). The dictionaries translate `board` → `daska`, `lead time` → `rok isporuke` (or `rok`), `sample` → `uzorak`, `artwork` → `grafika`, `tooling` → `alati` / `izrada alata`, `mass production` → `serijska proizvodnja`, `warranty` → `jamstvo`, `packaging` → `pakiranje`, `prototype` → `prototip`, `fleet` → `flota`, `brand` → `brend` — prefer the Croatian term except where the dictionary keeps the English word.
- Croatian punctuation: standard `?` question mark, standard quotes. Use the em/en dash styles of the source; match the th/de/el siblings' quoting style.

## Terminology (established in the hr dictionaries)

| English | Croatian |
|---|---|
| factory | tvornica |
| production | proizvodnja |
| manufacturing | proizvodnja / izrada |
| manufacturer | proizvođač |
| quality | kvaliteta |
| quantity | količina |
| price | cijena |
| catalog | katalog |
| guide | vodič |
| proof | dokaz |
| company | tvrtka |
| market | tržište |
| buyer/customer | kupac / klijent |
| deposit | akontacija |
| delivery | isporuka |
| lead time | rok isporuke |
| sample lead time | rok uzorkovanja |
| inspection | inspekcija |
| certification | certifikacija / certifikat |
| approved | odobren |
| confirmed | potvrđen |
| knowledge | znanje |
| news | vijesti |
| technology | tehnologija |
| development | razvoj |
| last updated | Zadnja izmjena |
| last verified | Zadnja provjera |
| what is SUP | Što je nadvodeni SUP? / Što je SUP? |
| within 1 business day | u roku od jednog radnog dana |
| 1 business day | 1 radni dan |
| day(s) | dan/dana |
| hour(s) | sat/sati |
| minute(s) | minuta |
| year | godina |
| board | daska |
| units (boards) | komada / kom |
| China | Kina |
| Qingdao | Qingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Croatian (lowercase, dictionary precedent `Zadnja izmjena: kolovoz 2026`): siječanj, veljača, ožujak, travanj, svibanj, lipanj, srpanj, kolovoz, rujan, listopad, studeni, prosinac. `September 2026` → `rujan 2026`; `August 2026` → `kolovoz 2026`.
- readTime: `8 min read` → `8 min čitanja`.
- Ranges: keep the en dash — `25–35 days` → `25–35 dana`, `7–12 days` → `7–12 dana`, `5–10 units` → `5–10 komada`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — Croatian thousands separator is the period: `12,500 m²` → `12.500 m²`; `120,000+` → `120.000+`; `1,000+` → `1.000+`. The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards are `komada` (sg. `kom`) or `daska` per dictionary style (`90–100+ komada`, `pilot serije od 20–50 komada`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.hr.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `rujan 2026` (Croatian lowercase month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.hr.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.hr.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.hr.md`) and case-use (`src/content/site/case-use/*.md` → `*.hr.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.hr.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
