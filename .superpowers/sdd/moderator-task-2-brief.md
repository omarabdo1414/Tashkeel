# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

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
