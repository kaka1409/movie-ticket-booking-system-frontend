# AGENTS.md - frontend

## Commands

```bash
pnpm dev           # dev server on :3000 (compiles new routes on demand)
pnpm build         # production build - needs the backend on :8080
pnpm lint          # ESLint flat config (next/core-web-vitals + typescript)
pnpm typecheck     # tsc --noEmit
pnpm test          # Vitest unit/component suite (tests/unit/**, ~5s)
pnpm test:watch    # Vitest watch mode
pnpm verify        # lint + typecheck + format:check + test - run before handing work over
pnpm verify:prod   # verify + build (needs the backend on :8080 and no dev server)
pnpm format        # Prettier write (printWidth 100, double quotes)
```

Tests: Vitest + jsdom + Testing Library, config in `vitest.config.ts`, setup in `tests/setup.ts`. Specs mirror `src/` under `tests/unit/`; `tests/integration`/`tests/e2e` are reserved. Server actions, `api.ts` fetchers and `server-only` modules are out of scope. Agent never commits.

Never run `pnpm build` while `pnpm dev` is running: both write `.next`, and Next writes `.next/dev/types/routes.d.ts` non-atomically, so the build's type check can read a torn file. `tsconfig.json` excludes `.next/dev` for that reason - that directory is dev-only generated state, never a typecheck input.

## Architecture

- Next.js 16.2.9 App Router + React 19.2.4; `@/` alias -> `src/`.
- Route groups under `src/app/`: `(main)` home/movies/tickets/profile, `(blank)` `movies/[slug]`, `(sub)` ALL protected (notifications, tickets detail/transfer/cancel, booking steps, profile sub-pages), `(auth)` login/register/forgot-password.
- Layout chain: root layout (`DeviceProvider` -> `AuthProvider` -> `WishlistProvider`) -> `LayoutProvider(layout=...)`; every layout switches mobile/desktop via `useDevice()` (`matchMedia("(min-width: 740px)")`, same pixel as `--breakpoint-md`).
- **All API calls happen on the server** in `page.tsx` (pass data down as props) or in the async section components it wraps in `<Suspense>` (streamed pages - see `/home`). Client components never `useEffect`-fetch, except request-keyed refetches and the two RAM-Bearer cases: seat holds (`useSeatHolds`) and `getPaymentIntent` (JWT-only route).
- Mutations are server actions; the access token lives in RAM only, the refresh token in an HttpOnly cookie.
- i18n EN/VN: `useLocale()` + `src/locales/{en,vn}.json`; SSR locale comes from the `locale` cookie (never localStorage); catalog fetches take `?lang=`.

### Framework notes

- Tailwind CSS v4 via `@tailwindcss/postcss`, `@import "tailwindcss"`, no JS config; colors/spacing use `bg-(--color-gold)`-style CSS variables.
- Next 16: `middleware.ts` is gone (renamed `src/proxy.ts`). `src/proxy.ts` exists only to emit the per-request CSP nonce + policy; route protection is still `hasSession()` + `ProtectedRoute`, never the proxy.
- `reactCompiler: false`. Navigation is `<Link>` + `usePathname()`/`useSearchParams()` (wrap the latter in `<Suspense>`); `"use client"` on any file using hooks; every route has a `loading.tsx`.
- Icons `lucide-react`, QR `qrcode.react`, images `next/image` (host allowlist in `next.config.ts`).

### Layering (R1-R7)

`app/` = routing + route-specific presentation. `features/<domain>/` = domain data, API calls, business logic and state; it does not own visual components. Cross-feature presentation belongs in `components/shared/`, and route-specific presentation belongs under that route in `app/`. `components/ui` is primitive. Full prose + the route-by-route table live in `docs/architecture.md` §Layering; the per-domain inventory is `docs/features.md`.

- R1: `app/**` owns routing + presentation; domain data/logic comes from `features/*`. A `features/` file never imports `@/app`.
- R2: `components/ui` imports no `@/features` / `@/app` / `@/layouts`; `components/shared` imports no `@/app`.
- R3: route-specific components stay in that route's `app/**/components/`; reusable presentation used across features belongs in `components/shared/`. Keep feature folders free of visual components.
- R4: one context per file at `features/<domain>/contexts/<Name>Context.tsx` — never a `context.tsx` barrel. `src/contexts/` holds only Auth/Device/Locale/Toast.
- R5: endpoint calls live in `features/<domain>/api.ts`; pure helper = `utils/<concern>.ts`; static data = `constants.ts`; effect-only mount = route `components/adopters/<Name>Adopter.tsx`; multi-file state = `state/` (`types.ts` + `initial.ts` + `reducer.ts` + barrel). Stream independent feeds with page-local async sections and Suspense.
- R6: `{desktop,mobile,shared}/` only when more than one device tree exists, and a piece both trees drive lives in `shared/`; a skin never imports the other skin.
- R7: ~200 lines per file is the soft ceiling — past it, split by concern (a cohesive hook that is genuinely one unit may stay).

