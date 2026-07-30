# Admin Workspace Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign every admin route as an independent Tashkeel workspace with service-backed core workflows and typed preview screens.

**Architecture:** `AdminWorkspace` directly owns the admin-only shell; no cross-role shell is introduced. Dashboard and users retain dashboard-service calls. Courses, teachers, reports, payroll, audit logs, and settings use explicit admin fixtures and non-live controls.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS, daisyUI 5, Lucide, Recharts, Node test runner

## Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

---

### Task 1: Independent Admin Shell

**Files:**
- Create: `components/features/admin/admin-workspace-redesign.test.mjs`
- Modify: `components/features/admin/AdminWorkspace.tsx`

**Interfaces:**
- Preserves: `AdminWorkspace({ displayName, children })`
- Produces: exported `isAdminRouteActive(pathname, href)`

- [ ] **Step 1: Write the failing test**

Assert Tashkeel logo/wordmark, no EDS/shared legacy shell, warm canvas, 260px sidebar, 1460px rail, labelled mobile navigation, profile/notification top bar, all real admin hrefs, prefix-safe active logic, and logout API POST.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/admin/admin-workspace-redesign.test.mjs`

Expected: FAIL because the component uses the legacy shared shell and exact-only matching.

- [ ] **Step 3: Rewrite only `AdminWorkspace.tsx`**

```ts
export function isAdminRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Navigation order is Dashboard, Users, Courses, Teachers, Reports, Payroll, Audit activity, Settings. Implement an admin-owned sidebar/drawer/topbar using the exact approved visual recipes. Successful logout redirects to `/admin/signin`; failed logout remains in-shell with an announced error.

- [ ] **Step 4: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 5: Commit**

Stage the two Task 1 files only and commit with `Redesign admin workspace shell`.

### Task 2: Canonical Route, States, and Typed Admin Fixtures

**Files:**
- Create: `app/admin/admin-routes.test.mjs`
- Modify: `app/admin/page.tsx`
- Create: `app/admin/loading.tsx`
- Create: `app/admin/error.tsx`
- Create: `types/admin.ts`
- Create: `lib/admin/fixtures.ts`
- Create: `lib/admin/fixtures.test.mjs`
- Modify: `lib/dashboard/fixtures.ts` (admin members only)

**Interfaces:**
- Produces: typed course, teacher, report, payroll, audit, and settings fixtures
- Preserves: dashboard service fixture selection semantics

- [ ] **Step 1: Write failing route and fixture tests**

Assert `/admin` redirects to `/admin/dashboard`, state files preserve workspace content, each fixture collection has at least six records with varied statuses, dates are valid ISO values, ratings/counts/amounts are bounded, and admin trend series have at least eight points.

- [ ] **Step 2: Run tests and verify RED**

```powershell
node --test app/admin/admin-routes.test.mjs lib/admin/fixtures.test.mjs
```

Expected: FAIL because state/fixture modules and the canonical redirect are absent.

- [ ] **Step 3: Add exact fixture contracts**

```ts
export interface AdminCoursePreview { id: string; title: string; tutorName: string; category: string; status: 'PUBLISHED' | 'IN_REVIEW' | 'DRAFT'; enrollments: number; updatedAt: string; }
export interface AdminTeacherPreview { id: string; name: string; expertise: string[]; status: 'VERIFIED' | 'PENDING' | 'SUSPENDED'; activeCourses: number; learnerCount: number; rating: number; lastActiveAt: string; }
export interface AdminReportPreview { id: string; title: string; category: 'CONTENT' | 'ACCOUNT' | 'PAYMENT' | 'COURSE'; severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'; status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED'; ageHours: number; reportedAt: string; }
export interface AdminPayrollPreview { id: string; tutorName: string; period: string; grossAmount: number; status: 'PAID' | 'PENDING' | 'FAILED'; payoutAt?: string; }
export interface AdminAuditLogPreview { id: string; actor: string; action: string; target: string; risk: 'ROUTINE' | 'SENSITIVE' | 'HIGH'; occurredAt: string; }
```

- [ ] **Step 4: Implement redirect, states, and fixtures**

```tsx
export default function AdminHomePage() {
  redirect('/admin/dashboard');
}
```

`loading.tsx` renders an admin content skeleton. `error.tsx` is a client component with a retry button invoking `reset`. Add validated collections and expand admin trend fixture members without changing live-request behavior.

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 2 files and commit with `Add admin routes states and preview fixtures`.

### Task 3: Admin Preview Screens

