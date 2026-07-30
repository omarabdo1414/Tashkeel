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
