# Unified Tashkeel Admin Workspace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the legacy EDS and placeholder admin experience with one cohesive Tashkeel shell and complete screens for every admin destination.

**Architecture:** `AdminWorkspace` owns one pathname-aware shell shared by all admin routes. Users preserves its dashboard-service workflow; Dashboard preserves its approved fixture-backed composition; Courses, Teachers, Payroll, Reports, Audit Activity, and Settings consume deterministic typed fixtures through focused route components. Small admin-owned primitives keep headings, preview labels, metrics, statuses, and responsive data presentation consistent without creating a cross-role shell.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS 4, daisyUI 5, Lucide React, Recharts 2, Node test runner

## Global Constraints

- Remove admin usage of `RoutePlaceholder` and the EDS identity.
- Redirect `/admin` to `/admin/dashboard`.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and `components/features/admin/user-management.test.mjs` changes.
- Preserve Users service calls, safe fields, mutation signatures, confirmation behavior, and required-reason validation.
- Failed live user requests never fall back to mock data.
- Dashboard and all non-Users admin routes use deterministic typed mock data.
- Unsupported mutations are disabled or absent and never report fake success.
- Use base colors for most surfaces, orange for selected navigation, emerald for success, warning for pending, and error for destructive/high-risk states.
- Do not modify student, teacher, moderator, auth, or public workspace components.
- Add no new runtime dependencies.

---

### Task 1: Canonical Routes and Unified Admin Shell

**Files:**
- Create: `components/features/admin/admin-workspace-unified.test.mjs`
- Modify: `components/features/admin/admin-dashboard-workspace.test.mjs`
- Modify: `components/features/admin/AdminWorkspace.tsx`
- Modify: `app/admin/page.tsx`
- Create: `app/admin/loading.tsx`
- Create: `app/admin/error.tsx`

**Interfaces:**
- Preserves: `AdminWorkspace({ displayName, children }: AdminWorkspaceProps)`
- Produces: `isAdminRouteActive(pathname: string, href: string): boolean`
- Produces: complete navigation to all eight admin destinations

- [ ] **Step 1: Write the failing shell and route test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const workspace = fs.readFileSync('components/features/admin/AdminWorkspace.tsx', 'utf8');
const home = fs.readFileSync('app/admin/page.tsx', 'utf8');

test('uses one Tashkeel shell for every admin route', () => {
  assert.match(workspace, /export function isAdminRouteActive/);
  assert.match(workspace, /TASHKEEL/);
  assert.doesNotMatch(workspace, /EDS|isReferenceDashboard/);
  for (const href of [
    '/admin/dashboard',
    '/admin/users',
    '/admin/courses',
    '/admin/teachers',
    '/admin/payroll',
    '/admin/reports',
    '/admin/audit-logs',
    '/admin/settings',
  ]) {
    assert.match(workspace, new RegExp(href.replaceAll('/', '\\/')));
  }
});

