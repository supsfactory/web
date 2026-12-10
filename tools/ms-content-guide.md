# Malay (ms) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Malay (Bahasa Melayu).
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Malay-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Malay**: polite, confident manufacturer tone. Address the reader with the formal "anda" — lowercase, Malay never capitalizes it — and its possessives: jenama anda, projek anda, pesanan anda, logo anda, hantar kepada kami, hubungi kami, kongsikan logo anda. Never use the informal kau/awak/engkau. (Mirror the register of `src/product/dictionary/ms-ui.ts` and `src/product/dictionary/ms-product.ts`.)
- Terminology authority: `src/product/dictionary/ms-ui.ts` and `src/product/dictionary/ms-product.ts`. Reuse their exact established terms verbatim and consistently across the corpus.
- Malay is written in the **Latin script**. Standard ASCII punctuation (`.` `,` `?` `!`); no full-width characters.
- Keep Latin as-is, never translated: brands (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), B2B terms (`SUP`, `OEM`, `ODM`, `MOQ`, `B2B`, `SKU`, `EVA`, `PVC`, `TPU`, `BOM`, `UV`, `QC`, `PSI`, `PO`, `NDA`, `RFQ`, `RF`, `T/T`, `drop-stitch`, `all-around`, `touring`, `platform`, `pilot`), standards and certifications (`CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`).
- Translate the domain vocabulary: `board` → `papan`, `SUP board` → `papan SUP`, `paddle board` → `papan dayung`, `factory` → `kilang`, `manufacturer` → `pengeluar`, `quality` → `kualiti`, `quality control` → `kawalan kualiti`, `sample` → `sampel`, `sampling` → `pensampelan`, `lead time` → `masa penghantaran`, `production lead time` → `masa pengeluaran`, `warranty` → `jaminan`, `inquiry` → `pertanyaan`, `mould` → `acuan`, `material roll` → `gulungan material`, `tooling` → `perkakasan`, `mass production` → `pengeluaran besar-besaran`, `packaging` → `pembungkusan`, `prototype` → `prototaip`, `brand` → `jenama`, `fleet` → `armada`, `delivery` → `penghantaran`, `development` → `pembangunan`, `production` → `pengeluaran`, `material` → `material` (kept Latin), `quantity` → `kuantiti`, `price` → `harga`, `catalog` → `katalog`, `guide` → `panduan`, `proof` → `bukti`, `visual proof` → `bukti visual`, `company` → `syarikat`, `market` → `pasaran`, `buyer` → `pembeli`, `customer` → `pelanggan`, `deposit` → `deposit` (kept Latin), `order` → `pesanan`, `offer/quote` → `sebut harga`, `inspection` → `pemeriksaan`, `certification` → `pensijilan`, `approved` → `diluluskan`, `confirmed` → `disahkan`, `construction` → `pembinaan`, `pressure` → `tekanan`.

## Terminology

| English | Malay |
|---|---|
| board | papan |
| SUP board | papan SUP |
| paddle board | papan dayung |
| factory | kilang |
| manufacturer | pengeluar |
| quality | kualiti |
| quality control | kawalan kualiti |
| sample | sampel |
| sampling | pensampelan |
| inquiry | pertanyaan |
| warranty | jaminan |
| deadline / lead time | masa penghantaran |
| production lead time | masa pengeluaran |
| delivery | penghantaran |
| stock | stok |
| brand | jenama |
| development | pembangunan |
| production | pengeluaran |
| material | material (Latin) |
| material roll | gulungan material |
| mould | acuan |
| tooling | perkakasan |
| quantity | kuantiti |
| price | harga |
| catalog | katalog |
| guide | panduan |
| proof | bukti |
| company | syarikat |
| market | pasaran |
| buyer | pembeli |
| customer | pelanggan |
| deposit | deposit (Latin) |
| order | pesanan |
| offer / quote | sebut harga |
| minimum order quantity | kuantiti pesanan minimum (MOQ) |
| inspection | pemeriksaan |
| certification | pensijilan |
| approved / confirmed | diluluskan / disahkan |
| construction | pembinaan |
| pressure | tekanan |
| customization | penerapan |
| custom | tersuai |
| knowledge | pusat pengetahuan |
| news | berita |
| technology | teknologi |
| case study | kajian kes |
| fleet | armada |
| rental | sewaan |
| resort | resort (Latin — established corpus usage) |
| club | kelab |
| school | sekolah |
| distributor | pengedar |
| retailer | peruncit |
| last updated | Kemas kini terakhir |
| last verified | Pengesahan terakhir |
| what is SUP | Apakah Itu SUP Tiup? |
| within 1 business day | dalam masa 1 hari bekerja |
| 1 business day | 1 hari bekerja |
| day(s) | hari |
| hour(s) | jam |
| minute(s) | minit |
| year | tahun |
| MOQ guide | Panduan MOQ |
| units (boards) | unit |
| China | China |
| Qingdao | Qingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Qingdao).

