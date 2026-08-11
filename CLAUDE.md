# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single Strapi v5 (TypeScript) instance that acts as a shared CMS backend for several unrelated client projects/sites, not one cohesive app. Content types are grouped by client/domain — keep that in mind before assuming two content types relate to each other:

- **cwk / cwk-user / project / coding-tech / guestbook** — the CWK personal/portfolio site (job experience, projects, tech list, a guestbook).
- **ayah / surah / kuran-page / mufassir** — a Quran-reading app (surahs, verses/ayahs, tafsir/commentary, page-by-page Quran layout with juz/cuz enums).
- **idriz-travel-umra / umrah-trip** — an Umrah travel agency site (trip listings with i18n-localized pricing, offers, social posts).
- **endry-2008 / endry-cliente / preventiv / preventiv-item** — a flooring business site plus a small quote/estimate CRM (`preventiv` = quote, `preventiv-item` = line item, `endry-cliente` = client, linked via many-to-many / one-to-many relations).

## Commands

```bash
npm run develop   # strapi develop — dev server with autoReload + admin panel rebuild
npm run start     # strapi start — production server, no autoReload
npm run build     # strapi build — builds the admin panel
npm run deploy    # strapi deploy — deploy to Strapi Cloud
npm run strapi    # access the Strapi CLI directly (e.g. npm run strapi -- generate)
```

There is no lint, format, or test tooling configured in this repo (no eslint/prettier/jest config, no `test` script) — don't assume `npm test` or `npm run lint` exist.

Content-type CRUD is best generated/edited through the Strapi CLI or the admin panel's Content-Type Builder (`npm run develop`, then visit `/admin`) rather than hand-writing `schema.json` files, since Strapi also maintains generated typings in `types/generated/` that need to stay in sync.

## Architecture

**Everything under `src/api/<name>/` follows Strapi's generated core factory pattern** — `routes/`, `controllers/`, and `services/` are almost all one-liners calling `factories.createCoreRouter(...)` / `createCoreController(...)` / `createCoreService(...)`. There is essentially no custom business logic anywhere in this codebase (the one exception, `src/api/guestbook/controllers/guestbook.ts`, only declares an unused `initialReactions` constant — still just the factory controller). When adding behavior, prefer extending the core factory (`({ strapi }) => ({ ...factories.createCoreController(...), async myAction(ctx) {...} })`) over replacing it.

**Components (`src/components/<group>/*.json`)** are reusable field groups referenced by content-type schemas via `"type": "component"`, namespaced by group: `shared.*` (seo, rich-text, faq, quote, social-networks, tefsir — cross-project), `business.*` (hero, contact, open-hours, statistics, service-item, oferta, google-map-location, testimonial-item, endry-item, menu-item), `blocks.*` (link, cta, price, item, section-title, project-item — also used as a dynamiczone), `idriz-umrah-block.*`, `quran.*`, `cwk.*`. Match a schema's `component` field (e.g. `"business.hero"`) to `src/components/business/hero.json` to inspect/edit its fields.

**Two upload providers are installed (`@strapi/provider-upload-aws-s3`, `@strapi/provider-upload-cloudinary`) but only Cloudinary is wired up** in `config/plugins.ts` / `config/env/production/plugins.ts` via `CLOUDINARY_NAME` / `CLOUDINARY_KEY` / `CLOUDINARY_SECRET` env vars. AWS S3 URLs still appear in the CSP `img-src`/`media-src` allowlists in `config/middlewares.ts` (legacy media, kept for backward compatibility with content uploaded before the Cloudinary migration).

**Environment-specific config lives in `config/env/production/`**, overriding the base files in `config/`. Notably:
- Base `config/database.ts` defaults to SQLite; production forces Postgres via Railway-style `PGHOST`/`PGPORT`/`PGDATABASE`/`PGUSER`/`PGPASSWORD` vars (not the standard `DATABASE_*` names used in the base config).
- `graphql` plugin config is commented out in the base `config/plugins.ts` but enabled in production's plugins override — the GraphQL endpoint (`/graphql`) is effectively production-only unless you uncomment it locally.
- CORS is locked down in base `middlewares.ts` but wide open (`origin: ['*']`) in production's override.

**i18n is enabled per-content-type, not globally** — check each schema's `pluginOptions.i18n.localized` before assuming a field is translatable; e.g. `umrah-trip` and `endry-2008` are fully localized, but most other content types are not.

**`@_sh/strapi-plugin-ckeditor`** provides the `plugin::ckeditor5.CKEditor` custom field used for rich text (`surah.tafsir`, `mufassir.about`, `umrah-trip.content`) instead of Strapi's default rich-text/blocks field.

`src/admin/app.example.tsx` and `src/admin/vite.config.example.ts` are Strapi's example files (not active until renamed without `.example`) — the admin panel currently runs with no customizations.
