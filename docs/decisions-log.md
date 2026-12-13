# Decisions Log

Append-only. One entry per autonomous decision made when Omar did not
answer within the 1-minute autonomy window (or the question was bundled
into a work order). Settled decisions (AGENTS.md §3) are never changed here.

## 2026-12-13 — Frontend phase (shadcn convergence)

### D-2026-12-13-1: Guards redirect unconditionally until Supabase Auth exists
- **Context:** Work order step 1 says wire dashboard guards into layouts.
  Yesterday all auth was deleted (remove-only at Omar's request); there is
  no session provider, and sign-in routes are honest stubs. AGENTS.md §8
  rule 3 + dashboard-spec require guarded layouts, real identity, no
  fake session identity.
- **Decision:** Session source lives behind one boundary,
  `lib/auth/session.ts` (`getSession()` currently returns `null`,
  `requireRole()` redirects unauthenticated visitors to their role's
  sign-in stub; wrong-role redirects to that role's home). Sign-out goes
  through `lib/auth/sign-out.ts` (server action, currently no-op).
  When Supabase Auth lands (Phase 1), only those two function bodies
  change — layouts, shell, and pages keep calling the same boundary.
- **Reasoning:** Phase 0's goal is "nothing fake or unprotected is
  visible in production" and its exit check is "logged out → redirect
  to sign-in". An always-null session achieves exactly that with zero
  fake identity. Consequence, accepted: the new dashboard UI is built
  and type-safe but only becomes visible once Phase 1 provides real
  sessions. No preview/bypass backdoor was added (would reintroduce an
  unguarded path).

### D-2026-12-13-2: Design tokens treated as confirmed; daisyUI plugin removed
- **Context:** `docs/design/shadcn-design-system.md` header says the
  palette was "confirmed by Omar 2026-12-12", while §1 body calls the
  values "unconfirmed". Omar's work order today names that file's tokens
  as the design system to use.
- **Decision:** Implement the §1 token block verbatim in
  `app/globals.css` as the single colour source; remove the daisyUI
  plugin/theme (kills the `--border` width/colour collision); keep the
  shadcn HSL variables actually consumed by `components/ui/*` and
  `tailwind.config.ts`, aligned to the same palette (emerald primary
  `#059669` ≈ `hsl(161 93% 30%)`). Existing untouched legacy pages that
  still use daisyUI classes lose those utilities' styling; they sit
  behind the new guards and are out of the spec nav.
- **Reasoning:** Omar's instruction today outranks the stale "unconfirmed"
  line. Removing the plugin is the only way the `--border` collision
  actually dies; keeping HSL vars avoids rewriting all 47 shadcn
  components' variable contract in a frontend-only phase.

### D-2026-12-13-3: Legacy shells/pages kept on disk, unwired — not deleted
- **Context:** Converging four shells into one orphans
  `AdminWorkspace`, `ModeratorWorkspaceShell`, `TeacherShell`,
  `StudentShell`, `CourseVideoPage`, and several daisyUI feature
  components. Omar also set "no test files this phase", and several
  existing tests read those files (e.g. teacher-shell, user-management).
- **Decision:** Keep orphaned files in place this phase; layouts/pages
  simply stop importing them. Spec nav (dashboard-spec.md) is the
  authority for what is linked; out-of-nav legacy routes stay behind
  guards. Deletion sweep belongs with the test-update phase.
- **Reasoning:** Minimizes blast radius, keeps the tree buildable and
  tests untouched as instructed, and avoids deleting files whose
  callers/tests the phase explicitly says not to touch.
- **Amendment (same day):** `ModeratorWorkspaceShell.tsx` was the one
  exception — it imported the replaced `DashboardShell` props API and
  broke type-checking, with no remaining callers. Deleted that single
  file; all other orphaned shells/features remain on disk unwired.

### D-2026-12-13-4: Phase-3-shaped pages built now as preview empty states
- **Context:** Dashboard-spec nav includes Payments (student/admin/
  moderator) and Settings pages whose real behavior is Phase 1–3.
  Today there is no data source beyond preview fixtures.
- **Decision:** Build those pages structurally now (PageHeader +
  preview notice + honest empty state, no invented rows/amounts/names)
  behind the single preview service in `lib/dashboard/service.ts`
  (extended with schema-typed methods from `docs/plan/schema.md`).
  Course previews list only Omar's eight D9 titles, status
  draft/"coming soon", price unset — no counts, ratings, or revenue.
- **Reasoning:** Satisfies "nav item only if the page is real" (the
  page exists and is honest) without inventing data, and swapping the
  service implementation for Supabase later touches no UI.

### D-2026-12-13-5: Fail closed while Supabase configuration is absent
- **Context:** The required `NEXT_PUBLIC_SUPABASE_URL` and
  `NEXT_PUBLIC_SUPABASE_ANON_KEY` values are not present in this environment.
  The work order explicitly forbids fake credentials or fake authentication.
- **Decision:** Dashboard layouts redirect to their role sign-in route whenever
  Supabase is not configured. Auth pages show a truthful unavailable message;
  no local cookie or mock session is created. The real Supabase session and
  sign-out implementation remains blocked until Omar supplies the variables.
- **Reasoning:** Logged-out visitors must never see dashboard UI, and a
  fail-closed route is safer than pretending a preview identity is authenticated.

> **Implementation note:** The earlier D-2026-12-13-1 references the planned
> `lib/auth/session.ts` boundary. That boundary is not present in this checkout;
> current layouts use the available Supabase configuration capability check
> directly until real session wiring is supplied.
