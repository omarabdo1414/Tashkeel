# Tashkeel — Dashboard Issues & Unfinished Work

> Last audited: **2026-12-12** · Scope: the 4 dashboards (`/admin`, `/moderator`, `/teacher`, `/student`)
> **Update 2026-12-12 (later same day):** Strapi auth removed at Omar's request (remove-only,
> stub pages). `/api/auth/*`, `lib/session/*`, student/signup Strapi calls, `store/index.ts`,
> 0-byte auth files, and `bcryptjs`/`jsonwebtoken` are deleted; all sign-in/sign-up/forgot
> routes now render `components/shared/AuthStub.tsx`; `lib/dashboard/service.ts` is fixture-only
> (mutations throw unavailable); regression test `app/auth-strapi-removal.test.mjs`. Items below
> referencing the BFF/`STRAPI_URL` are superseded accordingly — guards now don't exist at all
> until Supabase middleware (Phase 1).
> **Update 2026-12-13 (frontend phase):** Phase 0 front-end done + shells converged on shadcn.
> Guards wired in all 4 layouts via `lib/auth/session.ts` (session `null` until Supabase →
> redirect to sign-in stubs; dashboards unreachable by design, see decisions-log
> D-2026-12-13-1); sign-out via `lib/auth/sign-out.ts` boundary in the one unified
> `components/layout/DashboardShell.tsx`; spec nav only (dashboard-spec.md) with preview-labeled
> pages behind the single service in `lib/dashboard/service.ts` (schema types in
> `types/schema.ts`); public honesty pass (fake stats/testimonials/EDS/$ prices/dead links
> removed, course detail built, branded 404, `.env.example` added); design tokens unified in
> `app/globals.css`, daisyUI plugin removed. Moderator decision action guarded. Items below
> about wiring guards/sign-out/preview labels are superseded accordingly; CRUD, real data,
> and Supabase auth remain Phase 1–3.
> plus the auth pages that feed them. All paths below are relative to `tashkeel_frontend/`
> unless stated otherwise. Every item was verified against current code (not copied from
> `../AGENTS.md` — where the two disagreed, the code won; differences are noted).
>
> **How to read:** `P0` = blocker (broken / insecure / presents fake data as real),
> `P1` = unfinished feature, `P2` = polish/consistency. Status words: **Real** = works
> against a real API · **Mock** = renders fixture data · **Placeholder** = `RoutePlaceholder`
> stub · **Broken** = fails at runtime · **Missing** = route does not exist (404).

> **Update 2026-12-15 — MVP dashboards + Tracks implementation:** the findings below are
> the historical 2026-12-12 audit and are superseded for MVP routes by this working-tree
> change. Dashboard/catalog reads now use Supabase through `lib/dashboard/service.ts` and
> `lib/catalog/service.ts`; sidebars were cut to MVP links; fixture-backed legacy routes
> were removed; admin Courses/Tracks and public Tracks/course pages are data-backed. The
> landing page includes Tracks. Manual SQL additions (metadata-safe lesson listing and an
> instructor-scoped learner summary RPC) are in `docs/plan/mvp-dashboards-tracks.sql` and
> must be run in Supabase SQL Editor. A browser walkthrough was performed as Omar's admin;
> alternate-role login was unavailable for cross-role refusal testing. `npm run build`
> passes; lint has four existing warnings. `node --test` reports 27/42 passing; 15 legacy
> assertions still expect removed fixture routes, old navigation, or mock UI. No test files
> were added or changed.

> **Update 2026-12-16 — shared dashboard shell + visual polish:** all four guarded
> dashboards now use `components/layout/DashboardShell.tsx` with a fixed 16rem desktop
> sidebar, sticky route-title/identity navbar, constrained content area, and mobile drawer.
> The sidebar keeps account identity and available Settings/Sign Out actions in a pinned
> footer. Dashboard stat cards use icons and soft brand tints; teacher and student course
> cards use database covers with an icon fallback. User-facing SQL-install instructions
> were removed. Omar's admin account was used to inspect all four dashboards at desktop
> (1440px) and mobile (390px; overflow additionally checked at 320px); drawer actions were
> verified. Eight screenshots are in `artifacts/dashboard-shell/`. Logged-out `/admin/dashboard`
> returns 307 to `/admin/signin`. `npm run build` passes; `npm run lint` has four unrelated
> warnings; `node --test` is 39/49 passing, with 10 remaining legacy fixture/mock assertions.

> **Update 2026-12-16 — course discovery and instructor workspace:** the public catalog and
> detail page now use real course cover URLs and lesson metadata where available; My Learning
> shares the same course card and keeps Supabase progress/next-lesson data. The instructor
> course list remains assignment-scoped and now links to a lesson editor that calls Supabase
> add/edit actions for lesson title, duration, and preview state after an assignment check.
> Those writes have not been verified against a live signed-in Supabase session. Course
> create/edit remain unavailable under current staff-only course RLS; no course image Storage
> bucket/upload policy or read-only student preview exists. The current build passes and lint
> has four unrelated warnings.

> **Recorded lesson pilot:** course details show an attached public preview. My Learning now
> opens an enrolled player's recording, saves playback separately from completion, and
> enforces the sequence on direct lesson and media requests. Manage Lessons supports
> private MP4 uploads, replacements, ordering, and preview flags for assigned instructors.
> Test setup and the Supabase rollout steps are in [the pilot guide](../plan/recorded-lesson-pilot.md).

