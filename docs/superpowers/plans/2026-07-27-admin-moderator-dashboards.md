# Admin and Moderator Dashboards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver role-protected, responsive Admin and Moderator dashboards using the established Tashkeel dashboard language and Strapi-backed service boundaries.

**Architecture:** Stabilize shared operational primitives first, then give Admin and Moderator independent feature ownership over disjoint route and component directories. A server-only session guard and typed dashboard services are shared boundaries; Strapi custom routes, policies, and workflow services authorize every mutation and create audit records.

**Tech Stack:** Next.js 16 App Router, TypeScript 5, Tailwind CSS 3, shadcn/Radix UI, Lucide, Recharts, Strapi 5, Users & Permissions, Node test runner, Playwright.

## Global Constraints

- Preserve `/teacher` routes while displaying “Tutor” in interface copy.
- Map frontend `TUTOR` to the current Strapi `system_role` value `Instructor`; map `ADMIN` to `App Admin` at the service/session boundary.
- Keep the green primary, orange accent, white surfaces, subtle borders, restrained shadows, and 8px maximum operational card radius.
- Reuse the existing shadcn/Radix components; do not add daisyUI or a second dashboard theme.
- Do not modify `app/student/signin/page.tsx` or unrelated uncommitted backend schema work.
- Store no Strapi JWT in `localStorage`; Next.js reads the HttpOnly session cookie only on the server.
- Enforce every sensitive permission in Strapi policies and services; frontend checks only improve navigation and rendering.
- Require a written reason for rejection, requested changes, suspension, and escalation.
- Do not build a financial dashboard unless a real payment data source is found.

---

## File Structure

| Path | Responsibility |
| --- | --- |
| `types/dashboard.ts` | Role, status, pagination, operation, and dashboard response contracts. |
| `lib/dashboard/status.ts` | Central status labels and semantic style mappings. |
| `lib/dashboard/service.ts` | Server-only normalized Strapi calls and fixture selection. |
| `components/layout/DashboardShell.tsx` | Responsive accessible sidebar container. |
| `components/layout/SidebarNav.tsx` | Route-driven navigation with active semantics. |
| `components/shared/OperationalState.tsx` | Loading, error, forbidden, and empty state composition. |
| `components/shared/ReasonDialog.tsx` | Required-reason mutation confirmation dialog. |
| `components/features/admin/**` | Admin-only pages, overview panels, user management, and analytics. |
| `components/features/moderator/**` | Moderator-only overview, queues, and decision workflows. |
| `app/admin/**`, `app/moderator/**` | Thin guarded route composition. |
| `lib/session/guards.ts` | Server session and role guard contract. |
| `G:/Tashkeel/tashkeel_backend/src/**` | Policies, custom routes, controllers, and services for roles/workflows. |

### Task 1: Add typed operational contracts and status mappings

**Files:**
- Create: `types/dashboard.ts`
- Create: `lib/dashboard/status.ts`
- Test: `lib/dashboard/status.test.mjs`

**Interfaces:**
- Produces `ApplicationRole`, `AccountStatus`, `ModerationStatus`, `PaginatedResult<T>`, `AdminOverview`, `ModeratorOverview`, `StatusPresentation`, and `getStatusPresentation(status)`.

- [ ] **Step 1: Write the failing status mapping test**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { getStatusPresentation } from './status';

