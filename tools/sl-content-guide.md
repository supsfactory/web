# Slovenian (sl) Content Translation Guide

Protocol for translating iSupfactory content files and TS data-layer entries into Slovenian.
Base reference: `tools/de-translation-guide.md` (file hygiene, do-not-translate rules). This guide adds Slovenian-specific rules and takes precedence on conflicts.

## Register and style

- **Formal B2B Slovenian** (standard Slovenian Latin script): polite, confident manufacturer tone matching `sl-ui.ts` / `sl-product.ts`. Address the reader with the formal "vi" form and possessives — lowercase "vi/vaš/vam/vas" mid-sentence per modern Slovenian convention (vaša blagovna znamka, vaše povpraševanje, vam bomo poslali, vas prosimo); capitalize only at sentence start. Slovenian has no capitalized polite "Vi" business convention (unlike German "Sie" or Bulgarian "Вие") — keep "vi/vaš/vam" lowercase everywhere except sentence start.
- Terminology authority: `src/product/dictionary/sl-ui.ts` and `src/product/dictionary/sl-product.ts`. Reuse their exact established terms verbatim (deska, tovarna, proizvajalec, kakovost, vzorec, povpraševanje, garancija, rok, rok dobave, dobava, zaloga, blagovna znamka, razvoj, proizvodnja, material, tehnična specifikacija, certifikat, certifikacija, kontrola kakovosti, inšpekcija, pregled, vodnik, smernice, center znanja, kalup, embalaža, serijska proizvodnja, prilagoditev, personalizacija, naročilo, ponudba, akontacija).
- Slovenian is written in the Latin script with the diacritics **č š ž** — always use the real characters, never ASCII lookalikes (no `c` for `č`, no `s` for `š`, no `z` for `ž`). Write `kakovost`, `povpraševanje`, `proizvajalec`, `žig`, `šivalni stroj`, `učinkovito`. The Slovenian alphabet contains no **ć, đ, dž** — those letters mark Croatian/Serbian contamination and must never appear.
- Keep technical terms the dictionaries keep in English — `OEM`, `ODM`, `MOQ`, `SUP`, `QC`, `PSI`, `BOM`, `AQL`, `RFQ`, `PO`, `T/T`, `B2B`, `NDA`, `CE`, `REACH`, `RoHS`, `ISO 9001`, `ISO 14001`, `ISO 2859-1`, `BSCI`, `TÜV`, `SGS`, `BV`, `Intertek`, `SOLAS`, `USCG`, `CPSIA`, `ASTM`, `EVA`, `PVC`, `TPU`, `drop-stitch`, `checklist`, `sourcing`, `co-branding`, `private label`, `golden sample`, `touring`, `all-around`. The dictionaries translate `board` → `deska`, `SUP board` → `SUP deska`, `factory` → `tovarna`, `manufacturer` → `proizvajalec`, `quality` → `kakovost`, `sample` → `vzorec`, `lead time` → `rok` (`delivery lead time` → `rok dobave`, `production lead time` → `rok proizvodnje`), `warranty` → `garancija`, `inquiry` → `povpraševanje`, `mould` → `kalup`, `material roll` → `zvitek materiala`, `mass production` → `serijska proizvodnja`, `packaging` → `embalaža`, `prototype` → `prototip`, `brand` → `blagovna znamka`, `fleet` → `flota` — prefer the Slovenian term except where the dictionary keeps the English word.
- Slovenian punctuation: standard `?` question mark, standard quotes. Use the em/en dash styles of the source; match the hr/sk siblings' quoting style.

## Terminology (established in the sl dictionaries)

| English | Slovenian |
|---|---|
| board | deska |
| factory | tovarna |
| manufacturer | proizvajalec |
| quality | kakovost |
| sample | vzorec |
| inquiry | povpraševanje |
| warranty | garancija |
| deadline / lead time | rok |
| delivery | dobava |
| stock | zaloga |
| brand | blagovna znamka |
| development | razvoj |
| production | proizvodnja |
| material | material |
| quantity | količina |
| price | cena |
| catalog | katalog |
| guide | vodnik / smernice |
| proof | dokaz |
| company | podjetje |
| market | trg |
| buyer/customer | kupec / stranka |
| deposit | akontacija |
| order | naročilo |
| offer | ponudba |
| inspection | inšpekcija / pregled |
| certification | certifikacija / certifikat |
| approved | odobren |
| confirmed | potrjen |
| knowledge | znanje / center znanja |
| news | novice |
| technology | tehnologija |
| last updated | Zadnja posodobitev: |
| last verified | Zadnje preverjanje |
| what is SUP | Kaj je napihljivi SUP? |
| within 1 business day | v enem delovnem dnevu |
| 1 business day | 1 delovni dan |
| day(s) | dan / dni |
| hour(s) | ura / ure / ur |
| minute(s) | minuta / minute / minut |
| year | leto |
| SUP board | SUP deska |
| MOQ guide | Smernice za MOQ |
| units (boards) | kos / kosov |
| China | Kitajska |
| Qingdao | Qingdao |