> **Update 2026-12-20 — dashboard test coverage:** `node --test` passes all 50 tests.
> The dashboard assertions now cover the active Supabase-backed routes, admin role
> checks, current moderator totals, and localized workspace labels. Preview checks
> still cover the standalone components.
>
> **Update 2026-12-23 — Student icon pilot:** the Student dashboard navigation
> and enrolled course player follow the [icon and asset guide](../design/icon-assets.md).
> See the [pilot audit](student-icon-pilot.md) for the production bundle comparison
> and the signed-in checks that still need an enrolled test account.
>
> **Update 2026-12-24 — public Navbar on phones:** the logo and a menu icon
> fit on one row. The menu contains the public links, language switcher,
> and the available account actions.
>
> **Shared dashboard sidebar:** Student, Instructor, Admin, and Moderator
> use the same 16rem sidebar and 4rem icon rail. The preference follows
> client-side navigation. Mobile links close the existing drawer.
>
> **Loading states:** each dashboard overview has a layout-specific skeleton.
> Student learning and the lesson player have their own fallbacks. The public
> course and track pages use catalog skeletons, including when their sections
> load independently on the landing page.
>
> **Update 2026-12-24 — public Navbar account actions:** the shared Navbar
> resolves the Supabase user and profile server-side. Desktop and mobile use
> the same role-specific dashboard destination and preserve the current locale.
> Successful browser sign-ins load their destination with the new session.
> The production build was checked in Edge with loopback Auth and REST
> fixtures for all four roles. The checks covered sign-in, public navigation,
> refresh, and sign-out at 1440px and 390px in English and Arabic.

> **Update 2026-12-20 — focused authenticated dashboard refinement:** Student,
> Instructor, Moderator, and Admin workspaces and the enrolled course player
> received scoped palette and information-architecture updates. Public routes
> and the public Navbar were unchanged. `npm run build`, TypeScript, targeted
> lint, and `git diff --check` pass. `node --test` has 39 passing and 11 failing
> source assertions expecting earlier dashboard markup; test files were not
> modified. Logged-out English and Arabic dashboard routes redirect to their
> role sign-in pages. Signed-in desktop/mobile browser review was unavailable.

> **Update 2026-12-20 — task-focused dashboard follow-up:** Instructor Students
> now has compact per-course cards and a guarded student detail route with
> completed lessons, limited to assigned courses. The enrolled student player
> separates course completion from playback position and shows progress beside
> the lesson list. All four dashboards now use a compact account menu; Settings
> exposes real profile fields, language switching, and the existing password
> recovery route. Moderator Settings was added under its guarded layout.
> The public Navbar was reorganized at Omar's explicit request; other public
> layouts and auth pages were not changed. Build, TypeScript, targeted lint,
> and diff check pass. Signed-in playback and instructor detail still need
> manual browser verification.

> **Update 2026-12-20 — dashboard assertions repaired:** the 12 failing
> source assertions were updated to check the current localized and shared
> dashboard components. `node --test` now passes all 50 tests. This does not
> replace the pending signed-in browser checks.

---

## 0. Summary by dashboard

| Dashboard | Pages | Real | Mock | Placeholder / stub | Broken / error | Missing |
| --- | --- | --- | --- | --- | --- | --- |
| **Admin** (`app/admin/**`, UI in `components/features/admin/**`) | 9 + sign-in | 1 (redirect only) | 7 | 0 | 1 conditional (`/users`) | No CRUD anywhere (§1) |
| **Moderator** (`app/moderator/**`, UI in `components/features/moderator/**`) | 3 + sign-in | 1 (sign-in) | 2 (fixture mode only) | 0 | 3 (500 in prod) + 1 unguarded action | 6 nav routes + root (§2) |
| **Teacher / Instructor** (`app/teacher/**`) | 12 | 1 (sign-in, flawed) | 3 | 8 | bare `/teacher` → 404 | All Week-3 features (§3) |
| **Student** (`app/student/**`) | 13 | **0** | 10 | 1 + 1 stub-redirect | 1 (sign-in) | Root, enrollment, live sessions (§4) |

**Headline:** no dashboard page (except the three working sign-in BFF calls) reads real
operational data today. Most pages render invented numbers as if they were live.

---

## 1. Cross-cutting blockers (affect all 4 dashboards)

### P0 — security / auth

- [ ] **Route guards are implemented but never called.** `lib/session/guards.ts`
  (`getDashboardSession` :77, `requireDashboardRole` :117) has **zero production callers** —
  grep finds it only in `guards.ts` itself and its tests. Two tests even *assert its absence*
  (`lib/session/guards.test.mjs:125`, `components/features/admin/user-management.test.mjs:43`).
  - `app/admin/layout.tsx` hardcodes `displayName="Admin"`; `app/moderator/layout.tsx`
    hardcodes `displayName="Moderator"`; `app/teacher/(workspace)/layout.tsx` uses fixture
    identity from `lib/teacherWorkspaceData.ts`; **student has no `layout.tsx` at all**
    (each page wraps `StudentShell` individually). There is no middleware anywhere.
  - Consequence: every dashboard renders logged-out and with the wrong role. In fixture mode
    the mock data is served with no cookie check at all.
- [ ] **Sign-out only actually works for teachers.**
  `components/teacher/TeacherShell.tsx:79` POSTs `/api/auth/logout` (correct).
  Admin (`components/features/admin/AdminWorkspace.tsx:176`) and Moderator
  (`components/features/moderator/ModeratorWorkspaceShell.tsx:59`) only do `router.push('/')` —
  the 7-day httpOnly `jwt` cookie survives "sign out".
  Student (`components/student/StudentShell.tsx:43`) clears a cookie named **`auth-token`**,
  but the real cookie is **`jwt`**, and it never calls `/api/auth/logout`.
- [ ] **Moderator course-review decision is unguarded.**
  `app/moderator/course-review/[courseId]/actions.ts` validates input, then calls the service —
  no session/role check anywhere in the file.
- [ ] **Sign-in pages don't enforce their own role.** Admin/moderator sign-in
  (`app/(auth)/admin/signin/page.tsx`, `app/(auth)/moderator/signin/page.tsx`) accept any
  dashboard role and redirect per the server's role mapping. Teacher sign-in ignores the BFF's
  `redirectTo` and hardcodes `/teacher/dashboard` (`app/teacher/signin/page.tsx:78`), so a
  student/admin/moderator signing in "as teacher" lands in the teacher workspace.
- [ ] **Student sign-in is broken** (details in §4): posts browser→Strapi via axios to a
  hardcoded `http://localhost:1337/` (`store/index.ts:2`), discards the JWT, sets no app
  cookie, `console.log`s the full auth response (incl. token) at :40/:42/:48, and has no
  `else` branch — non-Student/non-Admin roles dead-end silently.
