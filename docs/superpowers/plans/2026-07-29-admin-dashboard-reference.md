# Admin Dashboard Reference Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/admin/dashboard` as a faithful responsive Tashkeel dashboard using deterministic typed mock data.

**Architecture:** A dashboard fixture module owns all mock values and validation-friendly types. `AdminOverview` becomes the server-rendered composition, while a focused client chart module owns Recharts. `AdminWorkspace` uses pathname-aware metadata and navigation only for the dashboard route so other admin pages keep their current presentation.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS 4, daisyUI 5, Lucide React, Recharts, Node test runner

## Global Constraints

- Change only the `/admin/dashboard` experience and dashboard-specific presentation.
- Preserve every other admin route and its existing behavior.
- Do not call `dashboardService.getAdminOverview()` from the dashboard.
- Use deterministic typed mock data matching the supplied reference.
- Do not add live mutations or imply that preview controls persist data.
- Keep the page responsive with no horizontal page overflow.
- Preserve visible keyboard focus and reduced-motion behavior.

---

### Task 1: Typed Dashboard Mock Data

**Files:**
- Create: `types/admin-dashboard.ts`
- Create: `lib/admin/dashboard-mock.ts`
- Create: `lib/admin/dashboard-mock.test.mjs`

**Interfaces:**
- Produces: `AdminDashboardMock` and `adminDashboardMock`
- Consumes: no service or network data

- [ ] **Step 1: Write the failing fixture contract test**

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const fixtureSource = readFileSync(
  new URL('./dashboard-mock.ts', import.meta.url),
  'utf8',
);

test('dashboard fixture contains complete deterministic reference data', () => {
  assert.match(fixtureSource, /adminDashboardMock/);
  assert.match(fixtureSource, /Total Courses/);
  assert.match(fixtureSource, /Total Users/);
  assert.match(fixtureSource, /Total Teachers/);
  assert.match(fixtureSource, /Total Revenue/);
  assert.match(fixtureSource, /JavaScript for Beginners/);
  assert.match(fixtureSource, /React Basics/);
  assert.match(fixtureSource, /John Doe/);
  assert.match(fixtureSource, /Recent activity/);
  assert.doesNotMatch(fixtureSource, /fetch\(|axios|dashboardService/);
});
```

- [ ] **Step 2: Run the fixture test and verify RED**

Run:

```powershell
node --test lib/admin/dashboard-mock.test.mjs
```

Expected: FAIL because `lib/admin/dashboard-mock.ts` does not exist.

- [ ] **Step 3: Define exact dashboard types**

Create `types/admin-dashboard.ts` with:

```ts
export type DashboardMetricTone = 'orange' | 'green' | 'amber' | 'purple';
export type DashboardCourseStatus = 'Published' | 'Draft';
export type DashboardActivityTone = 'green' | 'orange' | 'purple' | 'amber';

export interface AdminDashboardMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  tone: DashboardMetricTone;
  icon: 'courses' | 'users' | 'teachers' | 'revenue';
}

export interface AdminDashboardTrendPoint {
  label: string;
  users: number;
  courses: number;
  revenue: number;
}

export interface AdminDashboardRole {
  label: string;
  percentage: number;
  count: number;
  color: string;
}

export interface AdminDashboardCourse {
  id: string;
  title: string;
  creator: string;
  status: DashboardCourseStatus;
  artwork: 'javascript' | 'react' | 'cpp' | 'python';
}

export interface AdminDashboardTeacher {
  id: string;
  name: string;
  courseCount: number;
  rating: number;
  initials: string;
}

export interface AdminDashboardActivity {
  id: string;
  description: string;
  occurred: string;
  tone: DashboardActivityTone;
  icon: 'course' | 'user' | 'teacher' | 'payment';
}

export interface AdminDashboardMock {
  metrics: AdminDashboardMetric[];
  trends: AdminDashboardTrendPoint[];
  roles: AdminDashboardRole[];
  courses: AdminDashboardCourse[];
  teachers: AdminDashboardTeacher[];
  activities: AdminDashboardActivity[];
}
```

- [ ] **Step 4: Implement the deterministic fixture**

Create `lib/admin/dashboard-mock.ts`, export `adminDashboardMock: AdminDashboardMock`, and include:

```ts
metrics: [
  { id: 'courses', label: 'Total Courses', value: '48', change: '+6 this month', tone: 'orange', icon: 'courses' },
  { id: 'users', label: 'Total Users', value: '1,248', change: '+120 this month', tone: 'green', icon: 'users' },
  { id: 'teachers', label: 'Total Teachers', value: '86', change: '+8 this month', tone: 'amber', icon: 'teachers' },
  { id: 'revenue', label: 'Total Revenue', value: '$24,560', change: '+12% this month', tone: 'purple', icon: 'revenue' },
],
roles: [
  { label: 'Students', percentage: 72, count: 898, color: '#16a34a' },
  { label: 'Teachers', percentage: 20, count: 250, color: '#f97316' },
  { label: 'Admins', percentage: 5, count: 62, color: '#6d4bd1' },
  { label: 'Others', percentage: 3, count: 38, color: '#f4b400' },
],
```

Add eight monthly trend points and the four exact course, teacher, and activity records from the reference.

- [ ] **Step 5: Run the fixture test and verify GREEN**

Run:

```powershell
node --test lib/admin/dashboard-mock.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit Task 1**

