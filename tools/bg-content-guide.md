# Bulgarian (bg) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Bulgarian.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Bulgarian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Bulgarian** (standard Bulgarian Cyrillic script): polite, confident manufacturer tone matching `bg-ui.ts` / `bg-product.ts`. Address the reader with the formal "Вие" — capitalized mid-sentence per Bulgarian business convention (Вие, Ви; dictionary precedent `Вие притежавате марката, пазара и клиента`, `Вие сте в списъка`); possessives "вашият/вашата/вашето" stay lowercase mid-sentence (вашата марка, вашето лого, вашия пазар), capitalized only at sentence start.
- Terminology authority: `src/product/dictionary/bg-ui.ts` and `src/product/dictionary/bg-product.ts`. Reuse their exact established terms verbatim (завод, производство, производител, качество, дъска, платформа, образец, поръчка, оферта, депозит, срок, производствен срок, срок за производство, доставка, техническа спецификация, гаранция, сертификат, сертифициране, контрол на качеството, инспекция, ръководство, насоки, център за знания, калъп, опаковка, партида, серийно производство, персонализация).
- Bulgarian is written in the Cyrillic script — **а б в г д е ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ь ю я**. Always write real Cyrillic characters; NEVER transliterate prose into Latin (write `завод`, not `zavod`; `дъска`, not `dyska`; `срок`, not `srok`). The Bulgarian alphabet contains no **ё, ы, э** — those letters mark Russian contamination and must never appear.
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `BOM`, `AQL`, `RFQ`, `PO`, `T/T`, `B2B`, `NDA`, `EVA`, `PVC`, `drop-stitch`, `checklist`, `sourcing`, `co-branding`, `private label`, `golden sample`, `touring`, `all-around`. The dictionaries translate `board` → `дъска`, `SUP board` → `SUP дъска`, `factory` → `завод`, `manufacturer` → `производител`, `quality` → `качество`, `sample` → `образец` (product sample; `мостра` for a material swatch), `lead time` → `срок` / `производствен срок` / `срок за производство`, `warranty` → `гаранция`, `inquiry` → `запитване`, `mould` → `калъп`, `material roll` → `ролка материал`, `mass production` → `серийно производство`, `packaging` → `опаковка`, `prototype` → `прототип`, `brand` → `марка`, `fleet` → `флот` — prefer the Bulgarian term except where the dictionary keeps the English word.
- Bulgarian punctuation: standard `?` question mark, „…“ quotes (dictionary precedent „{query}“, „Гаранция“). Use the em/en dash styles of the source; match the hr/sk siblings' quoting style.

## Terminology (established in the bg dictionaries)

| English | Bulgarian |
|---|---|
| factory | завод |
| production | производство |
| manufacturing | производство / производствен |
| manufacturer | производител |
| quality | качество |
| quantity | количество |
| price | цена |
| catalog | каталог |
| guide | ръководство / насоки |
| proof | доказателство |
| company | компания |
| market | пазар |
| buyer/customer | купувач / клиент |
| deposit | депозит |
| delivery | доставка |
| lead time | срок / производствен срок / срок за производство |
| sample lead time | срок за образец |
| inspection | инспекция / проверка |
| certification | сертифициране / сертификат |
| approved | одобрен |
| confirmed | потвърден |
| knowledge | знания / Център за знания |
| news | новини |
| technology | технологии |
| development | разработка |
| last updated | Последна актуализация: |
| last verified | Последна проверка |
| what is SUP | Какво е надуваем SUP? |
| within 1 business day | в рамките на един работен ден |
| 1 business day | 1 работен ден |
| day(s) | ден / дни |
| hour(s) | час / часа / часове |
| minute(s) | минута / минути |
| year | година |
| board | дъска |
| SUP board | SUP дъска |
| sample | образец / мостра |
| inquiry | запитване |
| warranty | гаранция |
| MOQ guide | Насоки за MOQ |
| units (boards) | бр. / бройки |
| China | Китай |
| Qingdao | Циндао |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Циндао per dictionary precedent).

## Formats

