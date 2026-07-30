# Global Constraints

- Keep `components/student/StudentShell.tsx` unchanged.
- Do not introduce a cross-role workspace shell.
- Preserve every existing `/teacher/**` URL.
- Remove “EDS” branding and use the real Tashkeel logo.
- Use `#fbfbf9`, white/slate surfaces, emerald primary states, orange pending/schedule states, and red only for destructive/high-risk states.
- Use a 260px desktop sidebar and a centered content rail no wider than 1460px.
- Logout must POST `/api/auth/logout`.
- Keep `/teacher/signin` and `/teacher/forgot-password` outside the workspace shell.
- Use deterministic initials instead of remote avatars.

### Task 2: Independent Teacher Shell and Route Group

**Files:**
- Create: `components/teacher/TeacherShell.tsx`
- Create: `components/teacher/TeacherWorkspaceStates.tsx`
- Create: `components/teacher/teacher-shell.test.mjs`
- Create: `app/teacher/(workspace)/layout.tsx`
- Create: `app/teacher/(workspace)/loading.tsx`
- Create: `app/teacher/(workspace)/error.tsx`

**Interfaces:**
- Consumes: `TeacherIdentity`, navigation exports, `/api/auth/logout`
- Produces: `TeacherShell`, `TeacherWorkspaceSkeleton`, `TeacherEmptyState`, `TeacherErrorState`

- [ ] **Step 1: Write the failing shell test**

Assert source contracts for the Tashkeel logo/wordmark, absence of legacy branding and shared role shells, warm canvas, 260px sidebar, 1460px rail, labelled mobile navigation, real links, identity initials, and logout API POST.

```js
assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
assert.doesNotMatch(source, /\bEDS\b|StudentShell|DashboardShell|SidebarNav|auth-token/);
assert.match(source, /w-\[260px\]/);
assert.match(source, /max-w-\[1460px\]/);
assert.match(source, /fetch\(['"]\/api\/auth\/logout['"], \{ method: ['"]POST['"] \}\)/);
```

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/teacher/teacher-shell.test.mjs`

Expected: FAIL because `TeacherShell.tsx` is absent.

- [ ] **Step 3: Implement the standalone shell**

```tsx
export interface TeacherShellProps {
  identity: TeacherIdentity;
  children: React.ReactNode;
}

export default function TeacherShell({ identity, children }: TeacherShellProps) {
  // Render an instructor-owned sidebar/drawer/topbar using teacherNavigation.
  // Use the exact canvas, sidebar, rail, card, and focus recipes from the design spec.
}
```

Use Radix-backed `Sheet`, `SheetTitle`, `SheetDescription`, and `SheetClose` for mobile focus/Escape behavior. Route clicks close the sheet. Failed logout announces an error inside the retained shell; successful logout replaces the URL with `/teacher/signin`.

- [ ] **Step 4: Implement grouped layout and shell-preserving states**

```tsx
export default function TeacherWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <TeacherShell identity={teacherWorkspaceFixture.identity}>{children}</TeacherShell>;
}
```

`loading.tsx` renders `TeacherWorkspaceSkeleton`. `error.tsx` is a client component that renders `TeacherErrorState` with `reset`.

- [ ] **Step 5: Run shell test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

```powershell
git add -- components/teacher app/teacher/'(workspace)'/layout.tsx app/teacher/'(workspace)'/loading.tsx app/teacher/'(workspace)'/error.tsx
git commit -m "Build independent Tashkeel instructor shell"
```