- Product/series names stay Latin — never translate: Cheetah Surge, Dolphin Wave, Ocean Voyager, Leviathan Wake, SUP Tour 12, SUP Explorer 11, Medusa Glow, Lure Skiff, Ocean Pulse, RHEO Race, Tropical Breeze, Flowing Lotus, Jungle Mandala, Mini SUP, AirDeck 360, Life Vest Pro.
- Brand names stay Latin: iSupfactory, Vatrad, Qingdao Vatrad Group Co., Ltd.

## Formats

- Months in Slovenian (lowercase): januar, februar, marec, april, maj, junij, julij, avgust, september, oktober, november, december. Use the nominative in titles and content metadata: `September 2026` → `september 2026`; `August 2026` → `avgust 2026`. Use the genitive in full dates where it is natural in Slovenian: `15 January 2026` → `15. januarja 2026`.
- readTime: `8 min read` → `8 min branja`.
- Ranges: keep the en dash — `25–35 days` → `25–35 dni`, `7–12 days` → `7–12 dni`, `5–10 units` → `5–10 kosov`, `90–100+` stays.
- Numbers: Arabic numerals. IMPORTANT — the Slovenian thousands separator is the (non-breaking) space: `12,500 m²` → `12 500 m²`; `120,000+` → `120 000+`; `1,000+` → `1 000+`. The decimal separator is the comma: `18.0` → `18,0`; `0.50` → `0,50`. Keep `12-15 PSI`, `150 m`, `120/150 mm`, `0.9 mm–1.2 mm` dimension strings per source.
- Percentages: `%` attaches directly to the number (`95%`, `100%`).
- Units: boards are `kos` / `kosov` (pieces) or `deska` per dictionary style (`90–100+ kosov`, `poskusne serije od 20–50 kosov`); keep `pcs` only where the source uses pcs in an established phrase.

## Never translate or change

Keys, slugs, URLs, hrefs, image paths, `${...}` template expressions, `{placeholder}` tokens, brand/product names (above), standards and certifications (OEM, ODM, MOQ, CE, REACH, RoHS, ISO 9001, ISO 14001, ISO 2859-1, BSCI, TÜV, SGS, BV, Intertek, SOLAS, USCG, CPSIA, ASTM), unit values, ISO dates (`2026-06-01`), emails, phone numbers, SKU codes, incoterms (FOB, CIF, DDP).

## File-type conventions

- Pages (`src/content/site/pages/*.yaml` → `*.sl.yaml`): translate all human-readable values. `keywords` arrays stay in English (established sibling convention). `answer.verified` → `september 2026` (Slovenian lowercase month, Gregorian year). Keep `body: |` / `content_html: |` HTML intact — translate only text nodes, keep every tag/attribute and element count.
- News (`src/content/site/news/*.mdx` → `*.sl.mdx`): frontmatter — translate `title`, `excerpt`, `category` (single value), `tags` (values), `metadata.title`, `metadata.description`; keep `publishDate`, `image`, `author` (exactly `Vatrad Team`), `slug`. Translate the markdown body 1:1 (same headings, paragraphs, lists, links; link text translated, URLs unchanged).
- Products (`src/content/site/products/*.mdx` → `*.sl.mdx`): same as news; spec values, SKUs, galleries unchanged; translate feature prose and human-readable spec values.
- Technology (`src/content/site/technology/*.md` → `*.sl.md`) and case-use (`src/content/site/case-use/*.md` → `*.sl.md`): frontmatter `category` and `tags` are lowercase slugs — do NOT translate them.
- Site YAML (`src/content/site/site/faqs.yaml`, `research.yaml` → `*.sl.yaml`): translate Q&A values; in `research.yaml` keep topic `slug` unchanged, translate category/readTime/title/excerpt/questions/answers. Never touch `pages.yaml`.

