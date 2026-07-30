# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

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