test('redirects the duplicate admin home to the dashboard', () => {
  assert.match(home, /redirect\(['"]\/admin\/dashboard['"]\)/);
  assert.doesNotMatch(home, /RoutePlaceholder/);
});
```

Replace the obsolete dashboard-only assertions in `admin-dashboard-workspace.test.mjs` with:

```js
test('uses the Tashkeel workspace on every admin route', () => {
  assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
  assert.match(source, />TASHKEEL<\/span>/);
  assert.doesNotMatch(source, /isReferenceDashboard/);
  for (const label of ['Dashboard', 'Users', 'Courses', 'Teachers', 'Payroll', 'Reports', 'Audit Activity', 'Settings']) {
    assert.match(source, new RegExp(label));
  }
});
```

- [ ] **Step 2: Run the shell test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-workspace-unified.test.mjs
```

Expected: FAIL because the workspace has dashboard-only branches and `/admin` renders `RoutePlaceholder`.

- [ ] **Step 3: Implement one admin-owned shell**

Export exact active-route logic:

```ts
export function isAdminRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Use one `adminNavItems` collection in this order:

```ts
const adminNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'teachers', label: 'Teachers', icon: GraduationCap, href: '/admin/teachers' },
  { id: 'payroll', label: 'Payroll', icon: WalletCards, href: '/admin/payroll' },
  { id: 'reports', label: 'Reports', icon: BarChart3, href: '/admin/reports' },
  { id: 'audit', label: 'Audit Activity', icon: Activity, href: '/admin/audit-logs' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/admin/settings' },
];
```

Render one Tashkeel sidebar/mobile drawer and one compact top bar on every path. The route component owns its visible page heading, so the top bar contains only mobile navigation, search, notification, and administrator identity controls. Preserve `onSettings={() => router.push('/admin/settings')}` and the existing in-scope logout destination.

- [ ] **Step 4: Implement canonical route and route-group states**

Use:

```tsx
import { redirect } from 'next/navigation';

export default function AdminHomePage() {
  redirect('/admin/dashboard');
}
```

`app/admin/loading.tsx` renders labelled skeleton cards inside the existing shell. `app/admin/error.tsx` is a client component that renders an announced error and a `Retry` button calling `reset()`. Audit and Settings route files are created with their complete components in Task 5 so this task remains independently compilable.

- [ ] **Step 5: Run test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-workspace-unified.test.mjs components/features/admin/admin-dashboard-workspace.test.mjs components/layout/dashboard-shell.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit Task 1**

```powershell
git add -- components/features/admin/AdminWorkspace.tsx components/features/admin/admin-workspace-unified.test.mjs components/features/admin/admin-dashboard-workspace.test.mjs app/admin/page.tsx app/admin/loading.tsx app/admin/error.tsx
git commit -m "Unify admin workspace shell"
```

---

### Task 2: Typed Admin Preview Fixtures

**Files:**
- Create: `types/admin.ts`
- Create: `lib/admin/fixtures.ts`
- Create: `lib/admin/fixtures.test.mjs`

**Interfaces:**
- Produces: `AdminCoursePreview`, `AdminTeacherPreview`, `AdminPayrollPreview`, `AdminReportSummary`, `AdminReportTrendPoint`, `AdminAuditLogPreview`, `AdminSettingsPreview`
- Produces: `adminPreviewFixtures`

- [ ] **Step 1: Write the failing fixture validity test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const source = fs.readFileSync('lib/admin/fixtures.ts', 'utf8');

test('provides varied deterministic preview collections', () => {
  for (const key of ['courses', 'teachers', 'payroll', 'reportSummaries', 'reportTrend', 'auditLogs', 'settings']) {
    assert.match(source, new RegExp(`${key}:`));
  }
  for (const status of ['PUBLISHED', 'IN_REVIEW', 'DRAFT', 'VERIFIED', 'PENDING', 'SUSPENDED', 'PAID', 'FAILED']) {
    assert.match(source, new RegExp(status));
  }
  assert.doesNotMatch(source, /fetch\(|axios|dashboardService/);
});
```

- [ ] **Step 2: Run the fixture test and verify RED**

Run:

```powershell
node --test lib/admin/fixtures.test.mjs
```

Expected: FAIL because `types/admin.ts` and `lib/admin/fixtures.ts` do not exist.

- [ ] **Step 3: Define the exact fixture contracts**

```ts
export interface AdminCoursePreview {
  id: string;
  title: string;
  teacherName: string;
  category: string;
  status: 'PUBLISHED' | 'IN_REVIEW' | 'DRAFT';
  enrollments: number;
  rating: number;
  updatedAt: string;
}

export interface AdminTeacherPreview {
  id: string;
  name: string;
  expertise: string[];
  status: 'VERIFIED' | 'PENDING' | 'SUSPENDED';
  activeCourses: number;
  learnerCount: number;
  rating: number;
  lastActiveAt: string;
}

export interface AdminPayrollPreview {
  id: string;
  teacherName: string;
  period: string;
  grossAmount: number;
  status: 'PAID' | 'PENDING' | 'FAILED';
  payoutAt?: string;
}

export interface AdminReportSummary {
  id: 'learning' | 'engagement' | 'feedback' | 'revenue';
  label: string;
  value: string;
  comparison: string;
  tone: 'success' | 'warning' | 'info' | 'accent';
}

export interface AdminReportTrendPoint {
  label: string;
  learning: number;
  engagement: number;
  revenue: number;
}

export interface AdminAuditLogPreview {
  id: string;
  actor: string;
  action: string;
  target: string;
  risk: 'ROUTINE' | 'SENSITIVE' | 'HIGH';
  occurredAt: string;
}

export interface AdminSettingsPreview {
  enrollmentMode: 'OPEN' | 'APPROVAL_REQUIRED';
  moderationEnabled: boolean;
  weeklyDigestEnabled: boolean;
  payoutDay: number;
}
```

- [ ] **Step 4: Add deterministic fixtures**

Export:

```ts
export const adminPreviewFixtures: {
  courses: AdminCoursePreview[];
  teachers: AdminTeacherPreview[];
  payroll: AdminPayrollPreview[];
  reportSummaries: AdminReportSummary[];
  reportTrend: AdminReportTrendPoint[];
  auditLogs: AdminAuditLogPreview[];
  settings: AdminSettingsPreview;
};
```

Add at least six records to courses, teachers, payroll, and audit logs. Include every status/risk variant, valid ISO dates, one long teacher/course name, ratings between 4.1 and 4.9, non-negative counts/amounts, four report summaries, and eight report trend points.

- [ ] **Step 5: Strengthen and run fixture validation**

Extend the fixture test with:

```js
const dates = [...source.matchAll(/(?:updatedAt|lastActiveAt|occurredAt|payoutAt):\s*'([^']+)'/g)].map((match) => match[1]);
const ratings = [...source.matchAll(/rating:\s*(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));
const amounts = [...source.matchAll(/grossAmount:\s*(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));

assert.ok(dates.length >= 18);
assert.ok(dates.every((value) => !Number.isNaN(Date.parse(value))));
assert.ok(ratings.every((value) => value >= 0 && value <= 5));
assert.ok(amounts.every((value) => value >= 0));
```

Run:

```powershell
node --test lib/admin/fixtures.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit Task 2**

```powershell
git add -- types/admin.ts lib/admin/fixtures.ts lib/admin/fixtures.test.mjs
git commit -m "Add admin preview fixtures"
```

---

### Task 3: Shared Admin Primitives, Courses, and Teachers

**Files:**
- Create: `components/features/admin/AdminPageHeading.tsx`
- Create: `components/features/admin/AdminPreviewBadge.tsx`
- Create: `components/features/admin/AdminMetricCard.tsx`
- Create: `components/features/admin/AdminStatusBadge.tsx`
- Create: `components/features/admin/AdminCoursesOverview.tsx`
- Create: `components/features/admin/AdminTeachersOverview.tsx`
- Create: `components/features/admin/admin-courses-teachers.test.mjs`
- Modify: `app/admin/courses/page.tsx`
- Modify: `app/admin/teachers/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures.courses`, `adminPreviewFixtures.teachers`
- Produces: shared heading/metric/status primitives
- Produces: `AdminCoursesOverview({ courses })`, `AdminTeachersOverview({ teachers })`

- [ ] **Step 1: Write the failing route-composition test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('courses and teachers render operational preview screens', () => {
  const courses = fs.readFileSync('components/features/admin/AdminCoursesOverview.tsx', 'utf8');
  const teachers = fs.readFileSync('components/features/admin/AdminTeachersOverview.tsx', 'utf8');
  for (const label of ['Course operations', 'Publishing status', 'Enrollments', 'Updated']) {
    assert.match(courses, new RegExp(label));
  }
  for (const label of ['Teacher roster', 'Verification', 'Active courses', 'Learners', 'Rating']) {
    assert.match(teachers, new RegExp(label));
  }
  assert.match(courses, /Preview data/);
  assert.match(teachers, /Preview data/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-courses-teachers.test.mjs
```

Expected: FAIL because the route components do not exist.

- [ ] **Step 3: Build the shared primitives**

Implement exact public signatures:

```ts
export default function AdminPageHeading(props: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}): JSX.Element;

export default function AdminPreviewBadge(): JSX.Element;

export default function AdminMetricCard(props: {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'base' | 'success' | 'warning' | 'error' | 'info' | 'accent';
}): JSX.Element;

export default function AdminStatusBadge(props: {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'error' | 'info';
}): JSX.Element;
```

Use daisyUI `card` and `badge` structures with semantic theme colors. `AdminPageHeading` does not inspect pathname.

- [ ] **Step 4: Implement Courses and Teachers**

Both components render:

```tsx
<div className="space-y-6">
  <AdminPageHeading title={title} description={description} actions={<AdminPreviewBadge />} />
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{metricCards}</section>
  <section className="card card-border bg-base-100 shadow-sm">{desktopTableAndMobileCards}</section>
</div>
```

Use labelled search/status/category filters that only update local component state. Wide-screen tables use `hidden lg:block`; narrow-screen record cards use `lg:hidden`. Empty filtered results render `No courses match these filters` or `No teachers match these filters`. Do not render publish, edit, verify, suspend, or delete controls.

- [ ] **Step 5: Replace placeholder route pages**

Use:

```tsx
import AdminCoursesOverview from '@/components/features/admin/AdminCoursesOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminCoursesPage() {
  return <AdminCoursesOverview courses={adminPreviewFixtures.courses} />;
}
```

Use this complete `/admin/teachers` route composition and remove every `RoutePlaceholder` import:

```tsx
import AdminTeachersOverview from '@/components/features/admin/AdminTeachersOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminTeachersPage() {
  return <AdminTeachersOverview teachers={adminPreviewFixtures.teachers} />;
}
```

- [ ] **Step 6: Run tests and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-courses-teachers.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 3**

```powershell
git add -- components/features/admin/AdminPageHeading.tsx components/features/admin/AdminPreviewBadge.tsx components/features/admin/AdminMetricCard.tsx components/features/admin/AdminStatusBadge.tsx components/features/admin/AdminCoursesOverview.tsx components/features/admin/AdminTeachersOverview.tsx components/features/admin/admin-courses-teachers.test.mjs app/admin/courses/page.tsx app/admin/teachers/page.tsx
git commit -m "Build admin course and teacher screens"
```

---

### Task 4: Payroll and Reports

**Files:**
- Create: `components/features/admin/AdminPayrollOverview.tsx`
- Create: `components/features/admin/AdminReportsOverview.tsx`
- Create: `components/features/admin/AdminReportsCharts.tsx`
- Create: `components/features/admin/admin-payroll-reports.test.mjs`
- Modify: `app/admin/payroll/page.tsx`
- Modify: `app/admin/reports/page.tsx`

**Interfaces:**
- Consumes: Task 2 fixtures and Task 3 primitives
- Produces: `AdminPayrollOverview({ payouts })`
- Produces: `AdminReportsOverview({ summaries, trend })`
- Produces: client-only `AdminReportsCharts({ trend })`

- [ ] **Step 1: Write the failing payroll/report test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('payroll and reports expose their approved operational hierarchy', () => {
  const payroll = fs.readFileSync('components/features/admin/AdminPayrollOverview.tsx', 'utf8');
  const reports = fs.readFileSync('components/features/admin/AdminReportsOverview.tsx', 'utf8');
  for (const label of ['Payout ledger', 'Gross payout', 'Pending amount', 'Payout date']) {
    assert.match(payroll, new RegExp(label));
  }
  for (const label of ['Platform reports', 'Learning', 'Engagement', 'Feedback', 'Revenue']) {
    assert.match(reports, new RegExp(label));
  }
  assert.doesNotMatch(payroll, /toast\.success|Export complete|Retry complete/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-payroll-reports.test.mjs
```

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Build the payout ledger**

Render four computed metrics and status/period preview filters. Use a wide-screen table plus narrow-screen payout cards. Format amounts with:

```ts
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
```

Missing `payoutAt` renders `Not paid`. Do not include export, retry, or mark-paid actions.

- [ ] **Step 4: Build report summaries and charts**

`AdminReportsOverview` stays a Server Component and renders four summary cards. `AdminReportsCharts` begins with `'use client'` and renders one accessible multi-line trend chart plus a text-labelled category breakdown. Pass only serializable `AdminReportTrendPoint[]` props across the client boundary. Every chart region has `role="img"` and a descriptive `aria-label`.

- [ ] **Step 5: Replace Payroll and Reports placeholder routes**

Compose exact fixture members:

```tsx
return <AdminPayrollOverview payouts={adminPreviewFixtures.payroll} />;
```

```tsx
return (
  <AdminReportsOverview
    summaries={adminPreviewFixtures.reportSummaries}
    trend={adminPreviewFixtures.reportTrend}
  />
);
```

- [ ] **Step 6: Run test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-payroll-reports.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 4**

```powershell
git add -- components/features/admin/AdminPayrollOverview.tsx components/features/admin/AdminReportsOverview.tsx components/features/admin/AdminReportsCharts.tsx components/features/admin/admin-payroll-reports.test.mjs app/admin/payroll/page.tsx app/admin/reports/page.tsx
git commit -m "Build admin payroll and report screens"
```

---

### Task 5: Audit Activity and Settings

**Files:**
- Create: `components/features/admin/AdminAuditTimeline.tsx`
- Create: `components/features/admin/AdminSettingsPanel.tsx`
- Create: `components/features/admin/admin-audit-settings.test.mjs`
- Create: `app/admin/audit-logs/page.tsx`
- Create: `app/admin/settings/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures.auditLogs`, `adminPreviewFixtures.settings`
- Produces: `AdminAuditTimeline({ entries })`, `AdminSettingsPanel({ settings })`

- [ ] **Step 1: Write the failing audit/settings test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('audit and settings are complete safe preview destinations', () => {
  const audit = fs.readFileSync('components/features/admin/AdminAuditTimeline.tsx', 'utf8');
  const settings = fs.readFileSync('components/features/admin/AdminSettingsPanel.tsx', 'utf8');
  for (const label of ['Audit Activity', 'Actor', 'Action', 'Target', 'Risk']) {
    assert.match(audit, new RegExp(label));
  }
  for (const label of ['Platform settings', 'Enrollment', 'Moderation', 'Notifications', 'Payouts', 'Preview only']) {
    assert.match(settings, new RegExp(label));
  }
  assert.match(settings, /disabled/);
  assert.doesNotMatch(settings, /toast\.success|Saved successfully/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-audit-settings.test.mjs
```

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Implement Audit Activity**

Render a chronological daisyUI `timeline` on wide screens and stacked event cards on narrow screens. Every item includes actor, action, target, formatted date/time, and a text risk badge. Empty entries render `No audit events to show`. Filters are labelled preview controls.

- [ ] **Step 4: Implement Settings**

Render four grouped daisyUI cards: Enrollment, Moderation, Notifications, and Payouts. Inputs reflect fixture values and are `disabled`. Add visible copy: `Preview only — these settings are not connected to platform persistence.` Do not render a Save button or success notification.

- [ ] **Step 5: Compose route pages**

Use:

```tsx
return <AdminAuditTimeline entries={adminPreviewFixtures.auditLogs} />;
```

```tsx
return <AdminSettingsPanel settings={adminPreviewFixtures.settings} />;
```

- [ ] **Step 6: Run test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-audit-settings.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 5**

```powershell
git add -- components/features/admin/AdminAuditTimeline.tsx components/features/admin/AdminSettingsPanel.tsx components/features/admin/admin-audit-settings.test.mjs app/admin/audit-logs/page.tsx app/admin/settings/page.tsx
git commit -m "Build admin audit and settings screens"
```

---

### Task 6: Live Users and Dashboard Coherence

**Files:**
- Modify: `components/features/admin/UserManagementTable.tsx`
- Modify: `components/features/admin/UserDetailDrawer.tsx`
- Modify: `app/admin/users/page.tsx`
- Modify: `components/features/admin/AdminOverview.tsx`
- Create: `components/features/admin/admin-live-coherence.test.mjs`

**Interfaces:**
- Preserves: `dashboardService.listUsers`, `changeUserRole`, `changeAccountStatus`
- Preserves: `UserManagementTable` callback signatures
- Consumes: Task 3 shared primitives

- [ ] **Step 1: Write the failing coherence test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('users remains live while dashboard and users share admin hierarchy', () => {
  const route = fs.readFileSync('app/admin/users/page.tsx', 'utf8');
  const table = fs.readFileSync('components/features/admin/UserManagementTable.tsx', 'utf8');
  const dashboard = fs.readFileSync('components/features/admin/AdminOverview.tsx', 'utf8');
  assert.match(route, /dashboardService\.listUsers/);
  assert.match(route, /dashboardService\.changeUserRole/);
  assert.match(route, /dashboardService\.changeAccountStatus/);
  assert.doesNotMatch(route, /adminPreviewFixtures/);
  assert.match(table, /AdminPageHeading/);
  assert.match(dashboard, /AdminPageHeading/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-live-coherence.test.mjs components/features/admin/user-management.test.mjs
```

Expected: FAIL only on the new shared hierarchy assertions.

- [ ] **Step 3: Recompose Users without changing data flow**

Add `AdminPageHeading` above the existing live filters/table and use the unified card, status, spacing, and responsive-overflow language. Preserve all current query parsing, actions, toast failure behavior, reason dialog behavior, pagination, and safe detail fields. Wrap the wide table in `overflow-x-auto`; do not remove labelled filters.

- [ ] **Step 4: Align Dashboard heading**

Add:

```tsx
<AdminPageHeading
  eyebrow="Platform command center"
  title="Welcome back, Admin"
  description="Track learning operations, people, and platform performance."
/>
```

Keep all existing approved Dashboard fixture values, charts, lists, and responsive grids.

- [ ] **Step 5: Run live workflow regression tests**

```powershell
node --test components/features/admin/admin-live-coherence.test.mjs components/features/admin/user-management.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/features/admin/admin-dashboard-reference.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit Task 6**

```powershell
git add -- components/features/admin/UserManagementTable.tsx components/features/admin/UserDetailDrawer.tsx app/admin/users/page.tsx components/features/admin/AdminOverview.tsx components/features/admin/admin-live-coherence.test.mjs
git commit -m "Polish live admin workflows"
```

---

### Task 7: Full Admin Verification

**Files:**
- Modify only files from Tasks 1–6 when a verification defect is reproduced by a failing test.

**Interfaces:**
- Verifies every route, fixture, shell, and live workflow interface.

- [ ] **Step 1: Run focused Node tests**

```powershell
node --test components/features/admin/admin-workspace-unified.test.mjs components/features/admin/admin-courses-teachers.test.mjs components/features/admin/admin-payroll-reports.test.mjs components/features/admin/admin-audit-settings.test.mjs components/features/admin/admin-live-coherence.test.mjs components/features/admin/admin-dashboard-charts.test.mjs components/features/admin/admin-dashboard-reference.test.mjs components/features/admin/admin-dashboard-workspace.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/features/admin/user-management.test.mjs components/layout/dashboard-shell.test.mjs lib/admin/dashboard-mock.test.mjs lib/admin/fixtures.test.mjs
```

Expected: all tests pass.

- [ ] **Step 2: Run static verification**

```powershell
npx eslint app/admin components/features/admin lib/admin types/admin.ts types/admin-dashboard.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: every command exits 0.

- [ ] **Step 3: Perform route and browser QA**

Visit every route from the unified sidebar. At 390px, 768px, 1280px, and 1440px verify labelled drawer behavior, selected-route state, no EDS identity, no placeholder cards, long-name safety, no page overflow, readable tables/cards/charts, visible focus, preview labels, disabled Settings controls, and explicit Users loading/empty/error states.

- [ ] **Step 4: Commit reproduced verification fixes**

For each defect, add a failing regression test, verify RED, apply the smallest fix, rerun GREEN, and stage only the affected admin files:

```powershell
git add -- app/admin components/features/admin lib/admin types/admin.ts types/admin-dashboard.ts
git commit -m "Verify unified admin workspace"
```
