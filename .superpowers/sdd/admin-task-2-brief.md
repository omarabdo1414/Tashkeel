# Global Constraints

- Do not modify `StudentShell` or introduce a cross-role workspace shell.
- Preserve the existing dirty `app/admin/layout.tsx`, `lib/dashboard/service.ts`, and authorization-related test changes.
- Use Tashkeel branding and the approved emerald/orange/slate visual language.
- Keep existing service calls, safe fields, mutations, and required-reason validation unchanged.
- Never silently replace a failed live request with fixtures.
- Disable non-backed preview mutations and never report fake success.

### Task 2: Canonical Route, States, and Typed Admin Fixtures

**Files:**
- Create: `app/admin/admin-routes.test.mjs`
- Modify: `app/admin/page.tsx`
- Create: `app/admin/loading.tsx`
- Create: `app/admin/error.tsx`
- Create: `types/admin.ts`
- Create: `lib/admin/fixtures.ts`
- Create: `lib/admin/fixtures.test.mjs`
- Modify: `lib/dashboard/fixtures.ts` (admin members only)

**Interfaces:**
- Produces: typed course, teacher, report, payroll, audit, and settings fixtures
- Preserves: dashboard service fixture selection semantics

- [ ] **Step 1: Write failing route and fixture tests**

Assert `/admin` redirects to `/admin/dashboard`, state files preserve workspace content, each fixture collection has at least six records with varied statuses, dates are valid ISO values, ratings/counts/amounts are bounded, and admin trend series have at least eight points.

- [ ] **Step 2: Run tests and verify RED**

```powershell
node --test app/admin/admin-routes.test.mjs lib/admin/fixtures.test.mjs
```

Expected: FAIL because state/fixture modules and the canonical redirect are absent.

- [ ] **Step 3: Add exact fixture contracts**

```ts
export interface AdminCoursePreview { id: string; title: string; tutorName: string; category: string; status: 'PUBLISHED' | 'IN_REVIEW' | 'DRAFT'; enrollments: number; updatedAt: string; }
export interface AdminTeacherPreview { id: string; name: string; expertise: string[]; status: 'VERIFIED' | 'PENDING' | 'SUSPENDED'; activeCourses: number; learnerCount: number; rating: number; lastActiveAt: string; }
export interface AdminReportPreview { id: string; title: string; category: 'CONTENT' | 'ACCOUNT' | 'PAYMENT' | 'COURSE'; severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'; status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED'; ageHours: number; reportedAt: string; }
export interface AdminPayrollPreview { id: string; tutorName: string; period: string; grossAmount: number; status: 'PAID' | 'PENDING' | 'FAILED'; payoutAt?: string; }
export interface AdminAuditLogPreview { id: string; actor: string; action: string; target: string; risk: 'ROUTINE' | 'SENSITIVE' | 'HIGH'; occurredAt: string; }
```

- [ ] **Step 4: Implement redirect, states, and fixtures**

```tsx
export default function AdminHomePage() {
  redirect('/admin/dashboard');
}
```

`loading.tsx` renders an admin content skeleton. `error.tsx` is a client component with a retry button invoking `reset`. Add validated collections and expand admin trend fixture members without changing live-request behavior.

- [ ] **Step 5: Run tests and verify GREEN**

Run the Step 2 command. Expected: PASS.

- [ ] **Step 6: Commit**

Stage only Task 2 files and commit with `Add admin routes states and preview fixtures`.
