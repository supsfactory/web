// Structural parity check for localized blocks in content.ts.
//
// For every `export const <name>: Localized<T>` that has a target-locale entry,
// compares that entry against `en` on:
//   - property names, in order, at every depth
//   - array lengths
//   - the exact set of {placeholder} tokens and ${VAR} interpolations
//
// This is the mechanical half of the translator guide's hard rules 2 and 4.
// It cannot judge whether the translation is any good — only whether it is the
// same shape as the English it replaced.
//
// WHAT A SHAPE CHECK CANNOT SEE, AND WHAT IS DONE ABOUT IT
//
// Two findings from auditing all eighteen locales, both recorded here so the
// next person does not have to rediscover them:
//
// 1. Most "mismatches" are not defects. A leaf where en is a shared constant
//    and the locale supplies its own translated sentence is the *correct*
//    outcome, not a bug: 177 of the 199 leaf differences were exactly that.
//    Rewriting them back to the English constant would be a language
//    regression, so `shapeLoose()` below treats a plain translated literal as
//    interchangeable with the English expression it replaces. It stays narrow:
//    property names, counts, array lengths, `{placeholder}` sets and the
//    fact-slot fingerprint are all still compared, and a literal is only
//    interchangeable when it carries no `{placeholder}` of its own.
//
// 2. The opposite case was invisible and *was* a defect. A bare reference like
//    `value: FACTS.annualCapacity` is a non-literal on both sides, so it
//    fingerprinted identically to the correct `FACTS_LOCALE.<locale>.…` and
//    passed. Seventeen locales rendered "120,000+ units" and "4 business hours"
//    inside otherwise translated tiles, and `ar` still carried the whole English
//    MOQ note. Interpolation was the only shape the fingerprint could compare,
//    which is why fixing the interpolated half of this left the bare half
//    standing. `factRefProblems()` now rejects an English fact reference in a
//    translated block outright, so the class cannot come back silently.
//
// 3. The rule in 1 has an edge that is a real limit, not a bug to route around:
//    once the reference is gone, the two spellings are the same source. Delete
//    the only `${…}` from a template and it parses as a NoSubstitutionTemplate,
//    which fingerprints exactly like a translator who restated the constant
//    inline — so a *deleted* fact reference in a one-fact sentence is invisible.
//    A reference dropped from a longer sentence still fails, because the
//    remaining slots no longer match. This is the same blind spot as pasting
//    English text into a translated literal: the shape is unchanged, only the
//    language went wrong. The value assertions in the `*.node.test.ts` files
//    under src/features/content/ cover the numbers that must never go stale.
//
// 4. The check used to look at one file, and only at the blocks in it that
//    carried a `Localized<T>` annotation. That is a filter on how the table was
//    *written*, not on what it holds, so whole categories of localized data sat
//    outside it: eight annotated blocks in knowledge.ts, procurement.ts,
//    projects.ts, series-pages.ts and solution-pages.ts, and the unannotated
//    locale tables in ai-content.ts, guide-content.ts, facts.ts and
//    product-jsonld.ts. It now discovers locale tables by shape — an object
//    literal whose keys are all two-letter codes and include `en` — so an
//    annotation is no longer what decides whether a table is checked.
//
// 5. A locale missing from a table was skipped in silence, which is worse than
//    reporting it. `ENTITY_FACTS[locale].map(...)` in
//    routes/{-$locale}/about/isupfactory-entity.tsx has no fallback, and that
//    table only ever had five locales, so thirteen of the eighteen locale pages
//    threw a TypeError on render. The sibling lines in the same component do
//    fall back (`projects[locale] ?? projects.en`), so the omission was a slip
//    rather than a decision. Missing locales are now listed on every run: the
//    tables that genuinely are partial (seriesPages, solutionPages and the
//    ai-content tables have no `ar`, and their routes fall back to `en`
//    explicitly) stay a warning, because "not translated here" is a fact about
//    the product, not a structural defect — but it is a fact the run now prints
//    instead of swallowing.
//
// Usage: node scripts/check-locale-parity.mjs [locale]   (default: ar)
import { readFileSync, readdirSync } from 'node:fs'
import ts from 'typescript'

const DIR = 'src/product'
const SOURCE = 'en'