## Slovenian grammar notes for translators

- **Six cases**: Slovenian nouns and adjectives decline (imenovalnik, rodilnik, dajalnik, tožilnik, mestnik, orodnik). Use the genitive in full dates (`15. januarja 2026`), "od + rodilnik" for origin or starting points (od tovarne, od 20 kosov), "za + tožilnik" for purpose (za proizvodnjo, za vašo blagovno znamko), "s/z + orodnik" for means (s kalupom, z zrakom). Never leave English case-less word order in noun chains — insert the natural Slovenian preposition + case.
- **Dual number**: Slovenian keeps the dual alongside singular and plural — dve deski (two boards), dva vzorca (two samples), dva tedna (two weeks). Use dual forms wherever exactly two items are meant; never replace a grammatical dual with the plural (dve deski, not dve deske) and never copy Croatian/Serbian, which lost the dual (dvije daske / dve daske).
- **No articles**: Slovenian has no definite or indefinite articles — never insert article words. Where definiteness matters, adjective endings carry it (naredili smo dober vzorec vs. dobri vzorec, ki ste ga odobrili).
- **Preposition "v"**: motion takes the accusative (v tovarno, v Ljubljano), location takes mestnik (v tovarni, na jezeru); "na" for surfaces, lakes and events (na jezeru, na morju, na sejmu).
- **Formal address**: vi/vaš/vam with the plural verb form (ali želite, pošljite nam, potrdite nam); "prosim" for please; keep the lowercase v-form mid-sentence per the register rules above.

## Slovenian vs Croatian/Serbian disambiguation

Content must be Slovenian, never Croatian or Serbian. Croatian and Serbian are the closest relatives and share much vocabulary and the Latin script (Serbian also Cyrillic), so use these marker lists.

- Distinctive Slovenian marker words (correct Slovenian — these signal real Slovenian prose): kaj, kdo, kje, vedno, tudi, zato, kateri, takoj, zelo, brez, med, po, pri, za, kako, ker, čeprav, vendar, potem, tu, tukaj, tam, glede na, nič, njegov, njen.
- Croatian/Serbian-only words that must NOT appear (use the Slovenian counterpart instead): što/šta (→ kaj), tko (→ kdo), gdje/gde (→ kje), uvijek/uvek (→ vedno), također/takođe (→ tudi), volim (→ imam rad), ovdje/ovde (→ tu/tukaj), molim (→ prosim), uvjet/uslov (→ pogoj), tjedan/sedmica (→ teden).
- Shared words (hvala, dobrodošli) are correct in Slovenian too, but they are shared with Croatian/Serbian — never use them as disambiguation anchors; the anchors are the distinctive lists above.
- No Cyrillic ever in sl files; no ć, đ, dž ever — only č, š, ž.

## Common pitfalls

- Never write Croatian/Serbian forms: kaj (not što), kdo (not tko), kje (not gdje/gde), vedno (not uvijek/uvek), tudi (not također/takođe), imam rad (not volim), prosim (not molim), teden (not tjedan/sedmica), pogoj (not uvjet/uslov).
- Never use the letters ć, đ, dž or any Cyrillic — Slovenian has only č, š, ž in the Latin script.
- Decimal comma and space thousands: `18,0 PSI`, `0,50 PSI`, `120 000+`, `12 500 m²` — never `18.0` or `120,000+`.
- Lowercase "vi/vaš/vam" addressing mid-sentence (vaša blagovna znamka, vam bomo poslali); only sentence-initial "Vi/Vaš" is capitalized.
- Use dual forms where exactly two items are meant (dve deski, dva vzorca, dva tedna).
- Keep the established English terms the dictionaries keep (`checklist`, `sourcing`, `drop-stitch`, `MOQ`, `private label`, `golden sample`, `touring`, `all-around`, `co-branding`); translate `board` → `deska`, `sample` → `vzorec`, `mould` → `kalup`, `lead time` → `rok`, `inquiry` → `povpraševanje`.

## Hygiene

UTF-8 (real Unicode characters, not escapes), LF line endings, exactly one final newline, no BOM. Same YAML/MDX structure as the English source: identical keys, same key order, same array lengths, same quoting style per line.
