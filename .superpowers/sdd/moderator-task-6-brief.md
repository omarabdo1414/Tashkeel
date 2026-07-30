# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve dirty moderator layout/action and authorization-test changes.
- Keep review decision values, reason validation, service call, and revalidation unchanged.
- Never silently replace live request failures with fixtures.
- Disable non-backed preview mutations.
- Use the approved Tashkeel visual language and deterministic initials.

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
