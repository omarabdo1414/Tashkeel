# Tashkeel — MVP Dashboards + Tracks Prompt

Prepared 2026-12-15 from Omar's own screenshots of the current
localhost dashboards. Paste the prompt below to the coding agent.
Placement: `docs/plan/mvp-dashboards-tracks-prompt.md`.

---

## Paste-ready prompt

You are the lead agent for Tashkeel. Read `AGENTS.md`,
`docs/plan/recorded-first.md`, `docs/plan/schema.md`,
`docs/plan/dashboard-spec.md`, and
`docs/plan/phase-1-2-agent-prompt.md` first. This prompt
supersedes the dashboard scope in earlier prompts where they
conflict. Omar inspected all four dashboards himself on
2026-12-15 and found mock data and UI problems everywhere. Your
job: cut every dashboard to the MVP, wire everything that remains
to real Supabase data, fix the UI, and put Tracks on the landing
page. Verify your own work in the browser as Omar's admin account
(one email enters all four dashboards) before reporting.

### Evidence Omar captured (fix every item, then grep the codebase
### for the rest of its kind)

- Student dashboard still shows "John Doe" with a stock photo,
  Enrolled 6 / Completed 2 / Learning Hours 84 / Day Streak 15,
  "Unity Game Development — Pointers and Memory, 65%", and
  Upcoming items dated May 2025 (Algorithms Quiz, OOP Assignment,
  Project Milestone). None of this is real.
- Student Assignments / Projects / Resources pages are labeled
  "Preview data" and filled with invented items (Portfolio
  Website, Data Structures Visualizer, C++ Reference Notes...).
- Teacher dashboard shows invented classes with invented student
  counts and progress (JavaScript 25 students 75%, React 18/60%,
  "Node.js for Backend Development" 20/80% — Omar does not teach
  Node.js), an invented Today's Schedule, and Recent Messages.
- Teacher Community page is a placeholder stub showing its route
  and component name (TeacherCommunityPage).
- Moderator dashboard shows invented stats (Review queue 1,
  Tutor verifications 1, Content reports 2, Reported users 1,
  Escalations 1, Weekly completions 5, Average review time 18h)
  while its own text says 0 courses are in review.
- Moderator Course review queue lists a fake course "Arabic
  Grammar Foundations" by "Tutor Example", submitted Jul 20, 2026.
- Admin dashboard shows invented totals (1,248 users, +120 this
  month, role distribution 72/20/5/3), Top Teachers "John Doe
  4.8, Sarah Johnson 4.7", Recent Activities with invented
  people, and overlapping/broken layout at the top (search,
  avatar and stat cards colliding).
- Public /courses still shows 8 courses (the 9th, Data
  Structures and Algorithms, is missing) and no Tracks anywhere.

### Hard limits

- Zero mock/fixture/preview data anywhere a user can see: no
  invented people, counts, percentages, dates, ratings, revenue,
  schedules, or courses. Every number on every dashboard is
  computed from Supabase tables or the card is removed. Empty
  states are honest ("No students yet") with real zeros.
- Never invent prices. Omar's approved course prices stand; DSA
  and track bundle prices stay NULL until Omar sets them.
- Preserve the landing page design/background/animations and the
  auth pages' look. shadcn + CSS-variable tokens only.
- No test files. Verify with build + lint + clicking through
  every remaining nav item as Omar's admin account.
- No secrets in code/Git/chat. Schema changes ship as SQL Omar
  runs himself in the Supabase SQL Editor; give him the exact
  script and tell him where to run it.

### 1. Cut every sidebar to the MVP (remove, do not hide)

Remove these from nav AND delete/park their routes so no stub or
placeholder page remains reachable. They return in later phases,
not now:

- Student: REMOVE Assignments, Calendar, Messages, Projects,
  Resources. KEEP: Dashboard, My Learning, Progress, Settings,
  Logout. (Progress may merge into My Learning if it has no real
  distinct data yet — one honest page beats two thin ones.)