/** The locales a live page is served in; src/config/locales.ts ACTIVE_LOCALES. */
const ACTIVE_LOCALES = ['en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'sv', 'no', 'pl', 'da', 'fi', 'ru', 'cs', 'ar', 'tr', 'ro', 'hu', 'el', 'th', 'hr', 'tl', 'sk', 'bg', 'sl', 'sr', 'ja', 'ko', 'id', 'he', 'ms', 'lt', 'lv', 'et']

// index.ts only re-exports, and dictionary/ holds one file per locale rather
// than one table keyed by locale (it has its own parity test).
const FILES = readdirSync(DIR)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts' && !f.endsWith('.test.ts'))
  .sort()
  .map((f) => `${DIR}/${f}`)

const TARGET = process.argv[2] ?? 'ar'
if (!/^[a-z]{2}$/.test(TARGET)) {
  console.error(`invalid locale "${TARGET}": expected a two-letter code`)
  process.exit(2)
}
/**
 * Interpolation slots that have a localized counterpart.
 *
 * `MOQ_SHORT.standardRun` and `FACTS.sampleTime` are English-only, so a
 * translated block that interpolates them prints an English fragment in the
 * middle of a translated sentence. `FACTS_LOCALE[<locale>]` holds translated
 * text for every locale, so a translated block references its own locale:
 *
 *   en: `${MOQ_SHORT.standardRun}`   ar: `${FACTS_LOCALE.ar.moq.standardRun}`
 *
 * Both spellings are the same slot, so the fingerprint normalises them to one
 * token. The table is explicit and closed: an expression that is not listed
 * keeps its exact source text, so every other interpolation is still compared
 * verbatim. `MOQ_SHORT.trialStandard` aliases `FACTS.moq.pilotBatch`, which is
 * why the two spellings differ for that key.
 */
const FACT_SLOTS = new Map([
  ['MOQ_SHORT.trialStandard', 'moq.pilotBatch'],
  ['MOQ_SHORT.standardRun', 'moq.standardRun'],
  ['MOQ_SHORT.customMould', 'moq.customMould'],
  ['MOQ_SHORT.existingPlatform', 'moq.existingPlatform'],
  ['FACTS.moq.pilotBatch', 'moq.pilotBatch'],
  ['FACTS.moq.standardRun', 'moq.standardRun'],
  ['FACTS.moq.customMould', 'moq.customMould'],
  ['FACTS.moq.existingPlatform', 'moq.existingPlatform'],
  ['FACTS.moq.trialStandard', 'moq.pilotBatch'],
  ['FACTS.sampleTime', 'sampleTime'],
])

/**
 * procurement.ts holds `const fAr = getFacts('ar')` beside every locale entry and
 * reaches the facts through `fAr.moq.standardRun`. That is the same fact slot
 * that content.ts writes as `FACTS_LOCALE.ar.moq.standardRun`, reached through a
 * local alias instead, so it is rewritten to the canonical spelling before
 * anything else looks at it. Otherwise every procurement string would differ
 * from en for no reason - and, worse, a `fEs` typo inside the ar block would be
 * invisible rather than caught.
 *
 * The locale segment has to be a known locale, so an unrelated `fFoo.bar`
 * expression is left alone.
 */
function canonical(text) {
  const alias = /^f([A-Z][a-z]{1,3})\./.exec(text)
  if (!alias) return text
  const locale = alias[1].toLowerCase()
  if (!ACTIVE_LOCALES.includes(locale)) return text
  return `FACTS_LOCALE.${locale}.${text.slice(alias[0].length)}`
}

/** Canonical token for an interpolation, or its verbatim source text. */
function factSlot(text) {
  const canonicalText = canonical(text)
  const direct = FACT_SLOTS.get(canonicalText)
  if (direct) return `FACT(${direct})`
  const localized = /^FACTS_LOCALE\.[a-z]{2}\.(moq\.[A-Za-z]+|sampleTime)$/.exec(canonicalText)
  if (localized && FACT_SLOTS.has(`FACTS.${localized[1]}`)) return `FACT(${localized[1]})`
  // facts.ts also keeps a few facts per language, for strings more than one
  // block needs: FACTS.moqExplanationEs.coBrand and FACTS.moqNoteAr name the
  // same slots as FACTS.moqExplanation.coBrand and FACTS.moqNote. The suffix is
  // dropped here on purpose; reaching for another locale's constant is caught by
  // factRefProblems() instead, which knows which block it is looking at.
const perLocale = /^FACTS\.moqExplanation[A-Z][a-z]{0,3}\.([A-Za-z]+)$/.exec(text)
  if (perLocale) return `MOQEXPL(${perLocale[1]})`
  if (/^FACTS\.moqExplanation\.([A-Za-z]+)$/.test(text)) return `MOQEXPL(${/^FACTS\.moqExplanation\.([A-Za-z]+)$/.exec(text)[1]})`
  if (/^FACTS\.moqNote[A-Z][a-z]{0,3}$/.test(text) || text === 'FACTS.moqNote') return 'MOQNOTE'
  // Any other fact reference keeps its name, minus the locale segment, so a
  // template that interpolates FACTS_LOCALE.<loc>.leadTime matches the same
  // slot whatever locale index it is spelled with.
  return refIdentity(canonicalText) ?? text
}

/**
 * Identity of a bare fact reference: the fact's name, with the locale segment
 * dropped. Shared by the bare-initializer branch of shape() and by factSlot(),
 * so that `FACTS.workers` and `FACTS_LOCALE.ar.workers` are one token rather
 * than two — otherwise every locale that reads its own copy of a shared fact
 * would look like a mismatch against en's spelling.
 *
 * Returns null for anything that is not a fact reference.
 */
function refIdentity(text) {
  const en = /^(?:FACTS|MOQ_SHORT)\.([A-Za-z][A-Za-z0-9]*)(?:\.([A-Za-z]+))?$/.exec(text)
  if (en) return `FACTREF(${en[1]}${en[2] ? `.${en[2]}` : ''})`
  const loc = /^FACTS_LOCALE\.[a-z]{2}\.([A-Za-z][A-Za-z0-9]*)(?:\.([A-Za-z]+))?$/.exec(text)
  if (loc) return `FACTREF(${loc[1]}${loc[2] ? `.${loc[2]}` : ''})`
  return null
}

/**
 * A locale table whose entries are all prose: plain strings, template
 * expressions or identifier references, no objects and no arrays.
 */
function isProseTable(obj) {
  return obj.properties.every((p) => {
    const n = p.initializer
    return !ts.isObjectLiteralExpression(n) && !ts.isArrayLiteralExpression(n)
  })
}

/**
 * Two locale table kinds cannot be compared on shape at all. Both are skipped
 * loudly rather than silently, and both keep the fact-ref guard:
 *
 *   - prose tables, whose entries are all sentences: there is no structure to
 *     compare between two sentences, so requiring en's shape would only flag a
 *     locale that writes a sentence inline where another delegates to a
 *     constant (LLM_SITE_DESCRIPTION), which is a legitimate choice;
 *   - tables whose source entry is a computed value rather than a literal.
 *     GUIDE_CARDS.en is `GUIDES.map(...)`, so en has no literal shape at all;
 *     comparing it against a locale's array literal compares nothing.
 *
 * The shape check still applies to every table where both sides are literals of
 * the same kind, which is the case the gate exists for.
 */
function comparableKind(node) {
  if (ts.isObjectLiteralExpression(node)) return 'object'
  if (ts.isArrayLiteralExpression(node)) return 'array'
  return null
}

function skipReason(sf, obj, source, target) {
  if (isProseTable(obj)) return 'prose table, no structure to compare'
  const en = prop(obj, source)
  const loc = prop(obj, target)
  if (!en || !loc) return null
  const ke = comparableKind(en)
  const ka = comparableKind(loc)
  if (ke === null || ka === null) return `${source} is a ${ke === null ? 'computed value' : ka === null ? 'literal' : 'literal'}, nothing to compare`
  if (ke !== ka) return `${source} is ${ke}, ${target} is ${ka}`
  return null
}

/**
 * A table that mirrors the English fact sources: every en leaf is a bare
 * reference (`FACTS.leadTimeDetail`) rather than a written-out string. That is
 * what FACTS_LOCALE is - `en` is a mirror of FACTS by design, and each other
 * locale is a translation of the same nine facts.
 *
 * Structural parity against a mirror says nothing useful, because en has no
 * sentence shape to match: demanding that FACTS_LOCALE.ar.moq match en's
 * `FACTS.moq` would flag every locale that translated the value. Worse, the
 * obvious way to quiet it - treating every fact reference as inlinable, so a
 * reference and a sentence compare equal - would also make two *different*
 * fact keys compare equal in the loose pass and hide the case where a block
 * reads FACTS.workers where the locale entry holds assemblyChecklist. So the
 * reference keeps its identity, and these tables are compared on their key set
 * instead: every locale must expose exactly the keys en does.
 */
function isMirrorTable(sf, obj) {
  const en = prop(obj, SOURCE)
  if (!en || !ts.isObjectLiteralExpression(en)) return false
  const leaves = []
  const walk = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      for (const p of n.properties) if (p.initializer) walk(p.initializer)
      return
    }
    if (ts.isArrayLiteralExpression(n)) {
      for (const e of n.elements) walk(e)
      return
    }
    leaves.push(n)
  }
  walk(en)
  return leaves.length > 0 && leaves.every((l) => ts.isPropertyAccessExpression(l) && factRefToken(l.getText(sf)) !== null)
}