- Months in Bulgarian (lowercase, dictionary precedent `Последна актуализация: август 2026 г.`): януари, февруари, март, април, май, юни, юли, август, септември, октомври, ноември, декември. In content metadata use the bare lowercase month + year: `September 2026` → `септември 2026`; `August 2026` → `август 2026` (the „г.“ suffix stays a legal/dictionary convention, not a content convention).
- readTime: `8 min read` → `8 мин четене`.
- Ranges: keep the en dash — `25–35 days` → `25–35 дни`, `7–12 days` → `7–12 дни`, `5–10 units` → `5–10 бр.`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — the Bulgarian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+` (dictionary precedent `12 500 m²`, `120 000+ бр.`). The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`100%`).
- Units: boards are `бр.` (бройки) or `дъска` per dictionary style (`90–100+ бр.`, `пилотни серии от 20–50 бр.`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.bg.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `септември 2026` (Bulgarian lowercase month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.bg.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.bg.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.bg.md`) and case-use (`src/content/site/case-use/*.md` → `*.bg.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.bg.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Bulgarian grammar notes for translators

- **Suffixed definite article**: Bulgarian has no separate word for "the" — the article is a word-final suffix: заводът (the factory), дъската (the board), качеството (the quality), клиентите (the clients). Masculine nouns take the full article -ът/-ят when they are the sentence subject (заводът произвежда) and the short form -а/-я elsewhere (в завода, на завода). Never insert a separate article word and never copy Russian word order.
- **No infinitive**: Bulgarian has no infinitive. English "to produce" is rendered with "да + present" (за да произведем = in order to produce; искаме да произведем) or with a noun (за производство). Never invent an infinitive and never copy a Russian infinitive form.
- **Clitic pronouns**: personal object pronouns are short clitic forms placed before the finite verb (изпратете ни го, ще ви изпратим, кажете ни) and doubled when a full noun object is present. Use them naturally: "Изпратете ни вашето лого", "Ще се свържем с вас".
- **No noun case declension**: Bulgarian nouns do not decline (unlike Russian). Possession uses "на + noun" (спецификацията на дъската); relations use prepositions (в/във, с/със, от, за). Never copy Russian genitive/dative constructions ("у завода", "для производства" style endings are ungrammatical Bulgarian).
- **Verb "съм"** (to be) is conjugated in the present (съм, си, е, сме, сте, са) and never omitted: "това е нашата платформа".
- **Common false-friend warnings vs Russian** (do NOT calque Russian): неделя is Bulgarian for "Sunday" (Russian: "week"); живот is "life" (Russian: "belly/stomach"); гора is "forest" (Russian: "mountain"); стол is "chair" (Russian: "table/capital"); "завода" is the Bulgarian definite/oblique form of завод (в завода, на завода), not the Russian genitive ("у завода" is ungrammatical Bulgarian).

## Bulgarian vs Russian disambiguation

Content must be Bulgarian, never Russian. The two languages share the Cyrillic script and much vocabulary, so use these marker lists.

- Bulgarian-only marker words (correct Bulgarian — these signal real Bulgarian prose): съм, това е, завинаги, моля, изпратете, запитване, дъски, мостра, задържане, производител, още, вече, също, който, какво, кажете, благодаря, надуваем, четене, бройки, персонализиране, веднъж.
- Russian-only words that must NOT appear (use the Bulgarian counterpart instead): это/этот (→ това/този), чтобы (→ за да / да), очень (→ много), также (→ също), будет (→ ще бъде), года (→ година/години), она (→ тя), они (→ те), если (→ ако), время (→ време), который (→ който), когда (→ кога), только (→ само), глава (→ раздел in section/navigation contexts), ещё/ё/ы/э (→ още/и/а/е — the letters ё, ы, э never occur in Bulgarian).

## Common pitfalls

- Never transliterate prose into Latin — Cyrillic only (завод, дъска, срок, качество, производител, производствен срок).
- Capitalized "Вие"/"Ви" mid-sentence (Bulgarian business convention); lowercase possessive "вашата/вашето" mid-sentence (вашата марка, вашето лого); capitalize only at sentence start otherwise.
- Decimal comma and space thousands: `18,0 PSI`, `0,50 PSI`, `120 000+`, `12 500 m²` — never `18.0` or `120,000+`.
- Do not drift into Russian lexicon, spelling or grammar: no ё/ы/э, no это/чтобы/очень/также/будет/года, no infinitives, no noun cases, no Russian word order.
- Keep the established English terms the dictionaries keep (`checklist`, `sourcing`, `drop-stitch`, `MOQ`, `golden sample`, `touring`, `all-around`, `co-branding`, `private label`); translate `board` → `дъска`, `sample` → `образец`, `mould` → `калъп`, `lead time` → `срок` / `производствен срок`, `inquiry` → `запитване`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