- [ ] **Teacher sign-in stores the user object in `localStorage`** (`app/teacher/signin/page.tsx:77`).
  It is the JWT-stripped safe user, not a token — but it is never read and never cleared on
  sign-out. Remove it.
- [ ] **`applicationRole` prototype bug** (`lib/dashboard/service.ts:65`,
  `lib/session/guards.ts:52`, also `lib/session/auth.ts`): uses `value in systemRoleToApplicationRole`
  on a plain object, so inherited keys like `toString` can pass as a role. Use `Object.hasOwn`.

### P0 — backend authority & service layer (decision O4 still open)

- [ ] **Backend is undecided (O4):** plan targets Supabase; repo has legacy Strapi 5 in
  `../tashkeel_backend`. Do not build new backend work until Omar confirms (see `../AGENTS.md` §0).
- [ ] **Dashboard service points at endpoints that don't exist.**
  `lib/dashboard/service.ts` calls `GET /api/platform-admin/overview` (:167),
  `GET /api/platform-admin/users` (:175), `PATCH …/users/:id/role|status` (:182, :185),
  `GET /api/moderation/overview` (:171), `GET /api/moderation/review-queue` (:179),
  `POST /api/moderation/courses/:id/decision` (:188). Verified: no such Next route handlers in
  `app/api/**`, and 0 matches for `platform-admin` in `../tashkeel_backend/src`. A backend spec
  markdown (`../tashkeel_backend/2026-07-20-tashkeel-strapi-mvp.md:399`) *lists* them — but with
  **PUT**, while the frontend uses **PATCH**. Specified, not implemented.
- [ ] **`request()` never checks `response.ok`** (`lib/dashboard/service.ts:108`) — an upstream
  JSON error body can silently normalize into an empty list instead of an error state.
  Same blind-cast pattern for overviews (`as unknown as AdminOverview/ModeratorOverview`).
- [ ] **Fixture flag only covers reads.** `DASHBOARD_DATA_SOURCE=fixtures` gates exactly 4 read
  methods (:166, :170, :174, :178). All mutations (`changeUserRole`, `changeAccountStatus`,
  `decideCourseReview`) always hit the live network — so even in fixture mode, every write fails.
- [ ] **No `.env.example`** (and no `.env*` file at all), yet the app needs `STRAPI_URL`,
  `NEXT_PUBLIC_STRAPI_URL`, `DASHBOARD_DATA_SOURCE`, `DASHBOARD_SESSION_COOKIE_NAME`,
  `DASHBOARD_SAFE_CURRENT_USER_PATH`. In production `getStrapiBaseUrl()` returns `undefined`,
  which is what makes moderator pages 500 (§2).
- [ ] **`/api/auth/session` has zero app callers** (tests only) — the session endpoint exists
  but nothing in the UI uses it; shells rely on hardcoded display names instead.

### P0 — fake data presented as real

- [ ] **Three parallel admin fixture systems** (do not add a fourth/fifth/sixth — consolidate
  behind `lib/dashboard/service.ts`):
  1. `lib/admin/dashboard-mock.ts` — `/admin/dashboard` only, unconditional, no preview label.
  2. `lib/admin/fixtures.ts` (`adminPreviewFixtures`) — courses/teachers/payroll/reports/audit/settings, unconditional.
  3. `lib/dashboard/fixtures.ts` — only behind the service (admin users, moderator reads).
  Plus teacher (`lib/teacherWorkspaceData.ts`) and student (`lib/studentLearningData.ts` +
  inline literals) fixtures that bypass any service boundary.
- [ ] Invented numbers rendered as live: admin "Total Courses 48", "Revenue $24,560", ratings
  (`lib/admin/dashboard-mock.ts`); student stat claims **6** enrolled courses while 3 are
  displayed (`components/student/StudentSections.tsx:19`); teacher "128 learners", rating 4.8
  (`lib/teacherWorkspaceData.ts:39-47`). AGENTS §5: never invent prices/counts/ratings.
  - Note the honest exceptions: admin fixture pages other than the dashboard carry an
    "AdminPreviewBadge"; admin settings says "Preview only — cannot be changed".
    **`/admin/dashboard` has no badge** and **moderator pages have no fixture labeling at all**.
- [ ] **Payroll amounts are formatted as USD** (`components/features/admin/AdminPayrollOverview.tsx:19`)
  in an EGP product; reports invent "EGP 184,300". Prices are undecided (O2, deadline 2026-12-29) —
  nothing financial may be shown as real until then.

### P1 — shared infra debt

- [ ] **Dead files:** `lib/strapi-auth.ts`, `store/auth-store.ts`,
  `providers/auth-store-provider.tsx` are **0 bytes** with zero importers.
  `lib/database.ts` (~488 lines) is a stub `Database` class whose methods all throw
  `Not implemented` (incl. `getTeacherSessions/Projects/Reports/Payroll` :238-280) with zero
  importers. Delete or implement — don't leave a fake backend lying around.
- [ ] **Tests are mostly source-string assertions** (e.g. moderator
  `review-decision.test.mjs`, teacher `teacher-shell.test.mjs`) — they assert code *text*, not
  behavior (auth, submission, filtering). Several tests actively lock in the broken state
  (guards unused, no buttons in payroll, `bg-[#fbfbf9]` pattern).
- [ ] **Test suite: 69 pass / 1 fail** (`node --test`, verified 2026-12-12). The failure is
  `lib/teacherWorkspaceData.test.mjs:38` — fixture identity is `Omar Abdelaleem` but the test
  expects `Dr. Sarah Johnson` (initials `SJ` in both). Decide the real demo identity and fix
  fixture + test together. There is still no `npm test` script and no CI.
- [ ] **Bare dashboard roots 404** except admin: no `app/moderator/page.tsx`,
  no `app/teacher/page.tsx`, no `app/student/page.tsx` / `app/student/layout.tsx`
  (`/admin` redirects to `/admin/dashboard` — the only one that works).

