# MVP Dashboards and Tracks Implementation Plan

> **For agentic workers:** Execute inline in order; verify each task before starting the next. No test files may be added in this phase.

**Goal:** Remove dashboard fixtures and non-MVP routes, use real Supabase data for the remaining dashboard/catalog surfaces, and ship public Tracks pages backed by the six existing tracks.

**Architecture:** Keep a single server-only data boundary in `lib/dashboard/service.ts` (or a focused adjacent module imported by it). Dashboard reads must scope teacher/student views to the signed-in user's `course_instructors` and active `enrollments` rows; Omar's admin role is allowed into each dashboard, but its teacher/student views still use those relation rows. Public catalog/track reads use only public `published`/`coming_soon` records. Additive schema changes are provided as SQL for Omar to run; do not execute schema mutations.

**Tech Stack:** Next.js App Router, TypeScript, Supabase SSR (`@supabase/ssr`), existing shadcn components and CSS-variable tokens.

## Global Constraints

- Zero mock/fixture/preview data anywhere a user can see.
- Never invent prices; DSA and track bundle prices remain NULL.
- Preserve the landing page background/animations and auth-page look.
- Use shadcn + CSS-variable tokens only.
- No test files; verify using build, lint, browser routes, and Omar's admin session.
- Do not put secrets in code, Git, chat, or screenshots.
- SQL changes are delivered for Omar to run in Supabase SQL Editor.
- Admin may enter all four dashboards; every non-admin role remains restricted server-side to its own dashboard.

---

## File responsibilities

- `lib/dashboard/service.ts`: server-only reads/mutations; remove fixture results and return real records or explicit empty results.
- `lib/dashboard/fixtures.ts`, `lib/admin/dashboard-mock.ts`, `lib/teacherWorkspaceData.ts`, `lib/studentLearningData.ts`: legacy fixture sources to remove from production reads after all consumers are migrated.
- `app/{admin,moderator,teacher,student}/...`: route guards and server pages; delete non-MVP routes and keep only real routes.
- `components/features/**`, `components/student/**`, `components/teacher/**`: presentation of real data, role identity, empty states, responsive shells.
- `lib/courseCatalog.ts`, `app/courses/**`, `app/tracks/**`, `components/shared/CourseCatalogGrid.tsx`: public course/track data and pages.
- `app/page.tsx`, `components/sections/Courses.tsx`: add Tracks section without changing the existing hero/background/animation composition.
- `docs/plan/mvp-dashboards-tracks.sql`: additive `estimated_weeks` migration for courses and tracks; Omar runs it manually.
- `docs/audits/DASHBOARD-ISSUES.md`, `AGENTS.md`: update only after route/data checks are complete.

## Task 1: Replace dashboard fixture reads with real Supabase queries

**Interfaces:** consume `getSupabaseServerClient()` and `getSupabaseProfile()` from `lib/auth/server.ts`; keep `dashboardService` as the only dashboard data boundary.

- [ ] Inspect all dashboard imports of fixture modules and record the consumers before changing the service.
- [ ] Implement real admin summary queries for users grouped by role, courses grouped by status, tracks, enrollments, and pending payments. Do not add revenue, activity, teacher ratings, or other unavailable metrics.
- [ ] Implement moderator counts from course statuses, pending payments, and student-role rows; list actual review candidates from `courses`.
- [ ] Implement teacher queries joined through `course_instructors` for the signed-in profile ID, with real lesson counts and active enrollment counts. Include the admin user's own assignment rows even when course status is `coming_soon`; do not show unassigned courses.
- [ ] Implement student queries from active `enrollments`, `lessons`, and `progress`, scoped to the signed-in profile ID. For admin inspection, use the admin user's own active enrollment rows, including `coming_soon` courses.
- [ ] Use explicit error/empty states when Supabase is unavailable or returns no rows; never fall back to fixtures.
- [ ] Remove every fixture-backed dashboard component prop and render only fields supplied by the real service.
- [ ] Run `npm run build`, `npm run lint`, and inspect each dashboard route logged out; all four must continue to redirect to sign-in.

## Task 2: Cut dashboard navigation and unreachable non-MVP routes

