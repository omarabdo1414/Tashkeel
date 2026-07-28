# Task 3: Session Guard and Dashboard Service Boundary

## Delivered

- Added a server-only `SafeSession` guard with role/status enforcement and a `ForbiddenDashboardError` for inactive or unauthorized accounts.
- Reads the HttpOnly session cookie only on the server, redirects unauthenticated requests to sign-in, and requests Strapi's safe-current-user endpoint with the cookie-derived token.
- Exposes a typed server-only dashboard service for overview, user, review-queue, and mutation operations.
- Limits development records to `lib/dashboard/fixtures.ts`; fixture reads are selected only with `DASHBOARD_DATA_SOURCE=fixtures`.
- Added typed dashboard records, queries, overview metrics, and review decision contracts needed by the Admin and Moderator consumers.

## TDD evidence

- Extended the guard suite with the active-but-anonymous-session case before implementing its identity validation.
- Initial focused run was red because the original test harness could not compile the guard: the server-only suppression became unused and response values were not accepted as `unknown`.
- After correcting the runtime test harness and guard normalization, `node --test lib/session/guards.test.mjs` reports 4 passing tests.

## Verification

- `node --test lib/session/guards.test.mjs` — 4 passing.
- `npx eslint lib/session/guards.ts lib/dashboard/service.ts lib/dashboard/fixtures.ts` — exit 0.
- `npx tsc --noEmit --incremental false` — exit 0.