/**
 * Facts every locale is allowed to share, because they carry no words to
 * translate: `workers` is "350+", `exportCountries` is "50+", `warehouseM2` is
 * "12,500 m²". Same reasoning as `assemblyChecklist: '100'`, which is a bare
 * number in every locale. Anything in FACTS that does contain prose has to be
 * read from `FACTS_LOCALE[locale]` instead.
 */
const LOCALE_INVARIANT_FACTS = new Set(['workers', 'exportCountries', 'warehouseM2'])

/**
 * `FACTS.moqNoteEs` and `FACTS.moqExplanationAr.sample` are the same idea one
 * level down: facts.ts keeps a per-language constant for the few strings that
 * more than one block needs. The suffix has to name the block's own locale, so
 * `moqNoteEs` inside the `fr` block is still an error.
 */
const PER_LOCALE_FACT = /^FACTS\.(?:moqNote|moqExplanation)([A-Z][a-z]{0,3})(?:\.[A-Za-z]+)?$/

/**
 * Rejects two things a shape fingerprint cannot see, anywhere in a translated
 * block — bare initializer or `${…}` span alike:
 *
 *   - a translated block reaching into another locale's shorthands
 *     (`FACTS_LOCALE.es` inside the ar block prints Spanish on the Arabic page);
 *   - a translated block reading the English-only fact sources (`FACTS.*`,
 *     `MOQ_SHORT.*`) instead of its own `FACTS_LOCALE` entry. Both normalise to
 *     the same token or to a bare `X`, so parity cannot see the difference.
 */
