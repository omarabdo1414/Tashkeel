# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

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
