# idriztravelumra — Umrah Trip content: keyword & FAQ source data

Extracted from Google Search Console export (Search type: Web, Date range: last 6 months, 2026-02-10 to 2026-08-09) to brief the content generated from the Umrah flyer image for the `umrah-trip` content type. All data is Albanian-language search behavior — write keywords/FAQ into content in Albanian (as sourced), not translated.

## How to use this doc

Keywords are grouped below by **search intent**, not just raw volume, because different intents belong in different places on the trip page / frontend fields. For each cluster: work its keywords into the mapped field naturally, don't force exact-match phrases if they read unnaturally in Albanian.

## Keyword clusters by intent → frontend field mapping

### 1. Brand (near-perfect converters — protect, don't dilute)

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| idriz travel umra | 43 | 78 | 55.13% | 1.03 |
| idriz travel | 37 | 109 | 33.94% | 1.01 |
| idrizi travel | 13 | 43 | 30.23% | 1.05 |

**→ Use in:** page `<title>` / `shared.seo.metaTitle`, H1, nav/breadcrumb label. Already ranks #1 with >30% CTR — keep the brand name prominent and don't let generic terms crowd it out.

### 2. Generic / head terms (huge volume, weak CTR — the real opportunity)

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| umre | 30 | 1941 | 1.55% | 8.93 |
| umre shqip | 21 | 307 | 6.84% | 15.39 |
| umra | 11 | 255 | 4.31% | 12.84 |

**→ Use in:** `shared.seo.metaDescription`, opening paragraph/intro copy, image alt text. These rank poorly (position 9–15) despite huge impressions — this is the biggest untapped opportunity. Don't just repeat "umre" — pair it with the price/geo/year modifiers below so the page matches a more specific query.

### 3. Price / offer intent

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| oferta per umre 2026 | 34 | 421 | 8.08% | 5.02 |
| sa kushton umre 2026 | 15 | 747 | 2.01% | 6.34 |
| umre 2026 | 7 | 154 | 4.55% | 6.02 |

**→ Use in:** pricing section heading, CTA button/link copy, `idriz-umrah-block.umrah-price` surrounding text. "sa kushton umre 2026" has the largest impression count in this cluster (747) with weak position (6.34) — an explicit price + "2026" in a heading is the single highest-leverage change available.

### 4. Geo intent (diaspora targeting)

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| umre prej kosoves | 11 | 32 | 34.38% | 1.5 |
| umre nga kosova | 7 | 177 | 3.95% | 13.65 |
| umre nga kosova 2026 | 6 | 288 | 2.08% | 7.8 |
| umre nga maqedonia | — | 197 | — | 11.84 |
| umre nga shqipëria | — | 199 | — | 14.34 |

**→ Use in:** a departure/geo subsection ("Nisje nga Kosova / Maqedonia / Shqipëria"), matches the Albania/Kosovo/Macedonia audience split below. "nga kosova"/"nga maqedonia"/"nga shqipëria" variants all rank outside page 1 (position 11–14) — worth their own short paragraph or list rather than one passing mention.

### 5. Ritual / rules / how-to (informational — top-performing cluster overall)

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| rregullat e umres | 67 | 217 | 30.88% | 2.05 |
| rituali i umres | 17 | 55 | 30.91% | 2.8 |
| nijeti i umres | 16 | 32 | 50% | 2.03 |
| si behet umreja | 10 | 32 | 31.25% | 1.91 |
| nijeti per umre | 8 | 33 | 24.24% | 2.03 |

**→ Use in:** a "rregullat/rituali" body section plus `shared.faq` entries (see FAQ cluster below). This is the strongest-performing intent in the whole dataset (67 clicks / 30%+ CTR / position ~2) — don't rewrite the existing guide, **link to it**: `/umra/umreja-hap-pas-hapi` is already the #2 page site-wide (718 clicks, 6488 impressions, position 4.59). Reuse/cross-link rather than duplicate.

### 6. Logistics

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| bileta per umre | 7 | 27 | 25.93% | 2.04 |

**→ Use in:** trip details/itinerary section (flight/ticket mentions).

## FAQ candidates (`shared.faq`)

Grouped by theme so FAQ entries read as a coherent set rather than a random list. Reword lightly for tone but keep the query intent intact.

**Rules & requirements**
| Suggested FAQ question | Source query | Impressions |
|---|---|---|
| Cilat janë rregullat e umres? | rregullat e umres | 217 |
| Cilat janë rregullat e umres për femra? | rregullat e umres per femra | 21 |
| Cilat janë kushtet e umres? | kushtet e umres | 3 |

