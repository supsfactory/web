# Filipino (tl) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Filipino.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Filipino-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Filipino** (Tagalog-based): polite, confident manufacturer tone matching `tl-ui.ts` / `tl-product.ts`. Use `kayo`/`iyong`/`mo` for "you"/"your" where the source addresses the reader; use `kami`/`amin` for "we"/"our".
- Terminology authority: `src/product/dictionary/tl-ui.ts` and `src/product/dictionary/tl-product.ts`. Reuse their exact established terms verbatim.
- Filipino business writing naturally code-switches: keep English technical terms that the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `EVA`, `PVC`, `BOM`, `PO`, `RFQ`, `T/T`, `B2B`, `NDA`, `AQL`, `lead time`, `sample`, `warranty`, `packaging`, `graphics`, `artwork`, `mould`, `tooling`, `roll`, `board`, `prototype`, `mass production`, `pressure test`, `checklist`, `platform`, `private label`, `drop-stitch`, `fleet`, `brand`, `MOQ sheet`. Never force-translate these into Tagalog neologisms.
- Translate function words, general vocabulary, and sentence structure into natural Filipino: `ang`, `ng`, `sa`, `mga`, `ay`, `para`, `dahil`, `kaya`, `kapag`, `habang`, `kung`, `bawat`, `lahat`, `araw`, `oras`, `taon`.
- Use the `mga` pluralizer where natural (`Mga Resource`, `Mga Sample`, `Mga Partnership`).
- Keep normal Latin punctuation: periods, commas, question marks. No full-width characters.

## Terminology (established in the tl dictionaries)

| English | Filipino |
|---|---|
| factory | pabrika |
| production | produksyon |
| manufacturing | paggawa / manufacturing (keep English in tight technical phrasing) |
| manufacturer | tagagawa |
| quality | kalidad |
| quantity | dami |
| price | presyo |
| catalog | katalogo |
| guide | gabay |
| proof | patunay |
| company | kumpanya |
| market | merkado |
| buyer/customer | mamimili / kliyente |
| deposit | deposito |
| delivery | paghahatid |
| inspection | pagsusuri |
| certification | sertipikasyon |
| approved | aprubado |
| confirmed | kumpirmado |
| knowledge | kaalaman |
| news | balita |
| technology | teknolohiya |
| development | pag-unlad / pagdevelop (match dictionary style) |
| last updated | Huling update |
| last verified | Huling beripikasyon |
| what is SUP | Ano ang Inflatable SUP? / Ano ang SUP? |
| within 1 business day | sa loob ng isang business day |
| 1 business day | isang business day |
| day(s) | araw |
| hour(s) | oras |
| minute(s) | minuto |
| year | taon |
| China | China |
| Qingdao | Qingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Filipino: Enero, Pebrero, Marso, Abril, Mayo, Hunyo, Hulyo, Agosto, Setyembre, Oktubre, Nobyembre, Disyembre. Gregorian years (dictionary precedent: `Huling update: Agosto 2026`). `September 2026` → `Setyembre 2026`; `June 2026` → `Hunyo 2026`.
- readTime: `8 min read` → `8 minutong babasahin`.
- Ranges: keep the en dash — `25–35 days` → `25–35 araw`, `7–12 days` → `7–12 araw`, `5–10 units` → `5–10 unit`, `90–100+` stays.
- Numbers: Arabic numerals; keep the comma thousands separator (`12,500 m²` stays `12,500 m²`; `1,000+` stays `1,000+`). Keep decimals as-is: `18.0 PSI`, `0.50 PSI`, `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm`.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards are `unit` or `board` per dictionary style (`90–100+ unit`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.tl.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `Setyembre 2026` (Filipino month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.tl.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.tl.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.tl.md`) and case-use (`src/content/site/case-use/*.md` → `*.tl.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.tl.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
