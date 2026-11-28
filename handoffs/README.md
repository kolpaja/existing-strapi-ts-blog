# Handoffs board

Tickets for this repo (the shared Strapi CMS behind cwk-codewithkoli, endry2008-preventiv and idriztravelumra). One file per ask: `HO-NNN-short-slug.md`, same format and status flow as [`c:\dev\handoffs\README.md`](../../../handoffs/README.md). `BOARD.md` is generated: `node forge/tools/handoffs-board.mjs "c:\dev\cms-aside\existing-strapi-ts-blog\handoffs"` from c:\dev. Don't edit it by hand.

- IDs are per board: this board's HO-001 is not the orchestra's HO-001.
- `from:` / `to:` use `existing-strapi-ts-blog` for this repo, `owner` for asks only you can answer (Railway dashboard, env vars), and `workspace` for the c:\dev root session.
- Status flow: `open → accepted → in-progress → review → done` (`blocked` / `rejected` from any state). Only this repo's session moves a ticket to `done`.
- Comments are append-only: `- YYYY-MM-DD · <id> (<claude|codex|human>): <text>`. Every status change = a comment + bump `updated:`.
