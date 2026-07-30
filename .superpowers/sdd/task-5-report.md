# Task 5 — Moderator dashboard report

Commit: `0ea31c7 feat: build moderator review dashboard`

## Delivered

- Guarded Moderator route layout, role-specific navigation shell, and dashboard overview metrics.
- Course review queue with status text/badges, empty state, keyboard-accessible review links, and an accessible section label.
- Read-only course detail screen with metadata, curriculum, resources, assignments, completeness checklist, and submission notes.
- Review decision dialog limited to `APPROVED`, `REJECTED`, `CHANGES_REQUESTED`, and `ESCALATED`.
- Client dialog calls a server action rather than importing the server-only dashboard service. The action verifies Moderator access, validates the supported decisions, requires feedback for requested changes/rejection/escalation, and revalidates affected moderator routes.
- Focused regression tests covering required feedback, supported server-side decision submission, overview metric names, and queue accessibility.

## Verification

Passed:

```text
node --test components/features/moderator/review-decision.test.mjs
5 passed, 0 failed

npx eslint app/moderator components/features/moderator
exit 0

git diff --cached --check
exit 0 before commit
```

Blocked outside Task 5 scope:

```text
npx tsc --noEmit --incremental false
```

This currently fails in concurrent Admin/session/service work: Admin imports `DashboardUser` and `ListUsersQuery` from `lib/dashboard/service`, while the service and guards have their own strict TypeScript errors (unused `@ts-expect-error`, query typing, and unsafe unknown mappings). No moderator-owned paths are named in that TypeScript output.