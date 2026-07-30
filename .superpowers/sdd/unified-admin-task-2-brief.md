### Task 2: Typed Admin Preview Fixtures

**Files:**
- Create: `types/admin.ts`
- Create: `lib/admin/fixtures.ts`
- Create: `lib/admin/fixtures.test.mjs`

**Interfaces:**
- Produces: `AdminCoursePreview`, `AdminTeacherPreview`, `AdminPayrollPreview`, `AdminReportSummary`, `AdminReportTrendPoint`, `AdminAuditLogPreview`, `AdminSettingsPreview`
- Produces: `adminPreviewFixtures`

- [ ] **Step 1: Write the failing fixture validity test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const source = fs.readFileSync('lib/admin/fixtures.ts', 'utf8');

test('provides varied deterministic preview collections', () => {
  for (const key of ['courses', 'teachers', 'payroll', 'reportSummaries', 'reportTrend', 'auditLogs', 'settings']) {
    assert.match(source, new RegExp(`${key}:`));
  }
  for (const status of ['PUBLISHED', 'IN_REVIEW', 'DRAFT', 'VERIFIED', 'PENDING', 'SUSPENDED', 'PAID', 'FAILED']) {
    assert.match(source, new RegExp(status));
  }
  assert.doesNotMatch(source, /fetch\(|axios|dashboardService/);
});
```

- [ ] **Step 2: Run the fixture test and verify RED**

Run:

```powershell
node --test lib/admin/fixtures.test.mjs
```

Expected: FAIL because `types/admin.ts` and `lib/admin/fixtures.ts` do not exist.

- [ ] **Step 3: Define the exact fixture contracts**

```ts
export interface AdminCoursePreview {
  id: string;
  title: string;
  teacherName: string;
  category: string;
  status: 'PUBLISHED' | 'IN_REVIEW' | 'DRAFT';
  enrollments: number;
  rating: number;
  updatedAt: string;
}

export interface AdminTeacherPreview {
  id: string;
  name: string;
  expertise: string[];
  status: 'VERIFIED' | 'PENDING' | 'SUSPENDED';
  activeCourses: number;
  learnerCount: number;
  rating: number;
  lastActiveAt: string;
}

export interface AdminPayrollPreview {
  id: string;
  teacherName: string;
  period: string;
  grossAmount: number;
  status: 'PAID' | 'PENDING' | 'FAILED';
  payoutAt?: string;
}

export interface AdminReportSummary {
  id: 'learning' | 'engagement' | 'feedback' | 'revenue';
  label: string;
  value: string;
  comparison: string;
  tone: 'success' | 'warning' | 'info' | 'accent';
}

export interface AdminReportTrendPoint {
  label: string;
  learning: number;
  engagement: number;
  revenue: number;
}

export interface AdminAuditLogPreview {
  id: string;
  actor: string;
  action: string;
  target: string;
  risk: 'ROUTINE' | 'SENSITIVE' | 'HIGH';
  occurredAt: string;
}

export interface AdminSettingsPreview {
  enrollmentMode: 'OPEN' | 'APPROVAL_REQUIRED';
  moderationEnabled: boolean;
  weeklyDigestEnabled: boolean;
  payoutDay: number;
}
```

- [ ] **Step 4: Add deterministic fixtures**

Export:

```ts
export const adminPreviewFixtures: {
  courses: AdminCoursePreview[];
  teachers: AdminTeacherPreview[];
  payroll: AdminPayrollPreview[];
  reportSummaries: AdminReportSummary[];
  reportTrend: AdminReportTrendPoint[];
  auditLogs: AdminAuditLogPreview[];
  settings: AdminSettingsPreview;
};
```

Add at least six records to courses, teachers, payroll, and audit logs. Include every status/risk variant, valid ISO dates, one long teacher/course name, ratings between 4.1 and 4.9, non-negative counts/amounts, four report summaries, and eight report trend points.

- [ ] **Step 5: Strengthen and run fixture validation**

Extend the fixture test with:

```js
const dates = [...source.matchAll(/(?:updatedAt|lastActiveAt|occurredAt|payoutAt):\s*'([^']+)'/g)].map((match) => match[1]);
const ratings = [...source.matchAll(/rating:\s*(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));
const amounts = [...source.matchAll(/grossAmount:\s*(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));

assert.ok(dates.length >= 18);
assert.ok(dates.every((value) => !Number.isNaN(Date.parse(value))));
assert.ok(ratings.every((value) => value >= 0 && value <= 5));
assert.ok(amounts.every((value) => value >= 0));
```

Run:

```powershell
node --test lib/admin/fixtures.test.mjs
```

Expected: PASS.

- [ ] **Step 6: Commit Task 2**

```powershell
git add -- types/admin.ts lib/admin/fixtures.ts lib/admin/fixtures.test.mjs
git commit -m "Add admin preview fixtures"
```

---

