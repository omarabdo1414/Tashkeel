### Task 3: Shared Admin Primitives, Courses, and Teachers

**Files:**
- Create: `components/features/admin/AdminPageHeading.tsx`
- Create: `components/features/admin/AdminPreviewBadge.tsx`
- Create: `components/features/admin/AdminMetricCard.tsx`
- Create: `components/features/admin/AdminStatusBadge.tsx`
- Create: `components/features/admin/AdminCoursesOverview.tsx`
- Create: `components/features/admin/AdminTeachersOverview.tsx`
- Create: `components/features/admin/admin-courses-teachers.test.mjs`
- Modify: `app/admin/courses/page.tsx`
- Modify: `app/admin/teachers/page.tsx`

**Interfaces:**
- Consumes: `adminPreviewFixtures.courses`, `adminPreviewFixtures.teachers`
- Produces: shared heading/metric/status primitives
- Produces: `AdminCoursesOverview({ courses })`, `AdminTeachersOverview({ teachers })`

- [ ] **Step 1: Write the failing route-composition test**

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('courses and teachers render operational preview screens', () => {
  const courses = fs.readFileSync('components/features/admin/AdminCoursesOverview.tsx', 'utf8');
  const teachers = fs.readFileSync('components/features/admin/AdminTeachersOverview.tsx', 'utf8');
  for (const label of ['Course operations', 'Publishing status', 'Enrollments', 'Updated']) {
    assert.match(courses, new RegExp(label));
  }
  for (const label of ['Teacher roster', 'Verification', 'Active courses', 'Learners', 'Rating']) {
    assert.match(teachers, new RegExp(label));
  }
  assert.match(courses, /Preview data/);
  assert.match(teachers, /Preview data/);
});
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
node --test components/features/admin/admin-courses-teachers.test.mjs
```

Expected: FAIL because the route components do not exist.

- [ ] **Step 3: Build the shared primitives**

Implement exact public signatures:

```ts
export default function AdminPageHeading(props: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}): JSX.Element;

export default function AdminPreviewBadge(): JSX.Element;

export default function AdminMetricCard(props: {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'base' | 'success' | 'warning' | 'error' | 'info' | 'accent';
}): JSX.Element;

export default function AdminStatusBadge(props: {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'error' | 'info';
}): JSX.Element;
```

Use daisyUI `card` and `badge` structures with semantic theme colors. `AdminPageHeading` does not inspect pathname.

- [ ] **Step 4: Implement Courses and Teachers**

Both components render:

```tsx
<div className="space-y-6">
  <AdminPageHeading title={title} description={description} actions={<AdminPreviewBadge />} />
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{metricCards}</section>
  <section className="card card-border bg-base-100 shadow-sm">{desktopTableAndMobileCards}</section>
</div>
```

Use labelled search/status/category filters that only update local component state. Wide-screen tables use `hidden lg:block`; narrow-screen record cards use `lg:hidden`. Empty filtered results render `No courses match these filters` or `No teachers match these filters`. Do not render publish, edit, verify, suspend, or delete controls.

- [ ] **Step 5: Replace placeholder route pages**

Use:

```tsx
import AdminCoursesOverview from '@/components/features/admin/AdminCoursesOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminCoursesPage() {
  return <AdminCoursesOverview courses={adminPreviewFixtures.courses} />;
}
```

Use this complete `/admin/teachers` route composition and remove every `RoutePlaceholder` import:

```tsx
import AdminTeachersOverview from '@/components/features/admin/AdminTeachersOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminTeachersPage() {
  return <AdminTeachersOverview teachers={adminPreviewFixtures.teachers} />;
}
```

- [ ] **Step 6: Run tests and verify GREEN**

Run:

```powershell
node --test components/features/admin/admin-courses-teachers.test.mjs
```

Expected: PASS.

- [ ] **Step 7: Commit Task 3**

```powershell
git add -- components/features/admin/AdminPageHeading.tsx components/features/admin/AdminPreviewBadge.tsx components/features/admin/AdminMetricCard.tsx components/features/admin/AdminStatusBadge.tsx components/features/admin/AdminCoursesOverview.tsx components/features/admin/AdminTeachersOverview.tsx components/features/admin/admin-courses-teachers.test.mjs app/admin/courses/page.tsx app/admin/teachers/page.tsx
git commit -m "Build admin course and teacher screens"
```

---

