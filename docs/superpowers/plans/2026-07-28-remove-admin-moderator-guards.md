# Admin and Moderator Guard Removal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Temporarily remove the admin and moderator route and action role guards.

**Architecture:** The two protected layouts will render their existing workspace shells without loading a session, using temporary static display names. The moderator review action will retain validation, service invocation, error handling, and revalidation while dropping only its role check.

**Tech Stack:** Next.js App Router, React, TypeScript, Node test runner

## Global Constraints

- Keep shared session guard utilities, authentication routes, and sign-in pages unchanged.
- Keep review-decision input validation unchanged.
- Introduce no replacement authorization mechanism.
- Keep dashboard data request-time rendered with `export const dynamic = 'force-dynamic'` on both layouts.

---

### Task 1: Remove Scoped Dashboard Guards

**Files:**
- Create: `app/dashboard-guards.test.mjs`
- Modify: `components/features/admin/user-management.test.mjs`
- Modify: `lib/session/guards.test.mjs`
- Modify: `app/admin/layout.tsx`
- Modify: `app/moderator/layout.tsx`
- Modify: `app/moderator/course-review/[courseId]/actions.ts`

**Interfaces:**
- Consumes: `AdminWorkspace`, `ModeratorWorkspaceShell`, and `dashboardService.decideCourseReview`
- Produces: unguarded admin and moderator layouts and an unguarded moderator review action

- [ ] **Step 1: Write the failing regression test**

```js
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guardedFiles = [
  'app/admin/layout.tsx',
  'app/moderator/layout.tsx',
  'app/moderator/course-review/[courseId]/actions.ts',
];

test('admin and moderator entry points do not use dashboard role guards', async () => {
  for (const file of guardedFiles) {
    const source = await readFile(file, 'utf8');
    assert.doesNotMatch(source, /requireDashboardRole/, file);
  }
});
```

- [ ] **Step 2: Run the regression test and verify the current guards make it fail**

Run: `node --test app/dashboard-guards.test.mjs`

Expected: FAIL because the scoped layouts and action contain `requireDashboardRole`.

- [ ] **Step 3: Remove the layout guards and preserve request-time rendering**

Change `app/admin/layout.tsx` to:

```tsx
import { ReactNode } from 'react';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminWorkspace displayName="Admin">{children}</AdminWorkspace>;
}
```

Change `app/moderator/layout.tsx` to:

```tsx
import { ReactNode } from 'react';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default function ModeratorLayout({ children }: ModeratorLayoutProps) {
  return (
    <ModeratorWorkspaceShell displayName="Moderator" header={null}>
      {children}
    </ModeratorWorkspaceShell>
  );
}
```

- [ ] **Step 4: Remove the review-action guard**

Delete the `requireDashboardRole` import and its awaited call from `app/moderator/course-review/[courseId]/actions.ts`. Do not change validation, service invocation, error handling, or revalidation.

- [ ] **Step 5: Run focused and project verification**

Run:

```powershell
node --test app/dashboard-guards.test.mjs
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit with code 0.

- [ ] **Step 6: Commit**

```powershell
git add -- app/dashboard-guards.test.mjs app/admin/layout.tsx app/moderator/layout.tsx 'app/moderator/course-review/[courseId]/actions.ts'
git commit -m "fix: temporarily remove dashboard role guards"
```

