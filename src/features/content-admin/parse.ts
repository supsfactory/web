/**
 * Pure content validation for the CMS editor — shared by the API routes
 * (server-side hard gate) and the editor UI (instant client-side feedback).
 *
 * Rules match how `features/content/loader.ts` consumes the files at build
 * time: `.yaml` must parse as YAML; `.md`/`.mdx` must open with a `---`
 * frontmatter block whose YAML parses. Anything the loader would choke on —
 * or silently render as an empty section — is rejected before it can reach
 * the repo.
 */
import { parse as parseYaml } from 'yaml'
import type { ContentFormat } from './collections'

export interface ContentValidationResult {
  ok: boolean
  error?: string
}

/** Splits a leading `---\n<yaml>\n---\n` frontmatter block. Returns null when absent. */
export function splitFrontmatter(raw: string): { frontmatter: string; body: string } | null {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!m) return null
  return { frontmatter: m[1], body: raw.slice(m[0].length) }
}

/**
 * Validates editor text for the given format.
 *  - `yaml`: the whole file must parse as YAML.
 *  - `frontmatter`: a frontmatter block must open the file and parse as YAML.
 */
export function validateContentText(text: string, format: ContentFormat): ContentValidationResult {
  if (format === 'yaml') {
    try {
      parseYaml(text)
      return { ok: true }
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : String(e) }
    }
  }
  const split = splitFrontmatter(text)
  if (!split) return { ok: false, error: 'frontmatter missing' }
  try {
    const data = parseYaml(split.frontmatter)
    if (data === null) return { ok: false, error: 'frontmatter is empty' }
    if (typeof data !== 'object') return { ok: false, error: 'frontmatter must be a YAML mapping' }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) }
  }
}

/** Starter text for a newly created file, pre-shaped to pass validation. */
export function newFileTemplate(format: ContentFormat, filename: string): string {
  const name = filename.replace(/\.(yaml|mdx|md)$/, '').replace(/\.[a-z]{2}$/, '')
  if (format === 'yaml') return `# ${name}\n`
  return `---\ntitle: ${name}\n---\n\n`
}