---

## 2. Admin dashboard — issues

Routes: `app/admin/**` · UI: `components/features/admin/**` · sign-in: `app/(auth)/admin/signin/page.tsx`

| Route | Status | Evidence |
| --- | --- | --- |
| `/admin` | Redirect → `/admin/dashboard` | `app/admin/page.tsx` |
| `/admin/dashboard` | **Mock, presented as real** | `AdminOverview.tsx` reads `adminDashboardMock` directly; **bypasses `dashboardService.getAdminOverview()` entirely** (that service method has no caller in `app/**`). No preview badge. |
| `/admin/users` | **Conditional: fixture or error** | Only admin page wired to the service (`listUsers`). Throws → `OperationalState` error "User records are unavailable" (`app/admin/users/page.tsx:43-45`). With `DASHBOARD_DATA_SOURCE=fixtures` renders 3 fixture users while UI copy still says "Live account records" (`UserManagementTable.tsx:146`). |
| `/admin/courses` | Mock, read-only | 6 invented courses, preview badge, local filter only |
| `/admin/teachers` | Mock, read-only | 6 invented teachers, preview badge, no actions |
| `/admin/payroll` | Mock, read-only | "without changing or retrying any record"; amounts in **USD** |
| `/admin/reports` | Mock, read-only | Invented EGP totals/completion %; no export/date-range |
| `/admin/audit-logs` | Mock, read-only | 6 fixture entries, local filters only |
| `/admin/settings` | Mock, intentionally inert | All 4 controls `disabled`; "cannot be changed" alert; no save |
| `/(auth)/admin/signin` | Real | POSTs `/api/auth/signin` BFF, redirects per server role (no client role check) |

To finish:

- [ ] P0 Wire `/admin/dashboard` through `dashboardService.getAdminOverview()` (or delete the
  dead service method) and label fixture mode everywhere, including the dashboard home.
- [ ] P0 Implement (or stub honestly) the backend for `/api/platform-admin/*`; reconcile
  PATCH (frontend) vs PUT (backend spec). Until then Users role/status mutations always fail —
  they have no fixture branch.
- [ ] P0 Call `requireDashboardRole(['ADMIN'], …)` from `app/admin/layout.tsx`; pass the real
  session `displayName` instead of hardcoded `"Admin"`.
- [ ] P0 Wire sign-out to `POST /api/auth/logout` (`AdminWorkspace.tsx:176`).
- [ ] P1 Dead controls: shell notification bell (:128) and account button (:131) have no
  `onClick`; top-bar search input (:124) is uncontrolled and does nothing; per-course
  "More options" button (`AdminOverview.tsx:110`) has no handler; "View all activities"
  (:195) is an `aria-disabled` button with no link/handler; chart period `<select>`
  (`AdminActivityCharts.tsx:45`) has one option and no `onChange`.
- [ ] P1 Missing CRUD/actions: courses (create/edit/delete/publish/instructor-assign),
  teachers (verify/suspend/assign), payroll (mark-paid/retry/export), reports (export,
  date range), settings (persistence + save), users (create/delete). Today everything is
  display-only except the broken Users mutations. Search on Users applies only on Enter
  (`UserManagementTable.tsx:159-163`) with no search button.
- [ ] P1 Week-2 gate items are missing here too: course CRUD + `course_instructors`
  assignment (lead/co-instructor/assistant) do not exist — this blocks Week 3
  (see `../docs/plan/week-3.md` gate).
- [ ] P2 Currency: payroll USD → EGP once O2 prices exist; never fabricate revenue.
- [ ] P2 `loading.tsx`/`error.tsx` are real — keep; extend error boundaries to the other dashboards.

---

## 3. Moderator dashboard — issues

Routes: `app/moderator/**` · UI: `components/features/moderator/**` · sign-in: `app/(auth)/moderator/signin/page.tsx`

| Route | Status | Evidence |
| --- | --- | --- |
| `/moderator/signin` | Real | POSTs `/api/auth/signin`, sets httpOnly `jwt`. No MODERATOR-only check. |
| `/moderator` | **Missing → 404** | No `app/moderator/page.tsx` |
| `/moderator/dashboard` | **Mock in fixture mode, 500 in prod** | `getModeratorOverview()` with no try/catch and no `error.tsx` under `app/moderator/**`. Throws when `STRAPI_URL` unset (prod) **or when no `jwt` cookie exists** (`service.ts:98,101`) — unauthenticated visits 500 instead of redirecting to sign-in. |
| `/moderator/course-review` | **Mock / 500** | Same pattern via `listReviewQueue()` |
| `/moderator/course-review/[courseId]` | Partial / broken | Re-fetches the whole queue and `find()`s by id (no get-by-id endpoint). Curriculum/Resources/Assignments sections can never populate: `normalizeReviewQueueItem` drops those fields and they're absent from the type (cast at page :45). Detail is explicitly read-only. |
| Course-review decision (server action) | **Broken + unguarded** | `actions.ts` has no auth check; `decideCourseReview` has no fixture branch → always fails without live endpoints |
| `/moderator/tutor-verification`, `/content-reports`, `/reported-users`, `/escalations`, `/history`, `/notifications` | **Missing → 404 (dead nav)** | Linked at `ModeratorWorkspaceShell.tsx:23-28`; no pages exist. Settings button also routes to the dead `/moderator/notifications` (:58). |

To finish:

- [ ] P0 Add `error.tsx`/try-catch (or fix guards first so unauthenticated users redirect
  instead of 500ing) — `/moderator/*` currently returns 500 in a production build without
  `STRAPI_URL` + cookie.
- [ ] P0 Guard the layout with `requireDashboardRole(['MODERATOR'], …)` and guard the
  decision server action; pass real session name (currently hardcoded `"Moderator"`).
- [ ] P0 Wire sign-out to `POST /api/auth/logout` (`ModeratorWorkspaceShell.tsx:59`).
- [ ] P0 Either build the 6 missing pages or remove them from nav. Overview stat cards
  (`ModeratorOverview.tsx:13-19`: tutor verifications, reports, escalations…) are display-only
  numbers with no pages/actions behind them — and in fixture mode they're unlabeled mock counts.
