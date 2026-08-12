# idriztravelumra — Progress

Running log of what's done and what's next for the Umrah travel agency site. Newest entry on top.

## 2026-08-12 (3)
- Fixed/clarified the frontend's publish step: confirmed `publishedAt: null` on a `status=draft` fetch is expected Strapi 5 behavior (not a bug), and made the `/actions/publish` endpoint guarantee an SEO-meaningful `slug` (built from `title` + `destination` + `month` + `year`) is set before publishing if one isn't already there — see changelog for details.
- Next: still the frontend dashboard build-out and public-facing AI-summary pieces from the previous entry below.

## 2026-08-12 (2)
- Added `ai_summary`/`key_facts` fields to `umrah-trip` (CMS side, see changelog) and wired
  their generation into the `idriz-travel-umra` frontend's Step 3 content-generation route
  (`app/api/ai/generate-trip-content/route.ts`, now structured-output via `chat.completions.parse`
  + a zod schema covering `content`/`ai_summary`/`key_facts` in one call, grounded in the trip's
  already-saved fields) — verified with `tsc --noEmit` in that repo, no type errors.
- Next: build the public-facing pieces in the frontend repo — an "AI Overview"-style summary
  card component on the trip page (`components/Trips/UmraTripTemplate.tsx`), editable
  `ai_summary`/`key_facts` inputs in the admin review form (`EditTripForm.tsx`), and JSON-LD
  wiring (`lib/seo/structuredData.ts::buildTouristTripJsonLd` — use `ai_summary` as
  `description`, map `key_facts` to `additionalProperty`). All three were designed in this
  session's plan but deliberately deferred to a follow-up pass.

## 2026-08-12
- Planned and started an AI-assisted "upload flyer image → AI drafts umrah-trip → admin reviews → publish" dashboard feature, to be built inside the `idriz-travel-umra` frontend repo under an auth-gated `/admin/...` route. CMS side is done: added supporting fields to `umrah-trip` (`hotel_meka`, `hotel_medina`, `board`, `group_leader`, `destination`, `includes`, `excludes`, `source_image`, `generation_source` — see changelog) and enabled Draft & Publish to support the review step.
- Next: the frontend dashboard itself (upload → AI extraction → draft creation → AI content generation using a to-be-created `docs/idriztravelumra-umrah-trip-seo-data.md` reference file in that repo → preview route → publish), plus a separate SEO/GEO overhaul of the public trip page (server-rendering, JSON-LD, hardcoded FAQ, folding in the ritual-guide content) — both detailed in the saved plan file from this session.
