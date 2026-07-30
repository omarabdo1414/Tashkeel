# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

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
