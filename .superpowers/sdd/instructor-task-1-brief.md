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

### Task 1: Instructor Navigation and Typed Fixture

**Files:**
- Create: `components/teacher/teacherNavigation.ts`
- Create: `components/teacher/teacher-navigation.test.mjs`
- Create: `lib/teacherWorkspaceData.ts`
- Create: `lib/teacherWorkspaceData.test.mjs`
- Modify: `types/teacher.ts`

**Interfaces:**
- Produces: `teacherPrimaryNavigation`, `teacherSettingsNavigation`, `isTeacherRouteActive(pathname, href)`, `teacherWorkspaceFixture`, and `getTeacherClassById(classId)`
- Consumes: no redesigned UI files

- [ ] **Step 1: Write failing navigation and fixture tests**

Compile the TypeScript modules in temporary directories using the pattern in `lib/dashboard/status.test.mjs`. Assert nine unique `/teacher/` destinations, prefix-safe class-detail activity, deterministic identity, at least three linked classes, July/August 2026 ISO dates, varied payout/project/session statuses, valid percentage/rating ranges, and no Pexels URL.

```js
assert.equal(isTeacherRouteActive('/teacher/classes/react-patterns', '/teacher/classes'), true);
assert.equal(isTeacherRouteActive('/teacher/classes-archive', '/teacher/classes'), false);
assert.equal(teacherWorkspaceFixture.identity.displayName, 'Dr. Sarah Johnson');
assert.equal(teacherWorkspaceFixture.identity.initials, 'SJ');
assert.ok(teacherWorkspaceFixture.classes.length >= 3);
assert.ok(teacherWorkspaceFixture.payouts.some(({ status }) => status === 'PENDING'));
```

- [ ] **Step 2: Run tests and verify RED**

Run:

```powershell
node --test components/teacher/teacher-navigation.test.mjs lib/teacherWorkspaceData.test.mjs
```

Expected: FAIL because both production modules are absent.

- [ ] **Step 3: Add the navigation contract**

```ts
export type TeacherNavigationHref =
  | '/teacher/dashboard' | '/teacher/classes' | '/teacher/profile'
  | '/teacher/schedule' | '/teacher/reports' | '/teacher/payroll'
  | '/teacher/projects' | '/teacher/community' | '/teacher/settings';

export interface TeacherNavigationItem {
  href: TeacherNavigationHref;
  label: string;
}

export function isTeacherRouteActive(pathname: string, href: TeacherNavigationHref) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Export Dashboard, My Classes, Profile, Schedule, Reports, Payroll, Student Projects, and Community as primary navigation; export Settings separately.

- [ ] **Step 4: Add typed fixture contracts and data**

Extend `types/teacher.ts` with `TeacherIdentity`, `TeacherMetric`, `TeacherClass`, `TeacherLearner`, `TeacherSubmission`, `TeacherScheduleSession`, `TeacherFeedback`, `TeacherReport`, `TeacherPayout`, `TeacherProjectReview`, `TeacherCommunityItem`, `TeacherProfileData`, `TeacherSettingsData`, `TeacherDashboardData`, and `TeacherWorkspaceFixture`.

```ts
export interface TeacherWorkspaceFixture {
  identity: TeacherIdentity;
  dashboard: TeacherDashboardData;
  classes: readonly TeacherClass[];
  schedule: readonly TeacherScheduleSession[];
  profile: TeacherProfileData;
  feedback: readonly TeacherFeedback[];
  reports: readonly TeacherReport[];
  payouts: readonly TeacherPayout[];
  projects: readonly TeacherProjectReview[];
  community: readonly TeacherCommunityItem[];
  settings: TeacherSettingsData;
}

export const teacherWorkspaceFixture: TeacherWorkspaceFixture = {
  identity: {
    displayName: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@tashkeel.dev',
    roleLabel: 'Senior Instructor',
    initials: 'SJ',
    notificationCount: 4,
  },
  dashboard: instructorDashboardFixture,
  classes: instructorClassFixtures,
  schedule: instructorScheduleFixtures,
  profile: instructorProfileFixture,
  feedback: instructorFeedbackFixtures,
  reports: instructorReportFixtures,
  payouts: instructorPayoutFixtures,
  projects: instructorProjectFixtures,
  community: instructorCommunityFixtures,
  settings: instructorSettingsFixture,
};

export function getTeacherClassById(classId: string) {
  return teacherWorkspaceFixture.classes.find(({ id }) => id === classId);
}
```

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

```powershell
git add -- components/teacher/teacherNavigation.ts components/teacher/teacher-navigation.test.mjs types/teacher.ts lib/teacherWorkspaceData.ts lib/teacherWorkspaceData.test.mjs
git commit -m "Add instructor workspace contracts and fixtures"
```
