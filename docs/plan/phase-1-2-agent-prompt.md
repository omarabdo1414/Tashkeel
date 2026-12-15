# Tashkeel — Phase 1+2 Agent Prompt (Supabase Auth + Recorded Core)

Prepared 2026-12-15 after the live re-audit confirmed the student
redirect loop is fixed. Paste the prompt below to the coding agent
as-is. Placement: `docs/plan/phase-1-2-agent-prompt.md` in the
project (next to `recorded-first.md` and `schema.md`).

Before pasting, Omar does two things himself:
1. Merge the cleanup branch if it is not merged yet (the live site
   already passed the logged-out audit on 2026-12-15).
2. Confirm `tashkeel_frontend/.env.local` contains
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (publishable key) and that `.env.local` is gitignored. Never
   paste key values into chat, code, or commits.

---

## Paste-ready prompt

You are the lead agent for Tashkeel. Read first, in this order:
`AGENTS.md`, `docs/plan/recorded-first.md`, `docs/plan/schema.md`,
`docs/plan/dashboard-spec.md`, `docs/design/shadcn-design-system.md`.
Verify the working tree against them before assuming anything;
Omar's local copy may be ahead of GitHub.

Context you must trust (verified on the live site, logged out,
2026-12-15): the cleanup is deployed and working — landing page
design/background/animations preserved, no fake stats or
testimonials, the 8 courses show Omar's approved EGP prices,
`/courses` search + category filter + empty state work, student
sign-in/sign-up/forgot-password load with real forms (no redirect
loop), and all four dashboards redirect to sign-in when logged out.
Do not redo or regress any of that.

Your job is Phase 1 (Supabase foundation) then Phase 2 (recorded
course core) from `recorded-first.md`, in the chunks below, in
order. Finish and verify one chunk before starting the next, and
report after each chunk: what changed, how Omar can check it
(exact route/flow/row), and what remains. Split work across
sub-agents only on non-overlapping areas, and verify their results
yourself — never trust a sub-agent report without checking.

### Hard limits (override any autonomy rule)

- Never invent prices, student counts, ratings, revenue,
  testimonials, instructor names, or course content. The only real
  prices are Omar's approved set: Git & GitHub 249, HTML & CSS 599,
  JavaScript for Beginners 799, React Basics 799, Next.js Frontend
  899, Python Programming 799, C++ Fundamentals 799, Unity Game
  Development 1,199 EGP. One-to-One price is still TBD — leave it
  NULL.
- Never change a settled decision in `AGENTS.md` §3, and never
  break a data invariant in §5 (nullable price = cannot publish;
  sequential unlock enforced server-side; admin can edit prices and
  add/remove/reorder sessions from the dashboard with no code
  change; price changes apply to new enrollments only).
- Preserve the visible design: landing background image and
  animations stay; student/teacher auth pages and dashboards keep
  their current look — you are wiring real data underneath, not
  redesigning. shadcn + CSS-variable tokens only; no new daisyUI,
  no hardcoded hex in new/touched code.
- No test files in this phase (Omar's rule — tests come later,
  separately). Verify with `npm run build`, `npm run lint` on
  touched files, and manually checking the routes named per chunk.
- Never commit secrets. `.env.example` lists names only. The
  Supabase secret/service-role key never goes in frontend code,
  Git, chat, or screenshots; if a chunk truly needs it server-side,
  stop and ask Omar instead of inventing a workaround.
- If Omar does not approve a decision within one minute, make the
  best decision for the system, log it in your report, and keep
  going — except anything covered by the hard limits above or the
  open decisions below, which you must not decide for him.

### Open decisions — do not decide these

- Video hosting (YouTube unlisted vs paid protected hosting) is
  Omar's call. Build the player against `video_provider` +
  `video_id` per lesson so either works; do not hardcode one
  provider into the schema. If you need a working embed to verify
  Chunk C, use a clearly-labeled test lesson Omar can delete.
- UI language/RTL is undecided: keep the current English UI, do
  not start an RTL sweep.
- Live sessions, Zoom vs Meet, and One-to-One pricing are parked
  until the recorded core ships. Do not build them.

### Chunk A — Supabase schema + Auth (Phase 1)

1. Install `@supabase/supabase-js` + `@supabase/ssr`. Env vars in
   `.env.example` (names only) and read from `.env.local`.