function factRefProblems(sf, node, locale) {
  const bad = []
  const check = (raw) => {
    const text = canonical(raw)
    const foreign = /^FACTS_LOCALE\.([a-z]{2})\./.exec(text)
    if (foreign && foreign[1] !== locale) {
      bad.push(`FACTS_LOCALE.${foreign[1]} inside the ${locale} block`)
      return
    }
    if (!/^(?:FACTS|MOQ_SHORT)\b/.test(text)) return
    if (PER_LOCALE_FACT.test(text)) {
      if (PER_LOCALE_FACT.exec(text)[1].toLowerCase() !== locale) bad.push(`${text} inside the ${locale} block`)
      return
    }
    if (LOCALE_INVARIANT_FACTS.has(text.split('.')[1])) return
    // en is the source these constants are read from, so it is the one block
    // allowed to name them.
    if (locale === SOURCE) return
    bad.push(`${text} inside the ${locale} block — read FACTS_LOCALE.${locale}.… instead`)
  }
  const walk = (n) => {
    if (ts.isTemplateExpression(n)) for (const span of n.templateSpans) check(span.expression.getText(sf))
    else if (ts.isPropertyAccessExpression(n) && n.expression.getText(sf) !== 'FACTS_LOCALE') {
      // Only the outermost reference: FACTS.moqExplanationEs.sample would
      // otherwise also report its own FACTS.moqExplanationEs prefix.
      const parent = n.parent
      const inner = parent && ts.isPropertyAccessExpression(parent) && parent.expression === n
      if (!inner) check(n.getText(sf))
    }
    n.forEachChild(walk)
  }
  walk(node)
  return bad
}


/**
 * Identity for a fact reference that carries no interpolation of its own.
 *
 * Without this, every bare `FACTS.x` fingerprinted as an anonymous `X`, so a
 * locale reading `FACTS_LOCALE.ar.assemblyChecklist` where en reads
 * `FACTS.workers` compared equal: same shape, wrong number. Keying on the fact
 * name catches that. The locale segment is dropped on purpose — reaching into
 * another locale is factRefProblems()' job, and it knows the block it is in.
 */
