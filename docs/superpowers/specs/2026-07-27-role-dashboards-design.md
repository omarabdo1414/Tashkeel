# Tutor, Platform Admin, and Moderator Dashboards Design

## Goal

Build production-quality Tutor, Platform Admin, and Moderator workspaces that reuse Tashkeel's existing visual language, connect through typed Strapi boundaries, and enforce every sensitive permission in Strapi rather than relying on frontend visibility.

## Delivery Strategy

Deliver the work as dependency-ordered vertical slices:

1. Stabilize the shared operational shell and dashboard primitives.
2. Replace the mock Tutor dashboard with route-driven Tutor pages and typed data.
3. Add the Admin overview and management workflows.
4. Add the Moderator overview and moderation workflows.
5. Add Strapi policies, workflow services, notifications, moderation history, and audit logging.
6. Verify application roles, responsive behavior, accessibility, tests, and production builds.

Each slice must leave a working, testable application. APIs that do not yet exist use typed development fixtures behind service interfaces; fixtures must not create fake sessions, delays, or scattered component constants.

## Existing-State Constraints

- Preserve the `/teacher` route tree while displaying “Tutor” throughout the interface.
- Preserve the current green primary, orange accent, white surfaces, subtle borders, restrained shadows, compact typography, and maximum 8px operational card radius.
- Reuse the existing shadcn/Radix components. The repository does not contain daisyUI, so no second component system will be introduced.
- Preserve unrelated user changes, especially `app/student/signin/page.tsx` and the uncommitted Strapi user/profile/course schema work.
- Platform Admin is an application role and is separate from a Strapi CMS administrator.
- Do not expose password hashes, reset tokens, confirmation tokens, JWTs, or authentication secrets.
- Never store the Strapi JWT in `localStorage`.
- Defer financial surfaces unless a real payment capability is found.

## Frontend Architecture

### Operational shell

Evolve `DashboardShell`, `SidebarNav`, and `PageHeader` into role-neutral, route-driven components:

- Route URLs, not local dashboard tab state, determine the active destination.
- Desktop uses a fixed 256px sidebar and scrollable main content.
- Mobile uses the existing accessible Radix Sheet behavior with Escape handling, focus trapping, focus restoration, and automatic close after navigation.
- The sidebar reserves space for its footer, supports long navigation lists, exposes `aria-current`, and never clips labels.
- Page actions wrap or stack below the title on narrow screens.

Tutor uses orange-tinted page backgrounds and orange contextual emphasis. Admin and Moderator use neutral operational backgrounds with green primary actions and orange only for warnings or attention queues. All roles share spacing, typography, controls, cards, tables, focus treatment, and status semantics.

### Shared operational primitives

Extend focused shared components instead of building role-specific copies:

- `StatCard`: compact metrics, optional trend/supporting text, semantic icon treatment, and loading state.
- `DataTable`: accessible caption, empty/error states, row actions, responsive overflow, and optional sorting/filtering/pagination controls.
- `EmptyState`: loading, empty, error, forbidden, and actionable variants without nested cards.
- Status badges: account, course, report, approval, and moderation statuses mapped centrally.
- Confirmation/reason dialogs: accessible confirmation for role/status/publication changes and required written reasons for rejection, suspension, requested changes, or escalation.
- Operational charts: small Recharts surfaces for signups and enrollment activity, with text summaries and accessible labels.

### Role route structure

Keep pages focused and compose them from feature modules:

- Tutor: `/teacher/dashboard`, courses, students, assignments, submissions, schedule, reports, notifications, profile, and settings.
- Admin: `/admin/dashboard`, users, tutors, moderators, courses, categories, enrollments, reports, approvals, announcements, analytics, audit logs, and settings.
- Moderator: `/moderator/dashboard`, course review queue, Tutor verification, content reports, reported users, reviews/comments, community moderation, escalations, moderation history, notifications, and settings.

Legacy Tutor placeholders may redirect to the nearest new destination only when the mapping is unambiguous; the existing `/teacher` route tree remains valid.

## Authentication and Authorization

### Next.js boundary

Create a server-only session/data-access layer that reads the HttpOnly Strapi session cookie and retrieves the safe current-user representation. Layout guards enforce:

- Unauthenticated users redirect to the appropriate sign-in route.
- Authenticated users with the wrong role render a proper forbidden state.
- Suspended or disabled users cannot enter protected workspaces.
- Client components receive only safe user/profile data and never the JWT.

Next.js checks improve navigation and rendering, but do not replace backend authorization.

### Strapi boundary

Custom Admin, Moderator, and Tutor routes attach explicit policies. Policies verify authentication, active account state, and allowed `system_role`. Workflow services repeat record-level checks before mutations:

