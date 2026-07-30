# Moderator Workspace Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign every moderator destination as an independent Tashkeel workspace while preserving live review workflows.

**Architecture:** `ModeratorWorkspaceShell` directly owns moderator branding/navigation/mobile behavior. Dashboard, review queue, review detail, and decisions remain service-backed. Seven new operational routes use typed, visibly labelled preview fixtures and no fake mutations.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS, daisyUI 5, Lucide, Node test runner

## Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

---

### Task 1: Independent Moderator Shell

**Files:**
- Create: `components/features/moderator/moderator-workspace-redesign.test.mjs`
- Modify: `components/features/moderator/ModeratorWorkspaceShell.tsx`

**Interfaces:**
- Preserves: `{ children, header, displayName }`
- Produces: `isModeratorRouteActive(pathname, href)`

- [ ] **Step 1: Write the failing shell test**

Assert logo/wordmark, absent EDS/legacy shell imports, warm canvas, 260px sidebar, 1460px rail, mobile drawer labels, profile/notifications, real route links, settings route, logout API POST, and nested review active state.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/moderator/moderator-workspace-redesign.test.mjs`

Expected: FAIL because the shell is legacy, exact-only, routes Settings to Notifications, and does not call logout API.

- [ ] **Step 3: Rewrite only the moderator shell**

```ts
export function isModeratorRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
```

Navigation: Dashboard, Course Review, Tutor Verification, Content Reports, Reported Users, Escalations, History, Notifications, Settings. Implement moderator-owned sidebar/drawer/topbar. Successful logout goes to `/moderator/signin`; failure remains announced in-shell.

- [ ] **Step 4: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 5: Commit**

Stage Task 1 files only and commit with `Redesign moderator workspace shell`.

### Task 2: Routes, States, and Typed Moderator Fixtures

**Files:**
- Create: `app/moderator/moderator-routes.test.mjs`
- Create: `app/moderator/loading.tsx`
- Create: `app/moderator/error.tsx`
- Create: `types/moderator.ts`
- Create: `lib/moderator/fixtures.ts`
- Create: `lib/moderator/fixtures.test.mjs`
- Modify: `lib/dashboard/fixtures.ts` (moderator members only)
- Create route pages for `tutor-verification`, `content-reports`, `reported-users`, `escalations`, `history`, `notifications`, and `settings`

**Interfaces:**
- Produces: typed verification/report/user/escalation/history/notification/settings fixtures
- Preserves: live dashboard and review fixtures

- [ ] **Step 1: Write failing route and fixture tests**

Assert all nine navigation destinations resolve, states preserve shell content, each preview collection contains at least six varied records, dates/evidence/feedback are valid, and review queue fixtures contain varied statuses and ages.

- [ ] **Step 2: Run tests and verify RED**

```powershell
node --test app/moderator/moderator-routes.test.mjs lib/moderator/fixtures.test.mjs
```

Expected: FAIL because route/state/fixture files are absent.

- [ ] **Step 3: Add exact preview contracts**

```ts
export interface ModeratorTutorVerificationPreview { id: string; tutorName: string; expertise: string[]; submittedAt: string; documentStatus: 'COMPLETE' | 'MISSING' | 'FLAGGED'; status: 'PENDING' | 'IN_REVIEW' | 'ESCALATED'; }
export interface ModeratorContentReportPreview { id: string; contentTitle: string; contentType: 'COURSE' | 'LESSON' | 'COMMENT' | 'RESOURCE'; category: string; severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'; status: 'OPEN' | 'IN_REVIEW' | 'ESCALATED' | 'RESOLVED'; reportedAt: string; }
export interface ModeratorReportedUserPreview { id: string; displayName: string; reportCount: number; evidenceSummary: string; status: 'OPEN' | 'IN_REVIEW' | 'ESCALATED' | 'RESOLVED'; lastReportedAt: string; }
export interface ModeratorEscalationPreview { id: string; title: string; risk: 'HIGH' | 'CRITICAL'; owner: string; handoffStatus: 'AWAITING_ADMIN' | 'ADMIN_REVIEW' | 'RETURNED'; escalatedAt: string; }
export interface ModeratorHistoryPreview { id: string; target: string; decision: 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED' | 'ESCALATED'; feedback: string; decidedAt: string; }
export interface ModeratorNotificationPreview { id: string; title: string; description: string; category: 'QUEUE' | 'CASE' | 'ESCALATION'; read: boolean; occurredAt: string; }
```

- [ ] **Step 4: Implement route shells, states, and fixtures**

Each route imports its matching fixture collection and operational component. `loading.tsx` renders content skeletons. `error.tsx` retains navigation and exposes `reset`. Expand moderator dashboard fixtures only; do not alter request fallback or live mutations.

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 2 moderator files and moderator fixture members; commit with `Add moderator routes states and fixtures`.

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

### Task 4: Live Moderator Dashboard and Review Queue

**Files:**
- Modify: `components/features/moderator/ModeratorOverview.tsx`
- Modify: `components/features/moderator/CourseReviewQueue.tsx`
- Modify: `app/moderator/dashboard/page.tsx`
- Modify: `app/moderator/course-review/page.tsx`
- Create: `components/features/moderator/moderator-review-queue.test.mjs`

**Interfaces:**
- Preserves: `getModeratorOverview`, `listReviewQueue`, review detail links
- Produces: SLA/activity dashboard and GET-backed queue filters

- [ ] **Step 1: Write failing live-workflow tests**

Assert service calls remain; search/status/page query values form `ListReviewQueueQuery`; age derives from `submittedAt`; `overview.activity` renders; no preview fallback appears; and empty/error/loading presentations stay inside the shell.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/moderator/moderator-review-queue.test.mjs`

Expected: FAIL because the queue has no filters/age and activity is unused.

- [ ] **Step 3: Recompose without changing service semantics**

Dashboard order: heading, aging/SLA metrics, escalations/reports, throughput, recent activity. Queue parses search params, passes a normalized query to `listReviewQueue`, and renders GET-backed search/status controls, age text, labelled responsive data, and existing detail links.

- [ ] **Step 4: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 5: Commit**

Stage Task 4 files only and commit with `Improve live moderator dashboard and queue`.

### Task 5: Review Detail and Decision Presentation

**Files:**
- Modify: `app/moderator/course-review/[courseId]/page.tsx`
- Modify: `components/features/moderator/ReviewDecisionDialog.tsx` (presentation only)
- Modify: `components/features/moderator/review-decision.test.mjs`

**Interfaces:**
- Preserves: decision union, required feedback, server-action call, read-only content, revalidation behavior
- Produces: branded detail hierarchy and honest missing-content states

- [ ] **Step 1: Add failing presentation assertions**

Assert exact four decision values, feedback requirements, server-action-only client behavior, nested-route hierarchy, read-only labels, honest empty sections, accessible dialog title/description, and approved status semantics.

- [ ] **Step 2: Run test and verify RED**

Run: `node --test components/features/moderator/review-decision.test.mjs`

Expected: FAIL on the new branded detail and accessibility assertions.

- [ ] **Step 3: Restyle without touching dirty server action**

Use moderator page heading, status/age summary, rounded-xl sections for overview/curriculum/resources/assignments/checklist, explicit “not provided” states, and a Radix dialog with visible focus. Do not invent an endpoint, fixture fallback, or mutation result.

- [ ] **Step 4: Run test and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 5: Commit**

Stage only Task 5 presentation files and commit with `Polish moderator review workflow`.

### Task 6: Moderator Verification

- [ ] **Step 1: Run technical verification**

```powershell
node --test app/moderator/moderator-routes.test.mjs components/features/moderator/moderator-workspace-redesign.test.mjs components/features/moderator/moderator-preview-pages.test.mjs components/features/moderator/moderator-review-queue.test.mjs components/features/moderator/review-decision.test.mjs lib/moderator/fixtures.test.mjs
npx eslint app/moderator components/features/moderator lib/moderator types/moderator.ts
npx tsc --noEmit --incremental false
npm run build
```

Expected: all commands exit 0.

- [ ] **Step 2: Perform browser QA**

At 390px, 768px, 1280px, and 1440px verify nested review activity, drawer focus/close, queue filters, long titles/names, SLA hierarchy, preview labels, responsive tables/cards, decision dialog behavior, visible focus, and populated/loading/empty/error states.

- [ ] **Step 3: Commit verification fixes**

Stage only moderator verification changes and commit with `Verify moderator workspace redesign`.

