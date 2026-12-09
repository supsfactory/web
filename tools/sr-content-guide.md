# Serbian (sr) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Serbian.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Serbian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Serbian** (standard Serbian Cyrillic script): polite, confident manufacturer tone matching `sr-ui.ts` / `sr-product.ts`. Address the reader with the formal "vi" plural and possessives — lowercase "ви/ваш/вам/вас" mid-sentence (ваш бренд, ваша робна марка, ваш упит, послаћемо вам, ваши захтеви); capitalize only at sentence start. Serbian has no capitalized polite "Ви" business convention (unlike German "Sie" or Bulgarian "Вие") — keep "ви/ваш" lowercase everywhere except sentence start (dictionary precedent `ваш бренд`, `ваше тржиште`, `послаћемо вам`, `вашег клијента`).
- Terminology authority: `src/product/dictionary/sr-ui.ts` and `src/product/dictionary/sr-product.ts`. Reuse their exact established terms verbatim (даска, фабрика, произвођач, квалитет, контрола квалитета, узорак, узорковање, упит, гаранција, рок, рок за узорак, испорука, залиха, робна марка, развој, производња, серијска производња, материјал, техничка спецификација, сертификат, сертификација, инспекција, преглед, калуп, паковање, поруџбина, понуда, депозит, Центар знања, водич, смернице, прилагођавање, прототип, извоз).
- Serbian is written in the **Cyrillic script** — а б в г д ђ е ж з и ј к л љ м н њ о п р с т ћ у ф х ц ч џ ш. Always write real Cyrillic characters; NEVER transliterate prose into Latin (write `даска`, not `daska`; `квалитет`, not `kvalitet`; `произвођач`, not `proizvodjač`). The Serbian Cyrillic alphabet contains NO **ъ, ы, э, ё, й, щ, ь, ю, я** — those letters mark Russian/Bulgarian contamination and must never appear. The distinctive Serbian letters **ђ ћ ј љ њ џ** are mandatory signals of real Serbian: they must appear across the corpus (прилагођавање, ће/ћемо, је, прилагодљив/жељен, производња, поруџбина).
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `BOM`, `AQL`, `RFQ`, `PO`, `T/T`, `B2B`, `NDA`, `CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`, `EVA`, `PVC`, `TPU`, `drop-stitch`, `checklist`, `sourcing`, `co-branding`, `private label`, `golden sample`, `touring`, `all-around`. The dictionaries translate `board` → `даска`, `SUP board` → `SUP даска`, `factory` → `фабрика`, `manufacturer` → `произвођач`, `quality` → `квалитет`, `sample` → `узорак`, `lead time` → `рок`, `warranty` → `гаранција`, `inquiry` → `упит`, `mould` → `калуп`, `material roll` → `ролна материјала`, `mass production` → `серијска производња`, `packaging` → `паковање`, `prototype` → `прототип`, `brand` → `робна марка` / `бренд`, `fleet` → `флота` — prefer the Serbian term except where the dictionary keeps the English word.
- Serbian punctuation: standard `?` question mark, standard quotes. Use the em/en dash styles of the source; match the hr/sk siblings' quoting style.

## Terminology (established in the sr dictionaries)

| English | Serbian |
|---|---|
| board | даска |
| factory | фабрика |
| manufacturer | произвођач |
| quality | квалитет |
| sample | узорак |
| inquiry | упит |
| warranty | гаранција |
| deadline / lead time | рок |
| delivery | испорука |
| stock | залиха |
| brand | робна марка / бренд |
| development | развој |
| production | производња |
| material | материјал |
| quantity | количина |
| price | цена |
| catalog | каталог |
| guide | водич / смернице |
| proof | доказ |
| company | компанија / предузеће |
| market | тржиште |
| buyer/customer | купац / клијент / купац-странка |
| deposit | депозит |
| order | поруџбина |
| offer | понуда |
| inspection | инспекција / преглед |
| certification | сертификација / сертификат |
| approved | одобрен |
| confirmed | потврђен |
| knowledge | знање / Центар знања |
| news | вести / новости |
| technology | технологија |
| last updated | Последња измена: |
| last verified | Последња верификација |
| what is SUP | Шта је надувани SUP? |
| within 1 business day | у року од једног радног дана |
| 1 business day | 1 радни дан |
| day(s) | дан / дана |
| hour(s) | час / сата / сати |
| minute(s) | минут / минута |
| year | година |
| SUP board | SUP даска |
| MOQ guide | Водич за MOQ |
| units (boards) | комад / комада |
| China | Кина |
| Qingdao | Ћингдао |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Ћингдао per dictionary precedent).

