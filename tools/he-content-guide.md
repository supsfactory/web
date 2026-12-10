# Hebrew (he) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Hebrew.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Hebrew-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Hebrew**: polite, confident manufacturer tone. Address the reader with the formal plural "אתם" and its possessives "שלכם" — המותג שלכם, הלוגו שלכם, הפרויקט שלכם, ההזמנה שלכם, נשלח לכם, צרו איתנו קשר. Use plural imperative forms (שלחו, אשרו, צרו, התחילו). Hebrew has no mid-sentence capitalization and no polite singular/plural case distinction — never capitalize Hebrew words; only Latin proper names and sentence-initial Latin words carry capitals.
- Terminology authority: the established Hebrew terms below (reuse them verbatim and consistently across the corpus). Hebrew keeps the shared B2B Latinity — see the kept-Latin lists.
- Hebrew is written in the **Hebrew script** — א ב ג ד ה ו ז ח ט י כ ל מ נ ס ע פ צ ק ר ש ת (+ final forms ך ם ן ף ץ). Always write real Hebrew characters; NEVER transliterate prose into Latin (write `לוח`, not `luach`; `ייצור`, not `yetzura`; `מפעל`, not `mifal`). Never transliterate kept-Latin terms into Hebrew letters (write `MOQ`, not `מו"ק`; `SUP`, not `סאפ`). Write **ktiv male** (full orthography) without niqqud/vowel points.
- Keep Latin as-is, never translated or transliterated: brands (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), B2B terms (`SUP`, `OEM`, `ODM`, `MOQ`, `B2B`, `SKU`, `EVA`, `PVC`, `TPU`, `BOM`, `UV`, `bungee`, `leash`, `all-around`, `touring`), standards and certifications (`CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`).
- Translate the domain vocabulary: `board` → `לוח`, `SUP board` → `לוח SUP`, `factory` → `מפעל`, `manufacturer` → `יצרן`, `quality` → `איכות`, `quality control` → `בקרת איכות`, `sample` → `דגימה`, `lead time` → `זמן אספקה`, `warranty` → `אחריות`, `inquiry` → `פנייה`, `mould` → `תבנית`, `material roll` → `גליל חומר`, `mass production` → `ייצור סדרתי`, `packaging` → `אריזה`, `prototype` → `אב-טיפוס`, `brand` → `מותג`, `fleet` → `צי`, `delivery` → `אספקה` / `משלוח`, `stock` → `מלאי`, `development` → `פיתוח`, `production` → `ייצור`, `material` → `חומר`, `quantity` → `כמות`, `price` → `מחיר`, `catalog` → `קטלוג`, `guide` → `מדריך`, `proof` → `הוכחה`, `company` → `חברה`, `market` → `שוק`, `buyer/customer` → `לקוח`, `deposit` → `מקדמה`, `order` → `הזמנה`, `offer` → `הצעת מחיר`, `inspection` → `בדיקה` / `פיקוח`, `certification` → `הסמכה`, `approved` → `מאושר`.
- Hebrew punctuation: standard `?` question mark, standard quotes, maqaf/hyphen for compounds (מו"ק-style gershayim only for real Hebrew acronyms). Match the source's em/en dash style.

## Terminology

| English | Hebrew |
|---|---|
| board | לוח |
| SUP board | לוח SUP |
| factory | מפעל |
| manufacturer | יצרן |
| quality | איכות |
| quality control | בקרת איכות |
| sample | דגימה |
| inquiry | פנייה |
| warranty | אחריות |
| deadline / lead time | זמן אספקה |
| delivery | אספקה / משלוח |
| stock | מלאי |
| brand | מותג |
| development | פיתוח |
| production | ייצור |
| material | חומר |
| material roll | גליל חומר |
| quantity | כמות |
| price | מחיר |
| catalog | קטלוג |
| guide | מדריך |
| proof | הוכחה |
| company | חברה |
| market | שוק |
| buyer/customer | לקוח |
| deposit | מקדמה |
| order | הזמנה |
| offer | הצעת מחיר |
| inspection | בדיקה / פיקוח |
| certification | הסמכה / תקן |
| approved / confirmed | מאושר |
| knowledge | מרכז הידע |
| news | חדשות |
| technology | טכנולוגיה |
| last updated | עודכן לאחרונה: |
| last verified | אומת לאחרונה |
| what is SUP | מהו SUP ניפוח? |
| within 1 business day | בתוך יום עסקים אחד |
| 1 business day | יום עסקים אחד |
| day(s) | יום / ימים |
| hour(s) | שעה / שעות |
| minute(s) | דקה / דקות |
| year | שנה |
| MOQ guide | מדריך ל-MOQ |
| units (boards) | יחידות |
| China | סין |
| Qingdao | צ'ינגדאו |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is צ'ינגדאו).

