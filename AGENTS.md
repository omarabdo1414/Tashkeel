# Tashkeel — Agent Context

> Place this file at the **project root** (same level as
> `tashkeel_frontend/` and `tashkeel_backend/`) as `AGENTS.md`.
> It is the standing context for any coding agent (opencode /
> terminal). Current plan lives in `docs/plan/` — see §9.
> Audits live in `docs/audits/`. Last updated: 2026-12-12.
> Owner: Omar.

## 1. What Tashkeel is / who it serves

A Next.js + TypeScript LMS for programming courses in Egypt.
Multi-course and multi-instructor from day one. The course core is
**pre-recorded sessions** that unlock sequentially as the student
finishes each lecture; **live sessions** also exist and access to
their recordings can be granted (D6). It serves Egyptian students
paying in EGP and instructors teaching in Cairo time. Not a
single-teacher platform. Do not re-litigate settled decisions (§3);
open decisions are listed in §4 with owner and deadline.

## 2. Repo map, commands, env vars, ports

Stack: Next.js 16 (App Router) + React 18 + TypeScript + Tailwind 4.
Backend target: Supabase (Auth + PostgreSQL + Storage) — see D8.
Deploy target: Vercel (live: https://tashkeel-ten.vercel.app/).

```
tashkeel_frontend/   Next.js app (app/, components/, lib/, store/…)
tashkeel_backend/    legacy Strapi 5 — being removed (D8), do not build on it
docs/plan/           build plans (current: recorded-first.md)
docs/audits/         audits & issue checklists (DASHBOARD-ISSUES.md,
                     site-audit-2026-12-12.md)
AGENTS.md            this file
```

Commands (run inside `tashkeel_frontend/`; there is **no test script**):

```bash
npm run dev     # next dev, http://localhost:3000
npm run build   # next build
npm run start   # next start
npm run lint    # eslint .
node --test     # runs the *.test.mjs files
```

Env vars: there is **no `.env.example` yet** — creating one (names
only, never values) is a Phase 0/1 task. Strapi auth was removed
2026-12-12 (BFF routes, `lib/session/*`, legacy env vars,
`bcryptjs`/`jsonwebtoken`); the code currently reads **no backend
env vars** — dashboard reads are fixture-only. Planned Supabase vars:
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and a
server-only service-role key. Secrets come from env vars only;
never commit a secret or a real key.

## 3. Settled decisions — do not change without Omar's explicit say-so

- **D1 Roles:** Admin (Omar), Moderator, Instructor, Student.
  Moderator manages courses/students, assigns instructors, reviews
  payments; cannot add admins or change Omar's permissions.
  Instructor sees only assigned courses, grades only own students.
- **D2 Multi-instructor:** many-to-many `course_instructors`
  (lead / co-instructor / assistant). An instructor can teach part
  of a course. Assignment is at course level (no `lesson_id`).
- **D3 Availability:** instructors set recurring weekly slots,
  Cairo time, no double-booking, 15-minute buffer. Exceptions
  allowed. Students see only free slots. Cancellation up to
  24 hours before a session. (Live phase — after recorded core.)
- **D4 Session types:** Group (included in course price, suggested
  max 20–30) and One-to-One (premium per-session price).
- **D5 Matching:** platform matching is the default (student request
  → admin/moderator confirms best-fit instructor). Instructor
  profiles are the alternative path.
- **D6 Content formats:** the course core is **pre-recorded
  sessions** (ready-made content) that **unlock sequentially** —
  each recorded session opens after the student finishes the
  previous lecture. **Live sessions** also exist, and access to
  live-session recordings can be granted to students as well.
  Decided by Omar 2026-12-12. External meeting link for live
  (see O2); integrated live (Daily/LiveKit) is phase 2 — do not
  build it now. Build implication: video player + completion
  tracking + sequential-unlock logic are core platform features.
- **D7 Payments (Egypt):** manual first — Vodafone Cash / InstaPay /
  bank transfer + receipt upload + approval. Stripe is not
  available to businesses registered in Egypt; do not add Stripe.
- **D8 Backend: Supabase only** (Auth + PostgreSQL + Storage) +
  Next.js on Vercel. **Strapi is being removed** — Omar built
  login/signup on Strapi locally; replace with Supabase Auth first,
  then delete Strapi (`tashkeel_backend/`, BFF auth routes, legacy
  env vars). Do not build new work on Strapi. Custom JWT/bcrypt
  auth is legacy, to be replaced by Supabase Auth.
- **D9 Courses Omar teaches himself** (confirmed by Omar
  2026-12-12; these get priority to ship on the platform):
  JavaScript for Beginners, HTML & CSS, React Basics,
  Git & GitHub (standalone short course), Next.js Frontend,
  Python Programming, C++ Fundamentals, Unity Game Development.
  Not his: Node.js Backend (still studying it — EraaSoft diploma),
  DevOps, .NET, Laravel, Data Analytics (other instructors or
  later). Web Development Bootcamp is not in his teach list —
  HTML & CSS and JavaScript are listed separately; confirm with
  Omar before removing it from the catalog.
- **D10 Weeks run Saturday–Friday.** Plans, deadlines, and
  schedules follow that week shape.

## 4. Open decisions (owner + deadline)

- **O1 Prices** — owner: Omar — deadline: **2026-12-29**.
  Course price and One-to-One price are two independent prices,
  both TBD. Until set, they stay NULL (see §5). Pricing must cover
  the recorded course core (D6) plus live/One-to-One value.
- **O2 Live platform: Zoom vs Google Meet** — owner: Omar —
  deadline: before the first real live session (Zoom preferred).
  Parked until the recorded core ships.
- **O3 Entry model** — largely resolved by D6: self-paced recorded
  sessions with sequential unlock on completion. Cohort scheduling
  is not the model unless Omar says otherwise.
- **O4 Real instructor names/accounts** — owner: Omar. Real
  accounts are created in Supabase Auth first, then promoted by
  SQL. Never invent instructor names or assignments. (Omar's own
  8 courses in D9 do not wait on this.)
- **O5 Design system: daisyUI vs shadcn** — owner: Omar —
  deadline: before Phase 2 UI work. Both are installed and
  colliding (`--border` defined with incompatible semantics in
  `app/globals.css`). Recommendation on record: shadcn + tokens,
  migrate dashboard by dashboard, delete the loser. Do not add UI
  in the losing system once decided; until decided, match the
  dashboard you are touching and add no new pattern.
- **O6 Video hosting** — owner: Omar — deadline: before building
  the lesson player (Phase 2). YouTube unlisted (fast, free, weak
  protection) vs paid protected hosting (e.g. Bunny Stream).
  Do not hardcode a provider into the schema; store a provider +
  video id per recorded session.
- **O7 UI language / RTL** — owner: Omar. Site is currently
  English-only for an Egyptian audience. Decide with O5.

## 5. Data invariants — never break these

- `price_egp` is **nullable**; a course without a price stays
  **Draft** and cannot publish. Same for the One-to-One price.
  **Never invent a price, a student count, a rating, revenue, or
  a testimonial** — numbers in the catalog and dashboards today
  are mock and must be labeled or removed, never presented as real.
- **Sequential unlock:** a recorded session is watchable only when
  every previous lecture in the course is marked complete for that
  student (or access was explicitly granted). Enforce server-side,
  not just in UI.
- **Recording privacy:** Group recording → all enrolled students.
  One-to-One recording → that student only.
- **Join access:** enrolled students only, at session time.
- **Money/time:** prices in EGP; all session times in Cairo time
  (`Africa/Cairo`). Store timestamps in UTC, display in Cairo.
- **RLS cannot restrict columns:** an instructor-edit Server Action
  must update title/description only — never price or status.
- **Seed accounts** are created in Supabase Auth first, then
  promoted by SQL. Never insert seed users directly into
  `public.users` (they could never log in).
- A signed-in user must always be able to read their own
  `public.users` row, or route-protection middleware will bounce
  logged-in users to login.

## 6. Current status — Implemented / Mock / Missing

Snapshot 2026-12-16: MVP dashboard/catalog implementation is in the
working tree; see the latest note in `docs/audit/DASHBOARD-ISSUES.md`.
Omar's local copy may be ahead of GitHub — **verify against the
working tree before assuming**; if reality differs, update this
table and the audits.

| Area | Status | Notes |
|---|---|---|
| Marketing pages, course catalog, Tracks | Supabase-backed, honest availability | Catalog/detail/track pages and landing Tracks section read real data; track cards and detail pages show saved or slug-mapped cover artwork; demo page now includes a recorded-first overview, learning outcomes, vision line, and course/track links; absent prices/weeks remain unset |
| Student icon system | Pilot | Student navigation and the enrolled player use the [icon and asset guide](docs/design/icon-assets.md). The [pilot audit](docs/audit/student-icon-pilot.md) tracks signed-in measurements. |
| Dashboard shells (4) | Shared responsive shell | Desktop sidebar collapses from 16rem to a 4rem icon rail and keeps its width during client navigation. Role links, the sticky title and identity header, and the mobile drawer share the same shell. |
| Loading states | Layout-specific skeletons | Landing Courses and Tracks stream independently. Catalog pages, details, and all four dashboard overviews show skeletons that match their content. |
| Route guards | Supabase-backed | Server-side role guards; admin can enter all four dashboards, non-admin roles remain restricted |
| Sign-out | Supabase service boundary | Dashboard shells use the shared sign-out boundary |
| Dashboard data | Supabase-backed reads | `lib/dashboard/service.ts` reads dashboard totals and role-scoped records |
| Supabase SQL additions | Awaiting manual install | Run `docs/plan/mvp-dashboards-tracks.sql` in Supabase SQL Editor for lesson metadata and instructor learner summaries |
| Instructor lesson details | Recorded pilot implemented | Assigned instructors can edit lesson details and positions, upload or replace a private MP4, and set preview access in Manage Lessons. |
| Instructor student progress | Assignment-scoped UI implemented | Student cards and `/teacher/students/[studentId]` show course-by-course progress and completed lessons through the existing instructor summary RPC and user-context reads; live signed-in walkthrough remains pending. |
| Public pages | Supabase-backed | Catalog shows real records and honest coming-soon states. On phones, the public navbar shows the logo and a menu icon that opens navigation, language, and account actions. Tablets keep the tabs visible and open account actions from the account icon. |
| Public Navbar | Session-aware | Account links use the Supabase session and the viewer's localized role dashboard. |
| Auth | Supabase Auth | Strapi frontend auth was removed; password-reset flow remains unavailable |
| Recorded sessions, player, unlock, completion | Two-lesson pilot implemented | Public preview, private playback, resume position, completion, replay, and sequential unlock. See `docs/plan/recorded-lesson-pilot.md` for test setup and manual enrollment. |
| Course CRUD / instructor assignment | Missing | Course create/edit remains unavailable: current course RLS is staff-write only; no instructor mutation service is implemented |
| Enrollment + manual payment | Missing | Phase 3 |
| Live sessions, scheduling, recordings | Missing | Parked until recorded core ships |
| Design system | shadcn decided 2026-12-12 (O5) | Tokens in `app/globals.css` (single source); daisyUI plugin removed 2026-12-13 — legacy untouched files may still reference daisy classes (unstyled, behind guards) |
| Tests | Passing | Latest `node --test`: 46 pass, 0 fail. Dashboard source assertions now match the current shared and localized components. |

## 7. Known traps

- **The Student icon pilot needs an enrolled test account for browser checks.**
  Route transfers, SVG counts, and signed-in checks require a test session.

- **Instructor student detail depends on the existing summary RPC and progress RLS.**
  The route is guarded and filters through assigned-course rows before reading
  completed lessons. Verify it with a real instructor account and installed MVP
  SQL before relying on the detail screen in production.

- **Dashboard source assertions were updated after the 2026-12-20 UI refinement.**
  Signed-in dashboard browser flows still need manual verification.

- **Dashboard role checks are now backed by Supabase Auth.** Admin
  can inspect all four dashboards; other accounts should remain
  limited to their server-checked role.
- **Frontend Strapi code is gone; the backend folder is not.**
  `tashkeel_backend/` (separate git repo) was deliberately left
  untouched and is deleted only once the frontend migration is
  fully verified. Dashboard reads use the Supabase service; avoid
  wiring archived fixture modules into active routes.
- **Lesson totals and teacher learner rows need the SQL additions**
  in `docs/plan/mvp-dashboards-tracks.sql`. Run them manually in
  Supabase SQL Editor before relying on those sections.
- **The recorded pilot requires its own SQL and server-side Storage key.**
  Install `docs/plan/recorded-lesson-pilot.sql` after the base and MVP SQL in
  a test project. Instructor uploads are scoped to assigned courses. Private
  playback requests pass through server authorization.
- **Course cover uploads are unavailable:** the app has no course image
  Storage bucket/policy or upload flow. Instructor lesson actions check
  the current user's course assignment and require the `lessons_write`
  policy; live writes still need verification. Do not infer that course
  create/edit is enabled.
- **Password reset remains unavailable.** Settings pages explain
  this rather than linking to the reset stub.
- **Two form libraries** (react-hook-form + formik), **three toast
  systems** (shadcn toast, sonner, react-hot-toast). Standardize on
  one each during Phase 1/2 (recommendation: react-hook-form + zod,
  sonner); do not add more.
- **Next 16 + React 18** pairing is unusual — if you hit
  peer/hydration weirdness, check versions before debugging your
  own code.
- **`.bolt/` and `.superpowers/`** are tooling directories, not
  app code. `app/demo/` is a demo route, not production.
- **Tests that lock in broken state** (guards unused, fixture
  identity mismatch) must be fixed with the code they cover, not
  left asserting the bug.

## 8. Working rules + Definition of Done

Rules for every agent working in this repo:

1. Read the existing code before writing new code; match existing
   patterns, naming, and file layout.
2. **No fake data presented as real.** If a number, name, price,
   rating, or testimonial is not from the database or Omar, it is
   labeled as preview or it does not ship.
3. **Every dashboard route is guarded.** New dashboard pages go
   under a layout that checks session + role server-side. A page
   that renders logged out is a bug, not a feature.
4. **One pattern per concern:** one design system (O5), one form
   stack, one toast system, shared `components/shared/*` states
   (loading/empty/error) instead of per-page reinvention. No raw
   `<button>/<input>/<select>` where a system component exists;
   colours from tokens, no hardcoded hex in new code.
5. **No dead controls.** A button/link either works, is visibly
   disabled with a reason, or does not render. No `href="#"`.
6. Small, verifiable steps. After each change, say what changed
   and exactly how Omar can check it (route to open, row to look
   for, command to run).
7. If a decision is missing or ambiguous, ask Omar — do not guess
   product details, prices, schedules, or instructor assignments.
8. Never commit secrets. Never invent prices, names, or metrics.
9. Update §6 (status) and §7 (traps) when your work changes
   reality; keep this file and the audits true. Check off items
   in `docs/audits/DASHBOARD-ISSUES.md` as they are fixed.

**Definition of Done for any task:**
1. Code builds: `npm run build` passes; `npm run lint` clean on
   touched files.
2. Relevant tests pass: `node --test` (add a `*.test.mjs` when
   the logic is testable; prefer behavior tests over
   source-string assertions).
3. The change is verified end-to-end by hand (route/flow named in
   your summary), including the logged-out case for dashboard
   work — not just "should work".
4. No invariant in §5 is broken; no settled decision in §3 is
   changed without Omar's explicit say-so.
5. Summary states: what changed, how to verify, what remains.

## 9. Current priority — recorded first, then ads

Decided by Omar 2026-12-12: **recorded lessons first.** The old
5-week plan is no longer the driver; `docs/plan/week-3.md` (live
sessions) is parked until the recorded core ships.

Current plan: [`docs/plan/recorded-first.md`](docs/plan/recorded-first.md)
— Phase 0 stop the bleeding (guards, sign-out, honest public
pages) → Phase 1 Supabase foundation + Strapi removal → Phase 2
recorded course core (CRUD, player, sequential unlock, completion)
→ Phase 3 enrollment + manual payment → Phase 4 Omar's first
courses live + prices → Phase 5 ads/marketing. Live sessions
after that.