- [ ] Student navigation keeps Dashboard, My Learning, Progress, Settings, Logout; remove Assignments, Calendar, Messages, Projects, Resources from nav and delete their route pages.
- [ ] Teacher navigation keeps Dashboard, My Courses, Students, Settings, Logout; rename `/teacher/classes` to `/teacher/courses`, create `/teacher/students`, and remove Schedule, Reports, Community, Payroll, Projects, Profile, Messages, and duplicate Settings routes from nav and reachable pages.
- [ ] Moderator navigation keeps Dashboard, Course Review, Students, Payments; create `/moderator/students` and `/moderator/payments`; remove non-MVP nav and route pages.
- [ ] Admin navigation keeps Dashboard, Courses, Tracks, Users, Enrollments, Payments, Settings; create `/admin/tracks`, `/admin/enrollments`, and `/admin/payments`; remove Teachers, Payroll, Reports, Audit Logs navigation and route pages.
- [ ] Keep Lessons inside course editing rather than as a separate nav route.
- [ ] Ensure every remaining nav destination renders a real table/form or honest empty state, and every visible action works.
- [ ] Check all remaining shell buttons/links for pointer cursor, visible disabled reasons, and no placeholder routes.
- [ ] Run build/lint and click each remaining nav item as admin; confirm non-admin cross-role requests redirect/refuse server-side.

## Task 3: Make all remaining dashboard surfaces honest and responsive

- [ ] Replace student shell name/avatar with the Supabase profile identity; remove the stock photo, invented metrics, fake course/progress content, and 2025 schedule items.
- [ ] Render student enrolled courses, real progress percentages, and the next actually unlocked lesson; when empty, link to `/courses`.
- [ ] Replace teacher fixture dashboard with assigned courses, actual lesson counts, and actual active student counts; remove schedule/messages/progress percentages.
- [ ] Replace teacher placeholder Classes page with My Courses and add a real Students page scoped to assigned courses and real progress.
- [ ] Replace moderator stats and fake review row with actual counts/courses; fix zero-count grammar.
- [ ] Replace admin invented stats/charts/recent activity/top-teacher widgets with real counts only; fix header collision and remove notification control if it has no real count.
- [ ] Normalize shell sizing, spacing, typography, scrolling, mobile behavior, and sign-out visibility using existing tokens/shadcn components.
- [ ] Inspect all remaining routes at desktop and mobile viewport widths; verify no horizontal scroll, clipping, fake labels, names, numbers, or dates.

## Task 4: Add Tracks and real public course catalog/detail pages

- [ ] Add a SQL script with `ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS estimated_weeks integer` and the equivalent for `public.tracks`; include nullable semantics and tell Omar to run it in Supabase Dashboard → SQL Editor.
- [ ] Implement public service reads for all `published`/`coming_soon` courses, tracks, and ordered `track_courses`; exclude drafts from anonymous catalog results.
- [ ] Convert `/courses` to server-loaded Supabase data while preserving client search/category filtering, the nine seeded courses, and honest empty state.
- [ ] Convert `/courses/[courseId]` to slug-based detail with real description, ordered lessons, preview labels, lesson count, optional weeks/price, and associated tracks. Remove invented level/technology/duration copy.
- [ ] Add `/tracks` and `/tracks/[slug]` using real ordered courses and lessons; display weeks/session totals only when sourced from non-null database data.
- [ ] Add a Tracks section to the landing page using the existing design language without changing background assets or animations.
- [ ] Ensure a `coming_soon` course has no enrollment CTA and shows an honest non-enrollable state.
- [ ] Run build/lint and verify course search/filter, empty states, all six tracks, track ordering, and course/track details in the browser.

## Task 5: Final audit and Omar verification

- [ ] Grep all visible app code for `John Doe`, stock profile image URLs, `Preview data`, sample learner/course names, invented dates/percentages/counts, `TeacherCommunityPage`, and placeholder routes; remove remaining visible occurrences.
- [ ] Update the dashboard issue checklist and `AGENTS.md` status/traps based on verified reality; do not mark incomplete routes complete.
- [ ] Provide Omar the SQL migration and confirm he ran it before verifying weeks columns.
- [ ] Start the app and hand off the browser for Omar to sign in once as `oabdo6063@gmail.com`; verify admin, moderator, teacher, and student dashboard paths plus every remaining nav item.
- [ ] Verify one non-admin role is refused from another role's dashboard; do not create separate accounts for Omar.
- [ ] Run final `npm run build`, `npm run lint`, `git diff --check`; report route → data source → verified actions, removed routes, SQL, and any external verification still pending.