function factRefToken(text) {
  const canonicalText = canonical(text)
  const slot = factSlot(canonicalText)
  if (slot !== canonicalText) return slot
  return refIdentity(canonicalText)
}

/**
 * Facts whose value is a sentence, so a locale may legitimately restate it in
 * its own words: the loose pass treats the constant and a translated literal as
 * the same thing. `FACTREF` tokens are deliberately absent — those are values
 * ("350+", "25–35 nap") with nothing to translate, and a locale that reaches for
 * a different key there has the wrong number, not a different wording.
 */
const isInlinable = (token) => token === 'MOQNOTE' || token.startsWith('MOQEXPL(') || token.startsWith('FACT(')

/** Ordered structural fingerprint of an object/array literal. */
function shape(sf, node, loose = false) {
  if (ts.isObjectLiteralExpression(node)) {
    const parts = []
    for (const p of node.properties) {
      const name = p.name ? (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) ? p.name.text : '?') : '?'
      parts.push(name + ':' + shape(sf, p.initializer, loose))
    }
    return '{' + parts.join(',') + '}'
  }
  if (ts.isArrayLiteralExpression(node)) {
    const shapes = node.elements.map((e) => shape(sf, e, loose))
    // A list of prose — plain strings, no structure — is a bullet list whose
    // length is a translation decision, not a contract. projects.ts documents
    // customizations as "5–8 items" and inspectionFocus as "4–6 checks" and
    // Finnish legitimately splits a bullet that English kept as one, so
    // comparing these counts would report a translation choice as a defect.
    //
    // A list of records — objects, or the steps of a process — is different:
    // every element is a required part of the structure, so its length stays
    // load-bearing. Fingerprinting those as `[n]` keeps a dropped or invented
    // entry a failure, and prose lists still keep every element's own shape, so
    // a locale cannot smuggle a template into a list of plain strings.
    const records = node.elements.length > 0 && node.elements.every((e) => ts.isObjectLiteralExpression(e))
    // Only a list that is entirely records keeps its count load-bearing: every
    // element is a required part of the structure, so a dropped or invented
    // entry is a failure. That covers moqTiers, metrics and process steps.
    //
    // Everything else is a bullet list of sentences, where the count is a
    // translation decision — projects.ts documents customizations as "5–8
    // items" and inspectionFocus as "4–6 checks", and Finnish legitimately
    // splits a bullet English kept as one. Those keep only the set of element
    // shapes, so merging or splitting bullets is allowed while turning a
    // bullet into an interpolation, or losing one kind of bullet, is not.
    //
    // The test deliberately depends only on record-ness, never on which kinds
    // of leaves appear: en's commercial cells read their MOQ lines as bare
    // FACTS references while es wraps them in templates, and a rule that
    // treated those two as different kinds of list would compare a strict
    // fingerprint against a relaxed one and never match.
    if (records) return '[' + shapes.length + ':' + shapes.join(',') + ']'
    return '[prose*' + [...new Set(shapes)].sort().join(',') + ']'
  }
  if (ts.isTemplateExpression(node)) {
    const slots = node.templateSpans.map((s) => factSlot(s.expression.getText(sf)))
    // Exactly one fact slot, and nothing else: that is the shape of a locale
    // restating a single English constant in its own sentence. The count is
    // load-bearing in both directions. A template built from two or more facts
    // is not a restatement of a constant, so it has to be compared slot by slot
    // — that is what catches a locale which hardcodes the answer and drops the
    // reference, as hu did for three MOQ answers. A template with no slots at
    // all is not one either, so `length === 1` rather than "every slot is a
    // fact" (which is vacuously true when there are none).
    if (loose && slots.length === 1 && isInlinable(slots[0])) return 'X'
    return 'T(' + slots.join(',') + ')'
  }
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    const tokens = (node.text.match(/\{[A-Za-z][A-Za-z0-9_]*\}/g) ?? []).sort()
    // A literal with a {placeholder} in it is compared verbatim: there is
    // nothing to relax it against, and dropping the check would let a locale
    // invent or lose an interpolation.
    if (loose && tokens.length === 0) return 'X'
    return 'S(' + tokens.join('|') + ')'
  }
  if (ts.isNumericLiteral(node) || node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword) {
    return 'LIT'
  }
  const ref = factRefToken(node.getText(sf))
  if (ref) return loose && isInlinable(ref) ? 'X' : ref
  // Any other expression: identity only (enum member, call, identifier).
  return 'X'
}


