# Tenants

This one Strapi instance serves 3 unrelated client projects. Content types under `src/api/` are grouped by client — don't assume two content types relate to each other just because they live in the same repo.

## 1. cwk-codewithkoli — CWK personal/portfolio site

- **Content-types**: `cwk` (job experience, tech list), `coding-tech`, `project`
- **Components used**: `business.contact`, `cwk.job-experience`, `shared.social-networks`, `blocks.link`

## 2. endry2008 + preventiv — flooring business site + quote/estimate CRM

- **Content-types**: `endry-2008` (the business site), `endry-cliente` (CRM client), `preventiv` (quote), `preventiv-item` (quote line item — linked to `preventiv` and `endry-cliente` via relations)
- **Components used**: `blocks.section-title`, `business.google-map-location`, `business.hero`, `business.open-hours`, `business.service-item`, `business.statistics`, `shared.faq`, `shared.seo`, `shared.social-networks`
- **i18n**: `endry-2008` is fully localized (`pluginOptions.i18n.localized`)

## 3. idriztravelumra — Umrah travel agency site

- **Content-types**: `idriz-travel-umra` (offers/social posts), `umrah-trip` (trip listings, i18n-localized pricing)
- **Components used**: `business.oferta`, `idriz-umrah-block.ramadan`, `idriz-umrah-block.social-post`, `idriz-umrah-block.umrah-price`, `shared.seo`
- **i18n**: `umrah-trip` is fully localized (`pluginOptions.i18n.localized`)

## Shared components (cross-tenant)

`business.*` and `shared.*` are each consumed by **all 3** tenants above; `blocks.*` is consumed by 2 (cwk-codewithkoli via `blocks.link`, endry2008+preventiv via `blocks.section-title`). Editing a component in these three groups is a cross-tenant change by definition — it can affect sites outside whatever single tenant you're currently focused on. `idriz-umrah-block.*` and `cwk.*` are single-tenant and safe to change without cross-tenant impact. See [rules/architecture.md](architecture.md) for the full component-group list.
