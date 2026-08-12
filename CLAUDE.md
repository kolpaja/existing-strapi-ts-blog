# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single Strapi v5 (TypeScript) instance that acts as a shared CMS backend for 3 unrelated client projects/sites, not one cohesive app:

1. **cwk-codewithkoli** — CWK personal/portfolio site
2. **endry2008 + preventiv** — a flooring business site plus its quote/estimate CRM
3. **idriztravelumra** — an Umrah travel agency site

Full per-tenant content-type/component breakdown lives in [rules/tenants.md](.claude/rules/tenants.md). Before starting feature work for one of these clients, use the `/tenant` skill to scope the session to just that tenant.

@.claude/rules/architecture.md
@.claude/rules/workflow.md
@.claude/rules/tenants.md
@.claude/rules/tenant-tracking.md
@.claude/rules/response-format.md