**Ritual & practice (nijet, steps, duas)**
| Suggested FAQ question | Source query | Impressions |
|---|---|---|
| Cili është riti/rituali i umres? | rituali i umres | 55 |
| Çfarë është nijeti i umres? | nijeti i umres | 32 |
| Si bëhet nijeti për umre? | nijeti per umre | 33 |
| Si behet umreja hap pas hapi? | si behet umreja | 32 |
| Si kryhet umreja? | si kryhet umreja | 5 |
| Si kryhet kërkimi/kryerja e umres? | kryerja e umres | 8 |
| Cilat janë duatë e umres? | duat e umres | 17 |
| Si merret abdes hap pas hapi? | si te marrim abdes hap pas hapi | 1 |

**Definition / general**
| Suggested FAQ question | Source query | Impressions |
|---|---|---|
| Çfarë është umre? | qka eshte umre / cfare eshte umre | 19 / 14 |
| Cila është rëndësia e umres? | rendesia e umres | 13 |

**Already answered on-site:** `/umra/umreja-hap-pas-hapi` covers the step-by-step content in depth — FAQ entries in the "Ritual & practice" group should give a short direct answer and link out to that guide rather than duplicating it.

## Priority summary (all queries, by clicks)

Reference table with the full raw list, for anything not captured by a cluster above:

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| rregullat e umres | 67 | 217 | 30.88% | 2.05 |
| idriz travel umra | 43 | 78 | 55.13% | 1.03 |
| idriz travel | 37 | 109 | 33.94% | 1.01 |
| oferta per umre 2026 | 34 | 421 | 8.08% | 5.02 |
| umre | 30 | 1941 | 1.55% | 8.93 |
| umre shqip | 21 | 307 | 6.84% | 15.39 |
| rituali i umres | 17 | 55 | 30.91% | 2.8 |
| nijeti i umres | 16 | 32 | 50% | 2.03 |
| sa kushton umre 2026 | 15 | 747 | 2.01% | 6.34 |
| idrizi travel | 13 | 43 | 30.23% | 1.05 |
| umra | 11 | 255 | 4.31% | 12.84 |
| umre prej kosoves | 11 | 32 | 34.38% | 1.5 |
| si behet umreja | 10 | 32 | 31.25% | 1.91 |
| nijeti per umre | 8 | 33 | 24.24% | 2.03 |
| umre nga kosova | 7 | 177 | 3.95% | 13.65 |
| umre 2026 | 7 | 154 | 4.55% | 6.02 |
| bileta per umre | 7 | 27 | 25.93% | 2.04 |
| umre nga kosova 2026 | 6 | 288 | 2.08% | 7.8 |

## Opportunity keywords (high impressions, position > 6 — not yet on page 1)

| Query | Impressions | Position | Intent cluster |
|---|---|---|---|
| umre | 1941 | 8.93 | generic/head term |
| sa kushton umre 2026 | 747 | 6.34 | price |
| umre nga kosova 2026 | 288 | 7.8 | geo + price |
| umre shqip | 307 | 15.39 | generic/head term |
| umre nga kosova | 177 | 13.65 | geo |
| umre nga maqedonia | 197 | 11.84 | geo |
| umre 2026 | 154 | 6.02 | price |
| umre nga shqipëria | 199 | 14.34 | geo |

## Supporting data

**Top-performing pages** (for internal linking / structure reference):

| Page | Clicks | Impressions | Position |
|---|---|---|---|
| / (homepage) | 719 | 10458 | 6.76 |
| /umra/umreja-hap-pas-hapi | 718 | 6488 | 4.59 |
| /oferta | 111 | 2137 | 6.44 |
| /links | 50 | 1492 | 4.36 |
| /services/umrah | 40 | 1182 | 8.18 |
| /services/visa | 30 | 394 | 5.75 |

**Audience context** (from Countries.csv / Devices.csv):

- **Geography**: Albania (563 clicks), Germany (211), Kosovo (186), Macedonia (167), Saudi Arabia (115), Switzerland (106) — mirrors the Albanian diaspora, confirms the geo cluster above is worth explicit copy, not just a passing mention.
- **Device**: 1542 of 1716 total clicks (~90%) are mobile — keep flyer-derived trip copy skimmable and front-load price/dates/CTA above the fold.

## Notes

- This doc is keyword/FAQ *source material* only — it does not itself change any schema or content-type.
- Log the actual `umrah-trip` entry creation in `docs/changelog/idriztravelumra.md` and `docs/progress/idriztravelumra.md` per [rules/tenant-tracking.md](../.claude/rules/tenant-tracking.md) once the flyer content is created.
