# Admin Dashboard Reference Design

## Goal

Rebuild `/admin/dashboard` as a faithful, responsive interpretation of the supplied Tashkeel admin dashboard reference. The screen uses typed mock data and does not call the existing admin overview service.

## Scope

- Change only the `/admin/dashboard` experience and dashboard-specific presentation.
- Preserve every other admin route and its existing behavior.
- Preserve the shared admin layout contract; any shell styling needed for the reference must be scoped so other admin pages are unaffected.
- Do not add live mutations or imply that preview controls save data.

## Visual Direction

Use the reference's quiet education-operations aesthetic:

- Warm white page canvas and white elevated cards.
- Ink navy headings and muted slate supporting text.
- Tashkeel orange for navigation emphasis, courses, and selected accents.
- Emerald for users, success states, and the dominant role-distribution segment.
- Purple and amber only for chart/category differentiation.
- Rounded cards with fine borders and restrained shadows.

Desktop composition:

1. Fixed left navigation and top utility/header area.
2. Welcome heading and four primary metric cards.
3. Wide overview trend chart beside a user-role donut chart.
4. Recent courses, top teachers, and recent activities in a three-panel row.

Responsive composition:

- At medium widths, metrics use two columns and content panels stack where necessary.
- On narrow screens, all dashboard cards use one column, charts remain horizontally legible, and controls retain visible focus treatment.
- No horizontal page overflow.

## Components

The dashboard view is composed from focused, dashboard-owned units:

- `AdminDashboardMetricCard`
- `AdminOverviewChart`
- `AdminRoleDistributionChart`
- `AdminRecentCourses`
- `AdminTopTeachers`
- `AdminRecentActivities`

Small units may remain in one feature module when they are private and readable. Reusable mock-data types and values live in a separate dashboard fixture module.

## Mock Data

The dashboard uses deterministic typed mock data matching the reference:

- Four headline metrics with values and positive change labels.
- Three monthly trend series: users, courses, and revenue.
- Four role-distribution segments whose percentages total 100%.
- Four recent courses with title, creator, status, and thumbnail treatment.
- Four ranked teachers with course count and rating.
- Four recent activities with category, description, and relative time.

No service request or silent fixture fallback occurs on this route. The mock nature is an intentional route-level choice.

## Interaction

- Navigation remains keyboard accessible and uses real admin route links where available.
- Search is a presentational input.
- Notifications and profile controls expose accessible labels.
- Month selection may be presentational if no alternate dataset is implemented.
- “View all” actions link only when a matching real route exists; otherwise they remain clearly non-mutating controls.
- Motion is limited to subtle hover/focus feedback and respects reduced-motion preferences.

## Error and Empty Behavior

Because the dataset is local and deterministic, the normal dashboard does not require a network error state. Chart and list components still accept arrays defensively and render a concise empty message if a collection is empty.

## Verification

- Add focused tests for the mock-data contract and dashboard composition.
- Confirm no admin dashboard service call remains in the route composition.
- Run the focused Node tests, ESLint for touched files, TypeScript checking, and the production build.
- Perform browser QA at mobile and desktop widths, checking layout, overflow, chart readability, focus visibility, and visual similarity to the supplied reference.

## Out of Scope

- Backend integration.
- Functional global search.
- Notification persistence.
- New course, teacher, activity, or settings workflows.
- Restyling admin routes other than `/admin/dashboard`.
