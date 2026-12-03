/**
 * Pure GitHub Contents API client for the CMS editor.
 *
 * No env access, no side effects at import time — the fetch implementation is
 * injectable so the client is unit-testable in the node pool with a stub.
 * Mirrors afarer's admin-worker approach: edits are committed straight to the
 * repo's default branch via the Contents API, and CI/CD redeploys the site.
 */

export interface GitHubClientConfig {
  /** GitHub PAT with repo (contents) scope. */
  token: string
  owner: string
  repo: string
  /** Branch to commit to. Defaults to `main`. */
  branch?: string
}

/** Typed GitHub API failure — `status` carries the upstream HTTP code. */
export class GitHubContentError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'GitHubContentError'
    this.status = status
  }
}

export interface GhDirEntry {
  name: string
  path: string
  sha: string
  size: number
  type: string
}

export interface GhFile {
  path: string
  sha: string
  /** Decoded UTF-8 file content. */
  content: string
}

export interface GhCommitResult {
  /** New blob sha — use as the next edit's optimistic-concurrency token. */
  sha: string
  /** Human-facing commit URL on github.com. */
  commitUrl: string
}

const API = 'https://api.github.com'

/* ── base64 helpers (UTF-8 safe, chunked to avoid arg limits) ── */

export function decodeBase64Utf8(b64: string): string {
  const bin = atob(b64.replace(/\s/g, ''))
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let bin = ''
  const CHUNK = 0x8000
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK))
  }
  return btoa(bin)
}

export interface GitHubContentClient {
  listDir(dir: string): Promise<GhDirEntry[]>
  readFile(path: string): Promise<GhFile>
  /**
   * PUT a file. `sha` = existing blob (update); omit/null = create.
   * A stale sha surfaces as GitHubContentError(409).
   */
  writeFile(path: string, content: string, sha: string | null, message: string): Promise<GhCommitResult>
}

export function createGitHubContentClient(
  config: GitHubClientConfig,
  fetchImpl: typeof fetch = fetch,
): GitHubContentClient {
  const branch = config.branch ?? 'main'

  async function api<T>(method: 'GET' | 'PUT', path: string, body?: Record<string, unknown>): Promise<T> {
    const res = await fetchImpl(`${API}/repos/${config.owner}/${config.repo}/contents/${path}`, {
      method,
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${config.token}`,
        'x-github-api-version': '2022-11-28',
        'user-agent': 'isupfactory-cms',
        ...(body ? { 'content-type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (!res.ok) {
      let detail = `${res.status} ${res.statusText}`
      try {
        const parsed = (await res.json()) as { message?: string }
        if (parsed?.message) detail = parsed.message
      } catch {
        // non-JSON error body — keep the status line
      }
      throw new GitHubContentError(res.status, `GitHub API: ${detail}`)
    }
    return (await res.json()) as T
  }

  return {
    async listDir(dir: string): Promise<GhDirEntry[]> {
      const entries = await api<GhDirEntry[]>('GET', `${dir}?ref=${encodeURIComponent(branch)}`)
      // Directories appear as type:'dir' entries — the editor only edits files.
      return Array.isArray(entries) ? entries.filter((e) => e?.type === 'file') : []
    },

    async readFile(path: string): Promise<GhFile> {
      const raw = await api<{ content?: string; encoding?: string; sha?: string; path?: string }>(
        'GET',
        `${path}?ref=${encodeURIComponent(branch)}`,
      )
      if (typeof raw?.content !== 'string' || raw.encoding !== 'base64' || !raw.sha) {
        throw new GitHubContentError(500, 'GitHub API: unexpected file response')
      }
      return { path: raw.path ?? path, sha: raw.sha, content: decodeBase64Utf8(raw.content) }
    },

    async writeFile(path: string, content: string, sha: string | null, message: string): Promise<GhCommitResult> {
      const raw = await api<{
        content?: { sha?: string }
        commit?: { sha?: string; html_url?: string }
      }>('PUT', path, {
        message,
        content: encodeBase64Utf8(content),
        branch,
        ...(sha ? { sha } : {}),
      })
      return {
        sha: raw.content?.sha ?? '',
        commitUrl: raw.commit?.html_url ?? `https://github.com/${config.owner}/${config.repo}/commits/${raw.commit?.sha ?? ''}`,
      }
    },
  }
}

/**
 * Builds a client from the env bindings, or null when the feature is off
 * (blank GITHUB_TOKEN). Kept as a plain function of a record so it stays
 * importable from the node test pool.
 */
export function contentClientFromEnv(
  env: { GITHUB_TOKEN?: string; GITHUB_OWNER?: string; GITHUB_REPO?: string },
  fetchImpl?: typeof fetch,
): GitHubContentClient | null {
  const token = env.GITHUB_TOKEN?.trim()
  if (!token) return null
  return createGitHubContentClient(
    {
      token,
      owner: env.GITHUB_OWNER?.trim() || 'supsfactory',
      repo: env.GITHUB_REPO?.trim() || 'web',
    },
    fetchImpl,
  )
}