## Formats

- Months in Malay: Januari, Februari, Mac, April, Mei, Jun, Julai, Ogos, September, Oktober, November, Disember. In content metadata use the bare month + year: `September 2026` stays `September 2026`; `August 2026` → `Ogos 2026`; `June 2026` → `Jun 2026`.
- readTime: `8 min read` → `8 minit baca`.
- Ranges: keep the en dash — `25–35 days` → `25–35 hari`, `7–12 days` → `7–12 hari`, `5–10 units` → `5–10 unit`, `90–100+` stays.
- Numbers: Western (Arabic) digits. The thousands separator is the comma: `12,500 m²` stays `12,500 m²`; `120,000+` stays `120,000+`; `1,000+` stays `1,000+`. The decimal separator is the point: `18.0` stays `18.0`; `0.50` stays `0.50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`50%`, `95%`, `100%`).
- Units: boards are `unit` (not pcs); keep `pcs` only where the source uses pcs in an established phrase.
- All figures stay identical to the English source: quantities, dimensions, pressures, capacities, dates, percentages.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.ms.yaml`): translate all human-readable VALUES only — structure, keys, key order and array lengths stay unchanged. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `September 2026` (Malay month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.ms.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.ms.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.ms.md`) and case-use (`src/content/site/case-use/*.md` → `*.ms.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.ms.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers (readTime as `X minit baca`). Never touch `pages.yaml`.

## Malay grammar notes for translators

- **Formal address**: "anda" everywhere, lowercase — jenama anda, pesanan anda, pasaran anda. Never kau/awak/engkau.
- **Predicates**: use `ialah` for identity/noun predicates ({siteName} ialah pengeluar SUP), `adalah` for other predicates (MOQ adalah 90–100+ unit). Mirror the dictionaries.
- **Affixes attach directly**: me(N)-, ber-, di-, pe(N)-, ke-...an, se-, -nya, -kan/-i all join the stem without hyphens or apostrophes (mengeluarkan, penghantaran, diluluskan, pembungkusan, tersuai). Hyphenate only true compound words where the dictionaries do.
- **Passive factory processes**: use di- passives for things the factory does to boards (dibina, diuji, dihantar, dibungkus, disahkan, ditolak secara automatik).
- **Plural**: reduplicate only when the source stresses plurality (papan-papan, jenama-jenama); otherwise the bare noun covers singular and plural.
- **ke-...-an abstractions**: kualiti, kuantiti, kestabilan, kelajuan, keperluan, keupayaan — the established corpus abstractions; prefer them over descriptive phrases.

## Script and language integrity

- Prose is Latin script only. Beyond the kept-Latin B2B terms, brands, product names, standards, URLs, slugs and emails, no other script appears.
- Scripts Malay never uses — their presence marks contamination: Cyrillic (а-я), Greek (α-ω), Hebrew, Arabic, Thai, Hangul, kana, CJK.
- Indonesian is a separate language, not a source for Malay copy. Indonesian-only forms mark contamination and must never appear: kualitas (Malay: kualiti), pabrik (kilang), perusahaan (syarikat), sertifikasi (pensijilan), pengemasan (pembungkusan), garansi (jaminan), bisa (boleh), tanggal (tarikh), karena (kerana), kamu (anda). The corpus Malay forms above are authoritative.

## Common pitfalls

- Never slip into Indonesian: kilang not pabrik; kualiti not kualitas; pensijilan not sertifikasi; pembungkusan not pengemasan; jaminan not garansi; boleh not bisa; tarikh not tanggal; kerana not karena; syarikat not perusahaan.
- `sample` → `sampel` — never `contoh` (contoh means "example"); `resort` stays `resort` (established corpus usage — do not force pusat peranginan); `lead time` → `masa penghantaran`, `production lead time` → `masa pengeluaran`.
- Formal lowercase "anda" address everywhere.
- Western digits with comma thousands and point decimals: `12,500 m²`, `120,000+`, `18.0 PSI`, `0.50 PSI` — never `12.500` or `18,0` (Indonesian style).
- readTime is `X minit baca`; months are Malay names (`Mac`, `Ogos`, `Jun`).
- Percent attached (`50%`), en-dash ranges preserved (`25–35 hari`).
- Keep every `${...}` expression and `{placeholder}` token byte-identical.
- Use the read/write file tools for all file work — NEVER PowerShell cmdlets (they corrupt UTF-8).

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
