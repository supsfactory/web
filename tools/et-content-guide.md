# Estonian (et) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Estonian (eesti keel).
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Estonian-specific rules and takes precedence on conflicts.

## Register and style

- **B2B Estonian per the dictionaries**: polite, confident manufacturer tone. The established corpus register (mirror `src/product/dictionary/et-ui.ts` and `src/product/dictionary/et-product.ts`) addresses the reader with the informal "sina" and its possessive "sinu" — lowercase mid-sentence: sinu bränd, sinu projekt, sinu tellimus, sinu sihtturg, saada oma logo, kirjuta meile, proovi uuesti. Imperatives are 2nd person singular (saada, esita, vali, küsi). Never mix in the formal "Teie" mid-corpus — consistency with the dictionaries is mandatory.
- Terminology authority: `src/product/dictionary/et-ui.ts` and `src/product/dictionary/et-product.ts`. Reuse their exact established terms verbatim and consistently across the corpus.
- Estonian is written in the **Latin script** with the Estonian diacritic letters š ž õ ä ö ü — mandatory in all inflections. Standard ASCII punctuation (`.` `,` `?` `!`); no full-width characters.
- Keep Latin as-is, never translated: brands (iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.), B2B terms (`SUP`, `OEM`, `ODM`, `MOQ`, `B2B`, `SKU`, `EVA`, `PVC`, `TPU`, `BOM`, `UV`, `QC`, `PSI`, `NDA`, `RFQ`, `RF`, `T/T`, `drop-stitch`, `all-around`, `touring`), standards and certifications (`CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`).
- Translate the domain vocabulary: `board` → `laud`, `SUP board` → `SUP-laud`, `paddle board` → `sõudelaud`, `factory` → `tehas`, `manufacturer` → `tootja`, `quality` → `kvaliteet`, `quality control` → `kvaliteedikontroll`, `sample` → `proov`, `sampling` → `proovide arendus`, `lead time` → `tähtaeg`, `production lead time` → `tootmise tähtaeg`, `warranty` → `garantii`, `inquiry` → `päring`, `mould` → `vorm`, `material roll` → `materjalirull`, `tooling` → `vahendid`, `mass production` → `mahutootmine`, `packaging` → `pakend`, `prototype` → `prototüüp`, `brand` → `bränd`, `fleet` → `laevastik`, `delivery` → `kohaletoimetamine`, `development` → `arendus`, `production` → `tootmine`, `material` → `materjal`, `quantity` → `kogus`, `price` → `hind`, `catalog` → `kataloog`, `guide` → `juhend`, `proof` → `tõend`, `visual proof` → `visuaalne mustand`, `company` → `ettevõte`, `market` → `turg`, `buyer` → `ostja`, `customer` → `klient`, `deposit` → `ettemaks`, `order` → `tellimus`, `offer/quote` → `pakkumine` / `hinnapakkumine`, `inspection` → `inspektsioon`, `certification` → `sertifitseerimine`, `approved` → `kinnitatud`, `confirmed` → `kinnitatud`, `construction` → `konstruktsioon`, `pressure` → `rõhk`.

## Terminology

