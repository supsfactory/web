import { createFileRoute } from '@tanstack/react-router'

/**
 * GET /api/admin-content/read?path=<repo-relative content path>
 * — loads one editable content file (source + blob sha for optimistic
 * concurrency on save). Admin-only; path is whitelisted by the collection
 * registry, everything else is a 400.
 */
export const Route = createFileRoute('/api/admin-content/read')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { assertAdmin } = await import('@/features/admin/assert-admin.server')
        try {
          await assertAdmin()
        } catch {
          return new Response('Not Found', { status: 404 })
        }
        const { env } = await import('@/lib/env')
        const { contentClientFromEnv } = await import('@/features/content-admin/github')
        const { parseContentPath } = await import('@/features/content-admin/collections')

        const client = contentClientFromEnv(env)
        if (!client) {
          return Response.json({ ok: false, error: 'no-token' }, { status: 503, headers: { 'cache-control': 'no-store' } })
        }
        const path = new URL(request.url).searchParams.get('path') ?? ''
        const parsed = parseContentPath(path)
        if (!parsed) {
          return Response.json({ ok: false, error: 'bad-path' }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }
        try {
          const file = await client.readFile(path)
          return Response.json(
            { ok: true, path: file.path, sha: file.sha, content: file.content, format: parsed.collection.format },
            { headers: { 'cache-control': 'no-store' } },
          )
        } catch (error) {
          const status = error instanceof Error && 'status' in error && typeof (error as { status: number }).status === 'number'
            ? (error as { status: number }).status
            : 502
          return Response.json({ ok: false, error: status === 404 ? 'not-found' : 'github-error' }, { status: status === 404 ? 404 : 502, headers: { 'cache-control': 'no-store' } })
        }
      },
    },
  },
})