- Admin may access all application records and perform application-level role, status, course, approval, announcement, and settings actions.
- Moderator receives only moderation-related records and cannot change roles, permanently sanction users, alter global settings, modify audit logs, approve their own content, or silently edit Tutor content.
- Tutor receives only owned or assigned teaching records, cannot publish directly, and cannot access other Tutors’ private courses.

Controllers validate and sanitize input, delegate business rules to services, sanitize output, and return `401`, `403`, `404`, `409`, or validation errors as appropriate. Default unrestricted CRUD routes are not used for sensitive workflows.

## Data Boundaries

Create typed dashboard service contracts:

- Tutor overview, courses, students, assignments, submissions, schedule, reports, notifications, and profile.
- Admin overview, users, Tutors, Moderators, courses, categories, enrollments, reports, approvals, announcements, analytics, audit logs, and settings.
- Moderator overview, review queue, Tutor verification, content reports, reported users, escalations, history, and notifications.

Each contract has a Strapi implementation and, only where the backend is incomplete, an isolated development fixture implementation. Components consume normalized domain types and never construct raw Strapi URLs or `populate` queries.

## Core Workflows

### Admin user management

The user list supports search, role/status/confirmation/blocked filters, sorting, and pagination. A detail drawer shows safe account/profile information. Role changes and account status changes require confirmation; suspension requires a written reason. Sensitive mutations create an immutable audit event.

### Course moderation

1. Tutor submission sets the course to `PENDING_REVIEW`.
2. A Moderator claims or opens it as `IN_REVIEW`.
3. The review screen is read-only and includes course metadata, curriculum, lessons, resources, assignments, and a completeness checklist.
4. Moderator chooses approve, reject, request changes, or escalate.
5. Reject, request changes, and escalation require written feedback.
6. The service prevents self-review and invalid status transitions.
7. The Tutor receives a notification.
8. The decision is recorded in moderation history and the Audit Log.
9. Admin can inspect and override a decision with a required reason.

Supported moderation statuses are `PENDING`, `IN_REVIEW`, `CHANGES_REQUESTED`, `APPROVED`, `REJECTED`, and `ESCALATED`.

## UI States and Feedback

Every data surface defines:

- Skeleton/loading state without artificial delay.
- Empty state with a useful next action when permitted.
- Inline recoverable error state and retry.
- Forbidden state for authenticated unauthorized users.
- Confirmation dialog before sensitive actions.
- Required-reason validation where applicable.
- Toast success feedback after confirmed mutations.
- Disabled/submitting controls that prevent duplicate requests.

## Accessibility and Responsive Behavior

- All icon-only buttons have accessible names.
- Navigation exposes the current page and remains keyboard operable.
- Dialogs and drawers use Radix focus management.
- Tables include captions or equivalent accessible names and retain horizontal access without clipping.
- Status is communicated by text, not color alone.
- Charts include text summaries and do not carry essential information only visually.
- Desktop, tablet, and mobile layouts avoid fixed-width content, overlap, and clipped labels.
- Focus indicators and semantic tokens preserve contrast.

## Testing and Verification

Use test-driven development for all behavior:

- Unit tests for status mappings, filters/query normalization, permission helpers, transition rules, and data mappers.
- Component/interaction tests for navigation, responsive drawer behavior, tables, forbidden/error/empty states, and reason dialogs.
- Strapi tests for unauthenticated, wrong-role, inactive-account, ownership, self-review, invalid-transition, successful decision, notification, and audit-log behavior.
- Playwright journeys for Student denial, Tutor ownership/restrictions, Moderator review/restrictions, and Admin authority on desktop and mobile.

Final verification runs frontend lint, TypeScript checking, relevant tests, production build, backend TypeScript/build/tests, and Playwright visual/console inspection. Existing unrelated failures must be reported separately and must not be hidden.

## Sub-Agent Ownership

- Sub-agent 1 audits Tutor and the shared visual system read-only.
- Sub-agent 2 owns Admin-specific pages and feature files.
- Sub-agent 3 owns Moderator-specific pages and feature files.
- Sub-agent 4 reviews permissions, responsive behavior, accessibility, and tests.
- The main agent owns shared components, session/service contracts, backend integration, conflict prevention, review, and final verification.

Admin and Moderator implementation may run in parallel only after shared contracts are stable and only with disjoint file ownership. No agents edit the same shared file concurrently.

## Explicitly Deferred

- Route-tree rename from `/teacher` to `/tutor`.
- Finance, payroll, or revenue data without an existing payment source.
- Permanent user deletion.
- A separate dashboard theme or design-system replacement.
- Realtime community/chat functionality.