2. Write SQL migrations implementing `docs/plan/schema.md` exactly:
   `users`, `courses`, `course_instructors`, `lessons`,
   `enrollments`, `progress`, `payments`, RLS enabled on every
   table with the outline in the schema spec. Omar has a ready
   script at `docs/plan/supabase-schema.sql` and may have already
   run it in the Supabase SQL Editor — check what exists first
   (tables, policies, seeded courses) and reconcile; do not
   recreate or duplicate what is already there. Keep the script in
   the repo as the migration source of truth. Do not invent
   tables/columns beyond it without Omar's say-so. A signed-in user
   must always be able to read their own `users` row. Keep the
   script's SECURITY DEFINER RLS helpers (`is_assigned_instructor`,
   `has_active_enrollment`, `previous_lessons_completed`, …) as
   they are — do not "simplify" policies into direct cross-table
   queries, that reintroduces Postgres RLS infinite recursion
   (lessons → progress → lessons).
3. Seed Omar's 8 courses as `coming_soon` with his approved EGP
   prices above (content is not ready to sell yet, so nothing is
   `published` and nothing is enrollable yet). One-to-One price
   stays NULL.
4. Supabase Auth underneath the existing auth pages (keep their
   look): student sign-up creates a `student` profile row; sign-in
   redirects by role to the right dashboard; sign-out really ends
   the Supabase session; forgot-password sends a real reset email
   and the reset link lands on a working set-new-password page.
   Admin/moderator/instructor accounts are never self-signup —
   they are created in Supabase Auth first, then promoted by SQL.
   Give Omar the exact SQL to promote his own account to `admin`,
   with a placeholder for his email, and tell him where to run it.
5. Route protection on the Supabase session (middleware + layout
   guards), role checks server-side. The student sign-in page
   itself must stay reachable logged out — re-check every
   `/student/*` route for redirect loops before reporting.
6. Remove whatever Strapi/legacy auth remains (BFF auth routes,
   legacy env vars, dead dashboard endpoints, 0-byte stubs) only
   after Supabase Auth works end-to-end. If Strapi is already fully
   gone, say so with evidence instead of deleting blindly.

Exit check A: Omar signs in as Admin via Supabase; a fresh test
student signs up, signs in/out, and resets their password; logged
out, all four dashboards redirect to sign-in and every auth page
loads directly; no Strapi code or env var remains; build + lint
green. Report and wait for Omar's go-ahead before Chunk B.

### Chunk B — Admin course/session management + real catalog

1. Admin CRUD on real data: create/edit course (title, description,
   cover, status, `price_egp`), lessons CRUD with add/remove/
   reorder (position), instructor assignment via
   `course_instructors` (lead/co-instructor/assistant, course level
   only). Publish gate enforced: no price → cannot publish.
   Instructor edits, if exposed, update title/description only —
   never price or status.
2. Public catalog reads real courses from Supabase: `published` and
   `coming_soon` visible with honest status, EGP prices only as
   set, no invented counts/ratings. Search + category filter keep
   working on the real data, including the empty state.
3. Tracks (Omar's, added 2026-12-15): `tracks` + `track_courses`
   (ordered bundle of courses) with admin CRUD like courses.
   Seeded coming_soon: Web Development (Starter) = HTML & CSS,
   JavaScript, Git & GitHub; Web Development (Advanced) = React
   Basics, Next.js Frontend; Python for Beginners = Python;
   Game Development (Godot, Unity) = Unity for now;
   Computer Science Basics = C++ Fundamentals, Data Structures
   and Algorithms (new course, Omar teaches it, price NULL until
   he sets it); Mobile Development = empty coming_soon until a
   course exists. Bundle prices are Omar's call — leave NULL,
   a track without a price cannot be sold. Public tracks page
   lists tracks with their courses in order and honest status.
4. Moderator minimum on real data: course review queue with the
   publish gate. Teacher minimum: assigned courses + their lessons
   (read) with real identity. Any nav page that is not real yet
   leaves the nav instead of showing a placeholder.

Exit check B: Omar changes a course price and reorders/adds a
session from the admin dashboard, and the public catalog reflects
it with no code change or redeploy; a course with no price cannot
be published. Report before Chunk C.

### Chunk C — Student learning + sequential unlock (Phase 2 core)

1. Student dashboard on real data: enrolled courses, per-course
   progress % from real `progress` rows, course page listing
   lessons with locked/unlocked state.
2. Lesson player using `video_provider` + `video_id`. Completion
   means the video was actually watched to the end: when the
   player fires its ended event (or reaches ≥95% watched), write
   the `progress` row automatically and advance the student to
   the next lesson. A manual mark-complete button may exist, but
   the student must not be able to open the next lesson before
   finishing the current recorded lesson. Enforce the unlock rule
   server-side (RLS/Server Action), never UI-only: a direct URL
   to a locked lesson is refused, progress cannot be inserted
   for a locked lesson, and a non-enrolled student cannot read
   lesson video ids. (Live-session rule for later, do not build
   now: a live session recording is watchable only by students
   who attended it live.)
3. Preview lessons (`is_preview`) are watchable without enrollment;
   everything else needs an `active` enrollment. Free courses
   (`price_egp = 0`, published) enroll instantly: the enrollment is
   created `active` with no payment row — the SQL script's
   `enrollments_insert_own` policy already allows exactly that and
   nothing more (paid = `pending_payment` only, draft/coming_soon
   not enrollable); verify it instead of working around RLS with a
   service-role key. Marking a lesson complete must also fail
   server-side when an earlier lesson is incomplete (the script's
   `progress_write_own` policy enforces this) — test the skip
   attempt, not just the happy path. Paid courses stay
   `pending_payment` until Phase 3 approval. For verification,
   Omar enrolls a test student manually (give him the exact SQL or
   admin action) — the payment flow is Phase 3, do not build it yet.

Exit check C (the Phase 2 exit check): Omar creates a course with
3 recorded lessons, enrolls a test student manually, the student
watches lesson 1, marks it complete, lesson 2 unlocks, lesson 3
stays locked, and a direct URL to lesson 3 is refused server-side.

### Chunk D — All four dashboards complete and honest

Omar's requirement: every dashboard (Admin, Moderator, Teacher,
Student) finished — everything shown is real and everything
clickable works. Audit each dashboard route by route against
`docs/plan/dashboard-spec.md` and `docs/audits/DASHBOARD-ISSUES.md`
and produce a table: route → data source (real table / empty
state / removed) → actions verified. Rules:

