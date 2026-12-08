# Indonesian (id) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Indonesian (Bahasa Indonesia).
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Indonesian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Indonesian**: capitalized `Anda` throughout; confident, precise manufacturer tone, no hype. (Mirror the register of `id-ui.ts` / `id-product.ts`.)
- Terminology authority: `src/product/dictionary/id-ui.ts` and `src/product/dictionary/id-product.ts`. Reuse their exact established terms verbatim.
- Standard ASCII punctuation (`.` `,` `?` `!`). No full-width characters.
- Latin/acronym terms attach directly without quotes: `OEM`, `MOQ`, `lead time`, `private label`, `drop-stitch`, `artwork`, `tooling`, `BOM`, `QC` — the dictionaries keep these Latin; do NOT force-translate them.
- Common B2B loanwords kept Latin per dictionaries: `inquiry`, `sourcing`, `platform`, `roll`, `pilot`, `co-branding`, `brief`.

## Terminology (established in the id dictionaries)

| English | Indonesian |
|---|---|
| inflatable (board) | tiup / papan SUP tiup |
| paddle board | papan paddle / papan SUP |
| lead time | lead time (Latin; also `waktu produksi` for "production lead time") |
| sample | sampel |
| catalog | katalog |
| customization | kustomisasi |
| quality inspection | inspeksi kualitas |
| quality control | kontrol kualitas |
| certification | sertifikasi |
| warranty | garansi |
| private label | private label (Latin) |
| drop-stitch | drop-stitch (Latin) |
| manufacturing | manufaktur |
| factory | pabrik |
| China | Tiongkok |
| minimum order quantity | kuantitas pesanan minimum (MOQ) |
| 1 business day | 1 hari kerja |
| within 1 business day | dalam 1 hari kerja |
| last updated | Terakhir diperbarui |
| case study | studi kasus |
| guide | panduan |
| news | berita |
| research | riset |

- Latin abbreviations stay Latin: OEM, ODM, SUP, MOQ, QC, PSI, EVA, PVC, DTC, B2B, PO, NDA, T/T, BOM, AQL, IQC, RF, SKU, RFQ.
- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Indonesian: Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember. `September 2026` stays `September 2026`; `Last updated: August 2026` → `Terakhir diperbarui: Agustus 2026`; `June 2026` → `Juni 2026`.
- readTime: `8 min read` → `8 menit baca`.
- Ranges: keep the en dash — `25–35 days` → `25–35 hari`, `7–12 days` → `7–12 hari`, `5–10 units` → `5–10 unit`, `90–100+` stays.
- Units: `unit` (not pcs) for boards; keep `pcs` only where the source uses pcs in an established dictionary phrase.
- Thousands separator is a period: `12,500 m²` → `12.500 m²`; `1,000+` → `1.000+`. Keep decimals as-is: `18.0 PSI`, `0.50 PSI`, `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm`.
- Percentages: `%` attaches directly to the number (`100%`).

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes.

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.id.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `September 2026` (Indonesian month). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.id.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.id.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.id.md`) and case-use (`src/content/site/case-use/*.md` → `*.id.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.id.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