## Formats

- Months in Hebrew: ינואר, פברואר, מרץ, אפריל, מאי, יוני, יולי, אוגוסט, ספטמבר, אוקטובר, נובמבר, דצמבר. In content metadata use the bare month + year: `September 2026` → `ספטמבר 2026`; `January 2026` → `ינואר 2026`.
- readTime: `8 min read` → `8 דק׳ קריאה` (geresh ׳ after the digit-less דקה stem).
- Ranges: keep the en dash — `25–35 days` → `25–35 ימים`, `7–12 days` → `7–12 ימים`, `5–10 units` → `5–10 יחידות`, `90–100+` stays.
- Numbers: Western (Arabic) digits. The thousands separator is the comma: `12,500 m²` stays `12,500 m²`; `120,000+` stays `120,000+`; `1,000+` stays `1,000+`. The decimal separator is the point: `18.0` stays `18.0`; `0.50` stays `0.50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`50%`, `95%`, `100%`).
- Units: boards are `יחידות` (or `לוחות` where the source counts boards); keep `pcs` only where the source uses pcs in an established phrase.
- RTL direction is handled by the app (`RTL_LOCALES` drives the `dir` attribute) — never insert LRM/RLM/bidi embedding control characters into content.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.he.yaml`): translate all human-readable VALUES only — structure, keys, key order and array lengths stay unchanged. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `ספטמבר 2026` (Hebrew month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.he.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.he.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.he.md`) and case-use (`src/content/site/case-use/*.md` → `*.he.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.he.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers (readTime as `X דק׳ קריאה`). Never touch `pages.yaml`.

## Hebrew grammar notes for translators

- **No capitalization**: Hebrew has no case. Never capitalize Hebrew words for emphasis; definiteness and proper names are carried by context and the definite article.
- **Definite article**: `ה` prefixes directly to the noun (המפעל, הלוח, האיכות). Prefixed prepositions `ל`, `ב`, `כ`, `מ` attach directly (ללקוח, במפעל, מהמלאי); use the hyphen/maqaf form only for multi-word constructs where the dictionary does.
- **Construct state (סמיכות)**: fixed compounds use the construct chain, not `של` chains — בקרת איכות, רשימת בדיקה, הזמנת רכש, זמן אספקה, גליל חומר.
- **Formal plural address**: use אתם/שלכם and plural imperatives (שלחו לנו, אשרו את) — never the feminine singular את/שלך or the singular imperative.
- **Gender agreement**: technical nouns default masculine (לוח, מפעל, תבנית is feminine — check each noun); adjectives and verbs must agree (תבנית ייעודית, לוח ייעודי, הדגימות מוכנות).
- **Acronyms**: Hebrew acronyms take gershayim before the final letter (מו"ץ-style) — but kept-Latin acronyms (MOQ, OEM, SKU) stay Latin without gershayim.

## Hebrew script integrity

- Prose is Hebrew script only. Beyond the kept-Latin B2B terms, brands, product names, standards, URLs, slugs and emails, no Latin text appears.
- Scripts Hebrew never uses — their presence marks contamination: Cyrillic (а-я), Greek (α-ω), Thai, Hangul, kana, CJK.
- Write **ktiv male** without niqqud — vowel points (U+05B0–U+05BD) must not appear in content.
- Yiddish-specific graphemes װ ױ ײ (U+05F0–U+05F2) and Yiddish digraphs (זש, טש) must never appear — they mark Yiddish, not Hebrew.

## Common pitfalls

- Never transliterate kept-Latin terms into Hebrew letters (`MOQ`, not `מו"ק`; `SUP`, not `סאפ`); never transliterate Hebrew prose into Latin.
- Formal אתם/שלכם address everywhere; plural imperatives.
- Western digits with comma thousands and point decimals: `12,500 m²`, `120,000+`, `18.0 PSI`, `0.50 PSI` — never `12 500` or `18,0`.
- readTime is `X דק׳ קריאה`; months are Hebrew names (`ינואר 2026`).
- Percent attached (`50%`), en-dash ranges preserved (`25–35 ימים`).
- Keep every `${...}` expression and `{placeholder}` token byte-identical.
- Use the read/write file tools for all file work — NEVER PowerShell cmdlets (they corrupt UTF-8); PowerShell also lacks rg/gh and mangles UTF-8 display (files on disk are fine, but never round-trip content through it).

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
