import { createFileRoute } from '@tanstack/react-router'

/**
 * GET /api/admin-content/list?collection=site|pages|products|news|technology|case-use
 * — file listing for the CMS editor's sidebar. Admin-only (404 for everyone
 * else, same gate as the admin pages and CSV exports).
 */
export const Route = createFileRoute('/api/admin-content/list')({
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
        const { getCollection } = await import('@/features/content-admin/collections')

        const client = contentClientFromEnv(env)
        if (!client) {
          return Response.json({ ok: false, error: 'no-token' }, { status: 503, headers: { 'cache-control': 'no-store' } })
        }
        const collection = getCollection(new URL(request.url).searchParams.get('collection') ?? '')
        if (!collection) {
          return Response.json({ ok: false, error: 'bad-collection' }, { status: 400, headers: { 'cache-control': 'no-store' } })
        }
        try {
          const files = await client.listDir(collection.dir)
          return Response.json(
            { ok: true, files: files.map((f) => ({ name: f.name, path: f.path, sha: f.sha, size: f.size })) },
            { headers: { 'cache-control': 'no-store' } },
          )
        } catch {
          return Response.json({ ok: false, error: 'github-error' }, { status: 502, headers: { 'cache-control': 'no-store' } })
        }
      },
    },
  },
})
