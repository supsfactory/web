import { test, expect } from 'vitest'
import { splitFrontmatter, validateContentText, newFileTemplate } from '@/features/content-admin/parse'

const FRONTMATTER_FILE = `---\ntitle: Test\npublishDate: 2026-01-01\ntags:\n  - a\n---\n\nBody text.\n`

test('parse: splitFrontmatter extracts the yaml block and body', () => {
  const split = splitFrontmatter(FRONTMATTER_FILE)!
  expect(split.frontmatter).toContain('title: Test')
  expect(split.body.trim()).toBe('Body text.')
})

test('parse: splitFrontmatter handles CRLF and returns null when absent', () => {
  const crlf = '---\r\ntitle: X\r\n---\r\nbody'
  expect(splitFrontmatter(crlf)?.frontmatter).toBe('title: X')
  expect(splitFrontmatter('just body text')).toBeNull()
})

test('parse: yaml format requires parseable YAML', () => {
  expect(validateContentText('hero:\n  title: Hi\n', 'yaml').ok).toBe(true)
  expect(validateContentText('hero: [unclosed\n', 'yaml').ok).toBe(false)
  // A comment-only stub is still valid YAML (parse → null, not an error).
  expect(validateContentText('# name\n', 'yaml').ok).toBe(true)
})

test('parse: frontmatter format requires a leading, parseable mapping', () => {
  expect(validateContentText(FRONTMATTER_FILE, 'frontmatter').ok).toBe(true)
  const missing = validateContentText('no frontmatter here', 'frontmatter')
  expect(missing.ok).toBe(false)
  expect(missing.error).toBe('frontmatter missing')
  const badYaml = validateContentText('---\ntitle: [oops\n---\nbody', 'frontmatter')
  expect(badYaml.ok).toBe(false)
  expect(badYaml.error).toBeTruthy()
  // A scalar frontmatter is not a mapping — pages read named fields off it.
  expect(validateContentText('---\njust-a-string\n---\nbody', 'frontmatter').ok).toBe(false)
})

test('parse: new-file templates pass validation out of the box', () => {
  expect(validateContentText(newFileTemplate('yaml', 'fresh.yaml'), 'yaml').ok).toBe(true)
  expect(validateContentText(newFileTemplate('frontmatter', 'fresh.mdx'), 'frontmatter').ok).toBe(true)
  expect(newFileTemplate('frontmatter', 'fresh.es.mdx')).toContain('title: fresh')
})
