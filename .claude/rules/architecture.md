# Architecture

## Core factory pattern

Everything under `src/api/<name>/` follows Strapi's generated core factory pattern — `routes/`, `controllers/`, and `services/` are almost all one-liners calling `factories.createCoreRouter(...)` / `createCoreController(...)` / `createCoreService(...)`. There is essentially no custom business logic anywhere in this codebase. When adding behavior, prefer extending the core factory (`({ strapi }) => ({ ...factories.createCoreController(...), async myAction(ctx) {...} })`) over replacing it.

## Components

`src/components/<group>/*.json` are reusable field groups referenced by content-type schemas via `"type": "component"`, namespaced by group:

- `shared.*` (seo, rich-text, faq, quote, social-networks, tefsir)
- `business.*` (hero, contact, open-hours, statistics, service-item, service-light, oferta, google-map-location, testimonial-item, endry-item, menu-item)
- `blocks.*` (link, cta, price, item, block, section-title, project-item — also used as a dynamiczone)
- `idriz-umrah-block.*` (info, ramadan, social-post, umrah-price)
- `cwk.*` (job-experience)
- `quran.*` (page-ayah, surah-ayahs) — **orphaned**: no content-type under `src/api` references this group anymore (leftover from a removed Quran app). Don't build on it without confirming it's actually coming back.

**`shared.*`, `business.*`, and `blocks.*` are cross-tenant** — they're consumed by more than one of the three client projects (see [rules/tenants.md](tenants.md)). A change to one of these components can affect sites outside whatever tenant you think you're scoped to. `idriz-umrah-block.*` and `cwk.*` are single-tenant. Match a schema's `component` field (e.g. `"business.hero"`) to `src/components/business/hero.json` to inspect/edit its fields.

## Upload providers

Two upload providers are installed (`@strapi/provider-upload-aws-s3`, `@strapi/provider-upload-cloudinary`) but only Cloudinary is wired up, via `config/plugins.ts` / `config/env/production/plugins.ts` using `CLOUDINARY_NAME` / `CLOUDINARY_KEY` / `CLOUDINARY_SECRET`. AWS S3 URLs still appear in the CSP `img-src`/`media-src` allowlists in `config/middlewares.ts` — that's legacy media, kept for backward compatibility with content uploaded before the Cloudinary migration, not an active second provider.

## Environment-specific config

`config/env/production/` overrides the base files in `config/`. Notably:

- Base `config/database.ts` defaults to SQLite; production forces Postgres via Railway-style `PGHOST`/`PGPORT`/`PGDATABASE`/`PGUSER`/`PGPASSWORD` vars (not the standard `DATABASE_*` names used in the base config).
- The `graphql` plugin is commented out in the base `config/plugins.ts` but enabled in production's override — `/graphql` is effectively production-only unless you uncomment it locally.
- CORS is locked down in base `middlewares.ts` but wide open (`origin: ['*']`) in production's override.

## i18n

i18n is enabled per-content-type, not globally — check each schema's `pluginOptions.i18n.localized` before assuming a field is translatable. `umrah-trip` and `endry-2008` are fully localized; most other content types are not.

## Rich text

`@_sh/strapi-plugin-ckeditor` provides the `plugin::ckeditor5.CKEditor` custom field used for rich text (e.g. `umrah-trip.content`) instead of Strapi's default rich-text/blocks field.

## Admin panel

`src/admin/app.example.tsx` and `src/admin/vite.config.example.ts` are Strapi's example files (not active until renamed without `.example`) — the admin panel currently runs with no customizations.