No automated layer checker ships yet — `pnpm typecheck` still catches an alias import that resolves to nothing, which is what fails a move that forgot a call site; the rest of R1-R7 is a review rule.

## Conventions

- Pages and layouts are default-exported.
- Types defined inline, in `features/*/types.ts`, or in a `features/*/types/` folder once a domain outgrows one file (`tickets/types/{ui,wire}.ts` + barrel).
- Name by role so an import reads without opening the file: every `action.ts` export is `<verb><Noun>Action` (`createTransferAction`, `updateProfileAction`), queries are `get<Noun>` (`getReviewsPage`, `getRecipient`), and wire→UI mappers are `to<Noun>` (`toPastStatus`). The suffix is the only thing that separates a server action from an ordinary helper at a call site.
- `"use client"` at the top of every file using hooks or browser APIs.
- No single-letter variables or abbreviations — all variable names must be clear and descriptive (e.g. `translate` not `t`, `movie` not `m`, `event` not `e`).
- Never shadow browser globals (`window`, `document`) — pick a descriptive name (`releaseWindow`, not `window`).
- Exported functions, components and types get English `/** JSDoc */`; non-obvious logic gets a short WHY comment. Never leave commented-out dead code in files.
- State flags are `is*`/`setIs*` (`isLoading`, `isAuthenticated`); simple adjective flags for local display state are acceptable (`mounted`, `expired`).
- Helper placement: calendar-date math → `libs/date.ts` (`formatDateOnly`); shared pure helpers → `libs/utils.ts` (`buildLoginUrl`, `formatVND`); feature helpers → `features/*/utils.ts` (or a domain-split `utils/` folder when a feature outgrows one file — booking: `getSeatLabel` in `utils/seat.ts`).
- Feature scaffolding: `src/features/auth/` owns the `User` type (the profile feature only carries `UpdateProfileRequest`) — import the session shape from `features/auth/types.ts`, never redefine it.
- Repeated presentation used by multiple features belongs in `components/shared/`; route-local presentation belongs in that route's `app/**/components/`.
- Movie page components are split `{mobile,desktop,shared}/`: `shared/` carries the pieces **both** device trees drive — `Tabs.tsx` and `SearchBar.tsx` (movies-context adapters) plus the `FilterCheckRow.tsx`/`FilterLabel.tsx` atoms — and is layout-free, so each tree owns its own spacing. `FilterLabel.tsx` also exports its class string (`FILTER_LABEL_CLASS`) for the desktop `FilterSection`, whose label sits inside a `<button>` and therefore has to be a `<span>` (`<p>` is not allowed there). The chip itself is shared at `components/ui/Chip.tsx` (movies filter panel + wishlist status tabs).
- All cinema data uses **PrimeSeat** brand — Vietnamese addresses, km-based distances, 24h time format.
- Inline `style={}` props are used for dynamic/computed values (gradients, animation delays, computed widths, aspect ratios). Static styling always uses Tailwind utility classes with CSS custom property syntax.
- Payment brand art lives in `features/booking/utils/paymentBrand.ts` (`PAYMENT_BRAND_IMAGES` + `getPaymentLabel`/`getPaymentBrandImage`) and is rendered with `next/image`; an id with no asset gets an icon tile, so the catalog can grow without a code change.\n- Press feedback for interactive elements (hover + active scale + focus-visible gold ring) lives in `src/libs/press.ts`: `PRESS_CLASS` (0.95) for controls, `PRESS_SOFT_CLASS` (0.98) for buttons/cards, `PRESS_ROW_CLASS` (0.99) for full-width rows. `components/ui` cannot import `@/layouts`, so the header re-exports `PRESS_CLASS` as `HEADER_PRESS_CLASS` — never re-define the scale locally. Mobile-only controls get `active:` only (no `hover:`); text links need `inline-block`/`inline-flex` for `transform` to apply.
- Pages using `useSearchParams()` must wrap content in `<Suspense>` to avoid 404 during SSR.

### Comment Policy