- No fixture/mock data presented as real anywhere: no invented
  students, revenue, payroll, ratings, or counts. A page with no
  real data yet shows an honest empty state ("No students yet")
  with real zeros computed from the tables, or leaves the nav.
- Every nav item leads to a working page; no placeholder pages,
  no component-name stubs, no dead buttons. Anything not built
  yet (live sessions, grading, notifications, payroll) is removed
  from nav until its phase — do not fake it.
- Admin: overview counts from real tables; courses + lessons CRUD
  (Chunk B); users list with role management (admin only);
  enrollments list; payments review queue (approve flips
  enrollment to active — wiring only, full payment flow is
  Phase 3); settings that actually save.
- Moderator: course review queue with publish gate; students
  list; payments review; cannot add admins or change Omar's
  permissions (enforced server-side, not just hidden UI).
- Teacher: only assigned courses; lessons of own courses
  (view/add/edit title+description, never price/status); own
  students with real progress; real identity in the shell.
- Student: enrolled courses, progress %, lesson list with
  locked/unlocked, player + mark-complete (Chunk C); profile
  page that saves; no stale demo content (no "John Doe", no
  2025 calendar).
- Omar inspects every dashboard using his single admin Auth account;
  do not create separate admin/moderator/instructor/student accounts
  for him. Admin may enter all four dashboards, but this exception
  is server-side and applies only to the `admin` role. Every other
  role remains restricted to its own dashboard.
- For the admin's teacher-dashboard inspection, seed his admin user
  as `lead` instructor on his 9 courses. For student-dashboard
  inspection, seed one `active` enrollment for that same admin user.
  The teacher/student dashboard views must scope to those assignment
  and enrollment rows respectively, and surface them even when a
  course is `coming_soon`. This is an admin inspection exception
  only: do not change public catalog visibility or what real
  instructors and students can see.
- Sign-out works from every dashboard and really ends the
  session. Wrong-role access is refused server-side, not just
  hidden.

Exit check D: Omar signs in once with his admin email, visits all
four dashboards, and clicks through every nav item. The teacher
dashboard shows his 9 explicitly assigned courses and the student
dashboard shows his explicitly active enrollment, including
`coming_soon` courses. Each page otherwise loads real data or an
honest empty state, each button does what it says, and the
route-by-route table matches what he sees. Separately verify that
a non-admin role is refused from the other dashboards server-side.

### Small cleanups to fold in (from the 2026-12-15 audit)

- Fix the missing-space typos on both forgot-password pages
  ("studentaccount's" / "teacheraccount's").
- Student sign-in/sign-up still show disabled "Continue with
  Google" / "Continue with School ID" buttons — remove them until
  they work; no dead controls.
- Admin/moderator sign-in pages are plain compared with
  student/teacher and have no forgot-password link — bring them in
  line using the existing design tokens, without redesigning the
  student/teacher pages.

### Final report

When all chunks pass: update `AGENTS.md` §6/§7 so the status table
matches reality, check off the Phase 1/2 items in
`docs/plan/recorded-first.md`, and summarize what changed, the
exact routes/flows Omar should click to verify, every decision you
made under the one-minute rule, and what remains (Phase 3:
enrollment + manual payment).
