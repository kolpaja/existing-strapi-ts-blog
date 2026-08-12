# Tenant tracking

Each tenant (see [tenants.md](tenants.md)) has two docs that are kept current going forward:

- `docs/progress/<tenant>.md` — running log of what's done and what's next. Append a dated entry (newest on top) after finishing meaningful work or when a decision worth remembering gets made.
- `docs/changelog/<tenant>.md` — dated record of content-type/schema/component changes and why. Append an entry (newest on top) whenever a content-type, component, or relation is added/removed/changed for that tenant.

Use the exact tenant slugs from [tenants.md](tenants.md): `cwk-codewithkoli`, `endry2008-preventiv`, `idriztravelumra`. A change to a **shared** component (`business.*`, `shared.*`, `blocks.*`) affects multiple tenants — log it in every affected tenant's changelog, not just one.

Don't invent roadmap items or historical entries — only log what actually happened, or what the user actually said is next.