- A comment explains **why** the code is shaped this way — the constraint, invariant, trap or tradeoff. It never restates what the next statement does (`// set state`, `// map over rows`, `// close the dropdown`).
- **At most 4 lines** per block. If it needs more, the excess belongs in this file or nowhere: split the block, or cut the narrative.
- No refactor archaeology and no era vocabulary — `mock-era`, `kept from the original flow`, `used to`, `extracted from`, `reserved for future use`. Describe what the code guarantees now; git history holds the rest.
- Never duplicate prose that already lives here. Link the concept in one clause instead of re-explaining it.
- JSDoc on an export only when the contract is not obvious from the signature (units, mutation side effects, cache/lifecycle assumptions, a default that callers misread). A presentational component with self-describing props needs none — padding it with a prop-by-prop list is worse than silence.
- Per-line JSX labels (`{/* Title */}`, `{/* Footer */}`) are noise; keep a JSX comment only when it flags a non-obvious mechanism (edge flip, hidden device tree, timing).

## Write-time rules (short form)

- `api.ts` = GET queries via `apiFetch`; `action.ts` = `"use server"` mutations via `apiMutation`. Actions return `{ success: true, data } | { success: false, error, status? }` and never throw.
- Env: never `process.env` in app code - `libs/env/public.ts` for client-safe `NEXT_PUBLIC_*`, `libs/env/server.ts` (`server-only`, validated at boot by `src/instrumentation.ts`) for the rest. Client code imports wire shapes/helpers from `libs/api-contract`; `libs/api` is the transport (server + the two browser callers).
- Server components fetching user-scoped data must pass `await getRequestCookie()`; `credentials: "include"` only works in the browser. `GET /seats` is one of them: with the refresh cookie the backend reports the caller's own held seats as `idle` (contract §4.1.4), without it they come back `occupied` and a back-navigation/refresh empties the seat draft. That call is also `cache: "no-store"` — the payload is identity-scoped.
- React 19: a `useActionState` dispatcher must sit on a real `<form action={formAction}>` - calling it from `onClick` skips the transition, so `isPending` never flips and double submits get through.
- Both device trees always render: mount every side effect once at PAGE level, keep step logic in `features/*/hooks`, use `lg:`/`xl:` inside desktop components.
- Desktop container `mx-auto max-w-7xl px-6 lg:px-8` (notifications = `max-w-4xl`); every desktop page title renders `components/shared/DesktopPageHeader` (gold bar, 26px title, `text-xs` subtitle, optional `action`) — never a hand-rolled `h1`, no eyebrow, no divider; `.surface-raised` goes on a wrapper; tokens `--color-bg #0f0f0f`, `--color-surface #1c1b1b`, `--color-surface-2 #242424`, `--color-border #2e2e2e`, `--color-border-strong #6b6b6b`, `--text-2xs/3xs`, z-index ladder `--z-*`.
- Forms: zod v4 schemas from `features/*/schema.ts` factories taking `translate`; `safeParse` -> `flatten().fieldErrors`; `touched && !isValid` gates the messages.
- Showtime `date` + `HH:mm` fields are cinema wall clock (`Asia/Ho_Chi_Minh`), not instants; compose them with `buildShowtimeStart`/`buildShowtimeEnd`.
- Multi-feed pages **stream** — the page awaits only what it cannot paint without, every data block is an async section in its own `<Suspense>`:
  1. Page awaits `params`, `searchParams`, the `locale` cookie, `hasSession()`, plus a read that decides a redirect/404 (`getMovieDetail` on a booking step). Never two independent feeds in one page body.
  2. Each block gets a skeleton that mirrors its box; the route's `loading.tsx` renders the same composition, so the navigation fallback cannot drift from the in-page one. Mirror the box, not the chrome: a fallback renders as a child of its segment's layout, so it must never repaint a header/shell the layout already drew. Inside `.surface-raised` use `SkeletonBar`/`SurfaceSkeleton raised` — plain `Skeleton` paints `--color-surface-2`, which is the very colour the raised wrapper sets, so the bar turns invisible.
  3. A feed read by several boundaries goes through a `cache()`-memoized loader (`features/<domain>/<page>.ts`) — N boundaries, one backend call. Memoize on scalar keys (slug, locale), never on arrays/objects — the key is by reference.
  4. A boundary holds no side effect: adoption/realtime effects mount once at page level in their own `fallback={null}` boundary.
  5. Errors render in place (`SectionFallback` or the page's error panel); a 401 renders `null` and the route's gate shows the prompt.
  6. Both device trees always render, so a block streamed into both gets one boundary per tree over the same memoized loader.
  7. `loading.tsx` is the fallback for the page segment only — it wraps `page.tsx`, NOT the `layout.tsx` in the same folder. A layout that awaits (e.g. `(sub)/tickets/[id]/layout.tsx`) needs its boundary in the **parent** segment, otherwise navigation into that subtree freezes with no fallback.
  8. The root layout does no network I/O. The inbox is not SSR-seeded: `NotificationProvider` reads it once after hydration (`isInboxLoading` covers the gap), removing a duplicate `GET /notifications` per load.
     Route-by-route table (what each page awaits, which loader, which skeleton): `docs/architecture.md` §Streaming.

## BE admin surface

The backend exposes its whole admin surface under `/api/v1/admin/*` (BE `AGENTS.md` "Admin management", BE `docs/api-contract.md` §12), consumed by `features/admin/`: `/admin/movies` + `/admin/movies/:slug/cast`, `/admin/cast`, `/admin/showtimes`, `/admin/cinemas` + `/admin/rooms` + `/admin/seat-types`, `/admin/{genres,formats,age-ratings}`, `/admin/{food-items,combos}`, `/admin/users` + `/admin/users/:id/{role,status}`, `/admin/payment-methods`, `/admin/reviews` + `/admin/reviews/deleted` + `/admin/reviews/:reviewId/restore`, `/admin/movie-research/*`, `/admin/tickets` (+ `check-in`, `/:id/check-in`, `/:id/cancel`), `/admin/transactions` (+ `/export` CSV, `/:id`, `/:id/cancel`), `/admin/dashboard/*` (metrics, top-movies, live-showtimes, live-bookings, action-queue, payment-health). Key FE-relevant facts: admin reads are `@Public()` + `AdminReadAuthGuard` (Bearer **or** refresh cookie — server components only carry the cookie); admin writes are Bearer-only (`useAuth().token` through `mutateAdmin`); public snack/filter reads hide `isActive:false` rows server-side; `DELETE` on referenced rows answers `409 IN_USE` (deactivate is the supported path); banned accounts get `403 ACCOUNT_BANNED` on login/refresh; a soft-deleted review stays invisible to public reads until restored.

## Rating (0–10)

- `movie.rating` is `number | null`: the live-review average, and `null` while the movie has no review yet (there is no editorial fallback). A `null` score is **hidden**, never rendered as `0`/`0.0` — the guards are `rating !== null`, and a hidden score takes its neighbouring separator/divider with it.
- Reviews are scored **1–10** (same scale, no conversion); the composer and the histogram use 10 stars.
- Two score presentations, deliberately different: the **movie-level** block shows `{average}/10` + the fractional `Stars` row, while **one review** shows the compact `components/ui/RatingBadge.tsx` (`★ 8/10`) — an exact integer score does not need ten icons.
- The admin movie form has no score input (the server rejects one); the table column shows the crowd score or `—`.

## Review votes

- One vote per user per review, and the author cannot vote on their own review (`403 SELF_VOTE`) — the card still shows both tallies, only the buttons disappear (`canVote`).
- The API takes the **desired end state**: `PUT /reviews/:id/vote {value}` sets it, `DELETE` clears it, so clicking the active side clears and clicking the other switches. `voteReviewAction` is a plain action, not a `useActionState` dispatcher.
- Tallies ride on the public list (`upvoteCount`/`downvoteCount`); the caller's own side never does, because `GET /reviews` is cached and anonymous. It arrives once from `GET /reviews/votes?movieSlug=` (cookie read in the RSC loader) as `initialVotes`, and `useReviewVotes` keeps it as a local override map so paging does not lose it.
- `useReviewVotes` paints optimistically, then overwrites with the server's recomputed counts (the server derives them from the rows) and rolls the row back with a toast on failure. A vote deliberately does **not** invalidate the `reviews` tag — that would refetch the list under the caller.
- `sort=helpful` ranks by upvotes; the label comes from `GET /reviews/filters`, so the sort bar is data-driven like the other filters.

## Boundaries

- **Always:** fetch on the server (or the documented client exceptions); keep EN/VN locale parity when adding keys; mirror `loading.tsx` to the in-page skeleton; run `pnpm format` + `pnpm lint` + `pnpm typecheck` before handover.
- **Ask first:** adding a dependency, changing wire types in `features/*/types.ts` (the backend contract mirrors them), restructuring route groups or the layout chain, deleting files you did not just create.
- **Never:** commit (the agent never commits); run `pnpm build` while `pnpm dev` is running; read `process.env` in app code; merge the duplicated light-theme blocks in `admin-theme.css`; reuse `--color-info` for a new meaning (it is the toast green — status blues use `--color-sky`); shadow browser globals; leave commented-out dead code.

## Reference

- Index of this folder, with a one-line "read when" per file: `docs/README.md`
- Route groups, layouts, shared components, hooks: `docs/architecture.md`
- Per-page implementation detail: `docs/pages.md`
- State management (booking reducer, tickets pager, wishlist, toast): `docs/state.md`
- Feature folder inventory: `docs/features.md`
- Toolchain quirks, server actions, API layer, catalog i18n, form validation (full detail): `docs/conventions.md`
- Pending work / production readiness: `docs/progress.md`
- Desktop skin rules: `.opencode/skills/fe-desktop-skin/SKILL.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