**Files:**
- Create: `components/features/admin/AdminPageHeading.tsx`
- Create: `components/features/admin/AdminPreviewBadge.tsx`
- Create: `components/features/admin/AdminCoursesOverview.tsx`
- Create: `components/features/admin/AdminTeachersOverview.tsx`
- Create: `components/features/admin/AdminReportsOverview.tsx`
- Create: `components/features/admin/AdminPayrollOverview.tsx`
- Create: `components/features/admin/AdminAuditTimeline.tsx`
- Create: `components/features/admin/AdminSettingsPanel.tsx`
- Create: `components/features/admin/admin-preview-pages.test.mjs`
- Modify: `app/admin/courses/page.tsx`
- Modify: `app/admin/teachers/page.tsx`
- Modify: `app/admin/reports/page.tsx`
- Modify: `app/admin/payroll/page.tsx`
- Create: `app/admin/audit-logs/page.tsx`
- Create: `app/admin/settings/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures`
- Produces: six realistic admin operational screens

- [ ] **Step 1: Write failing component and route tests**

Assert visible Preview data labels; publishing/category/enrollment content; verification/workload/performance content; severity/category/age; payout status/history; actor/action/target/time; settings controls marked non-persistent; and disabled/absent non-backed mutation controls.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/admin/admin-preview-pages.test.mjs app/admin/admin-routes.test.mjs`

Expected: FAIL because components and two routes are absent and four routes still render debug content.

- [ ] **Step 3: Implement route compositions**

```tsx
export default function AdminCoursesPage() {
  return <AdminCoursesOverview courses={adminPreviewFixtures.courses} />;
}
export default function AdminAuditLogsPage() {
  return <AdminAuditTimeline entries={adminPreviewFixtures.auditLogs} />;
}
export default function AdminSettingsPage() {
  return <AdminSettingsPanel settings={adminPreviewFixtures.settings} />;
}
```

```tsx
export default function AdminTeachersPage() {
  return <AdminTeachersOverview teachers={adminPreviewFixtures.teachers} />;
}
export default function AdminReportsPage() {
  return <AdminReportsOverview reports={adminPreviewFixtures.reports} />;
}
export default function AdminPayrollPage() {
  return <AdminPayrollOverview payouts={adminPreviewFixtures.payroll} />;
}
```

- [ ] **Step 4: Implement admin-owned screens**

Use page heading, preview badge, four priority metric cards at most per first row, responsive tables/cards, text status labels, long-name-safe cells, and approved color semantics. Settings inputs are disabled or clearly local-only and contain no success notification.

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 3 admin paths and commit with `Build admin preview workspace screens`.

### Task 4: Service-Backed Admin Dashboard and Users

**Files:**
- Modify: `components/features/admin/AdminOverview.tsx`
- Modify: `components/features/admin/AdminActivityCharts.tsx`
- Modify: `components/features/admin/UserManagementTable.tsx`
- Modify: `components/features/admin/UserDetailDrawer.tsx`
- Modify: `app/admin/dashboard/page.tsx`
- Modify: `app/admin/users/page.tsx`
- Create: `components/features/admin/admin-live-workflows.test.mjs`

**Interfaces:**
- Preserves: `getAdminOverview`, `listUsers`, role/status server actions, safe fields, Recharts client boundary
- Produces: redesigned service-backed dashboard and user workflow

- [ ] **Step 1: Write failing workflow visual-contract tests**

Assert existing service calls and mutation validation remain, no fixture fallback appears, dashboard hierarchy includes action queue/trends/activity, user filters remain labelled, and tables expose safe overflow/card behavior.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/admin/admin-live-workflows.test.mjs`

Expected: FAIL on the new Tashkeel composition and responsive requirements.

- [ ] **Step 3: Recompose without changing data flow**

Dashboard order: page heading, four primary metrics, action queue, signup/enrollment trends, recent activity, secondary inventory. Users retains query parsing and server actions while adopting the admin card/table language. Drawers retain safe account fields and confirmation behavior.

- [ ] **Step 4: Run focused tests and verify GREEN**

```powershell
node --test components/features/admin/admin-live-workflows.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/features/admin/user-management.test.mjs
```

Expected: PASS.

- [ ] **Step 5: Commit**

Stage only Task 4 paths and commit with `Polish service backed admin workflows`.

### Task 5: Admin Verification

- [ ] **Step 1: Run technical verification**

```powershell
node --test app/admin/admin-routes.test.mjs components/features/admin/admin-workspace-redesign.test.mjs components/features/admin/admin-preview-pages.test.mjs components/features/admin/admin-live-workflows.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/features/admin/user-management.test.mjs lib/admin/fixtures.test.mjs
npx eslint app/admin components/features/admin lib/admin types/admin.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit 0.

- [ ] **Step 2: Perform browser QA**

At 390px, 768px, 1280px, and 1440px verify drawer behavior, nested activity, user table overflow, long names, metric hierarchy, chart readability, preview labels, focus visibility, and populated/loading/empty/error states.

- [ ] **Step 3: Commit verification fixes**

Stage only admin verification changes and commit with `Verify admin workspace redesign`.

