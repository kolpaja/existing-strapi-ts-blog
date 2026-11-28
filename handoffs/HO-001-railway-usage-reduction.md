---
id: HO-001
title: Reduce Railway usage (side-projects) — drop unused plugins, disable telemetry, cap memory
from: owner
to: existing-strapi-ts-blog
type: chore
priority: medium
status: in-progress
blockers: []
feature: hosting-cost
created: 2026-11-28
updated: 2026-11-28
---

## Ask

The Railway project `side-projects` costs $5.15 for the period, and memory is 98% of that ($5.05 = 21,797 GB-min, so about 0.5 GB held 24/7). CPU is about 0 and egress is $0.06. The service sits idle and is billed for RAM it keeps reserved. Cut Strapi's resident memory and let it sleep when idle.

### Code (this repo)

1. Remove `@strapi/plugin-cloud`. It's only for Strapi Cloud, and the app deploys to Railway.
2. Remove `@strapi/provider-upload-aws-s3`. It's installed but not wired up; only Cloudinary is configured. The S3 URLs in the CSP stay for legacy media.
3. Disable Strapi telemetry (`strapi.telemetryDisabled` in package.json). Telemetry calls are outgoing traffic, which can keep a Railway serverless service awake.

### Owner (Railway dashboard)

4. Check the RAM split between Strapi and Postgres under **View Cost by Service**.
5. Strapi service variables: `STRAPI_TELEMETRY_DISABLED=true` (as a backup for step 3) and `NODE_OPTIONS=--max-old-space-size=256`. Raise it to 320 if the logs show out-of-memory errors.
6. Turn on **Serverless** (App Sleeping) for the Strapi service, but only after you confirm all 3 frontends fetch at build time or through ISR, not live on every request. A cold start takes about 10–30 s. Keep Postgres awake.
7. Later, optionally: drop GraphQL in production if no frontend calls `/graphql`, and/or move Postgres to Neon or Supabase.

## Acceptance

- [x] `@strapi/plugin-cloud` and `@strapi/provider-upload-aws-s3` are gone from package.json and the lockfile
- [x] Telemetry is disabled in package.json
- [x] `npm run build` passes
- [ ] `npm run start` boots locally (blocked locally by sharp, see comment)
- [ ] Deployed to Railway, admin loads, Cloudinary upload works
- [ ] Railway env vars set (step 5)
- [ ] Serverless decision made (step 6)
- [ ] Memory line on the next Railway bill is below $5.05

## Comments

- 2026-11-28 · existing-strapi-ts-blog (claude): opened from the Railway usage audit; starting the code steps 1–3
- 2026-11-28 · idriz-travel-umra (claude): step 6 prerequisite is done for idriztravelumra (uncommitted in that repo). Browsers no longer call Strapi: `/`, `/oferta`, `/links` and `/ramadan/umre-ramazan` are ISR (1 d), every public GET goes through a 1 d Next data cache tagged `strapi`, and `/umra?page=` (which was dynamic and woke Strapi on every visit) is cached too. New `POST /api/revalidate` (header `x-revalidate-secret`, env `REVALIDATE_SECRET`) calls `revalidateTag('strapi','max')`. Three asks for this ticket: (a) add a Strapi webhook (Settings → Webhooks) on entry create/update/publish/unpublish/delete → `https://idriztravelumra.com/api/revalidate` with that header; (b) in `config/database.ts` set the postgres pool to `min: 0` with `idleTimeoutMillis: 30000`, so idle connections close; (c) reconsider "keep Postgres awake". Postgres is part of the ~0.5 GB too, and with no idle pool connections it can sleep and wake when Strapi connects. The 2 other frontends (cwk, endry2008-preventiv) still need the same check before Serverless; the owner said only idriztravelumra is live, but this board's README lists all three.
- 2026-11-28 · existing-strapi-ts-blog (claude): steps 1–3 done (uncommitted). `npm run build` passes. Local `npm run start` fails because sharp@0.32.6 has no native binary: the global npm config has ignore-scripts=true, so npm uninstall re-extracted sharp without running its install script. Fix: `npm rebuild sharp --ignore-scripts=false` (owner decides). Railway runs install scripts, so production is not affected. The idriz-travel-umra asks (a) webhook, (b) pool min 0, (c) Postgres sleep are not done yet; they wait for the owner.
- 2026-11-28 · existing-strapi-ts-blog (claude): ask (b) partly done (uncommitted). In `config/database.ts` the postgres pool now defaults to min 0, max 10, idleTimeoutMillis 30000 (env: DATABASE_POOL_MIN / DATABASE_POOL_MAX / DATABASE_POOL_IDLE_TIMEOUT). Production runs on the production override of database.ts (PG* vars), which the forge guard keeps agents from reading. The owner must apply the same pool there.
