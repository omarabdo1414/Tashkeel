# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

### Task 3: Admin Preview Screens

**Files:**
- Create: `components/features/admin/AdminPageHeading.tsx`
- Create: `components/features/admin/AdminPreviewBadge.tsx`
- Create: `components/features/admin/AdminCoursesOverview.tsx`
- Create: `components/features/admin/AdminTeachersOverview.tsx`
- Create: `components/features/admin/AdminReportsOverview.tsx`
- Create: `components/features/admin/AdminPayrollOverview.tsx`
- Create: `components/features/admin/AdminAuditTimeline.tsx`
- Create: `components/features/admin/AdminSettingsPanel.tsx`
- Create: `components/features/admin/admin-preview-pages.test.mjs`
- Modify: `app/admin/courses/page.tsx`
- Modify: `app/admin/teachers/page.tsx`
- Modify: `app/admin/reports/page.tsx`
- Modify: `app/admin/payroll/page.tsx`
- Create: `app/admin/audit-logs/page.tsx`
- Create: `app/admin/settings/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures`
- Produces: six realistic admin operational screens

- [ ] **Step 1: Write failing component and route tests**

Assert visible Preview data labels; publishing/category/enrollment content; verification/workload/performance content; severity/category/age; payout status/history; actor/action/target/time; settings controls marked non-persistent; and disabled/absent non-backed mutation controls.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/admin/admin-preview-pages.test.mjs app/admin/admin-routes.test.mjs`

Expected: FAIL because components and two routes are absent and four routes still render debug content.

- [ ] **Step 3: Implement route compositions**

```tsx
export default function AdminCoursesPage() {
  return <AdminCoursesOverview courses={adminPreviewFixtures.courses} />;
}
export default function AdminAuditLogsPage() {
  return <AdminAuditTimeline entries={adminPreviewFixtures.auditLogs} />;
}
export default function AdminSettingsPage() {
  return <AdminSettingsPanel settings={adminPreviewFixtures.settings} />;
}
```

```tsx
export default function AdminTeachersPage() {
  return <AdminTeachersOverview teachers={adminPreviewFixtures.teachers} />;
}
export default function AdminReportsPage() {
  return <AdminReportsOverview reports={adminPreviewFixtures.reports} />;
}
export default function AdminPayrollPage() {
  return <AdminPayrollOverview payouts={adminPreviewFixtures.payroll} />;
}
```

- [ ] **Step 4: Implement admin-owned screens**

Use page heading, preview badge, four priority metric cards at most per first row, responsive tables/cards, text status labels, long-name-safe cells, and approved color semantics. Settings inputs are disabled or clearly local-only and contain no success notification.

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 3 admin paths and commit with `Build admin preview workspace screens`.
