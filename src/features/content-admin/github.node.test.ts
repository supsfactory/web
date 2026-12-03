import { test, expect, vi } from 'vitest'
import {
  createGitHubContentClient,
  contentClientFromEnv,
  decodeBase64Utf8,
  encodeBase64Utf8,
  GitHubContentError,
} from '@/features/content-admin/github'

/** Replies with `body` / `status` and records the last outgoing request. */
function mockFetch(status: number, body: unknown) {
  const impl = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit): Promise<Response> => {
    return new Response(body === null ? null : JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json' },
    })
  })
  return { impl, last: () => impl.mock.calls[impl.mock.calls.length - 1]! }
}

const cfg = { token: 't', owner: 'acme', repo: 'site' }

test('github: base64 round-trips UTF-8 (multibyte safe)', () => {
  const text = '标题 — émoji 🚀 "quoted"'
  expect(decodeBase64Utf8(encodeBase64Utf8(text))).toBe(text)
})

test('github: contentClientFromEnv is null without a token and defaults the repo', async () => {
  expect(contentClientFromEnv({ GITHUB_TOKEN: '  ' })).toBeNull()
  expect(contentClientFromEnv({})).toBeNull()
  // Owner/repo fall back to this repo's remote.
  const fetch1 = mockFetch(200, [])
  const client = contentClientFromEnv({ GITHUB_TOKEN: 't' }, fetch1.impl as unknown as typeof fetch)
  expect(client).not.toBeNull()
  await client!.listDir('dir')
  expect(String(fetch1.last()[0])).toContain('/repos/supsfactory/web/contents/dir')
})

test('github: listDir filters to files and sends the branch ref', async () => {
  const fetch1 = mockFetch(200, [
    { name: 'a.yaml', path: 'dir/a.yaml', sha: 's1', size: 1, type: 'file' },
    { name: 'nested', path: 'dir/nested', sha: 's2', size: 0, type: 'dir' },
  ])
  const client = createGitHubContentClient(cfg, fetch1.impl as unknown as typeof fetch)
  const files = await client.listDir('dir')
  expect(files).toHaveLength(1)
  expect(files[0]?.name).toBe('a.yaml')
  const [url, init] = fetch1.last()
  expect(String(url)).toContain('/repos/acme/site/contents/dir?ref=main')
  expect((init?.headers as Record<string, string>)['authorization']).toBe('Bearer t')
})

test('github: readFile decodes base64 content', async () => {
  const fetch1 = mockFetch(200, {
    content: encodeBase64Utf8('hero:\n  title: ¡Hola!'),
    encoding: 'base64',
    sha: 'abc',
    path: 'content/hero.yaml',
  })
  const client = createGitHubContentClient(cfg, fetch1.impl as unknown as typeof fetch)
  const file = await client.readFile('content/hero.yaml')
  expect(file.content).toBe('hero:\n  title: ¡Hola!')
  expect(file.sha).toBe('abc')
})

test('github: writeFile PUTs base64 content with sha and message', async () => {
  const fetch1 = mockFetch(200, {
    content: { sha: 'new-sha' },
    commit: { sha: 'c1', html_url: 'https://github.com/acme/site/commit/c1' },
  })
  const client = createGitHubContentClient(cfg, fetch1.impl as unknown as typeof fetch)
  const result = await client.writeFile('content/hero.yaml', 'a: 1', 'old-sha', 'msg')
  expect(result.commitUrl).toContain('/commit/c1')
  const [url, init] = fetch1.last()
  expect(String(url)).toContain('/repos/acme/site/contents/content/hero.yaml')
  expect(init?.method).toBe('PUT')
  const body = JSON.parse(String(init?.body)) as { content: string; sha: string; message: string; branch: string }
  expect(body.content).toBe(encodeBase64Utf8('a: 1'))
  expect(body.sha).toBe('old-sha')
  expect(body.branch).toBe('main')
})

test('github: writeFile omits sha when creating', async () => {
  const fetch1 = mockFetch(200, { content: { sha: 's' }, commit: { sha: 'c', html_url: 'u' } })
  const client = createGitHubContentClient(cfg, fetch1.impl as unknown as typeof fetch)
  await client.writeFile('content/new.yaml', 'x: 1', null, 'create')
  const body = JSON.parse(String(fetch1.last()[1]?.body)) as { sha?: string }
  expect(body.sha).toBeUndefined()
})

test('github: upstream errors surface as typed GitHubContentError', async () => {
  const fetch1 = mockFetch(409, { message: 'is stale' })
  const client = createGitHubContentClient(cfg, fetch1.impl as unknown as typeof fetch)
  const err = await client.writeFile('p', 'x', 'stale', 'm').catch((e: unknown) => e)
  expect(err).toBeInstanceOf(GitHubContentError)
  expect((err as GitHubContentError).status).toBe(409)
  expect((err as GitHubContentError).message).toContain('is stale')
})

test('github: a non-JSON error body still produces a typed error', async () => {
  const impl = vi.fn(async (): Promise<Response> => new Response('<html>boom</html>', { status: 502 }))
  const client = createGitHubContentClient(cfg, impl as unknown as typeof fetch)
  const err = await client.readFile('x').catch((e: unknown) => e)
  expect(err).toBeInstanceOf(GitHubContentError)
  expect((err as GitHubContentError).status).toBe(502)
})
