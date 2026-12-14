/**
 * CI helper: generate `wrangler.jsonc` (git-ignored) from the committed
 * `wrangler.example.jsonc` template by:
 *   1. Replacing "isupfactory" resource names with the actual SITE_ID
 *   2. Injecting the real production resource ids
 *
 * Run in the Deploy workflow before `pnpm build`.
 *
 * wrangler.example.jsonc uses "isupfactory" as the default site ID (it must
 * be a valid Wrangler config at all times). When SITE_ID differs from the
 * default, all resource names are swapped in one pass.
 *
 * Values come from repo Variables (Settings → Secrets and variables → Actions →
 * Variables) — these are identifiers, not secrets:
 *   - SITE_ID           (optional)  site identifier, defaults to "isupfactory"
 *   - CF_PROD_D1_ID     (required)  production D1 database_id
 *   - CF_PROD_KV_ID     (required)  production KV namespace id
 *   - CF_PROD_R2_BUCKET (optional)  production R2 bucket name (if different from convention)
 *   - CF_PROD_VECTORIZE_INDEX (optional) production Vectorize index name (if different from convention)
 *   - CF_PROD_DOMAIN    (optional)  custom domain, e.g. isupfactory.com
 *
 * Only the production env block is patched (this workflow deploys production).
 */
import { readFileSync, writeFileSync } from 'node:fs'

const DEFAULT_SITE_ID = 'isupfactory'

const {
  SITE_ID = DEFAULT_SITE_ID,
  CF_PROD_D1_ID,
  CF_PROD_KV_ID,
  CF_PROD_R2_BUCKET,
  CF_PROD_VECTORIZE_INDEX,
  CF_PROD_DOMAIN,
} = process.env

if (!CF_PROD_D1_ID || !CF_PROD_KV_ID) {
  console.error('::error::Set repo Variables CF_PROD_D1_ID and CF_PROD_KV_ID to enable deploy')
  process.exit(1)
}

let text = readFileSync('wrangler.example.jsonc', 'utf8')

// Deploy-scoped edge cache stamp (src/worker.ts): bake the deploying commit
// into the worker as BUILD_ID. The worker stamps its Cache API entries with
// it and ignores entries whose stamp mismatches — zone cache purges do NOT
// invalidate Cache API entries, so without this the worker served weeks-old
// sitemaps/HTML across deploys (see worker.ts).
if (process.env.GITHUB_SHA) {
  text = text.replaceAll('"BUILD_ID": ""', `"BUILD_ID": "${process.env.GITHUB_SHA}"`)
}

if (SITE_ID !== DEFAULT_SITE_ID) {
  text = text.replaceAll(DEFAULT_SITE_ID, SITE_ID)
}

const at = text.indexOf('"production"')
if (at === -1) {
  console.error('::error::wrangler.example.jsonc has no "production" env block')
  process.exit(1)
}
const head = text.slice(0, at)
let prod = text.slice(at)

prod = prod
  .replace('00000000-0000-0000-0000-000000000000', CF_PROD_D1_ID)
  .replace('00000000000000000000000000000000', CF_PROD_KV_ID)

if (CF_PROD_R2_BUCKET) {
  prod = prod.replace(
    new RegExp(`"bucket_name": "${SITE_ID}-files-prod"`),
    `"bucket_name": "${CF_PROD_R2_BUCKET}"`,
  )
}

if (CF_PROD_VECTORIZE_INDEX) {
  prod = prod.replace(
    new RegExp(`"index_name": "${SITE_ID}-knowledge-prod"`),
    `"index_name": "${CF_PROD_VECTORIZE_INDEX}"`,
  )
}

if (CF_PROD_DOMAIN) {
  // Two custom domains: the apex serves the app; www is a redirect shard —
  // worker.ts 301s www→apex before anything else, but the worker must be
  // attached to the hostname or www traffic 522s (no route, no origin).
  prod = prod.replace(
    new RegExp(`"name": "${SITE_ID}-production",`),
    `"name": "${SITE_ID}-production",\n\t\t\t"routes": [{ "pattern": "${CF_PROD_DOMAIN}", "custom_domain": true }, { "pattern": "www.${CF_PROD_DOMAIN}", "custom_domain": true }],`,
  )
}

writeFileSync('wrangler.jsonc', head + prod)
console.log(`Generated wrangler.jsonc for ${SITE_ID} production${CF_PROD_DOMAIN ? ` (domain: ${CF_PROD_DOMAIN})` : ''}`)

// ---------------------------------------------------------------------------
// ai-embed micro-worker config (src/ai-embed-worker.ts): generates
// `wrangler.ai-embed.jsonc` from wrangler.ai-embed.example.jsonc so deploy.yml
// can deploy it right after the site worker. Same production resources (KV
// neuron ledger + vector cache, Vectorize prod index) — the free-plan 10ms
// CPU cap makes an in-worker rebuild impossible, so this tiny worker embeds
// one bounded batch per request for the Actions-run rebuild.
// ---------------------------------------------------------------------------
let micro = readFileSync('wrangler.ai-embed.example.jsonc', 'utf8')

if (SITE_ID !== DEFAULT_SITE_ID) {
  micro = micro.replaceAll(DEFAULT_SITE_ID, SITE_ID)
}
micro = micro.replace('00000000000000000000000000000000', CF_PROD_KV_ID)

if (CF_PROD_VECTORIZE_INDEX) {
  micro = micro.replace(
    new RegExp(`"index_name": "${SITE_ID}-knowledge-prod"`),
    `"index_name": "${CF_PROD_VECTORIZE_INDEX}"`,
  )
}

writeFileSync('wrangler.ai-embed.jsonc', micro)
console.log(`Generated wrangler.ai-embed.jsonc for ${SITE_ID} production`)
