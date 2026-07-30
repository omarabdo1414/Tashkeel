### Task 7: Full Admin Verification

**Files:**
- Modify only files from Tasks 1–6 when a verification defect is reproduced by a failing test.

**Interfaces:**
- Verifies every route, fixture, shell, and live workflow interface.

- [ ] **Step 1: Run focused Node tests**

```powershell
node --test components/features/admin/admin-workspace-unified.test.mjs components/features/admin/admin-courses-teachers.test.mjs components/features/admin/admin-payroll-reports.test.mjs components/features/admin/admin-audit-settings.test.mjs components/features/admin/admin-live-coherence.test.mjs components/features/admin/admin-dashboard-charts.test.mjs components/features/admin/admin-dashboard-reference.test.mjs components/features/admin/admin-dashboard-workspace.test.mjs components/features/admin/admin-overview-client-boundary.test.mjs components/features/admin/user-management.test.mjs components/layout/dashboard-shell.test.mjs lib/admin/dashboard-mock.test.mjs lib/admin/fixtures.test.mjs
```

Expected: all tests pass.

- [ ] **Step 2: Run static verification**

```powershell
npx eslint app/admin components/features/admin lib/admin types/admin.ts types/admin-dashboard.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: every command exits 0.

- [ ] **Step 3: Perform route and browser QA**

Visit every route from the unified sidebar. At 390px, 768px, 1280px, and 1440px verify labelled drawer behavior, selected-route state, no EDS identity, no placeholder cards, long-name safety, no page overflow, readable tables/cards/charts, visible focus, preview labels, disabled Settings controls, and explicit Users loading/empty/error states.

- [ ] **Step 4: Commit reproduced verification fixes**

For each defect, add a failing regression test, verify RED, apply the smallest fix, rerun GREEN, and stage only the affected admin files:

```powershell
git add -- app/admin components/features/admin lib/admin types/admin.ts types/admin-dashboard.ts
git commit -m "Verify unified admin workspace"
```