| English | Estonian |
|---|---|
| board | laud |
| SUP board | SUP-laud |
| paddle board | sõudelaud |
| paddle | aer |
| factory | tehas |
| manufacturer | tootja |
| quality | kvaliteet |
| quality control | kvaliteedikontroll (KV) |
| quality management system | VKS (kvaliteedijuhtimise süsteem) |
| sample | proov |
| sampling | proovide arendus |
| inquiry | päring |
| warranty | garantii |
| deadline / lead time | tähtaeg |
| production lead time | tootmise tähtaeg |
| delivery | kohaletoimetamine |
| stock | ladu / laoseis |
| brand | bränd |
| development | arendus |
| production | tootmine |
| material | materjal |
| material roll | materjalirull |
| mould | vorm |
| tooling | vahendid |
| quantity | kogus |
| price | hind |
| catalog | kataloog |
| guide | juhend |
| proof | tõend |
| visual proof | visuaalne mustand |
| company | ettevõte |
| market | turg |
| buyer | ostja |
| customer | klient |
| deposit | ettemaks |
| order | tellimus |
| offer / quote | pakkumine / hinnapakkumine |
| purchase order | ostutellimus (OT after first use) |
| minimum order quantity | minimaalne tellimuse kogus (MOQ) |
| inspection | inspektsioon |
| certification | sertifitseerimine / sertifikaadid |
| approved / confirmed | kinnitatud |
| construction | konstruktsioon |
| pressure | rõhk |
| customization | kohandamine |
| custom | kohandatud |
| knowledge | teadmised |
| news | uudised |
| technology | tehnoloogia |
| case study | juhtumiuuring |
| fleet | laevastik |
| rental | rent / rendi- |
| resort | kuurort |
| club | klubi |
| school | kool |
| distributor | levitaja |
| retailer | jaemüüja |
| fabric | kangas |
| fin | uim |
| deck | tekk |
| EVA deck pad | EVA-tekk / EVA-tekkmatt |
| last updated | Viimati uuendatud |
| last verified | Viimati kontrollitud |
| what is SUP | Mis on täispuhutav SUP? |
| within 1 business day | ühe tööpäeva jooksul |
| 1 business day | üks tööpäev |
| day(s) | päev / päeva / päevad |
| hour(s) | tund / tundi |
| minute(s) | minut |
| year | aasta |
| MOQ guide | MOQ-i juhend |
| units (boards) | tk |
| China | Hiina |
| Qingdao | Qingdao |

- `OEM` stays `OEM` in B2B strings. `ODM` stays `ODM`.
- `PO` → `ostutellimus`; the abbreviation `OT` may be used after the first full mention (dictionary precedent: "pärast OT-d ja ettemaksu", "kinnitatud OT-st").
- `MOQ` → `minimaalne tellimuse kogus`; keep the Latin abbreviation `MOQ` (dictionary precedent: "MOQ on projektipõhine", "MOQ-i juhend").
- `SUP` stays `SUP` (stand-up paddle). `B2B` stays `B2B`.
- `private label` → `privaatbränd` (e.g. privaatbrändi programm, privaatbrändi SUP).
- `drop stitch` → keep `drop-stitch` (dictionary precedent keeps `drop-stitch tehnoloogia`, `drop-stitch konstruktsioon`).
- Quality-system shorthand per the dictionaries: quality management system → `VKS`; quality control → `kvaliteedikontroll` (`KV` only where the dictionaries use it — cf. "KV-direktor").
- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd. (the city alone is Qingdao, with Estonian case endings: Qingdaos, Qingdao tehas).

## Formats