```powershell
git add -- types/admin-dashboard.ts lib/admin/dashboard-mock.ts lib/admin/dashboard-mock.test.mjs
git commit -m "Add admin dashboard mock data"
```

---

### Task 2: Dashboard Charts

**Files:**
- Modify: `components/features/admin/AdminActivityCharts.tsx`
- Create: `components/features/admin/admin-dashboard-charts.test.mjs`

**Interfaces:**
- Consumes: `trends: AdminDashboardTrendPoint[]`, `roles: AdminDashboardRole[]`
- Produces: `AdminActivityCharts({ trends, roles })`

- [ ] **Step 1: Write the failing chart composition test**

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(
  new URL('./AdminActivityCharts.tsx', import.meta.url),
  'utf8',
);

test('renders overview and user role charts from mock props', () => {
  assert.match(source, /Overview/);
  assert.match(source, /User Roles Distribution/);
  assert.match(source, /LineChart/);
  assert.match(source, /PieChart/);
  assert.match(source, /Total Users/);
  assert.doesNotMatch(source, /signupActivity|enrollmentActivity/);
});
```

- [ ] **Step 2: Run the chart test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-dashboard-charts.test.mjs
```

Expected: FAIL because the current chart module renders signup and enrollment charts.

- [ ] **Step 3: Rebuild the chart module**

Keep `'use client'`. Render:

```tsx
<section className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
  <article className="card border border-base-300 bg-base-100 shadow-sm">
    <div className="card-body">
      <h2 className="card-title text-base">Overview</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={trends}>{/* grid, axes, tooltip, three lines */}</LineChart>
      </ResponsiveContainer>
    </div>
  </article>
  <article className="card border border-base-300 bg-base-100 shadow-sm">
    <div className="card-body">
      <h2 className="card-title text-base">User Roles Distribution</h2>
      <PieChart>{/* donut segments and center total */}</PieChart>
    </div>
  </article>
</section>
```

Use orange, emerald, purple, and amber only for series/segment differentiation. Add `role="img"` and descriptive `aria-label` text to each chart region. Render a text legend so values remain understandable without color.

- [ ] **Step 4: Run the chart test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-dashboard-charts.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Commit Task 2**

```powershell
git add -- components/features/admin/AdminActivityCharts.tsx components/features/admin/admin-dashboard-charts.test.mjs
git commit -m "Build admin dashboard charts"
```

---

### Task 3: Dashboard Composition

**Files:**
- Modify: `components/features/admin/AdminOverview.tsx`
- Modify: `app/admin/dashboard/page.tsx`
- Create: `components/features/admin/admin-dashboard-reference.test.mjs`

**Interfaces:**
- Consumes: `adminDashboardMock`, `AdminActivityCharts`
- Produces: a deterministic server-rendered `/admin/dashboard`

- [ ] **Step 1: Write the failing dashboard composition test**

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const overview = readFileSync(new URL('./AdminOverview.tsx', import.meta.url), 'utf8');
const route = readFileSync(
  new URL('../../../app/admin/dashboard/page.tsx', import.meta.url),
  'utf8',
);

test('dashboard matches the approved reference hierarchy', () => {
  for (const label of ['Recent Courses', 'Top Teachers', 'Recent Activities']) {
    assert.match(overview, new RegExp(label));
  }
  assert.match(overview, /adminDashboardMock/);
  assert.match(overview, /grid-cols-1/);
  assert.match(overview, /xl:grid-cols-4/);
  assert.doesNotMatch(overview, /getAdminOverview|dashboardService/);
  assert.match(route, /AdminOverview/);
});
```

- [ ] **Step 2: Run the dashboard test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-dashboard-reference.test.mjs
```

Expected: FAIL because the current overview is service-backed and uses action queues.

- [ ] **Step 3: Recompose `AdminOverview`**

Render:

```tsx
<div className="space-y-5">
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {adminDashboardMock.metrics.map((metric) => (
      <article key={metric.id} className="card border border-base-300 bg-base-100 shadow-sm">
        {/* icon disc, label, value, positive change */}
      </article>
    ))}
  </section>
  <AdminActivityCharts
    trends={adminDashboardMock.trends}
    roles={adminDashboardMock.roles}
  />
  <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.05fr_1fr_1.1fr]">
    {/* recent courses, ranked teachers, recent activities */}
  </section>
</div>
```

