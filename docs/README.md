# Docs index

Detail companions to [`../AGENTS.md`](../AGENTS.md) — that file holds the rules an agent must follow; these files hold the _why_ and the per-area detail. The code is the source of truth: these docs describe intent and can drift, so verify against the code before relying on a fine detail.

| File                           | Covers                                                             | Read when                                         |
| ------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------- |
| `architecture.md`              | Route groups, layout chain, device trees, streaming/Suspense rules | Touching routing, layouts, or data flow           |
| `conventions.md`               | Toolchain quirks, server actions, API layer, i18n, forms           | Writing mutations, fetches, or forms              |
| `features.md`                  | Per-domain inventory of `src/features/*`                           | Looking for which feature owns a concern          |
| `pages.md`                     | Per-page implementation detail (24 sections)                       | Working on a specific route — check its TOC first |
| `state.md`                     | Contexts, reducers, URL-synced state                               | Adding or reshaping client state                  |
| `progress.md`                  | Production-readiness checklist                                     | Before deploy/demo                                |
| `policy-implementation-map.md` | Legal/policy page wiring                                           | Editing privacy/terms/refund content              |

Backend counterpart: `../../movie-ticket-booking-system-backend/docs/` — the API contract there is authoritative for wire shapes; `features/*/types.ts` mirrors it.