- [ ] P1 **D2 duties mostly missing:** no student management, no course create/edit/publish,
  no payment review, no tutor-verification workflow. The service interface offers moderator
  only: overview + review queue + course decision.
- [ ] P1 **D3 missing:** no instructor assignment anywhere in moderator scope
  (the word "Assignments" on the detail page means coursework, not instructor assignment).
- [ ] P1 **D8 missing:** no manual-payment/receipt review (Vodafone Cash / InstaPay / bank
  transfer + receipt approval). Zero payment hits in moderator scope.
- [ ] P1 **D9 missing:** "Approve course — ready to be published"
  (`ReviewDecisionDialog.tsx:20`) has no `price_egp` publish gate.
- [ ] P1 Detail page needs a real get-by-id (or normalized curriculum/resources/assignments
  fields) instead of queue-scan + cast.
- [ ] P2 Moderator has the *least* UI-pattern debt (§6) — keep it that way when adding pages:
  build the missing pages on the existing shell/`DashboardShell` pattern instead of a new one.

---

## 4. Teacher / Instructor dashboard — issues

Routes: `app/teacher/**` (workspace group `(workspace)`) · UI: `components/teacher/**`,
`components/features/teacher/**` · data: `lib/teacherWorkspaceData.ts`

**Count: 12 pages → 1 real-ish (sign-in), 3 mock-UI, 8 placeholder.** Workspace alone: 3 mock / 7 placeholder.

| Route | Status | Evidence |
| --- | --- | --- |
| `/teacher/dashboard` | Mock UI | Fixture slices passed in, but `TeacherOverview.tsx:39` destructures only `identity, classes, schedule, community` — metrics/rating/completion/activity props are **discarded, never rendered**. "Today's Schedule" = `schedule.slice(0,3)` over Jul–Aug 2026 fixture sessions, no date filter. |
| `/teacher/classes` | Mock UI | Cards + roster table from fixture; links only |
| `/teacher/classes/[classId]` | Mock, partially broken | Fixture lookup + `notFound()`; classes with empty submissions/sessions render **blank sections — no empty state** |
| `/teacher/profile` | Placeholder | `RoutePlaceholder` |
| `/teacher/schedule` | Placeholder | `RoutePlaceholder` — note: nav, calendar icon, and dashboard headers all link here |
| `/teacher/reports` | Placeholder | `RoutePlaceholder`; the real `TeacherReportsPanel.tsx` empty-state component exists but is **never imported** |
| `/teacher/payroll` | Placeholder | `RoutePlaceholder` |
| `/teacher/projects` | Placeholder | `RoutePlaceholder` |
| `/teacher/community` | Placeholder | `RoutePlaceholder` |
| `/teacher/settings` | Placeholder | `RoutePlaceholder` |
| `/teacher/signin` | Real auth call, flawed | POSTs `/api/auth/signin` (good) but ignores `redirectTo`, hardcodes `/teacher/dashboard`, sends ignored `userType`/`rememberMe` fields, promises "30 days" vs fixed 7-day cookie, stores `data.user` in `localStorage` (:77), dead "Google for Education"/"Microsoft Teams" buttons (:113-124) |
| `/teacher/forgot-password` | Placeholder | No form, no API |
| `/teacher` (bare) | **404** | No `app/teacher/page.tsx` |

To finish:

- [ ] P0 Guard `(workspace)/layout.tsx` with `requireDashboardRole(['TUTOR'], …)`; stop
  rendering the fixture identity (`teacherWorkspaceData.ts:342`) for every visitor.
- [ ] P0 Fix the failing identity test (fixture `Omar Abdelaleem` vs expected
  `Dr. Sarah Johnson`) — pick one demo instructor; also fix the stale fixture content
  (Jul–Aug 2026 dates in a Dec 2026 workspace; classes include Node.js/C++ and omit
  Web Bootcamp/Unity vs the D10 launch list).
- [ ] P0 Sign-in: honor `redirectTo` (and enforce TUTOR role server-side), delete the
  `localStorage` write, remove or implement the Google/Microsoft buttons, drop the
  ignored `userType`/`rememberMe` payload or implement them in the BFF.
  (Sign-out is the one correct flow of the four: `TeacherShell.tsx:79` POSTs logout —
  just also clear the `localStorage` item.)
- [ ] P1 Replace the 7 workspace placeholders. Fixture data for profile/feedback/reports/
  payouts/projects/settings already exists in `teacherWorkspaceData.ts` (:196-339) but is
  consumed by **no page** (orphaned — only its test reads it). Either wire those sections
  to pages or delete them. Unused `TeacherReportsPanel`/`TeacherEmptyState`: use or remove.
- [ ] P1 Dead controls: notification bell (`TeacherShell.tsx:113,188-198`, badge is a
  fixture `4`). **Feature components have zero interactive controls** — grep
  `onClick|<button` in `components/features/teacher/**` = 0. Class-detail submissions are
  read-only scores: no grade/approve/feedback/revision actions (D2 grading duty missing).
  Placeholder pages also nest `RoutePlaceholder`'s own full-screen `<main>` inside the
  shell `<main>` — invalid nesting to clean up when replacing them.
- [ ] P1 **Week 3 / live sessions entirely missing** (gate in `../docs/plan/week-3.md`):
  no `sessions` API/table, no scheduling form, no availability editor (only unused fixture
  strings like `Sunday 16:00-19:00`), no join link (Zoom/Meet), no enrolled-only access,
  no attendance capture, no end-session/recording upload, no double-booking / 15-min buffer,
  no 24h-cancellation action, no `Africa/Cairo` handling (all dates render `en-US` with no
  `timeZone`). Types lack session-type/join-URL/recording fields (`types/teacher.ts:66-74`).
- [ ] P1 **D3/D6 missing:** no assignment role (lead/co-instructor/assistant) on the class
  type; `getTeacherClassById` does no assignment check — every visitor "teaches" all 5
  fixture classes. No student-request matching UI.