Use daisyUI `card`, `badge`, `btn`, `avatar`, and `list` structures with Tailwind utilities. Course and activity artwork must be CSS/icon based; do not fetch remote images. Empty arrays render a short `No recent …` message.

- [ ] **Step 4: Simplify the route boundary**

Keep `app/admin/dashboard/page.tsx` server rendered:

```tsx
import AdminOverview from '@/components/features/admin/AdminOverview';

export default function AdminDashboardPage() {
  return <AdminOverview />;
}
```

Remove the service-oriented Suspense fallback because the dataset is local.

- [ ] **Step 5: Run dashboard and boundary tests**

Run:

```powershell
node --test components/features/admin/admin-dashboard-reference.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs
```

Expected: PASS; update the existing client-boundary test only if its assertions refer to the removed service props, while preserving the Recharts client boundary assertion.

- [ ] **Step 6: Commit Task 3**

```powershell
git add -- app/admin/dashboard/page.tsx components/features/admin/AdminOverview.tsx components/features/admin/admin-dashboard-reference.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs
git commit -m "Rebuild admin dashboard reference view"
```

---

### Task 4: Dashboard-Only Workspace Presentation

**Files:**
- Modify: `components/features/admin/AdminWorkspace.tsx`
- Create: `components/features/admin/admin-dashboard-workspace.test.mjs`

**Interfaces:**
- Consumes: `usePathname()`
- Preserves: `AdminWorkspace({ displayName, children })`
- Produces: dashboard-only welcome header and reference navigation labels

- [ ] **Step 1: Write the failing workspace scope test**

```js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('./AdminWorkspace.tsx', import.meta.url), 'utf8');

test('applies the reference welcome treatment only to the dashboard', () => {
  assert.match(source, /pathname === '\/admin\/dashboard'/);
  assert.match(source, /Welcome back/);
  assert.match(source, /what's happening in your platform today/);
  assert.match(source, /Search anything/);
  assert.match(source, /Super Admin/);
});
```

- [ ] **Step 2: Run the workspace test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-dashboard-workspace.test.mjs
```

Expected: FAIL because the current header is the generic `PageHeader`.

- [ ] **Step 3: Add the pathname-scoped header**

In `AdminWorkspace`, define:

```ts
const isReferenceDashboard = pathname === '/admin/dashboard';
```

For `isReferenceDashboard`, render a custom header containing the welcome copy, search input, notification indicator, avatar, name, and `Super Admin`. For all other paths, retain the existing `PageHeader` branch unchanged. Use accessible labels and ensure the search input collapses cleanly below desktop width.

- [ ] **Step 4: Run workspace regression tests**

Run:

```powershell
node --test components/features/admin/admin-dashboard-workspace.test.mjs components/layout/dashboard-shell.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```powershell
git add -- components/features/admin/AdminWorkspace.tsx components/features/admin/admin-dashboard-workspace.test.mjs
git commit -m "Add dashboard specific admin header"
```

---

### Task 5: Verification and Visual QA

**Files:**
- Modify only touched dashboard files if verification reveals a defect.

**Interfaces:**
- Verifies all interfaces from Tasks 1–4.

- [ ] **Step 1: Run focused Node tests**

```powershell
node --test lib/admin/dashboard-mock.test.mjs components/features/admin/admin-dashboard-charts.test.mjs components/features/admin/admin-dashboard-reference.test.mjs components/features/admin/admin-dashboard-workspace.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/layout/dashboard-shell.test.mjs
```

Expected: all tests pass.

- [ ] **Step 2: Run static verification**

```powershell
npx eslint app/admin/dashboard/page.tsx components/features/admin/AdminOverview.tsx components/features/admin/AdminActivityCharts.tsx components/features/admin/AdminWorkspace.tsx lib/admin/dashboard-mock.ts types/admin-dashboard.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit 0.

- [ ] **Step 3: Perform browser QA**

Run the local app and inspect `/admin/dashboard` at 390px, 768px, 1280px, and 1440px. Confirm:

- no horizontal page overflow;
- one, two, and four-column metric transitions;
- readable line and donut charts;
- stacked lower panels on narrow screens;
- visible keyboard focus;
- dashboard-only welcome header;
- other admin pages retain their generic headers.

- [ ] **Step 4: Commit verification fixes**

```powershell
git add -- app/admin/dashboard/page.tsx components/features/admin/AdminOverview.tsx components/features/admin/AdminActivityCharts.tsx components/features/admin/AdminWorkspace.tsx lib/admin/dashboard-mock.ts types/admin-dashboard.ts
git commit -m "Verify admin dashboard reference design"
```
