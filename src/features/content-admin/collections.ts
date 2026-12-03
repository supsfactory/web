/**
 * CMS collection registry — the single whitelist of editable content paths.
 *
 * The admin content editor may only touch files under `src/content/site/` that
 * belong to a registered collection (mirroring the loader's Vite globs in
 * `features/content/loader.ts`). Everything else — app code, config, nested
 * dirs, dotfiles, traversal — is rejected by `parseContentPath`, so a
 * compromised admin session cannot turn the content API into an arbitrary
 * repo-file write primitive.
 *
 * Pure module (no env / no fetch) — unit-tested in the node pool.
 */

/** Repo-relative root every editable content file lives under. */
export const CONTENT_ROOT = 'src/content/site'

/** Locale overlay suffixes allowed before the file extension (en is unprefixed). */
export const CONTENT_LOCALES = [
  'es', 'fr', 'de', 'it', 'pt', 'nl', 'sv', 'no', 'pl', 'da', 'fi', 'ru', 'cs', 'tr', 'ro', 'hu', 'ar',
] as const

export type ContentFormat = 'yaml' | 'frontmatter'

export interface ContentCollection {
  id: string
  /** Repo-relative directory (no leading slash). */
  dir: string
  ext: '.yaml' | '.mdx' | '.md'
  format: ContentFormat
}

/** Editable collections — keep in sync with the loader's globs. */
export const CONTENT_COLLECTIONS: ContentCollection[] = [
  { id: 'site', dir: `${CONTENT_ROOT}/site`, ext: '.yaml', format: 'yaml' },
  { id: 'pages', dir: `${CONTENT_ROOT}/pages`, ext: '.yaml', format: 'yaml' },
  { id: 'products', dir: `${CONTENT_ROOT}/products`, ext: '.mdx', format: 'frontmatter' },
  { id: 'news', dir: `${CONTENT_ROOT}/news`, ext: '.mdx', format: 'frontmatter' },
  { id: 'technology', dir: `${CONTENT_ROOT}/technology`, ext: '.md', format: 'frontmatter' },
  { id: 'case-use', dir: `${CONTENT_ROOT}/case-use`, ext: '.md', format: 'frontmatter' },
]

export function getCollection(id: string): ContentCollection | undefined {
  return CONTENT_COLLECTIONS.find((c) => c.id === id)
}

export interface ParsedContentPath {
  collection: ContentCollection
  /** Bare filename without locale suffix or extension, e.g. `hero`. */
  name: string
  /** Locale overlay code, or undefined for the base (English) file. */
  locale: string | undefined
  /** Full repo-relative path as passed in. */
  path: string
}

const NAME_RE = /^[a-z0-9][a-z0-9-]*$/
const FILE_RE = new RegExp(
  `^([a-z0-9][a-z0-9-]*?)(?:\\.(${CONTENT_LOCALES.join('|')}))?(\\.yaml|\\.mdx|\\.md)$`,
)

/**
 * Validates a repo-relative path against the collection whitelist.
 * Returns null for anything that is not an editable content file.
 */
export function parseContentPath(path: string): ParsedContentPath | undefined {
  if (typeof path !== 'string') return undefined
  // Normalization guard first: no backslashes, no traversal, no absolute form.
  if (path.includes('\\') || path.includes('..') || path.startsWith('/') || path.includes('./')) return undefined
  const parts = path.split('/')
  // src/content/site/<collection>/<file> — exactly 5 segments, no nesting.
  if (parts.length !== 5) return undefined
  const [, , , collectionId, filename] = parts
  if (collectionId === undefined || filename === undefined) return undefined
  const collection = getCollection(collectionId)
  if (!collection) return undefined
  const m = FILE_RE.exec(filename)
  if (!m) return undefined
  const [, name, locale, ext] = m
  if (ext !== collection.ext) return undefined
  return { collection, name, locale, path }
}

/** True when `filename` is a valid new-file name for `collection` (e.g. `hero.es.yaml`). */
export function isValidNewFilename(collection: ContentCollection, filename: string): boolean {
  const path = `${collection.dir}/${filename}`
  const parsed = parseContentPath(path)
  return !!parsed && NAME_RE.test(parsed.name)
}

/** Builds the repo path for a new file in `collection`. Caller validates the filename. */
export function newFilePath(collection: ContentCollection, filename: string): string {
  return `${collection.dir}/${filename}`
}
