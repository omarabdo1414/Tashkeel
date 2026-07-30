# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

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