test('maps escalation and suspended statuses to visible text styles', () => {
  assert.deepEqual(getStatusPresentation('ESCALATED'), {
    label: 'Escalated', tone: 'warning'
  });
  assert.deepEqual(getStatusPresentation('SUSPENDED'), {
    label: 'Suspended', tone: 'destructive'
  });
});
```

- [ ] **Step 2: Run the focused test to confirm the missing module fails**

Run: `node --test lib/dashboard/status.test.mjs`

Expected: `ERR_MODULE_NOT_FOUND` for `./status`.

- [ ] **Step 3: Add the domain types and the exhaustive mapping**

```ts
export type ApplicationRole = 'STUDENT' | 'TUTOR' | 'MODERATOR' | 'ADMIN';
export const systemRoleToApplicationRole = {
  Student: 'STUDENT', Instructor: 'TUTOR', Moderator: 'MODERATOR', 'App Admin': 'ADMIN'
} as const;
export type AccountStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'DISABLED';
export type ModerationStatus = 'PENDING' | 'IN_REVIEW' | 'CHANGES_REQUESTED' | 'APPROVED' | 'REJECTED' | 'ESCALATED';
export interface StatusPresentation { label: string; tone: 'neutral' | 'success' | 'warning' | 'destructive'; }
```

Implement `getStatusPresentation` as a `Record<AccountStatus | ModerationStatus, StatusPresentation>` and throw for an unknown status so new backend values cannot silently render incorrectly.

- [ ] **Step 4: Re-run the focused test**

Run: `node --test lib/dashboard/status.test.mjs`

Expected: `1 passing`.

- [ ] **Step 5: Commit this isolated contract**

Run: `git add types/dashboard.ts lib/dashboard/status.ts lib/dashboard/status.test.mjs && git commit -m "feat: add dashboard status contracts"`

### Task 2: Stabilize the shared accessible dashboard shell

**Files:**
- Modify: `components/layout/DashboardShell.tsx`
- Modify: `components/layout/SidebarNav.tsx`
- Modify: `components/shared/PageHeader.tsx`
- Create: `components/shared/OperationalState.tsx`
- Test: `components/layout/dashboard-shell.test.mjs`

**Interfaces:**
- Consumes `NavItem` with `{ id, label, icon, href }`.
- Produces a Shell that accepts `onNavigate?: () => void`, uses a Radix `Sheet` on mobile, and renders `aria-current="page"` for the active link.

- [ ] **Step 1: Write static interaction-contract tests**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('sidebar uses route links and current-page semantics', () => {
  const source = fs.readFileSync('components/layout/SidebarNav.tsx', 'utf8');
  assert.match(source, /aria-current={isActive \? 'page' : undefined}/);
  assert.match(source, /href={item.href}/);
});
```

- [ ] **Step 2: Run the test and observe the current local-tab implementation fail**

Run: `node --test components/layout/dashboard-shell.test.mjs`

Expected: assertion failure because `href` and `aria-current` are absent.

- [ ] **Step 3: Implement the route-driven accessible shell**

Replace mobile overlay state with `Sheet`, turn sidebar buttons into `next/link` links, reserve `pb-28` for the footer, close the Sheet after a link click, and make `PageHeader` use `flex-col sm:flex-row` with `items-start sm:items-center`. Add `OperationalState` variants:

```ts
type OperationalStateProps =
  | { kind: 'loading'; label: string }
  | { kind: 'empty'; title: string; description: string; action?: ReactNode }
  | { kind: 'error'; title: string; message: string; onRetry?: () => void }
  | { kind: 'forbidden'; title?: string; description?: string };
```

- [ ] **Step 4: Re-run the shell test and lint edited files**

Run: `node --test components/layout/dashboard-shell.test.mjs && npx eslint components/layout/DashboardShell.tsx components/layout/SidebarNav.tsx components/shared/PageHeader.tsx components/shared/OperationalState.tsx`

Expected: exit code `0`.

- [ ] **Step 5: Commit the shared primitive update**

Run: `git add components/layout components/shared/PageHeader.tsx components/shared/OperationalState.tsx components/layout/dashboard-shell.test.mjs types/common.ts && git commit -m "feat: improve dashboard shell accessibility"`

### Task 3: Build the session guard and typed dashboard service boundary

**Files:**
- Create: `lib/session/guards.ts`
- Create: `lib/dashboard/service.ts`
- Create: `lib/dashboard/fixtures.ts`
- Test: `lib/session/guards.test.mjs`

