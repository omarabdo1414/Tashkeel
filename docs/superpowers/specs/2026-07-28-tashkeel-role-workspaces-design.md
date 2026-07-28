# Tashkeel Role Workspaces Redesign

## Goal

Bring instructor, moderator, and admin routes into the same Tashkeel product family as the student dashboard. Every role keeps an independent shell and independent feature components for now.

## Product-Wide Visual Language

The student dashboard is the visual reference. Instructor, moderator, and admin will use:

- The real `Tashkeel_Logo-removebg-preview.png` logo and Tashkeel wordmark.
- A warm `#fbfbf9` application canvas.
- White surfaces, slate typography, subtle slate borders, and soft shadows.
- Emerald for active navigation and primary actions.
- Orange for alerts, deadlines, pending work, and secondary emphasis.
- Red only for destructive, rejected, suspended, or high-risk states.
- Lucide outline icons, rounded-xl primary cards, rounded-lg inner surfaces, and circular metric icons.
- A 20/24/32/40px spacing rhythm and a centered content rail up to 1460px.
- Responsive grids, touch-friendly controls, visible keyboard focus, sufficient contrast, and safe handling of long content.

Every “EDS” logo treatment will be removed from these role workspaces.

## Separate Role Architecture

No cross-role workspace shell will be introduced.

- Student retains `StudentShell` unchanged.
- Instructor gets a standalone `TeacherShell`.
- Admin retains and redesigns `AdminWorkspace`.
- Moderator retains and redesigns `ModeratorWorkspaceShell`.

Each shell independently owns its logo, sidebar, mobile drawer, top bar, profile identity, notifications, logout behavior, navigation configuration, active-route logic, and content frame. The implementations may match visually but remain structurally separate.

Active navigation uses exact matching or a pathname prefix followed by `/`, so nested pages such as a class detail or course review keep their parent navigation item active.

## Shell Behavior

Each redesigned role shell includes:

- A fixed 260px desktop sidebar.
- A mobile drawer with overlay, close control, and automatic close after navigation.
- Tashkeel logo and wordmark in the sidebar, plus compact branding in the mobile top bar.
- A sticky top bar with notification status and role-specific profile identity.
- Real route links instead of transient dashboard tabs.
- Settings and logout actions.
- A centered responsive content frame with mobile, tablet, and desktop gutters.

Logout must call the existing logout API so the HttpOnly session cookie is cleared. It must not rely only on deleting a client-readable legacy cookie.

Public sign-in and forgot-password pages remain outside the role shells.

## Instructor Workspace

The instructor workspace replaces the legacy tab-based “EDS” dashboard with URL-backed pages. Existing instructor mock identity and dashboard data will move into typed fixtures without an artificial loading timer.

Routes:

- `/teacher/dashboard`: metrics, upcoming classes, teaching overview, ratings, and recent activity.
- `/teacher/classes`: active classes with realistic rows and links to class detail.
- `/teacher/classes/[classId]`: class summary, learners, schedule, progress, and recent submissions.
- `/teacher/profile`: profile summary, expertise, biography, availability, and verification status.
- `/teacher/schedule`: weekly schedule, upcoming sessions, and availability.
- `/teacher/reports`: teaching-quality metrics, learner feedback, and report history.
- `/teacher/payroll`: earnings summary, payout status, and transaction history.
- `/teacher/projects`: student-project review queue and feedback status.
- `/teacher/community`: discussions, announcements, and instructor groups.
- `/teacher/settings`: notifications, privacy, availability, and account preferences.

Instructor content uses the common emerald/orange language. Orange may receive more emphasis for schedule and deadline information, but the shell remains visually consistent with Tashkeel.

## Admin Workspace

Admin prioritizes platform health, operational queues, trends, and governance. Existing service-backed dashboard and user-management data remain behind the dashboard service boundary.

Routes:

- `/admin`: redirect to `/admin/dashboard` so the workspace has one canonical operational home.
- `/admin/dashboard`: platform metrics, action queue, signup/enrollment trends, and recent activity.
- `/admin/users`: searchable and filterable user management with safe account details.
- `/admin/courses`: publishing, review, category, and enrollment overview.
- `/admin/teachers`: tutor verification, activity, workload, and performance overview.
- `/admin/reports`: platform reports grouped by severity, category, and age.
- `/admin/payroll`: payout totals, pending transactions, failures, and history.
- `/admin/audit-logs`: sensitive activity timeline with actor, action, target, and time.
- `/admin/settings`: platform notification, moderation, security, and operational preferences.

Admin navigation includes every route above that represents recurring work. Destructive controls are clearly separated and require existing confirmation patterns where available.

## Moderator Workspace

Moderator prioritizes queue age, review throughput, reports, escalations, and clear decisions. Existing review validation and server actions remain functionally unchanged apart from the separately approved temporary authorization state.

Routes:

- `/moderator/dashboard`: review metrics, aging/SLA focus, escalations, throughput, and recent activity.
- `/moderator/course-review`: searchable review queue with status and age.
- `/moderator/course-review/[courseId]`: read-only course detail, checklist, content sections, and decision workflow.
- `/moderator/tutor-verification`: identity, expertise, and document-verification queue.
- `/moderator/content-reports`: reported content grouped by severity, category, and age.
- `/moderator/reported-users`: account reports, evidence summary, and case status.
- `/moderator/escalations`: high-risk cases and cross-team handoff status.
- `/moderator/history`: completed moderation decisions and feedback.
- `/moderator/notifications`: queue and case notifications.
- `/moderator/settings`: moderation notifications, availability, and review preferences.

Every existing moderator navigation destination will resolve to a real page. Nested review details keep Course Review active.

## Data and Preview Fixtures

Backend-connected admin and moderator screens keep their current service calls and error semantics. Preview fixtures are explicit; a failed live request must not silently become mock data.

Typed realistic fixtures will support instructor content and new admin/moderator pages that have no backend contract. Fixture collections include varied statuses, dates, severities, names, and enough trend points to produce credible charts and tables.

Preview-only pages and controls visibly indicate non-live data where confusion is possible. Mutating controls that cannot safely use a fixture adapter are disabled in preview mode. Existing backend mutations are not replaced by fake success responses.

Remote avatar dependencies should be replaced with deterministic initials or stable local presentation where practical.

## States and Error Handling

Each role provides:

- Shell-preserving loading or skeleton states without full-page layout shifts.
- Empty states that explain what will appear and, when appropriate, suggest a next action.
- Error states that preserve navigation and offer a retry or recovery instruction.
- Responsive table or card behavior that prevents inaccessible horizontal clipping.
- Dialog and drawer focus behavior that remains keyboard accessible.

Existing validation for moderator review decisions and admin reason-required actions remains unchanged.

## Testing and Verification

Automated coverage will verify:

- The Tashkeel logo is present and legacy “EDS” branding is absent.
- Every visible role navigation destination exists.
- Exact and nested route active states.
- Instructor navigation uses real URLs rather than local dashboard tabs.
- Mobile drawer controls and accessible labels are present.
- Typed fixtures contain valid, varied preview data.
- Preview-only mutations cannot masquerade as successful live changes.
- Existing role workflows, review validation, user-management validation, and service boundaries remain intact.
- Loading, empty, and error components preserve the role shell.

Technical verification:

- Relevant Node tests.
- ESLint.
- TypeScript with no emit and incremental compilation disabled.
- Next.js production build.

Visual browser verification covers approximately 390px, 768px, 1280px, and 1440px widths across instructor, moderator, and admin. Checks include sidebar behavior, content overlap, table overflow, long names, card hierarchy, color consistency, focus visibility, and representative loading, empty, error, and populated states.

