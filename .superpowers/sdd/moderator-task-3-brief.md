# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

### Task 3: Moderator Preview Screens

**Files:**
- Create: `components/features/moderator/ModeratorPageHeading.tsx`
- Create: `components/features/moderator/ModeratorPreviewBadge.tsx`
- Create: `components/features/moderator/ModeratorTutorVerificationQueue.tsx`
- Create: `components/features/moderator/ModeratorContentReports.tsx`
- Create: `components/features/moderator/ModeratorReportedUsers.tsx`
- Create: `components/features/moderator/ModeratorEscalations.tsx`
- Create: `components/features/moderator/ModeratorHistory.tsx`
- Create: `components/features/moderator/ModeratorNotifications.tsx`
- Create: `components/features/moderator/ModeratorSettingsPanel.tsx`
- Create: `components/features/moderator/moderator-preview-pages.test.mjs`
- Modify: `app/moderator/tutor-verification/page.tsx`
- Modify: `app/moderator/content-reports/page.tsx`
- Modify: `app/moderator/reported-users/page.tsx`
- Modify: `app/moderator/escalations/page.tsx`
- Modify: `app/moderator/history/page.tsx`
- Modify: `app/moderator/notifications/page.tsx`
- Modify: `app/moderator/settings/page.tsx`

**Interfaces:**
- Consumes: `moderatorPreviewFixtures`
- Produces: seven populated preview screens

- [ ] **Step 1: Write failing preview component tests**

Assert identity/expertise/document status; content severity/category/age; user evidence/case status; escalation risk/owner/handoff; decision/feedback history; notification category/unread state; settings preferences; visible preview labels; and no enabled non-backed mutation.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/moderator/moderator-preview-pages.test.mjs`

Expected: FAIL because preview components are absent.

- [ ] **Step 3: Implement explicit route compositions**

```tsx
export default function TutorVerificationPage() {
  return <ModeratorTutorVerificationQueue items={moderatorPreviewFixtures.tutorVerifications} />;
}
export default function EscalationsPage() {
  return <ModeratorEscalations items={moderatorPreviewFixtures.escalations} />;
}
export default function ModeratorSettingsPage() {
  return <ModeratorSettingsPanel settings={moderatorPreviewFixtures.settings} />;
}
```

```tsx
export default function ContentReportsPage() {
  return <ModeratorContentReports items={moderatorPreviewFixtures.contentReports} />;
}
export default function ReportedUsersPage() {
  return <ModeratorReportedUsers items={moderatorPreviewFixtures.reportedUsers} />;
}
export default function ModeratorHistoryPage() {
  return <ModeratorHistory items={moderatorPreviewFixtures.history} />;
}
export default function ModeratorNotificationsPage() {
  return <ModeratorNotifications items={moderatorPreviewFixtures.notifications} />;
}
```

- [ ] **Step 4: Implement concrete visual hierarchy**

Use page headings, preview badges, no more than four primary metrics per first row, age/SLA prominence, responsive cards/tables, visible text statuses, safe long-name behavior, and approved emerald/orange/red semantics. Settings are disabled or labelled local-only.

- [ ] **Step 5: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 3 moderator paths and commit with `Build moderator preview workspace screens`.
