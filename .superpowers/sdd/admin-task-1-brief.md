# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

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