- [ ] P2 Hardcoded Unsplash avatar/course images (`TeacherShell.tsx:65-66`,
  `TeacherOverview.tsx:21-25`, plus inline `style={{backgroundImage}}` instead of `next/image`).

---

## 5. Student dashboard — issues

Routes: `app/student/**` · UI: `components/student/**` · data: `lib/studentLearningData.ts`

**Real routes: 0.** Every workspace page is a 9–11-line wrapper rendering `StudentShell` +
`StudentSections` fixture content. No `layout.tsx`, no guards, no service usage.

| Route | Status | Evidence |
| --- | --- | --- |
| `/student/dashboard` | Mock | Hardcoded "Good morning, John!", fixture stats/courses |
| `/student/learning` | Mock | 3 fixture enrollments only |
| `/student/learning/[courseId]` | **Stub** | Unconditionally `redirect(…/lessons/stack-operations)` for *every* course — no existence/enrollment check |
| `/student/learning/[courseId]/lessons/[lessonId]` | Mock (fake player) | Hardcoded C++ curriculum regardless of course; `VideoMock` is CSS art — **no `<video>`/`<iframe>`**; invalid `lessonId` silently falls back to Ch.4, invalid `courseId` silently becomes "Data Structures in C++" — no 404 |
| `/student/calendar` | Mock + buggy | Hardcoded "May 2025", renders days 1–**35** (incl. nonexistent 32–35), no weekday offset |
| `/student/assignments` | Mock | Reuses May-2025 upcoming items; no submit/detail |
| `/student/projects` | Mock | Hardcoded projects/progress (80/55/25%) |
| `/student/progress` | Mock | Fixture % + invented stat grid |
| `/student/messages` | Mock | Static 3-message list; no thread open/compose/send |
| `/student/resources` | Mock | 3 static cards; no link/download |
| `/student/settings` | Mock | 4 uncontrolled checkboxes; no save, no profile fields |
| `/student/signin` | **Broken** | See below |
| `/student/forgot-password` | Placeholder | `RoutePlaceholder` only |
| `/student` (bare) | **404** | No `app/student/page.tsx` |

Broken sign-in (`app/student/signin/page.tsx`) — the worst auth flow of the four:

- [ ] P0 Posts browser→Strapi with axios to `` `${domain}api/auth/local` `` where
  `domain = 'http://localhost:1337/'` is hardcoded in `store/index.ts:2` (no env var) —
  broken in production. Never calls the working BFF `/api/auth/signin`.
- [ ] P0 Discards the JWT (`res.data.user` only, :41), sets **no app cookie** — so even a
  future guard/service would see an unauthenticated user.
- [ ] P0 `console.log(res/user/error)` (:40, :42, :48) leaks the full auth response to console.
- [ ] P0 Role check is client-side (`system_role === "Student" || "App Admin"` → pushes
  `/student/dashboard`, :43) with **no else** — anyone else gets a silent dead-end.
  Note it also lets an **App Admin into the student dashboard**.
- [ ] P0 Sign-out clears the wrong cookie (`auth-token`, `StudentShell.tsx:43`) and never
  calls `/api/auth/logout`; the real `jwt` cookie survives.
- [ ] P0 Add a student `layout.tsx` calling `requireDashboardRole(['STUDENT'], …)`.

Other student issues:

- [x] P1 Fake lesson page: all 3 fixture enrollments share `currentLessonId: 'stack-operations'`
  (`lib/studentLearningData.ts`), so JS/React cards open the C++ stack lesson. Tabs
  (Resources/Notes/Discussion) are buttons with no state — content is always the same static
  text. Player controls are bare icons with static `18:30 / 28:45`, 48%.
- [ ] P1 Dead controls: bell + profile/`ChevronDown` in both shells (hardcoded "John Doe" +
  Pexels avatar), "View calendar" button (`StudentSections.tsx:350`) links nowhere,
  settings checkboxes persist nothing, resource cards/message rows/calendar days are inert,
  GOOGLE / School ID sign-in buttons (:129-134) have no handler.
- [ ] P1 **Week 3 features absent:** no enrollment flow/list (beyond 3 fixture courses; stat
  says 6), no upcoming-live-sessions list, no Zoom/Meet join link, no free-slot booking
  (D4/D6), no enrolled-only join check, no attendance, no recording watch (D5 — group vs
  one-to-one visibility), no mark-complete mutation. Payments (D8: Vodafone Cash / InstaPay /
  bank + receipt) absent — correctly no Stripe, but the manual flow doesn't exist yet either.
- [ ] P1 Data bypasses the service boundary: pages import `lib/studentLearningData.ts` →
  `lib/studentLearning.ts` → `lib/courseCatalog.ts` (12-course mock catalog with invented
  students/ratings/USD prices) directly. Per AGENTS §8, fixtures belong behind
  `lib/dashboard/service.ts` (or its student equivalent), labeled, centralized.
- [ ] P2 Stale/hardcoded content: "May 2025" calendar/deadlines, "Good morning, John!",
  "John Doe" identity in `StudentShell.tsx` and `CourseVideoPage.tsx`.

---

## 6. UI-pattern violations — "things not using the UI pattern"

> The design system is **undecided (O5: daisyUI + tokens vs shadcn + tokens)** and the repo
> currently runs **both at once** — plus hand-rolled Tailwind in the student area and raw
> controls in the auth pages. Counts below are regex token occurrences over `*.ts(x)`
> (excluding `node_modules/.next`); word-counts for generic words (`input`, `table`, `card`)
> are upper bounds that also hit identifiers — file counts and sampled lines are the
> reliable signal. Route folders (`app/<dashboard>/**`) contain **0 shadcn imports** in
> every dashboard because they delegate to `components/features/*` etc. — the mixing is
> one level down, inside the feature components.

### 6.1 Both design systems installed, themed, and colliding