## Formats

- Months in Serbian (lowercase): јануар, фебруар, март, април, мај, јун, јул, август, септембар, октобар, новембар, децембар. In content metadata use the bare lowercase month + year: `September 2026` → `септембар 2026`; `August 2026` → `август 2026` (dictionary precedent `Последња измена: август 2026.`).
- readTime: `8 min read` → `8 мин читања`.
- Ranges: keep the en dash — `25–35 days` → `25–35 дана`, `7–12 days` → `7–12 дана`, `5–10 units` → `5–10 комада`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — the Serbian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+`. The decimal separator is the comma: `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`95%`, `100%`).
- Units: boards are `комад` / `комада` (pieces) or `даска` per dictionary style (`90–100+ комада`, `пробне серије од 20–50 комада`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.sr.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `септембар 2026` (Serbian lowercase month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.sr.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.sr.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.sr.md`) and case-use (`src/content/site/case-use/*.md` → `*.sr.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.sr.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Serbian grammar notes for translators

- **No articles**: Serbian has no definite or indefinite articles — never insert article words. Definiteness is carried by word order and context (нови калуп vs. калуп је нов).
- **No infinitive**: Serbian renders English infinitives with "да + present" (желимо да произведемо = we want to produce, треба да потврдите = you need to confirm) or with a noun (за производњу). Never invent an infinitive and never copy a Russian infinitive form.
- **Clitic pronouns**: unstressed object pronouns follow the first stressed word or the verb (пошаљите нам ваш лого, послаћемо вам понуду, кажите нам). Use them naturally; never copy Bulgarian pre-verbal clitic placement.
- **Seven cases**: Serbian nouns and adjectives decline (номинатив, генитив, датив, акузатив, вокатив, инструментал, локатив). Use "из/од + генитив" for origin (од фабрике, од 20 комада), "за + акузатив" for purpose (за производњу, за ваш бренд), "са + инструментал" for means (са калупом, са депозитом), "у/на + локатив" for location (у фабрици, на језеру). Never leave English case-less noun chains.
- **Verb "бити"** (to be) is conjugated in the present (јесам/сам, јеси/си, јесте/је, смо, сте, су) and the present tense of "хтети" is clitic (ћу, ћеш, ће, ћемо, ћете) — "послаћемо вам", "узорци ће бити спремни".
- **Ekavian standard**: this site uses the standard Ekavian variant (српски, месец, лето, увек, дете), not Ijekavian (српски/српски, мјесец, љето, увијек, дијете) — never write Croatian/Bosnian Ijekavian forms.

## Serbian vs Russian disambiguation

Content must be Serbian, never Russian. The two languages share the Cyrillic script and much vocabulary, so use these marker lists.

- Serbian-only marker words (correct Serbian — these signal real Serbian prose): шта, који, која, је, са, без, увек, ово, оно, тамо, овде, врло, тачно, треба, може, има, биће, оно што, зато што, пошто, док, веома, прилагођавање, производња, поруџбина, квалитет, Центар знања.
- Russian-only words that must NOT appear (use the Serbian counterpart instead): это/этот (→ ово/тај/овај), чтобы (→ да), очень (→ веома/врло), также (→ такође/и), будет (→ биће), года (→ година/године), если (→ ако), время (→ време), который (→ који), когда (→ када), только (→ само), ещё (→ још), неделя (→ недеља), глава (→ поглавље/одељак in section/navigation contexts).
- Russian-only letters that must NEVER appear: **ё, ы, э, й, щ, ъ, ь** (Serbian uses ј for й, шч/шт for щ, and has no yers). Their presence marks Russian (or Bulgarian) contamination.

## Serbian vs Bulgarian disambiguation

Content must be Serbian, never Bulgarian. Bulgarian is the closest Cyrillic neighbor and shares much vocabulary.

- Bulgarian uses **ъ constantly** (във, също, производствен with its suffixed forms, надуваеми); Serbian NEVER uses ъ — every Bulgarian ъ is contamination. Bulgarian also uses щ, ь, ю, я — none exist in Serbian (Serbian writes шт, ју, ја).
- Bulgarian-only words that must NOT appear (use the Serbian counterpart instead): които (→ који/које/коју), само че (→ само/само што), също (→ такође/и), ще + verb (future particle; → ћу/ћеш/ће clitics), надуваем (→ надуван/надувани), дъска (→ даска), завод (→ фабрика), образец (→ узорак), мостра (→ узорак), запитване (→ упит), бройки (→ комада), четене (→ читање), персонализация (→ прилагођавање), Вие/Ви capitalized mid-sentence (→ lowercase ви/ваш).
- Bulgarian has no infinitive and no case declension, and attaches a suffixed definite article (-ът/-та/-то/-те: заводът, дъската); Serbian declines its nouns and never suffixes articles — never copy Bulgarian suffixed-article forms or pre-verbal clitic placement.

## Serbian vs Croatian disambiguation

Content must be Serbian, never Croatian. Croatian is the same language in its Latin-script standard.

- Croatian is written in the **Latin script** — Croatian forms (što, tko, gdje, uvijek, uvjet, tjedan, uključivo) are all Latin-script and are naturally excluded by the mandatory-Cyrillic rule. NO Latin-script prose is allowed beyond the kept-English B2B terms, brand/product names, and standards above.
- Do not write Ijekavian or Croatian lexical forms even in Cyrillic: што (→ шта), тко (→ ко), гдје/где (→ где is correct Serbian — but never гдје), увијек (→ увек), увијет/услов (→ услов), тједан (→ недеља/седмица), јединкa. Correct Serbian: шта, ко, где, увек, услов, недеља.
- Shared words (хвала, добро дошли) are correct in Serbian too — never use them as disambiguation anchors; the anchors are the distinctive lists above.

## Common pitfalls

- Never transliterate prose into Latin — Cyrillic only (даска, фабрика, произвођач, квалитет, рок, производња).
- Never write the letters ъ ь й щ ы э ё (or ю я as single letters — Serbian writes ју/ја); never write это/этот/чтобы/очень/также/будет/года or Bulgarian които/също/ще forms.
- The distinctive letters ђ ћ ј љ њ џ must appear across the corpus (прилагођавање, поруџбина, производња, прилагодљив, ћемо, јесте) — plain а-ш Cyrillic without them signals copied Russian/Bulgarian text.
- Lowercase "ви/ваш/вам" addressing mid-sentence (ваш бренд, послаћемо вам); only sentence-initial "Ви/Ваш" is capitalized.
- Decimal comma and space thousands: `18,0 PSI`, `0,50 PSI`, `120 000+`, `12 500 m²` — never `18.0` or `120,000+`.
- Ekavian only: увек (not увијек), лето (not љето), месец (not мјесец), дете (not дијете).
- Keep the established English terms the dictionaries keep (`checklist`, `sourcing`, `drop-stitch`, `MOQ`, `private label`, `golden sample`, `touring`, `all-around`, `co-branding`); translate `board` → `даска`, `sample` → `узорак`, `mould` → `калуп`, `lead time` → `рок`, `inquiry` → `упит`, `brand` → `робна марка`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
