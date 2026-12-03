/**
 * Cross-platform deploy wrapper: `pnpm deploy:staging` / `pnpm deploy:prod`.
 *
 * The env-prefix syntax (`CLOUDFLARE_ENV=production pnpm build`) is
 * bash-only and fails on Windows cmd/PowerShell, so the env var is set from
 * Node instead. Environment is chosen at BUILD time — @cloudflare/vite-plugin
 * bakes the chosen bindings (D1/KV/R2 ids) into dist/server/wrangler.json —
 * after which `wrangler deploy` ships that artifact (see TECH.md).
 *
 * Usage:
 *   node scripts/deploy.mjs staging
 *   node scripts/deploy.mjs production
 */
import { spawnSync } from 'node:child_process'

const env = process.argv[2]
if (env !== 'staging' && env !== 'production') {
  console.error('usage: node scripts/deploy.mjs <staging|production>')
  process.exit(1)
}

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, CLOUDFLARE_ENV: env },
  })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

run('pnpm', ['build'])
run('npx', ['wrangler', 'deploy'])
