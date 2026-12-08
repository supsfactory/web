# Thai (th) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Thai.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Thai-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Thai**: polite, confident manufacturer tone matching `th-ui.ts` / `th-product.ts`. Use คุณ for "you" where the source addresses the reader.
- Terminology authority: `src/product/dictionary/th-ui.ts` and `src/product/dictionary/th-product.ts`. Reuse their exact established terms verbatim.
- Thai script: no spaces between words inside a clause; use a space between sentences/clauses. Keep a space around embedded Latin tokens exactly as the dictionaries do (e.g. `การผลิต OEM ของเรา`, `ล็อตนำร่องตั้งแต่ 20–50 ลำ`).
- Do NOT add sentence-final periods (Thai web copy in the dictionaries uses none). Keep `?` and `!` where the source uses them. No full-width characters.
- Latin/acronym terms attach directly per dictionaries: `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `EVA`, `PVC`, `BOM`, `PO`, `RFQ`, `T/T`, `B2B`, `DTC`, `NDA`, `AQL`, `IQC`, `SKU` — keep Latin, never force-translate.
- Common B2B loanwords kept Latin: `lead time` may stay Latin in tight commercial phrasing, but prefer `ระยะเวลาผลิต` per dictionary; `private label` → ไพรเวตเลเบล (dictionary transliteration); `drop-stitch` → ดรอปสติตช์; `artwork` → อาร์ตเวิร์ก.

## Terminology (established in the th dictionaries)

| English | Thai |
|---|---|
| inflatable (board) | เปิดปีก / SUP เปิดปีก / บอร์ดพาเดิลเปิดปีก |
| paddle board | บอร์ดพาเดิล / บอร์ด SUP |
| manufacturer | ผู้ผลิต |
| factory | โรงงาน |
| sample | ตัวอย่าง |
| pilot (lot/run) | นำร่อง / ล็อตนำร่อง |
| mould | แม่พิมพ์ |
| production lead time | ระยะเวลาผลิต |
| sample lead time | ระยะเวลาตัวอย่าง |
| minimum order quantity | จำนวนสั่งซื้อขั้นต่ำ (MOQ) |
| quality control | การควบคุมคุณภาพ |
| quality inspection | การตรวจสอบคุณภาพ |
| certification | การรับรอง |
| warranty | การรับประกัน |
| catalog | แคตตาล็อก |
| customization | การปรับแต่ง |
| private label | ไพรเวตเลเบล |
| drop-stitch | ดรอปสติตช์ |
| platform | แพลตฟอร์ม |
| series | ซีรีส์ |
| case study | กรณีศึกษา |
| guide | คู่มือ |
| news | ข่าวสาร |
| research | งานวิจัย |
| technology | เทคโนโลยี |
| knowledge | ความรู้ |
| resort | รีสอร์ท |
| brand | แบรนด์ |
| retail | ค้าปลีก |
| distributor | ตัวแทนจำหน่าย |
| rental operators | ผู้ประกอบการให้เช่า |
| fleet | กองเรือ |
| China | ประเทศจีน / จีน |
| Qingdao | ชิงเต่า |
| 1 business day | 1 วันทำการ |
| within 1 business day | ภายใน 1 วันทำการ |
| last updated | อัปเดตล่าสุด |
| Bill of Materials | บิลวัสดุ (BOM) |

- Product/series names stay Latin — never transliterate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Thai: มกราคม, กุมภาพันธ์, มีนาคม, เมษายน, พฤษภาคม, มิถุนายน, กรกฎาคม, สิงหาคม, กันยายน, ตุลาคม, พฤศจิกายน, ธันวาคม. Gregorian years (dictionary precedent: `อัปเดตล่าสุด: สิงหาคม 2026`). `September 2026` → `กันยายน 2026`; `June 2026` → `มิถุนายน 2026`.
- readTime: `8 min read` → `อ่าน 8 นาที`.
- Ranges: keep the en dash — `25–35 days` → `25–35 วัน`, `7–12 days` → `7–12 วัน`, `5–10 units` → `5–10 ลำ` (boards use the Thai classifier ลำ), `90–100+` stays.
- Numbers: Arabic numerals; keep the comma thousands separator (`12,500 m²` → `12,500 ตร.ม.` per dictionary; `1,000+` stays `1,000+`). Keep decimals as-is: `18.0 PSI`, `0.50 PSI`, `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm`.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards counted with the classifier ลำ where natural Thai requires it; keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes.

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.th.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `กันยายน 2026` (Thai month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.th.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.th.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.th.md`) and case-use (`src/content/site/case-use/*.md` → `*.th.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.th.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