/**
 * Inclusive bounds for the prose bullet lists whose length the product
 * documents as a range rather than a fixed count. Relaxing the count parity
 * would otherwise mean accepting any length, so the ranges are enforced here
 * instead — a locale that drops a whole bullet out of a 5-item list is still a
 * failure, even though a locale that writes six instead of five is not.
 *
 * Sourced from the ProjectData doc comments in projects.ts:
 *   customizations — "5–8 concrete customization items"
 *   inspectionFocus — "4–6 checks matched to the project type"
 *   tags — a chip list (project-page.tsx maps it straight to chips), so the
 *          site's own breadth of 2–3 is the bound.
 */
const RANGED_LISTS = new Map([
  ['customizations', [5, 8]],
  ['inspectionFocus', [4, 6]],
  ['tags', [2, 3]],
])

/** Reports list fields outside their documented length range, in any locale. */
function rangeProblems(properties) {
  const bad = []
  const walk = (node, trail) => {
    if (ts.isArrayLiteralExpression(node)) {
      const field = trail[trail.length - 1]
      const range = RANGED_LISTS.get(field)
      const records = node.elements.length > 0 && node.elements.every((e) => ts.isObjectLiteralExpression(e))
      if (range && !records && (node.elements.length < range[0] || node.elements.length > range[1])) {
        bad.push(`${trail.join('.')}: ${node.elements.length} items, documented ${range[0]}–${range[1]}`)
      }
      // A list of records holds ranged fields too — projects.ts nests
      // customizations and inspectionFocus inside each ProjectData object — so
      // the elements are walked as well.
      if (records) for (const el of node.elements) walk(el, [...trail, '[]'])
      return
    }
    if (ts.isObjectLiteralExpression(node)) {
      for (const p of node.properties) if (p.initializer) walk(p.initializer, [...trail, keyOf(p) ?? '?'])
    }
  }
  for (const p of properties) if (p.initializer) walk(p.initializer, [keyOf(p) ?? '?'])
  return bad
}

function prop(obj, key) {
  for (const p of obj.properties) {
    if (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === key) return p.initializer
  }
  return undefined
}

const keyOf = (p) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : undefined)

/**
 * For a mirror table the contract is "every locale exposes the same facts", so
 * that is what gets checked: a missing key means the locale renders nothing for
 * it, and an extra key means the key set drifted away from the source.
 */
function checkKeySet(obj, source, target, label, problems) {
  const en = prop(obj, source)
  const loc = prop(obj, target)
  if (!en || !loc || !ts.isObjectLiteralExpression(en) || !ts.isObjectLiteralExpression(loc)) return
  const keysOf = (o) => o.properties.map((p) => keyOf(p)).filter((k) => k !== undefined)
  const ke = keysOf(en)
  const ka = keysOf(loc)
  const missing = ke.filter((k) => !ka.includes(k))
  const extra = ka.filter((k) => !ke.includes(k))
  if (missing.length || extra.length) {
    problems.push(
      `${label}: key set differs from ${source}` +
        (missing.length ? ` | missing in ${target}: ${missing.join(',')}` : '') +
        (extra.length ? ` | not in ${source}: ${extra.join(',')}` : ''),
    )
  }
}

/**
 * A locale table, found by shape rather than by annotation: an object literal
 * whose keys are all two-letter codes and that carries `en`. The `>= 5` floor
 * keeps two-letter configuration objects (`{ id, ok }` style) out, and requiring
 * `en` is what makes the source locale identifiable.
 */
function isLocaleTable(obj) {
  const keys = obj.properties.map(keyOf)
  return keys.length >= 5 && keys.every((k) => k !== undefined && /^[a-z]{2}$/.test(k)) && keys.includes(SOURCE)
}

const problems = []
const warnings = []
let checked = 0
const rows = []