- Teacher: REMOVE Schedule, Reports, Community, Messages.
  KEEP: Dashboard, My Courses (rename Classes → My Courses),
  Students (own students with real progress), Settings, Logout.
- Moderator: KEEP only Dashboard, Course review, Students,
  Payments. Remove everything else (reports/escalations/
  verifications are not MVP features).
- Admin: KEEP Dashboard, Courses, Tracks, Lessons (inside course
  editing), Users, Enrollments, Payments, Settings. Remove
  charts/widgets that have no real data behind them (role
  distribution donut, revenue chart, top teachers, recent
  activities) until the data exists.

### 2. Wire what remains to real data

- Identity everywhere is the signed-in user (Omar / oabdo6063),
  never John Doe or a stock avatar. Notification bell shows real
  count or is removed.
- Student Dashboard: real enrolled courses, real progress % from
  `progress`, Continue Learning = the actual next unlocked
  lesson, or an honest empty state with a link to /courses.
- Teacher Dashboard: only courses assigned via
  `course_instructors` (Omar is lead on his 9), real enrolled
  student counts per course (0 is fine and honest), lesson
  counts. No schedule, no messages, no invented progress bars.
- Moderator Dashboard: real counts only — courses awaiting
  review (draft/coming_soon per the publish gate), pending
  payments, total students. Course review queue lists real
  courses from the table or is empty.
- Admin Dashboard: real totals from tables (users by role,
  courses by status, tracks, enrollments, pending payments).
  Fix the overlapping header/stat layout.
- Every remaining button works; every remaining page loads real
  data or an honest empty state. Sign-out works everywhere.
  Admin email enters all four dashboards; other roles stay
  locked to their own, enforced server-side.

### 3. Tracks on the landing page + detail pages

- Landing page gets a Tracks section (same design language,
  background/animations untouched): one card per track showing
  title, the courses inside it in order, number of courses,
  total sessions (real lesson count across its courses), and
  estimated duration in weeks. Duration/sessions must come from
  real data: add `estimated_weeks` to `tracks` and `courses`
  (SQL for Omar to run; NULL shows nothing, never an invented
  number) and count sessions from `lessons`. Until Omar fills
  lessons/weeks, cards show course list + honest status
  (Coming soon) only.
- `/tracks` page listing all 6 tracks; `/tracks/[slug]` detail
  page: description, ordered course list with each course's
  sessions count and weeks, total weeks/sessions for the track,
  bundle price if Omar set one (NULL = no price shown, not
  sellable), status.
- Course detail page (`/courses/[slug]`): description, sessions
  list with preview lessons marked free, total sessions, weeks,
  price, and which track(s) it belongs to.
- Public catalog reads all 9 courses from Supabase (DSA included,
  coming_soon, no price until Omar sets it). Search/filter keep
  working. "Start Now" on a coming_soon course must not pretend
  enrollment is open — label it honestly (Coming soon / Notify
  me state or disabled with clear text).

### 4. UI quality pass

- Fix all overlapping/colliding elements (admin header), clipped
  text, inconsistent card heights, and sidebar scrollbars
  covering items. One consistent shell per dashboard: same
  sidebar width, header, spacing, typography, and tokens.
- Check every remaining page at desktop and mobile widths; no
  horizontal scroll, no cut-off buttons, sign-out always visible.
- Grammar/typos: "0 course are currently in review" class of
  errors fixed everywhere; no component names, route names, or
  "Preview data" labels visible to users.

### Exit check (Omar verifies himself)

Omar signs in once with his admin email and clicks every
remaining nav item in all four dashboards: no John Doe, no
invented numbers, no May 2025 dates, no placeholder pages, no
Messages/Community/Assignments anywhere. Landing page shows the
6 tracks with their courses; opening a track and a course shows
sessions/weeks from real data or honest coming-soon states.
Report route by route: what was removed, what each remaining
page reads from, and the SQL Omar must run (if any) before it
works.
