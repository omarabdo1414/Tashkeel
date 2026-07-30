### Task 4: Payroll and Reports

**Files:**
- Create: `components/features/admin/AdminPayrollOverview.tsx`
- Create: `components/features/admin/AdminReportsOverview.tsx`
- Create: `components/features/admin/AdminReportsCharts.tsx`
- Create: `components/features/admin/admin-payroll-reports.test.mjs`
- Modify: `app/admin/payroll/page.tsx`
- Modify: `app/admin/reports/page.tsx`

**Interfaces:**
- Consumes: Task 2 fixtures and Task 3 primitives
- Produces: `AdminPayrollOverview({ payouts })`
- Produces: `AdminReportsOverview({ summaries, trend })`
- Produces: client-only `AdminReportsCharts({ trend })`

- [ ] **Step 1: Write the failing payroll/report test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('payroll and reports expose their approved operational hierarchy', () => {
  const payroll = fs.readFileSync('components/features/admin/AdminPayrollOverview.tsx', 'utf8');
  const reports = fs.readFileSync('components/features/admin/AdminReportsOverview.tsx', 'utf8');
  for (const label of ['Payout ledger', 'Gross payout', 'Pending amount', 'Payout date']) {
    assert.match(payroll, new RegExp(label));
  }
  for (const label of ['Platform reports', 'Learning', 'Engagement', 'Feedback', 'Revenue']) {
    assert.match(reports, new RegExp(label));
  }
  assert.doesNotMatch(payroll, /toast\.success|Export complete|Retry complete/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-payroll-reports.test.mjs
```

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Build the payout ledger**

Render four computed metrics and status/period preview filters. Use a wide-screen table plus narrow-screen payout cards. Format amounts with:

```ts
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
```

Missing `payoutAt` renders `Not paid`. Do not include export, retry, or mark-paid actions.

- [ ] **Step 4: Build report summaries and charts**

`AdminReportsOverview` stays a Server Component and renders four summary cards. `AdminReportsCharts` begins with `'use client'` and renders one accessible multi-line trend chart plus a text-labelled category breakdown. Pass only serializable `AdminReportTrendPoint[]` props across the client boundary. Every chart region has `role="img"` and a descriptive `aria-label`.

- [ ] **Step 5: Replace Payroll and Reports placeholder routes**

Compose exact fixture members:

```tsx
return <AdminPayrollOverview payouts={adminPreviewFixtures.payroll} />;
```

```tsx
return (
  <AdminReportsOverview
    summaries={adminPreviewFixtures.reportSummaries}
    trend={adminPreviewFixtures.reportTrend}
  />
);
```

- [ ] **Step 6: Run test and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-payroll-reports.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 4**

```powershell
git add -- components/features/admin/AdminPayrollOverview.tsx components/features/admin/AdminReportsOverview.tsx components/features/admin/AdminReportsCharts.tsx components/features/admin/admin-payroll-reports.test.mjs app/admin/payroll/page.tsx app/admin/reports/page.tsx
git commit -m "Build admin payroll and report screens"
```

---