- [ ] P0 **Pick one system (O5) before adding more UI.** Today: `daisyui 5.7.4` (devDep,
  `package.json:78`) themed as default (`app/globals.css:6-43`) **and** the full shadcn
  preset — 27 `@radix-ui/*` deps + `cva/clsx/tailwind-merge/cmdk/vaul/sonner/...`
  (`package.json:13-39`), `components.json` (style default, `cssVariables: true`), 47 files
  in `components/ui/`.
- [ ] P0 **`--border` collision in `app/globals.css`:** defined 3× with incompatible
  semantics — daisyUI width token `--border: 1px` (:40) vs shadcn HSL channel triplets
  `--border: 0 0% 89.8%` (:77) / `0 0% 14.9%` (:104). `tailwind.config.ts:56` consumes it as
  a *color* (`hsl(var(--border))`); daisyUI consumes it as a *width*. Whichever wins the
  cascade, the other system's consumers get an invalid value. Latent breakage (computed
  winner unverified without built-CSS inspection) — fix as part of the O5 decision.
- [ ] P1 Dual primaries (`--color-primary: #059669` vs `--primary: 142 76% 36%`) make
  `bg-primary` resolution ambiguous under the Tailwind v4 `@config` bridge
  (`tailwind.config.ts` is a legacy v3-style config loaded via `@config` in v4).
  `* { @apply border-border }` (`globals.css:115-118`) applies border-color to every
  element and interacts unpredictably with daisyUI `card card-border` markup.
- [ ] P1 Dead theme machinery: `.dark` variables + `darkMode: ['class', '.dark']` exist but
  there is **no `ThemeProvider`, no `data-theme`, no dark toggle** anywhere (only the unused
  `sonner.tsx` imports `useTheme`). A pre-v4 `:root` block (`--foreground-rgb`, :45-57) is a
  third legacy layer. Daisy theme sets `prefersdark: false`.

### 6.2 shadcn (`components/ui/*`) — installed, mostly unused

- [ ] P1 **Only 14 of 47 components are used outside `components/ui/`** (36 import
  occurrences): `button`×15 files, `card`×5, `avatar`×2, `sheet`×2, `input`×2, `textarea`×2,
  and `dialog/table/pagination/badge/label/toast/select/alert-dialog`×1.
- [ ] P1 **33 unused:** accordion, alert, aspect-ratio, breadcrumb, calendar, carousel,
  chart, checkbox, collapsible, command, context-menu, drawer, dropdown-menu, form,
  hover-card, input-otp, menubar, navigation-menu, popover, progress, radio-group,
  resizable, scroll-area, separator, skeleton, slider, sonner, switch, tabs, toaster,
  toggle, toggle-group, tooltip. (Consequence: most of the 27 Radix deps are dead weight.)
- [ ] P1 `toaster` has 0 outside importers — toast UI is effectively never mounted via
  shadcn; the student sign-in instead uses `react-hot-toast`, and `sonner` is also
  installed. Three toast systems, none standardized.

### 6.3 Per-dashboard pattern scorecard

| Area (where UI lives) | shadcn | daisyUI | Raw HTML controls | Hardcoded colour |
| --- | --- | --- | --- | --- |
| **Admin** — `components/features/admin/**` (16 files) | 3 files / 6 imports (`button,input,select,table` in `UserManagementTable`, `sheet`, `avatar`) | **Dominant:** `card`×86, `btn`×37, `badge`×24, `select`×41, `input`×17, `table`×12, `drawer`×8, `timeline`×8, `bg-base-100/200/300`×243 | `<button>`×9, `<input>`×10, `<select>`×13, `<table class="table">`×3 | 12 hex (8 in `AdminActivityCharts.tsx` chart palette) + raw palette tone-maps (`bg-orange-50`, `bg-yellow-300`…) in `AdminOverview.tsx` |
| **Moderator** — `components/features/moderator/**` (4 files) | 2 files / 3 imports (`button, dialog, avatar`) — closest to shadcn | ~0 true positives (hits are ARIA `role="alert"`) | `<input>`×2 + `<button>`×1 (sign-in), `<select>`×1 + `<textarea>`×1 (`ReviewDecisionDialog.tsx`) — same file uses shadcn `<Button>` | 0 hex, 0 inline style; but **97 hardcoded palette utilities** (`bg-green-700`, slate/gray scales) instead of tokens |
| **Teacher** — `components/teacher/**` + `components/features/teacher/**` | **0 imports** | `btn*`×28, `badge*`×16, `card*`×9, `skeleton`×10, `progress`×4, `dropdown/menu/avatar`, table class×2 | `<button>`×7, `<input>`×3 (sign-in), native `<table>` markup ~30 lines, native `<progress>`×4, native `<details>` dropdown (`TeacherShell.tsx:213`) | 32 hex — 30 in `app/teacher/signin/page.tsx` |
| **Student** — `components/student/**` + `features/student/**` | **0 imports** | ~0 (only `text-error` ×2 in sign-in) — **neither system**: hand-rolled Tailwind throughout | `<button>`×14, Formik `<Field>`×3 | 29 hex / 16 lines (20 in student sign-in) + 74 lines of arbitrary `-[…]` values |

Worst mixing example: **`UserManagementTable.tsx`** imports shadcn `Button/Input/Select/Table`
*and* uses daisyUI `card/badge` classes *and* 4 native `<select className="select …">`
filters — all three patterns in one component. `AdminSettingsPanel.tsx` uses daisyUI
`alert/fieldset/toggle` on disabled raw controls. ~12 arbitrary-value tokens in admin
features (`grid-cols-[3.25rem_minmax(0,1fr)_auto_auto]`, `tracking-[0.14em]`, `min-w-[46rem]`…).

### 6.4 Hardcoded colors, arbitrary values, inline styles