**Interfaces:**
- Produces `requireDashboardRole(roles: ApplicationRole[]): Promise<SafeSession>`.
- Produces `dashboardService.getAdminOverview()`, `getModeratorOverview()`, `listUsers(query)`, `listReviewQueue(query)`, and typed mutation methods.
- `SafeSession` contains only `id`, `displayName`, `role`, and `status`.

- [ ] **Step 1: Write failing authorization tests**

```js
test('rejects a tutor from the admin area', async () => {
  await assert.rejects(
    () => requireDashboardRole(['ADMIN'], { role: 'TUTOR', status: 'ACTIVE' }),
    /FORBIDDEN/
  );
});
```

- [ ] **Step 2: Run the guard test**

Run: `node --test lib/session/guards.test.mjs`

Expected: `ERR_MODULE_NOT_FOUND` for `./guards`.

- [ ] **Step 3: Implement server-only session retrieval and service normalization**

Use `import 'server-only'`, retrieve the cookie in a server function, call the Strapi safe-current-user endpoint with the cookie-derived token, redirect only for unauthenticated requests, and throw a `ForbiddenDashboardError` for wrong role/status. `service.ts` must map Strapi responses to `types/dashboard.ts`; only `fixtures.ts` may contain development records and is selected through `DASHBOARD_DATA_SOURCE=fixtures`.

- [ ] **Step 4: Run guard test plus TypeScript checking**

Run: `node --test lib/session/guards.test.mjs && npx tsc --noEmit --incremental false`

Expected: exit code `0`.

- [ ] **Step 5: Commit session and service boundary**

Run: `git add lib/session lib/dashboard types/dashboard.ts lib/session/guards.test.mjs && git commit -m "feat: add guarded dashboard service boundary"`

### Task 4: Implement the Admin overview and application user management

**Files:**
- Create: `app/admin/layout.tsx`
- Modify: `app/admin/dashboard/page.tsx`
- Modify: `app/admin/users/page.tsx`
- Create: `components/features/admin/AdminOverview.tsx`
- Create: `components/features/admin/UserManagementTable.tsx`
- Create: `components/features/admin/UserDetailDrawer.tsx`
- Create: `components/shared/ReasonDialog.tsx`
- Test: `components/features/admin/user-management.test.mjs`

**Interfaces:**
- Consumes `dashboardService.listUsers({ page, search, role, confirmed, blocked, status })`.
- Consumes `dashboardService.changeUserRole(id, role)` and `dashboardService.changeAccountStatus(id, status, reason)`.
- Produces Admin cards for users, students, approved Tutors, pending Tutor approvals, published/review courses, enrollments, reports; signup/enrollment charts; action queue; activity list.

- [ ] **Step 1: Write failing Admin interaction tests**

```js
test('suspension cannot submit without a written reason', () => {
  const source = fs.readFileSync('components/shared/ReasonDialog.tsx', 'utf8');
  assert.match(source, /reason\.trim\(\)\.length === 0/);
  assert.match(source, /requiredReason/);
});
```

- [ ] **Step 2: Run the Admin-focused test**

Run: `node --test components/features/admin/user-management.test.mjs`

Expected: module/file read failure because the dialog does not exist.

- [ ] **Step 3: Implement the Admin feature files**

Use `requireDashboardRole(['ADMIN'])` in the layout. Render `OperationalState` for loading/error/forbidden/empty results. Build compact `StatCard` metrics and accessible Recharts summaries. Add search/filter controls with labels, a horizontally scrollable/captioned `DataTable`, safe detail drawer fields, and `ReasonDialog` for status changes. Show role changes in a confirmation dialog. Never render passwords, JWTs, tokens, or profile secrets.

- [ ] **Step 4: Run Admin tests, lint, and type checking**

Run: `node --test components/features/admin/user-management.test.mjs && npx eslint app/admin components/features/admin components/shared/ReasonDialog.tsx && npx tsc --noEmit --incremental false`

