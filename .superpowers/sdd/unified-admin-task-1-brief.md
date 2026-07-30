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

