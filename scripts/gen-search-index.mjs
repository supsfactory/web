/**
 * Build-time generator for `/search-index.json`.
 *
 * The full search index (~29MB of JSON) is a pure function of the committed
 * content corpus, so it is generated at build time instead of per-request:
 * building it inside the Workers 128MB isolate truncated the streamed
 * response mid-flight in production (CF error 1102, invalid JSON 200s).
 *
 * Output: public/search-index.json.gz — vite copies it to dist/client, the
 * deploy ships it as a Workers static asset (~8MB gzip, under the 25MiB
 * per-file limit) and the /search-index.json route streams it back through
 * env.ASSETS.fetch + DecompressionStream.
 *
 * Wired into `pnpm build` (see package.json). Runs the same
 * buildFullIndex() the route used to call. Uses a minimal vite server
 * (fumadocs-mdx + tsconfig paths only — the content loader's
 * import.meta.glob and MDX corpus need vite transforms, but not the
 * cloudflare/tanstack plugins; their absence keeps the classic runnable
 * SSR environment that ssrLoadModule requires).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { createServer } from 'vite'
import mdx from 'fumadocs-mdx/vite'

const t0 = Date.now()
const vite = await createServer({
  configFile: false,
  root: process.cwd(),
  resolve: { tsconfigPaths: true },
  plugins: [mdx()],
  server: { middlewareMode: true, watch: {} },
  optimizeDeps: { noDiscovery: true },
})

try {
  const { buildFullIndex } = await vite.ssrLoadModule('/src/features/site/search-index.server.ts')
  const index = buildFullIndex()
  const json = JSON.stringify(index)
  const gz = gzipSync(json, { level: 9 })
  mkdirSync('public', { recursive: true })
  writeFileSync('public/search-index.json.gz', gz)
  console.log(
    `[gen-search-index] ${index.length} entries, ${json.length.toLocaleString()} chars -> ` +
      `${gz.length.toLocaleString()} gz bytes in ${((Date.now() - t0) / 1000).toFixed(1)}s`,
  )
} finally {
  await vite.close()
}
