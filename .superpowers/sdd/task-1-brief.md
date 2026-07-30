### Task 1: Add typed operational contracts and status mappings

**Files:**
- Create: `types/dashboard.ts`
- Create: `lib/dashboard/status.ts`
- Test: `lib/dashboard/status.test.mjs`

**Interfaces:**
- Produces `ApplicationRole`, `AccountStatus`, `ModerationStatus`, `PaginatedResult<T>`, `AdminOverview`, `ModeratorOverview`, `StatusPresentation`, and `getStatusPresentation(status)`.

- [ ] **Step 1: Write the failing status mapping test**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { getStatusPresentation } from './status';

test('maps escalation and suspended statuses to visible text styles', () => {
  assert.deepEqual(getStatusPresentation('ESCALATED'), {
    label: 'Escalated', tone: 'warning'
  });
  assert.deepEqual(getStatusPresentation('SUSPENDED'), {
    label: 'Suspended', tone: 'destructive'
  });
});
```

- [ ] **Step 2: Run the focused test to confirm the missing module fails**

Run: `node --test lib/dashboard/status.test.mjs`

Expected: `ERR_MODULE_NOT_FOUND` for `./status`.

- [ ] **Step 3: Add the domain types and the exhaustive mapping**

```ts
export type ApplicationRole = 'STUDENT' | 'TUTOR' | 'MODERATOR' | 'ADMIN';
export const systemRoleToApplicationRole = {
  Student: 'STUDENT', Instructor: 'TUTOR', Moderator: 'MODERATOR', 'App Admin': 'ADMIN'
} as const;
export type AccountStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'DISABLED';
export type ModerationStatus = 'PENDING' | 'IN_REVIEW' | 'CHANGES_REQUESTED' | 'APPROVED' | 'REJECTED' | 'ESCALATED';
export interface StatusPresentation { label: string; tone: 'neutral' | 'success' | 'warning' | 'destructive'; }
```

Implement `getStatusPresentation` as a `Record<AccountStatus | ModerationStatus, StatusPresentation>` and throw for an unknown status so new backend values cannot silently render incorrectly.

- [ ] **Step 4: Re-run the focused test**

Run: `node --test lib/dashboard/status.test.mjs`

Expected: `1 passing`.

- [ ] **Step 5: Commit this isolated contract**

Run: `git add types/dashboard.ts lib/dashboard/status.ts lib/dashboard/status.test.mjs && git commit -m "feat: add dashboard status contracts"`

