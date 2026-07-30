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

### Task 5: Instructor Verification

- [ ] **Step 1: Run automated verification**

```powershell
node --test components/teacher/teacher-navigation.test.mjs lib/teacherWorkspaceData.test.mjs components/teacher/teacher-shell.test.mjs app/teacher/teacher-workspace-routes.test.mjs app/api/auth/auth-routes.test.mjs
npx eslint app/teacher components/teacher components/features/teacher lib/teacherWorkspaceData.ts types/teacher.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit 0.

- [ ] **Step 2: Perform browser QA**

Check the instructor routes specified in the design spec at 390px, 768px, 1280px, and 1440px. Verify drawer focus/close, no clipping, long names, nested class activity, populated/loading/empty/error hierarchy, and visible focus.

- [ ] **Step 3: Commit verification fixes**

Stage only instructor verification changes and commit with `Verify instructor workspace redesign`.
