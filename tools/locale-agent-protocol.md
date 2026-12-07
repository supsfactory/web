# Locale Batch-Agent Protocol (shared)

Common instructions for content-translation batch agents. Read this file fully before starting. Your prompt names the locale, the authoritative guide, and your exact file list (or TS file/block list).

## Section A — Content-file batches (YAML / MDX / MD)

1. Read FIRST, in this order:
   - The locale content guide named in your prompt (e.g. `tools/ko-content-guide.md`) — register, terminology, formats, file-type conventions. It is authoritative.
   - The locale dictionaries `src/product/dictionary/<xx>-ui.ts` and `src/product/dictionary/<xx>-product.ts` — reuse their established terms verbatim.
   - One already-completed sibling locale file of the same type if one exists (e.g. the `.de.` or `.ja.` counterpart of your first file) — match its structural conventions (what stays English, how frontmatter is handled).
2. The BASE for every translation is the English source file (`name.yaml`, `name.mdx`, `name.md`). Translate only VALUES. Never change: keys, key order, array lengths, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, emails, phones, ISO dates (`2026-06-01`), unit values, SKU codes, brand names (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), product/series names (Latin, never transliterated), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM).
3. Keep quoting style identical line-by-line: a quoted value stays quoted, an unquoted value stays unquoted, a `|` block stays `|`. Keep HTML tags/attributes and element counts intact inside `body: |` / `content_html: |` blocks — translate only text nodes. In MDX/MD keep headings, paragraphs, lists, tables, and links 1:1 — translate link text, never URLs.
4. Frontmatter conventions by type are in the locale guide (news category/tags translated; technology/case-use category/tags are lowercase slugs — NOT translated; author exactly `Vatrad Team`).
5. Write the target file with the correct suffix (e.g. `name.ko.yaml`, `name.ko.mdx`, `name.ko.md`) in the same directory as the source. Use the read/write file tools — NEVER PowerShell cmdlets (they corrupt UTF-8). Write real Unicode characters (no `\uXXXX` escapes), LF line endings, exactly one final newline, no BOM.
6. Process files one at a time: read source → write target → next file. Do not batch-read everything first.
7. Do not edit ANY file outside your assigned list. Do not touch the English sources, sibling locales, tests, or config.

Report back: one line per file — `<filename>: ok` or `<filename>: FAILED <reason>`, then `DONE <n>/<n>`.

## Section B — TS data-layer batches

1. Read FIRST: the locale content guide named in your prompt, plus the locale dictionaries (`src/product/dictionary/<xx>-ui.ts`, `src/product/dictionary/<xx>-product.ts`) for terminology, plus the `hu:` (or another completed sibling) entries in your target file(s) as the structural model.
2. The BASE is always the English (`en:`) entry in the same block, with the `hu:` entry as the structural sibling model. Every block that has `en:` + `hu:` gets a new locale entry — EXCEPT any block on your prompt's explicit skip list.
3. Insert the new locale entry immediately AFTER the `hu:` entry (or after the last completed locale entry if your prompt says so) and BEFORE the block's column-0 closing `}` or the next sibling key. Use the edit tool with a unique anchor — include enough surrounding context (the tail of the previous entry + the closing brace line) so the anchor matches exactly once. NEVER rewrite a whole file, never use PowerShell to edit, never reformat untouched code.
4. Re-point interpolations: `${fHu.*}` → `${fXx.*}` (per your locale's alias), `${FACTS_LOCALE.hu.*}` → `${FACTS_LOCALE.xx.*}`, `${<other>.*}` accordingly. Keep every `${SITE_NAME}`, `${SITE_DOMAIN}`, `${BRAND_*}`, `${...}` expression otherwise verbatim.
5. Match sibling structure exactly: same keys, same order, same nesting depth, same array lengths, same string-literal vs template-literal style per line. Translate values into the target locale per the guide.
6. For `FACTS_LOCALE`-typed records: extend the type union with `| 'xx'` (alphabetical position) before adding the entry, unless the union already has it.
7. After each file, mentally verify the entry count matches the sibling locale (e.g. same number of projects/FAQs/rows as `hu:`).
8. Do not edit ANY file, block, or line outside your assignment. Do not fix unrelated code, do not reformat, do not add comments.

Report back: one line per file or block — `<file>:<block>: ok` or `FAILED <reason>`, then `DONE <n>/<n>`.
