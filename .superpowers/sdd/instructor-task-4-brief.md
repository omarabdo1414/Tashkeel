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
