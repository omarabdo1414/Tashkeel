# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

### Task 1: Independent Moderator Shell

**Files:**
- Create: `components/features/moderator/moderator-workspace-redesign.test.mjs`
- Modify: `components/features/moderator/ModeratorWorkspaceShell.tsx`

**Interfaces:**
- Preserves: `{ children, header, displayName }`
- Produces: `isModeratorRouteActive(pathname, href)`

- [ ] **Step 1: Write the failing shell test**

Assert logo/wordmark, absent EDS/legacy shell imports, warm canvas, 260px sidebar, 1460px rail, mobile drawer labels, profile/notifications, real route links, settings route, logout API POST, and nested review active state.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/moderator/moderator-workspace-redesign.test.mjs`

Expected: FAIL because the shell is legacy, exact-only, routes Settings to Notifications, and does not call logout API.

- [ ] **Step 3: Rewrite only the moderator shell**

```ts
export function isModeratorRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Navigation: Dashboard, Course Review, Tutor Verification, Content Reports, Reported Users, Escalations, History, Notifications, Settings. Implement moderator-owned sidebar/drawer/topbar. Successful logout goes to `/moderator/signin`; failure remains announced in-shell.

- [ ] **Step 4: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 5: Commit**

Stage Task 1 files only and commit with `Redesign moderator workspace shell`.
