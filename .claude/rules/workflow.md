# Workflow

## Commands

```bash
npm run develop   # strapi develop — dev server with autoReload + admin panel rebuild
npm run start     # strapi start — production server, no autoReload
npm run build     # strapi build — builds the admin panel
npm run deploy    # strapi deploy — deploy to Strapi Cloud
npm run strapi    # access the Strapi CLI directly (e.g. npm run strapi -- generate)
```

There is no lint, format, or test tooling configured in this repo (no eslint/prettier/jest config, no `test` script) — don't assume `npm test` or `npm run lint` exist.

## Changing content-types

Content-type CRUD is best generated/edited through the Strapi CLI or the admin panel's Content-Type Builder (`npm run develop`, then visit `/admin`) rather than hand-writing `schema.json` files, since Strapi also maintains generated typings in `types/generated/` that need to stay in sync.

## Tracking changes

After a content-type/schema change or a meaningful chunk of work for a tenant, update that tenant's docs per [rules/tenant-tracking.md](tenant-tracking.md) — don't let it fall through just because you weren't in the `/tenant` skill flow.

## Committing

Follow the existing `.claude/skills/commit` skill for staging and commit-message conventions — don't restate or improvise commit rules here.