- Months in Estonian, always lowercase: jaanuar, veebruar, märts, aprill, mai, juuni, juuli, august, september, oktoober, november, detsember. Estonian content dates use the lowercase month + Gregorian year construction: in content metadata `September 2026` → `september 2026`; `August 2026` → `august 2026`; `June 2026` → `juuni 2026` (dictionary precedent: `Viimati uuendatud: august 2026`).
- readTime: `8 min read` → `8 min. lugemist`.
- Ranges: keep the en dash — `25–35 days` → `25–35 päeva`, `7–12 days` → `7–12 päeva`, `5–10 units` → `5–10 tk`, `90–100+` stays. Use the dictionaries' established case forms.
- Numbers: Western (Arabic) digits. IMPORTANT — the Estonian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+` (dictionary precedent `12 500 m²`, `1 000+ tk / aastas`). The decimal separator is the comma (dictionary precedent `18,0 PSI`, `0,50 PSI`): `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` is preceded by a (non-breaking) space per Estonian convention (`100 %`, `10 %`, `95 %`) — dictionary precedent: "testida 100 % laudadest".
- Units: boards are `tk` (tükk); keep `pcs` only where the source uses pcs in an established phrase.
- All figures stay identical to the English source: quantities, dimensions, pressures, capacities, dates, percentages.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.et.yaml`): translate all human-readable VALUES only — structure, keys, key order and array lengths stay unchanged. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `september 2026` (Estonian month lowercase, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.et.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.et.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.et.md`) and case-use (`src/content/site/case-use/*.md` → `*.et.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.et.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers (readTime as `X min. lugemist`). Never touch `pages.yaml`.

## Estonian grammar notes for translators

- **Address form**: informal "sina"/"sinu" everywhere per the dictionaries — sinu bränd, sinu tellimus, sinu turg. Never the formal Teie.
- **No articles, no grammatical gender**: Estonian has neither — never insert "see" as an English-style article or calque a/the.
- **Cases**: Estonian declines in 14 cases — glossary terms decline naturally by their role in the sentence (tehas → tehase, tehases, tehasest; laud → laua, lauda, laudu; tellimus → tellimuse, tellimust; proov → proovi, proovid). Keep the dictionary stems recognizable.
- **Impersonal voice for factory processes**: use the -takse/-dakse impersonal for things the factory does to boards (toodetakse, testitakse, hoitakse, saadetakse, kontrollitakse, pannakse, lükatakse tagasi).
- **Verbal nouns, not English gerunds**: manufacturing → tootmine, sampling → proovide arendus, packaging → pakend; never calque English -ing forms.
- **Abbreviation adaptation**: follow the dictionaries — quality management system → VKS; quality control → kvaliteedikontroll (KV only where the dictionaries use it); purchase order → ostutellimus (OT); when in doubt, spell it out.

## Script and language integrity

- Prose is Latin script only, with the Estonian diacritics š ž õ ä ö ü. Beyond the kept-Latin B2B terms, brands, product names, standards, URLs, slugs and emails, no other script appears.
- Scripts Estonian never uses — their presence marks contamination: Cyrillic (а-я), Greek (α-ω), Hebrew, Arabic, Thai, Hangul, kana, CJK.
- Latvian and Lithuanian are separate languages, never sources for Estonian copy. Their forms mark contamination and must never appear: rūpnīca / gamykla (Estonian: tehas), kvalitāte / kokybė (kvaliteet), paraugs / pavyzdys (proov), pasūtījums / užsakymas (tellimus), nedēļa / savaitė (nädal). Estonian is a Finno-Ugric language — Indo-European lookalikes are false friends, not helpers. The corpus Estonian forms above are authoritative.

## Common pitfalls

- **Diacritics are mandatory on inflections**: päev, rõhk, tähtaeg, tõend, sõudelaud, õhukindlus — never strip to ASCII ("paev", "rohk", "tahtaeg" are errors).
- **False friends**: `aktuaalne` means "topical/relevant", not "actual" — actual → tegelik; `finaalne` belongs to sports finals only — final → lõplik; `normaalne` means "normal", never use it for "standard" (standard → standard-).
- **Calques from English**: business day → tööpäev (not "äripäev" — dictionary precedent "ühe tööpäeva jooksul"); visual proof → visuaalne mustand (not "visuaalne tõend" for the pre-production artwork proof); onboarding → OEM-i integreerimisjuhend (dictionary precedent).
- **Avoid Russian loanwords and Soviet-era industrial register**: use tehas (established corpus term for factory), ettevõte for company, tootmine for manufacturing; never transliterate Russian terms.
- `sample` → `proov` — never `eksemplar` in manufacturing copy; `lead time` → `tähtaeg`, `production lead time` → `tootmise tähtaeg`; `quote` → `hinnapakkumine`.
- Informal lowercase "sina" address everywhere per the dictionaries.
- Western digits with space thousands and comma decimals: `12 500 m²`, `120 000+`, `18,0 PSI`, `0,50 PSI` — never `12,500` or `18.0` (English style).
- readTime is `X min. lugemist`; months are Estonian names, lowercase (`september 2026`).
- Percent spaced (`100 %`), en-dash ranges preserved (`25–35 päeva`).
- Keep every `${...}` expression and `{placeholder}` token byte-identical.
- Use the read/write file tools for all file work — NEVER PowerShell cmdlets (they corrupt UTF-8).

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