- [ ] P1 **Hex is concentrated in the legacy sign-in pages** (each dashboard's sign-in
  duplicates the others' palette with slightly different hexes):
  - `app/teacher/signin/page.tsx` — 30 hex / 33 arbitrary (`bg-[#1d4ed8]`,
    `text-[#2b355a]`, gradient `from-[#1d4ed8] to-[#16a34a]`…)
  - `app/student/signin/page.tsx` — 20 hex / 23 arbitrary (`text-[#0a1d4d]`, `bg-[#1d4ed8]`,
    `shadow-[#1d4ed8]/20`…)
  - `app/signup/page.tsx` — 20 / 23 (not a dashboard, same pattern — fix together)
  - `components/student/CourseVideoPage.tsx` — hex gradients (`#059669`, `#021d1b`…);
    `StudentShell.tsx:52` / `StudentSections.tsx:476` `bg-[#fbfbf9]` / `#fff8ee`
  - `AdminActivityCharts.tsx` — 8 hex chart colors (plausibly legitimate *data* colours;
    `AdminReportsCharts.tsx` already does this correctly with `var(--color-*)` — align them)
- [ ] P1 **Arbitrary values instead of tokens/spacing scale:** student 74 lines
  (`w-[min(310px,86vw)]`, `shadow-[0_14px_32px_rgba(…)]` ×7, `bg-[conic-gradient(#059669_0_65%,…)]`),
  teacher ~31 (+32 hex), admin ~12. Dashboard *feature* components are otherwise token-based
  (`bg-base-100` ×243 in admin) — the abuse is concentrated in shells/sign-ins, which is good news.
- [ ] P2 **Inline styles:** 8 in `components/student/**` (5 are dynamic progress widths —
  legitimate; 2 are hardcoded Pexels `backgroundImage` avatars — replace with `next/image`),
  3 in teacher (all `backgroundImage` URLs instead of `next/image`, which the same files use
  elsewhere), 3 in admin features (2 chart `backgroundColor`, 1 dynamic bar width — justified).
- [ ] P2 Palette utilities instead of semantic tokens: moderator (97 occ, see §6.3),
  admin tone-maps, teacher sign-in slate/blue palette. Pick the surviving token system and
  sweep these with it.

### 6.5 Form & feedback stacks (fragmented)

| Stack | Where |
| --- | --- |
| Raw `useState` + `fetch` + raw `<input>/<button>` | admin, moderator, teacher sign-ins |
| Formik + Yup + axios + `react-hot-toast` | student sign-in (and `app/signup`) |
| shadcn `form` + `react-hook-form` + `zod` | installed (`components/ui/form.tsx` + deps) — **used by no dashboard** |

- [ ] P1 Standardize on ONE form stack when rebuilding sign-ins (the shadcn form stack is
  already paid for in deps). Same for toasts: `sonner` vs shadcn `toast` vs `react-hot-toast`.

### 6.6 Shells / shared patterns reinvented per dashboard

- [ ] P1 Each dashboard has its own shell sidebar/header/identity with different accents
  and hardcoded names: `DashboardShell`+`SidebarNav` (admin/moderator via features) vs
  `TeacherShell` (own nav, `<details>` dropdown) vs `StudentShell` (own sidebar) vs
  `CourseTopNav` (lesson page only, doesn't even use `StudentShell`).
- [ ] P2 `components/shared/**` already provides `DataTable`, `PageHeader`, `StatCard`,
  `OperationalState`, `EmptyState`, `ReasonDialog`, `RoutePlaceholder` (shadcn-based) — but
  adoption is patchy: admin courses/teachers/payroll use raw `<table class="table">`,
  moderator stat cards link nowhere, teacher feature components build private tables/cards
  with daisyUI classes. Converge on `components/shared` once O5 is decided.
- [ ] P2 `RoutePlaceholder` renders its own full-screen `<main>`; inside dashboard shells
  that nests `<main>` in `<main>` (teacher placeholder pages today).

### 6.7 What "using the UI pattern" means once O5 is decided

Checklist for every new/changed screen (apply during §7):

- [ ] Uses the chosen system's components (shadcn **or** daisyUI) — no raw
  `<button>/<input>/<select>/<textarea>/<table>` where a system component exists
- [ ] Colours/spacing/radius from tokens (`bg-base-*`, `--primary`, …) — no hex, no
  arbitrary `-[…]` colour values, no raw palette scales for brand surfaces
- [ ] No inline `style={{}}` except genuinely dynamic values (progress widths)
- [ ] One form stack, one toast system, shared `components/shared/*` states
  (loading/empty/error) instead of per-page reinvention
- [ ] Real session identity from the guard — no hardcoded `"Admin"` / `"Moderator"` /
  `"John Doe"` / fixture names in shells

---

## 7. Suggested order of work

1. **Decide O4 (backend) and O5 (design system)** — both block everything below; they are
   Omar's calls (`../AGENTS.md` §4). O1 (UI language/RTL) should land with O5.
2. **P0 auth sweep (all 4):** wire `requireDashboardRole` into the 4 layouts (student needs
   one), fix student sign-in to use `/api/auth/signin`, wire logout in admin/moderator/student
   shells, guard the moderator decision action, fix the `Object.hasOwn` role bug, add
   `.env.example`.
3. **P0 stop presenting mock as real:** label or remove fixture modes; route admin dashboard
   + student/teacher data behind the service layer; add fixture branches (or honest disabled
   states) to mutations; implement or remove `/api/platform-admin/*` + `/api/moderation/*`.
4. **P0/P1 per dashboard** — work §2–§5 checklists top-down. Moderator is closest to shadcn
   and smallest — a good pilot for the O5 pattern; teacher placeholders and student mock
   pages are the largest surface.
5. **Week-2 gate, then Week 3** (`../docs/plan/week-3.md`): course CRUD + instructor
   assignment must exist before live sessions/availability/recordings work is estimated.
6. **Cleanup:** delete 0-byte/dead files (§1), fix the 1 failing test (§1), replace
   source-string tests with behavior tests for auth/guards/mutations as they land.

## 8. Verification

- Static audit of `app/**`, `components/**`, `lib/**`, `types/**`, `app/api/auth/**`
  (2026-12-12); counts are regex occurrences — see §6 caveat.
- `node --test` → **69 pass, 1 fail** (teacher identity fixture, §1). No `npm test` script.
- Not run for this document: `npm run build`, `npx tsc --noEmit`, `npm run lint`
  (run them before claiming any fix below is done — see `../AGENTS.md` §8 DoD).
