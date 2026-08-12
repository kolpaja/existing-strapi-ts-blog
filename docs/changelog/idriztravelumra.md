# idriztravelumra — Changelog

Dated record of content-type/schema/component changes and why. Newest entry on top.

## 2026-08-12 (5)
- Added `src/extensions/users-permissions/strapi-server.ts`, overriding the `users-permissions` plugin's `me` controller to also return the user's `role` (the default `/api/users/me` strips it). Needed so the frontend's auth-gated `/admin/...` dashboard route (see progress doc) can tell staff/admin accounts apart from ordinary accounts client-side. This extends a shared plugin used instance-wide, not an idriztravelumra-only file — no other tenant currently authenticates end users against `users-permissions` (checked: no content-type in `src/api` relates to `plugin::users-permissions.user`), so there's no other tenant to also log this in yet, but flag it here in case that changes.

## 2026-08-12 (4)
- No schema change. Hardened the custom `publish` action (`src/api/umrah-trip/controllers/umrah-trip.ts`) and the `beforeCreate` lifecycle (`src/api/umrah-trip/content-types/umrah-trip/lifecycles.ts`) around `slug`, plus added `src/api/umrah-trip/utils/slug.ts`.
- Root cause investigated: a `status=draft` fetch always shows `publishedAt: null` for every entry — that's the draft snapshot's definition in Strapi 5, not a bug. Verified in `@strapi/core`'s document-service (`entries.js` `publishEntry`) that `.publish()` already stamps `publishedAt` with the real publish-time timestamp on its own; no code needed there.
- What did need fixing: if a draft ever reaches `/actions/publish` with `slug` still empty, the old code copied that empty slug straight into the published version. `publish` now fetches the draft first and backfills `slug` before publishing if (and only if) it's missing — it never overwrites an existing slug, so a later republish after a title edit won't change an already-indexed URL.
- Slug generation (both here and in the creation-time lifecycle) now builds off `title + destination + month + year` via the new `buildSlugSource()` helper, instead of `title` alone — matches the price/geo/year keyword clusters (`oferta per umre 2026`, `umre nga kosova 2026`, etc.) called out in `docs/idriztravelumra-umrah-trip-seo-data.md` as the site's biggest untapped SEO opportunity.

## 2026-08-12 (3)
- Added 2 new optional fields to `umrah-trip`: `ai_summary` (long text, maxLength 700 — a
  40-70 word plain-text trip summary) and `key_facts` (JSON array of short standalone fact
  strings). Both are generated once by the frontend's AI content-generation step (Step 3 of
  the flyer pipeline, `generate-trip-content`) and stored, not computed live — they'll back
  a public "AI Overview"-style summary card on the trip page and feed schema.org JSON-LD
  (`TouristTrip` description + `additionalProperty`) for SEO/AI-search discoverability.
  Idriz-only, so added directly to `umrah-trip` rather than `shared.seo` (cross-tenant),
  consistent with how the other flyer-pipeline fields were added on 2026-08-12.
- `key_facts` is a plain `json` field, not schema-enforced by Strapi — correctness of
  "array of strings" is enforced on the frontend's write side (zod) and must be checked
  defensively wherever it's read.

## 2026-08-12 (2)
- Added `src/api/umrah-trip/content-types/umrah-trip/lifecycles.ts` (`beforeCreate` hook, auto-generates `slug` from `title` via Strapi's own content-manager uid service when omitted). Root cause: `uid` field auto-generation from `targetField` is an admin-panel-only convenience in Strapi 5.9, not applied on plain Content API creates — verified empirically (POSTing without `slug` created entries with `slug: null` and no validation error, despite `slug` being `required: true`).
- Added a custom `publish` action: `src/api/umrah-trip/routes/publish.ts` (`POST /api/umrah-trips/:documentId/actions/publish`) + a matching controller method, using `strapi.documents(...).publish()`. Needed because Strapi doesn't expose a publish endpoint on the public Content API for draft/publish content types by default. For the AI-dashboard workflow (see progress doc).
- Found while testing: `POST /api/umrah-trips` with no `status` query param publishes immediately even though `draftAndPublish` is enabled (Strapi's core REST service defaults content-API creates to `status: "published"`) — the dashboard's create call must pass `?status=draft` explicitly.
- Found while testing: the Public role currently has create/update/delete permissions enabled on `umrah-trip` (pre-existing, not changed this session) — flagged for the user to lock down before the dashboard goes live, since a scoped API token doesn't add protection while Public access remains open.

## 2026-08-12
- Enabled Draft & Publish on `umrah-trip` (was disabled). Supports a planned "upload flyer image → AI drafts the entry → admin reviews → publish" workflow being built in the frontend. Existing entries were auto-migrated to published, nothing went offline.
- Disabled i18n localization on `umrah-trip`, at both the content-type level and every existing field (previously all localized) — not needed for now, per explicit decision to simplify the new AI-generation workflow.
- Added 9 new optional fields to `umrah-trip`, none replacing or changing existing fields: `hotel_meka` (short text), `hotel_medina` (short text), `board` (short text), `group_leader` (short text), `destination` (short text), `includes` (long text), `excludes` (long text), `source_image` (single media, images only), `generation_source` (enumeration: `manual`, `ai-flyer`). These back an AI flyer-to-post dashboard feature — `source_image` stores the original flyer the entry was generated from, `generation_source` tracks which entries came from that pipeline vs. manual entry.

## 2025-03-03
- Removed the currency field from the price components (`blocks.price`, `idriz-umrah-block.umrah-price`) and from `umrah-trip` — price view was showing a redundant currency label.

## 2025-02-20
- Added a `price` field (repeatable `idriz-umrah-block.umrah-price` component) to `umrah-trip`, alongside the Cloudinary upload provider setup.

## 2025-02-19
- Added the `social-post` component to `idriz-travel-umra`.

## 2025-02-11
- Reworked the `ramadan` component (added content fields).
- Removed the `services` field from `idriz-travel-umra`.
