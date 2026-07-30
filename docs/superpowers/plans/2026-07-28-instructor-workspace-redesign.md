# Instructor Workspace Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the instructor’s legacy tab dashboard with an independent Tashkeel shell and realistic URL-backed screens for every instructor route.

**Architecture:** Protected instructor pages move into an App Router `(workspace)` route group so one standalone `TeacherShell` wraps them without changing URLs. Public sign-in and forgot-password pages remain outside the group. Typed instructor fixtures drive deterministic preview screens.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS, daisyUI 5, Lucide, Node test runner

## Global Constraints

- Keep `components/student/StudentShell.tsx` unchanged.
- Do not introduce a cross-role workspace shell.
- Preserve every existing `/teacher/**` URL.
- Remove “EDS” branding and use the real Tashkeel logo.
- Use `#fbfbf9`, white/slate surfaces, emerald primary states, orange pending/schedule states, and red only for destructive/high-risk states.
- Use a 260px desktop sidebar and a centered content rail no wider than 1460px.
- Logout must POST `/api/auth/logout`.
- Keep `/teacher/signin` and `/teacher/forgot-password` outside the workspace shell.
- Use deterministic initials instead of remote avatars.

---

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

### Task 3: Instructor Dashboard, Classes, and Class Detail

**Files:**
- Create: `app/teacher/teacher-workspace-routes.test.mjs`
- Move: `app/teacher/dashboard/page.tsx` to `app/teacher/(workspace)/dashboard/page.tsx`
- Move: `app/teacher/classes/page.tsx` to `app/teacher/(workspace)/classes/page.tsx`
- Move: `app/teacher/classes/[classId]/page.tsx` to `app/teacher/(workspace)/classes/[classId]/page.tsx`
- Modify: `components/features/teacher/dashboard/TeacherOverview.tsx`
- Modify: `components/features/teacher/dashboard/TeacherClassesPanel.tsx`
- Create: `components/features/teacher/classes/TeacherClassDetail.tsx`

**Interfaces:**
- Consumes: teacher fixture and class lookup
- Produces: route-backed dashboard/classes/detail screens

- [ ] **Step 1: Write failing route tests**

Assert grouped route files, no local tabs/timer/legacy shell imports, fixture-driven metrics and classes, class-detail lookup with `notFound()`, learner/schedule/progress/submission sections, and links for every fixture class.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test app/teacher/teacher-workspace-routes.test.mjs`

Expected: FAIL because grouped route pages and class-detail component are absent.

- [ ] **Step 3: Implement route compositions**

```tsx
export default function TeacherDashboardPage() {
  return <TeacherOverview data={teacherWorkspaceFixture.dashboard} classes={teacherWorkspaceFixture.classes} />;
}

export default function TeacherClassesPage() {
  return <TeacherClassesPanel classes={teacherWorkspaceFixture.classes} />;
}

export default async function TeacherClassPage({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const teacherClass = getTeacherClassById(classId);
  if (!teacherClass) notFound();
  return <TeacherClassDetail teacherClass={teacherClass} sessions={teacherWorkspaceFixture.schedule.filter(({ classId: id }) => id === classId)} />;
}
```

- [ ] **Step 4: Implement concrete component props and content**

```ts
export interface TeacherOverviewProps {
  data: TeacherDashboardData;
  classes: readonly TeacherClass[];
}
export interface TeacherClassesPanelProps {
  classes: readonly TeacherClass[];
}
export interface TeacherClassDetailProps {
  teacherClass: TeacherClass;
  sessions: readonly TeacherScheduleSession[];
}
```

Dashboard renders page heading, four priority metrics, rating, upcoming classes, teaching overview, and recent activity. Classes renders responsive cards/table and detail links. Detail renders summary, learners, schedule, progress, and recent submissions.

- [ ] **Step 5: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only instructor paths and commit with `Build instructor dashboard and classes`.

### Task 4: Complete Instructor Screens

**Files:**
- Move `app/teacher/profile/page.tsx` to `app/teacher/(workspace)/profile/page.tsx`
- Move `app/teacher/schedule/page.tsx` to `app/teacher/(workspace)/schedule/page.tsx`
- Move `app/teacher/reports/page.tsx` to `app/teacher/(workspace)/reports/page.tsx`
- Move `app/teacher/payroll/page.tsx` to `app/teacher/(workspace)/payroll/page.tsx`
- Move `app/teacher/projects/page.tsx` to `app/teacher/(workspace)/projects/page.tsx`
- Move `app/teacher/community/page.tsx` to `app/teacher/(workspace)/community/page.tsx`
- Move `app/teacher/settings/page.tsx` to `app/teacher/(workspace)/settings/page.tsx`
- Create: `components/features/teacher/profile/TeacherProfileSummary.tsx`
- Create: `components/features/teacher/schedule/TeacherScheduleOverview.tsx`
- Modify: `components/features/teacher/dashboard/TeacherReportsPanel.tsx`
- Create: `components/features/teacher/payroll/TeacherPayrollOverview.tsx`
- Create: `components/features/teacher/projects/TeacherProjectQueue.tsx`
- Create: `components/features/teacher/community/TeacherCommunityOverview.tsx`
- Create: `components/features/teacher/settings/TeacherSettingsForm.tsx`
- Modify: `app/teacher/teacher-workspace-routes.test.mjs`

**Interfaces:**
- Consumes: profile, schedule, feedback, reports, payouts, projects, community, and settings fixture collections
- Produces: profile, schedule, reports, payroll, projects, community, and settings screens

- [ ] **Step 1: Extend route tests and verify RED**

Assert every navigation href resolves, no protected route uses the legacy debug screen, and each component covers the exact sections in the design spec. Settings controls must be labelled preview/local and must not claim persistence.

- [ ] **Step 2: Implement concrete route compositions**

```tsx
export default function TeacherProfilePage() {
  return <TeacherProfileSummary identity={teacherWorkspaceFixture.identity} profile={teacherWorkspaceFixture.profile} />;
}
export default function TeacherSchedulePage() {
  return <TeacherScheduleOverview sessions={teacherWorkspaceFixture.schedule} classes={teacherWorkspaceFixture.classes} />;
}
export default function TeacherReportsPage() {
  return <TeacherReportsPanel reports={teacherWorkspaceFixture.reports} feedback={teacherWorkspaceFixture.feedback} rating={teacherWorkspaceFixture.dashboard.rating} />;
}
export default function TeacherPayrollPage() {
  return <TeacherPayrollOverview payouts={teacherWorkspaceFixture.payouts} monthlyEarnings={8500} />;
}
```

Projects, Community, and Settings pages pass their matching fixture arrays/objects to the declared role-owned components.

- [ ] **Step 3: Implement role-owned components**

Profile covers biography, expertise, availability, and verification. Schedule covers weekly and upcoming sessions. Reports covers quality metrics, feedback, and history. Payroll covers earnings/status/history. Projects covers review status. Community covers discussions/announcements/groups. Settings covers notifications/privacy/availability with no fake save response.

- [ ] **Step 4: Run tests and verify GREEN**

Run: `node --test app/teacher/teacher-workspace-routes.test.mjs`

Expected: PASS.

- [ ] **Step 5: Commit**

Stage only instructor files and commit with `Complete instructor workspace screens`.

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