Expected: exit code `0`.

- [ ] **Step 5: Commit Admin-only files**

Run: `git add app/admin components/features/admin components/shared/ReasonDialog.tsx components/features/admin/user-management.test.mjs && git commit -m "feat: build admin dashboard and user management"`

### Task 5: Implement the Moderator dashboard, queue, and decision dialog

**Files:**
- Create: `app/moderator/layout.tsx`
- Create: `app/moderator/dashboard/page.tsx`
- Create: `app/moderator/course-review/page.tsx`
- Create: `app/moderator/course-review/[courseId]/page.tsx`
- Create: `components/features/moderator/ModeratorOverview.tsx`
- Create: `components/features/moderator/CourseReviewQueue.tsx`
- Create: `components/features/moderator/ReviewDecisionDialog.tsx`
- Test: `components/features/moderator/review-decision.test.mjs`

**Interfaces:**
- Consumes `requireDashboardRole(['MODERATOR'])` and `dashboardService.listReviewQueue(query)`.
- Consumes `dashboardService.decideCourseReview({ courseId, decision, reason })`.
- Accepts only `APPROVED`, `REJECTED`, `CHANGES_REQUESTED`, or `ESCALATED` as decision values.

- [ ] **Step 1: Write failing Moderator decision tests**

```js
test('requires a reason for requested changes, rejection, and escalation', () => {
  const source = fs.readFileSync('components/features/moderator/ReviewDecisionDialog.tsx', 'utf8');
  assert.match(source, /requiresReason/);
  assert.match(source, /CHANGES_REQUESTED/);
  assert.match(source, /ESCALATED/);
});
```

- [ ] **Step 2: Run the focused test**

Run: `node --test components/features/moderator/review-decision.test.mjs`

Expected: file read failure because the feature is absent.

- [ ] **Step 3: Implement Moderator pages and workflow UI**

Render metrics for review queue, Tutor verifications, content reports, reported users, escalations, weekly completions, and review time. Provide the declared sidebar destinations. The course detail is read-only, includes metadata/curriculum/resources/assignments/completeness checklist, and opens `ReviewDecisionDialog`. Rejection, changes requested, and escalation require text; approval does not. No control edits course content, changes users’ roles, or applies permanent sanctions.

- [ ] **Step 4: Run Moderator tests and static checks**

Run: `node --test components/features/moderator/review-decision.test.mjs && npx eslint app/moderator components/features/moderator && npx tsc --noEmit --incremental false`

Expected: exit code `0`.

- [ ] **Step 5: Commit Moderator-only files**

Run: `git add app/moderator components/features/moderator components/features/moderator/review-decision.test.mjs && git commit -m "feat: build moderator review dashboard"`

### Task 6: Implement protected Strapi Admin and Moderator workflows

**Files:**
- Create: `G:/Tashkeel/tashkeel_backend/src/policies/has-application-role.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/policies/is-active-account.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/platform-admin/routes/platform-admin.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/platform-admin/controllers/platform-admin.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/platform-admin/services/platform-admin.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/moderation/routes/moderation.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/moderation/controllers/moderation.ts`
- Create: `G:/Tashkeel/tashkeel_backend/src/api/moderation/services/moderation.ts`
- Test: `G:/Tashkeel/tashkeel_backend/src/api/moderation/services/moderation.test.ts`

**Interfaces:**
- `hasApplicationRole(roles: ('Student' | 'Instructor' | 'Moderator' | 'App Admin')[])` reads `policyContext.state.user.system_role`.
- `platformAdmin.changeAccountStatus(actor, userId, status, reason)` and `changeRole(actor, userId, role)` append audit entries.
- `moderation.decideCourseReview(actor, courseId, decision, reason)` prevents self-review and records notification/history/audit in one service transaction.

- [ ] **Step 1: Write failing service tests for authorization and transitions**

