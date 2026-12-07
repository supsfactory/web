# Korean (ko) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Korean.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Korean-specific rules and takes precedence on conflicts.

## Register and style

- **합니다체 (formal polite)**: use `-습니다/-ㅂ니다/-십시오` endings throughout. B2B manufacturer tone: confident, precise, no hype. (Mirror the register of `ko-ui.ts` / `ko-product.ts`.)
- Terminology authority: `src/product/dictionary/ko-ui.ts` and `src/product/dictionary/ko-product.ts`. Reuse their exact established terms.
- Korean uses standard ASCII punctuation (`.` `,` `?` `!`), with spaces between words. Do NOT use Japanese full-width punctuation.
- Attach particles directly to Korean words (`브리프를`, `공장은`). For Latin/acronym subjects the dictionaries use forms like `OEM 프로젝트 브리프를`, `MOQ 표`, `${SITE_NAME}은(는)` — follow those patterns.
- Put a space between Korean and Latin/number tokens (`12,500 m² 인플래터블 제조 공장`, `18.0 PSI`).

## Terminology (established in the ko dictionaries)

| English | Korean |
|---|---|
| inflatable | 인플래터블 |
| paddle board | 패들보드 |
| lead time | 리드타임 |
| sample | 샘플 |
| catalog | 카탈로그 |
| customization | 커스터마이징 |
| quality inspection | 품질 검사 |
| certification | 인증 |
| warranty | 보증 |
| private label | 프라이빗 레이블 |
| drop-stitch | 드롭스티치 (or Latin `drop-stitch` where the source keeps it Latin) |
| 1 business day | 1영업일 |
| within 1 business day | 1영업일 이내 |

- Latin abbreviations stay Latin: OEM, ODM, SUP, MOQ, QC, PSI, EVA, PVC, DTC, B2B, PO, NDA, T/T, BOM, AQL, IQC.
- Product/series names stay Latin — never transliterate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Dates: `September 2026` → `2026년 9월`; `Last updated: August 2026` → `최종 업데이트: 2026년 8월`.
- readTime: `8 min read` → `약 8분`.
- Ranges: keep the en dash — `25–35 days` → `25–35일`, `7–12 days` → `7–12일`, `5–10 units` → `5–10대`. (The ko dictionaries use en dash, NOT `~`.)
- Counters: boards/units → 대 (`90–100+대`); points → 점 (`100점 체크리스트`).
- Keep unit values verbatim: `12-15 PSI`, `18.0 PSI`, `150 m`, `12,500 m²`, `120/150 mm`, `0.9 mm–1.2 mm`.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes.

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.ko.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `2026년 9월`. Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.ko.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.ko.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.ko.md`) and case-use (`src/content/site/case-use/*.md` → `*.ko.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.ko.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
