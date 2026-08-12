---
name: tenant
description: Scope the session to one of this repo's 3 client tenants (cwk-codewithkoli, endry2008+preventiv, idriztravelumra) before doing feature work, so Claude only touches that tenant's content-types/components. Use at the start of a task when the user names one of the 3 clients or asks to work on a feature for one of them.
---

# tenant

This repo is one shared Strapi backend for 3 unrelated clients (see [rules/tenants.md](../../rules/tenants.md)). This skill exists so a feature session stays scoped to a single client's files instead of pulling in unrelated content-types — smaller diffs, less irrelevant context, cleaner and more focused changes.

## 1. Resolve the tenant

Match the argument (or the user's most recent message) to one of these 3, accepting loose aliases:

| Tenant | Aliases |
|---|---|
| **cwk-codewithkoli** | `cwk`, `codewithkoli`, `koli`, `portfolio` |
| **endry2008 + preventiv** | `endry`, `endry2008`, `endry-2008`, `preventiv`, `flooring` |
| **idriztravelumra** | `idriz`, `idriz-umra`, `umra`, `umrah`, `travel` |

If the argument is missing or doesn't clearly match one of the 3, ask which tenant before doing anything else — don't guess.

## 2. Announce the scope

Start the response with a one-line scope banner, e.g.:

> **Scope: idriztravelumra** — `idriz-travel-umra`, `umrah-trip`

Read the tenant's exact content-types and components straight from [rules/tenants.md](../../rules/tenants.md) rather than relying on memory — that file is the source of truth.

## 3. Stay inside the boundary

For the rest of the task:

- Only read/edit files under that tenant's `src/api/<name>/` directories and its tenant-specific components (`idriz-umrah-block.*` for idriztravelumra, `cwk.*` for cwk-codewithkoli — endry2008+preventiv has no tenant-exclusive component group).
- Don't open or reference the other two tenants' `src/api` folders unless the user explicitly asks to compare or cross-reference something.
- If the requested change touches a **shared** component (`business.*`, `shared.*`, or `blocks.*` — see the "Shared components" section of [rules/tenants.md](../../rules/tenants.md)), stop and flag it explicitly: name the other tenant(s) that also consume that component, and confirm with the user before editing it. These are cross-tenant by definition, not something this skill can silently scope away.

## 4. Do the actual work

Once scoped, follow [rules/architecture.md](../../rules/architecture.md), [rules/workflow.md](../../rules/workflow.md), [rules/tenant-tracking.md](../../rules/tenant-tracking.md), and [rules/response-format.md](../../rules/response-format.md) as normal — this skill only sets *what's in scope*, not how the work itself should be done.
