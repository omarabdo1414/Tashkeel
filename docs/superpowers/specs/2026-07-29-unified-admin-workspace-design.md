# Unified Tashkeel Admin Workspace Design

## Goal

Replace the legacy EDS shell and all placeholder admin screens with one cohesive Tashkeel administration workspace. Every sidebar destination must provide a complete, responsive screen that fits the website's emerald, orange, ink, slate, and warm-white visual language.

## Scope

The workspace includes:

- `/admin` as the canonical redirect to `/admin/dashboard`
- `/admin/dashboard`
- `/admin/users`
- `/admin/courses`
- `/admin/teachers`
- `/admin/payroll`
- `/admin/reports`
- `/admin/audit-logs`
- `/admin/settings`

The redesign removes admin usage of `RoutePlaceholder` and removes the EDS identity from the admin shell. Student, teacher, moderator, authentication, and public routes are out of scope.

## Unified Admin Shell

Every admin route uses the same shell:

- Tashkeel logo and wordmark
- fixed desktop sidebar and labelled mobile drawer
- Dashboard, Users, Courses, Teachers, Payroll, Reports, Audit Activity, and Settings destinations
- orange selected-navigation treatment
- warm `base-200` canvas and white `base-100` operational surfaces
- emerald success states and primary brand feedback
- ink headings and slate supporting text
- notification and administrator identity controls
- settings and logout account actions

The dashboard-specific alternate shell is removed. Active-route matching supports nested paths. Long navigation labels and administrator names truncate safely.

## Route Designs

### Dashboard

Retain the approved mock-data platform command center:

- four headline metrics
- monthly users, courses, and revenue trend chart
- user-role distribution donut
- recent courses
- top teachers
- recent administrative activity

### Users

Preserve the existing service-backed user workflow:

- normalized query-string search and filters
- safe account fields only
- role changes with explicit confirmation
- suspension/restoration with required-reason validation
- user detail drawer
- pagination

The page adopts the unified admin composition without changing service calls, mutation signatures, or error semantics. Failed requests show an error and never fall back to fixtures.

### Courses

Provide a typed mock-data course operations screen:

- published, in-review, and draft summaries
- title, teacher, category, status, enrollment count, rating, and updated date
- labelled preview filters
- responsive table on wide screens and readable cards on narrow screens
- no non-backed publish/edit mutation

### Teachers

Provide a typed mock-data verification and performance roster:

- verified, pending, and suspended summaries
- name, expertise, verification status, active-course count, learner count, rating, and last activity
- labelled preview filters
- no non-backed verification mutation

### Payroll

Provide a typed mock-data payout ledger:

- gross payout, pending amount, paid records, and failed records
- teacher, period, gross amount, payout status, and payout date
- labelled preview period/status filters
- no fake export or retry success

### Reports

Provide a typed mock-data insight workspace:

- learning, engagement, feedback, and revenue summary cards
- trend chart and report-category breakdown
- useful labels, comparison values, and date context
- no claim that preview values are live analytics

### Audit Activity

Provide a typed mock-data chronological event timeline:

- actor
- action
- target
- routine, sensitive, or high-risk classification
- timestamp

Risk labels always include text and do not rely on color alone.

### Settings

Provide grouped platform preference previews:

- enrollment
- moderation
- notifications
- payouts

Controls are disabled or explicitly labelled non-persistent. The page never reports a successful save.

## Shared Components

Use focused admin-owned primitives:

- page heading and preview-data label
- metric card
- status/risk badge
- filter toolbar
- responsive data table/card presentation
- empty-state panel

Route components own their domain-specific copy and columns. Shared components do not contain route conditionals.

## Data Contracts

Users remains service-backed. Dashboard and all other admin routes use deterministic typed mock fixtures.

Mock collections contain:

- at least six courses, teachers, payouts, and audit events
- varied statuses and risk levels
- valid ISO dates
- bounded ratings from 0 to 5
- non-negative counts and monetary values
- long-name examples for responsive testing
- enough report trend points for a readable chart

Mock data is an intentional preview source, not a silent fallback.

## Interaction Rules

- Real navigation uses Next.js links.
- Preview filters may update local display state but never imply backend persistence.
- Unsupported mutation controls are disabled or absent.
- Search, filters, dialogs, drawers, and mobile navigation expose accessible labels.
- Keyboard focus remains visible.
- Reduced-motion preferences are respected.

## Loading, Empty, and Error States

- The admin route group supplies workspace-safe loading and error states.
- Service-backed Users distinguishes loading, empty, and request failure.
- Mock route components accept empty arrays defensively and show concise route-specific guidance.
- Failed live requests never silently render mock records.

## Responsive Behavior

- Desktop uses a 260px fixed sidebar and a centred content rail.
- Mobile and tablet use a labelled drawer.
- Metric cards use four, two, then one column according to available width.
- Dense tables become route-specific cards on narrow screens.
- Charts keep minimum readable heights without causing page overflow.
- Long titles, names, expertise labels, and email addresses wrap or truncate safely.

## Verification

- Add failing tests before each implementation task.
- Preserve existing user workflow and authorization-adjacent tests.
- Test canonical routing, complete sidebar destinations, fixture validity, route composition, preview labels, and disabled unsupported actions.
- Run focused Node tests, ESLint for touched files, TypeScript with incremental compilation disabled, and the production build.
- If a browser surface is available, inspect 390px, 768px, 1280px, and 1440px widths for drawer behavior, overflow, focus, chart readability, long content, and route consistency.

## Out of Scope

- Backend APIs for mock routes
- persisted admin settings
- functional global search
- payout exports or retries
- course publishing or editing
- teacher verification mutations
- changes to non-admin workspaces
