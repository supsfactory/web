import { createFileRoute } from '@tanstack/react-router'

/**
 * POST /api/admin-content/write — commits one editable content file to the
 * repo's main branch via the GitHub Contents API (CI/CD then redeploys).
 * Body: { path, content, sha?, message? }. `sha` = update (409 on stale);
 * omitting it creates the file. Admin-only; path and content are validated
 * against the same whitelist/rules the loader enforces at build time.
 */
export const Route = createFileRoute('/api/admin-content/write')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { assertAdmin } = await import('@/features/admin/assert-admin.server')
        try {
          await assertAdmin()
        } catch {
          return new Response('Not Found', { status: 404 })
        }
        const { env } = await import('@/lib/env')
        const { contentClientFromEnv, GitHubContentError } = await import('@/features/content-admin/github')
        const { parseContentPath } = await import('@/features/content-admin/collections')
        const { validateContentText } = await import('@/features/content-admin/parse')

        const client = contentClientFromEnv(env)
        if (!client) {
          return Response.json({ ok: false, error: 'no-token' }, { status: 503, headers: { 'cache-control': 'no-store' } })
        }

        let body: { path?: unknown; content?: unknown; sha?: unknown; message?: unknown }
        try {
          body = (await request.json()) as typeof body
        } catch {
          return Response.json({ ok: false, error: 'bad-json' }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }
        const path = typeof body.path === 'string' ? body.path : ''
        const content = typeof body.content === 'string' ? body.content : null
        const sha = typeof body.sha === 'string' && body.sha ? body.sha : null
        const message = typeof body.message === 'string' ? body.message.trim() : ''

        const parsed = parseContentPath(path)
        if (!parsed) {
          return Response.json({ ok: false, error: 'bad-path' }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }
        if (content === null || content.length > 512_000) {
          return Response.json({ ok: false, error: 'bad-content' }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }
        const validation = validateContentText(content, parsed.collection.format)
        if (!validation.ok) {
          return Response.json({ ok: false, error: 'invalid-content', detail: validation.error }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }

        const commitMessage = message || `content: update ${parsed.name}${parsed.locale ? ` (${parsed.locale})` : ''}`
        try {
          const result = await client.writeFile(path, content, sha, commitMessage)
          return Response.json(
            { ok: true, path, sha: result.sha, commitUrl: result.commitUrl },
            { headers: { 'cache-control': 'no-store' } },
          )
        } catch (error) {
          if (error instanceof GitHubContentError) {
            if (error.status === 409) {
              return Response.json({ ok: false, error: 'conflict' }, { status: 409, headers: { 'cache-control': 'no-store' } })
            }
            if (error.status === 404) {
              return Response.json({ ok: false, error: 'not-found' }, { status: 404, headers: { 'cache-control': 'no-store' } })
            }
            if (error.status === 401 || error.status === 403) {
              return Response.json({ ok: false, error: 'auth-error' }, { status: 502, headers: { 'cache-control': 'no-store' } })
            }
          }
          return Response.json({ ok: false, error: 'github-error' }, { status: 502, headers: { 'cache-control': 'no-store' } })
        }
      },
    },
  },
})