```ts
it('rejects a moderator who reviews their own course', async () => {
  await expect(service.decideCourseReview(moderatorActor, ownedCourseId, 'APPROVED')).rejects.toMatchObject({ status: 403 });
});
it('rejects requested changes without a reason', async () => {
  await expect(service.decideCourseReview(moderatorActor, courseId, 'CHANGES_REQUESTED', '')).rejects.toMatchObject({ status: 400 });
});
```

- [ ] **Step 2: Run the backend test to prove the absent service fails**

Run: `npm run test -- moderation.test.ts`

Expected: command fails until a backend test script is added; record the exact existing runner before adding a scoped test script.

- [ ] **Step 3: Implement policies, explicit routes, controllers, and services**

Policies must return false for unauthenticated, inactive, or wrong-role users. They use the persisted Strapi strings `Student`, `Instructor`, `Moderator`, and `App Admin`; `Instructor` is rendered as Tutor only in frontend copy. Routes attach both policies and do not expose generic CRUD mutations. Controllers validate request shapes, invoke a service, sanitize output, and use `ctx.forbidden()` / `ctx.badRequest()` responses. Services validate role, ownership, allowed transition, and required reason before mutation; write moderation history, Tutor notification, and audit event after a valid decision. Admin overrides require an explicit reason and are audited.

- [ ] **Step 4: Run focused backend tests and build**

Run: `npm run test -- moderation.test.ts && npm run build`

Expected: exit code `0`, with all authorization cases passing.

- [ ] **Step 5: Commit only intentional backend workflow files**

Run: `git -C G:/Tashkeel/tashkeel_backend add src/policies src/api/platform-admin src/api/moderation && git -C G:/Tashkeel/tashkeel_backend commit -m "feat: add protected admin and moderation workflows"`

### Task 7: Run authorization, accessibility, responsive, and production verification

**Files:**
- Create: `tests/e2e/dashboard-authorization.spec.ts`
- Create: `tests/e2e/dashboard-responsive.spec.ts`
- Modify: `package.json`

**Interfaces:**
- Adds scripts `test:unit` and `test:e2e`; does not modify runtime authentication behavior.

- [ ] **Step 1: Write failing Playwright coverage**

```ts
test('a Tutor is denied from admin and moderator routes', async ({ page }) => {
  await loginAs(page, 'tutor');
  await page.goto('/admin/dashboard');
  await expect(page.getByText(/not authorized/i)).toBeVisible();
  await page.goto('/moderator/dashboard');
  await expect(page.getByText(/not authorized/i)).toBeVisible();
});
```

- [ ] **Step 2: Run Playwright before implementation is complete**

Run: `npx playwright test tests/e2e/dashboard-authorization.spec.ts`

Expected: fails because the dashboard routes/fixtures or test setup are incomplete.

- [ ] **Step 3: Add deterministic fixture-backed role setup and responsive assertions**

Add Student, Tutor, Moderator, and Admin cases; test mobile 375px navigation open/close, no console errors, visible headings, and no horizontal page overflow. Assert keyboard focus can enter/leave dialogs and that required-reason submissions stay disabled until valid.

- [ ] **Step 4: Run final frontend and backend verification**

Run: `npm run lint && npx tsc --noEmit --incremental false && npm run test:unit && npm run build && npx playwright test && npm -C G:/Tashkeel/tashkeel_backend run build`

Expected: all commands exit `0`. If a pre-existing failure remains, report its exact command and output separately rather than classifying it as a dashboard regression.

- [ ] **Step 5: Commit test configuration and tests**

Run: `git add package.json tests/e2e && git commit -m "test: cover dashboard authorization and responsive flows"`

## Coverage Review

- Shared visual system, responsive shell, role routing, typed services, Admin overview/user management, Moderator queue/decision UX, Strapi authorization, audit history, notifications, and verification are each assigned to a task.
- Financial widgets are intentionally excluded unless a real payment source is discovered.
- Tutor route renaming and unrelated student sign-in work remain outside this plan.