for (const file of FILES) {
  const src = readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true)
  for (const st of sf.statements) {
    if (!ts.isVariableStatement(st)) continue
    for (const d of st.declarationList.declarations) {
      if (!d.name || !ts.isIdentifier(d.name)) continue
      if (!d.initializer || !ts.isObjectLiteralExpression(d.initializer)) continue
      const obj = d.initializer
      if (!isLocaleTable(obj)) continue

      const label = `${file}:${d.name.text}`
      const locales = obj.properties.map(keyOf)

      // Reported, never silently skipped: a table that does not carry a locale
      // renders nothing for it, and whether that is a bug depends on whether
      // the consumer falls back - which the checker cannot see.
      const missing = ACTIVE_LOCALES.filter((l) => !locales.includes(l))
      if (missing.length) warnings.push(`${label}: no ${missing.join('/')} (routes fall back to ${SOURCE} where they read this)`)

      // Every locale entry gets the fact-reference guard and the documented
      // range check, not just the target: a wrong-language reference or a
      // truncated bullet list is wrong whoever renders it.
      for (const p of obj.properties) {
        const locale = keyOf(p)
        if (locale === SOURCE) continue
        for (const ref of factRefProblems(sf, p.initializer, locale)) problems.push(`${label} [${locale}]: ${ref}`)
        for (const r of rangeProblems([p])) problems.push(`${label} [${locale}]: ${r}`)
      }

      // Two kinds of table cannot be compared on shape at all. Both are skipped
      // loudly rather than silently, and both keep the fact-ref guard above.
      const mirror = isMirrorTable(sf, obj)
      const reason = mirror ? null : skipReason(sf, obj, SOURCE, TARGET)
      if (mirror || reason) {
        if (mirror) checkKeySet(obj, SOURCE, TARGET, label, problems)
        rows.push({ label, ok: true, bytes: 0, skip: mirror ? 'en is a fact mirror, compared on key set' : reason })
        continue
      }

      const en = prop(obj, SOURCE)
      const loc = prop(obj, TARGET)
      if (!en || !loc) {
        rows.push({ label, ok: true, bytes: 0, skip: `no ${TARGET} entry` })
        continue
      }
      checked++
      const se = shape(sf, en)
      const sl = shape(sf, loc)
      // Strict first. The loose pass is an independent second opinion covering
      // only "the locale restates this leaf in its own words"; it never replaces
      // the strict comparison, it only rescues a block the strict pass rejected.
      const ok = se === sl || shape(sf, loc, true) === shape(sf, en, true)
      if (!ok) {
        // Narrow the report to the first differing top-level key.
        const ke = se.slice(1, -1).split(',')
        const ka = sl.slice(1, -1).split(',')
        const diff = []
        for (let i = 0; i < Math.max(ke.length, ka.length); i++) {
          if (ke[i] !== ka[i]) { diff.push(`key#${i}: en=${ke[i]} ${TARGET}=${ka[i]}`); break }
        }
        const lc = (node) => (ts.isObjectLiteralExpression(node) ? node.properties.length : -1)
        const arrayLens = (node) => {
          const n = []
          const walk = (x) => {
            if (ts.isArrayLiteralExpression(x)) { n.push(x.elements.length); return }
            if (ts.isObjectLiteralExpression(x)) for (const p of x.properties) if (p.initializer) walk(p.initializer)
          }
          walk(node)
          return n.join(',')
        }
        problems.push(
          `${label}: shape mismatch (en ${lc(en)} top-level props, arrays [${arrayLens(en)}] | ` +
            `${TARGET} ${lc(loc)} top-level props, arrays [${arrayLens(loc)}])` +
            (diff.length ? ` | first diff ${diff[0]}` : ''),
        )
      }
      rows.push({ label, ok, bytes: se.length })
    }
  }
}

const nameWidth = Math.max(28, ...rows.map((r) => r.label.length))
for (const r of rows) {
  const tag = r.skip ? 'skip ' : r.ok ? 'ok   ' : 'FAIL '
  const size = r.skip ?? `shape=${r.bytes} chars`
  console.log(tag + r.label.padEnd(nameWidth) + ' ' + size)
}
// A typo'd locale must not produce a vacuous pass.
if (checked === 0) {
  console.error(`\nno locale table declares a "${TARGET}" entry — nothing was compared`)
  process.exit(2)
}
console.log(`\n${rows.length} locale table(s) found in ${FILES.length} file(s); ${checked} compared against ${SOURCE}`)
if (warnings.length) {
  console.log(`\n${warnings.length} table(s) do not cover every active locale:`)
  for (const w of warnings) console.log('  ' + w)
}
if (problems.length) {
  console.error('\nstructural mismatches: ' + problems.length)
  for (const p of problems) console.error('  ' + p)
  process.exit(1)
}
console.log(`${TARGET} matches ${SOURCE} structure everywhere`)

