/**
 * Runner for the AI index rebuild: boots a minimal Vite SSR server (so the
 * orchestrator's TS + `@/` aliases + the corpus loader's import.meta.glob
 * resolve exactly like in the node test pool — no tsx/vite-node needed) and
 * executes scripts/rebuild-vectorize.ts through it.
 *
 * Usage (from the repo root, after pnpm install):
 *   AI_EMBED_DOMAIN=… REINDEX_TOKEN=… node scripts/run-ai-rebuild.mjs
 */
import { createServer } from 'vite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const server = await createServer({
  configFile: false,
  root,
  resolve: { alias: { '@': path.join(root, 'src') } },
  logLevel: 'error',
  server: { middlewareMode: true },
})
try {
  const mod = await server.ssrLoadModule('/scripts/rebuild-vectorize.ts')
  process.exitCode = await mod.main()
} finally {
  await server.close()
}
