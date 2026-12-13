# Tashkeel — Dashboard Spec (pages, nav, "ready" checklists)

> Place at `docs/plan/dashboard-spec.md` (project root).
> Design/layout: [`../design/shadcn-design-system.md`](../design/shadcn-design-system.md).
> Broken/missing detail: [`../audits/DASHBOARD-ISSUES.md`](../audits/DASHBOARD-ISSUES.md).
> Build order: [`recorded-first.md`](recorded-first.md).
> Last updated: 2026-12-12. Owner: Omar.

**Nav rule:** a nav item exists only if its page is real.
Placeholder pages and dead links are removed from nav until
built (AGENTS.md §8 rule 5). "Later" below = after recorded
core ships; keep out of nav until then.

Every dashboard: guarded layout (session + role, server-side),
real `display_name`, working sign-out, loading/empty/error
states, no invented numbers.

---

## Student (`/student` → `/student/dashboard`)

Nav: Dashboard · My Learning · Payments · Settings
(Later: Calendar, Assignments, Projects, Messages, Resources —
live-phase features, out of nav until real.)

| Page | Purpose / actions |
|---|---|
| Dashboard | Continue-learning (real progress), enrolled courses, next locked/unlocked lesson |
| My Learning | Enrolled courses list with progress %; empty state → catalog |
| Course (`/student/learning/[courseId]`) | Syllabus with locked/unlocked/completed states; continue CTA |
| Lesson (`…/lessons/[lessonId]`) | Player, mark-complete, next lesson; locked lesson refused server-side |
| Payments | Enrollment/payment status, receipt re-upload if rejected |
| Settings | Profile fields + save (real persistence) |

**Ready when:** student signs up → enrolls → pays → approved →
watches lesson 1 → marks complete → lesson 2 unlocks, lesson 3
locked (direct URL refused) → signs out and dashboard redirects
to sign-in.

## Admin (`/admin` → `/admin/dashboard`) — Omar

Nav: Dashboard · Courses · Users · Payments · Settings
(Later: Teachers, Payroll, Reports, Audit Logs — real or out.)

| Page | Purpose / actions |
|---|---|
| Dashboard | Real counts only (users, courses, pending payments); no revenue until real |
| Courses | CRUD, status, prices (EGP, nullable), lesson CRUD + ordering, instructor assignment |
| Users | List, role change, activate/deactivate (real data) |
| Payments | Review queue: receipt view, approve/reject |
| Settings | Platform settings with save, or honest read-only |

**Ready when:** Omar creates a course + lessons, sets price,
publishes (blocked without price), assigns instructor, approves
a payment, and the student gains access.

## Moderator (`/moderator` → `/moderator/dashboard`)

Nav: Dashboard · Course Review · Payments
(Later: Tutor Verification, Content Reports, Reported Users,
Escalations, History, Notifications — build or stay out.)

| Page | Purpose / actions |
|---|---|
| Dashboard | Real queue counts (reviews pending, payments pending) |
| Course Review | Queue + detail (real curriculum), approve/reject with publish price gate |
| Payments | Same review power as admin (D1); cannot add admins or change Omar's permissions |

**Ready when:** moderator signs in (wrong role refused),
reviews a course and a payment, decision actions are guarded
server-side, sign-out works, no 500s logged out.

## Teacher / Instructor (`/teacher` → `/teacher/dashboard`)

Nav: Dashboard · My Courses · Settings
(Later: Schedule, Reports, Payroll, Projects, Community —
live-phase, out of nav until real.)

| Page | Purpose / actions |
|---|---|
| Dashboard | Assigned courses, real student counts |
| My Courses | Assigned courses only; lesson list (read; edit title/description if Omar allows) |
| Settings | Profile + save |

**Ready when:** instructor sees only assigned courses/students,
fixture identity gone, sign-in honors role redirect, sign-out
works, no placeholder pages in nav.

## Public

Home (honest copy, real courses) · Courses catalog (real data,
working search/filter or none) · Course detail (syllabus,
instructor, EGP price, enroll CTA) · Sign-in / Sign-up /
Forgot-password / Reset (one auth layout) · Branded 404/error.
