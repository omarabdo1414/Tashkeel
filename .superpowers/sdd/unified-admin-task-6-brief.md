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

