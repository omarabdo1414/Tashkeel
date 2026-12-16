# Shared Dashboard Shell and Visual Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Unify the admin, moderator, instructor, and student dashboards under a responsive shell and remove the layout collisions while improving dashboard card presentation.

**Architecture:** A single client-side `DashboardShell` owns the desktop sidebar, mobile drawer, breadcrumb navbar, content column, account identity, Settings, and sign-out. Role workspace components provide shared-shell configuration. Dashboard content remains in each route and retains its page heading.

**Tech Stack:** Next.js App Router, React 18, TypeScript, Tailwind 4, existing shadcn components, lucide-react, Supabase-backed dashboard services.

## Global Constraints

- Keep all dashboard routes server-guarded and use the real session identity.
- Preserve the shared sign-out service boundary.
- Admin may inspect all four dashboards; other roles remain limited to their server-checked role.
- No invented price, student count, rating, revenue, or testimonial.
- Course price and status remain outside instructor-editable operations.
- Keep the design system consistent with the existing shadcn/token direction; do not rely on unconfigured daisyUI classes.
- Dashboard visual verification requires eight screenshots: four roles at desktop and mobile widths, using Omar's admin account. If the connected browser/session is unavailable, report the blocker and do not claim visual verification.
- Phase 2 teacher lesson CRUD and draft preview are not included in this plan; do not start them before Phase 1 verification is reported.

---

## File Map

- Modify `components/layout/DashboardShell.tsx`: shared desktop/mobile shell, navbar, breadcrumb, account controls, max-width content.
- Modify `components/layout/SidebarNav.tsx`: consistent pinned account footer, logo/nav rendering, mobile navigation callbacks, role identity placement.
- Modify `components/features/admin/AdminWorkspace.tsx`: replace daisyUI drawer/navbar dependency with shared-shell configuration.
- Modify `components/features/moderator/ModeratorWorkspaceShell.tsx`: configure the shared shell and remove empty header plumbing.
- Modify `components/teacher/TeacherShell.tsx`: retain teacher route configuration while replacing independent layout with the shared shell.
- Modify `components/student/StudentShell.tsx` and `app/student/layout.tsx`: use the shared shell and pass authenticated profile identity from a guarded server layout.
- Modify dashboard card components only after inspection: `components/features/admin/AdminOverview.tsx`, `components/features/moderator/ModeratorOverview.tsx`, `components/features/teacher/dashboard/TeacherOverview.tsx`, `components/features/teacher/dashboard/TeacherClassesPanel.tsx`, and `components/student/StudentSections.tsx`. Add icons/tints and real cover image/fallback as needed.
- Modify `app/teacher/(workspace)/students/page.tsx` and `lib/dashboard/service.ts`: remove user-visible SQL-install guidance and expose only a neutral availability error.
- Extend `components/layout/dashboard-shell.test.mjs`, add/extend role-shell and dashboard-card tests as behavior permits.
- Update `AGENTS.md` §6/§7 and `docs/audit/DASHBOARD-ISSUES.md` only for facts changed by this Phase 1 work.

## Task 1: Characterize shell expectations

**Files:**
- Test: `components/layout/dashboard-shell.test.mjs`

- [ ] Add failing checks for the shared shell contract: fixed desktop sidebar width/viewport coverage, independent nav scroll and pinned footer, sticky navbar with title and identity, mobile drawer trigger and reachable sign-out, constrained content width, and overflow-safe layout.
- [ ] Run `node --test components/layout/dashboard-shell.test.mjs`.

Run: `node --test components/layout/dashboard-shell.test.mjs`  
Expected: FAIL for the missing shared shell behaviors; existing route-link assertions continue to pass.

- [ ] Inspect existing shell component behavior and keep the new assertions focused on observable class/markup contracts or extracted testable helpers, not brittle whole-file snapshots.

## Task 2: Build the shared shell and sidebar behavior

**Files:**
- Modify: `components/layout/DashboardShell.tsx`
- Modify: `components/layout/SidebarNav.tsx`
- Test: `components/layout/dashboard-shell.test.mjs`

- [ ] Replace shell's current narrow wrapper with a full-height layout: desktop fixed 16rem sidebar, right-hand min-w-0 column, sticky navbar, and max-width main content below it.
- [ ] Keep desktop sidebar fixed and full-height; constrain its navigation section with `min-h-0 flex-1 overflow-y-auto`; keep account actions in a non-scrolling footer.
- [ ] Add route title/breadcrumb input and render it on the left side of the top navbar. Render account identity on the right and keep Settings/Logout in the sidebar footer.
- [ ] Implement the mobile drawer with the existing shadcn Sheet primitives; ensure the menu button is visible below the shared desktop breakpoint and drawer navigation closes on route selection.
- [ ] Maintain mobile sign-out reachability, accessible labels, focus-visible styles, and `min-w-0` on flex children that may contain long names/titles.
- [ ] Avoid daisyUI-specific classes in all new/modified shell markup.
- [ ] Run `node --test components/layout/dashboard-shell.test.mjs` and confirm the Task 1 checks pass.

## Task 3: Connect all four dashboards to the shell

**Files:**
- Modify: `components/features/admin/AdminWorkspace.tsx`
- Modify: `components/features/moderator/ModeratorWorkspaceShell.tsx`
- Modify: `components/teacher/TeacherShell.tsx`
- Modify: `components/student/StudentShell.tsx`
- Modify: `app/student/layout.tsx`
- Test: relevant shell tests under `components/**`

- [ ] Adapt each role component to configure the shared shell with role identity, role label, accent token, and existing valid navigation items.
- [ ] Preserve all route-active semantics and ensure nested routes select the correct nav item.
- [ ] Remove each independent navbar/sidebar implementation and remove admin's dependency on daisyUI drawer/navbar classes.
- [ ] Keep teacher/student shell behavior inside the existing guarded layout boundary; if student layout lacks a guard, use `getSupabaseProfile`, redirect unauthenticated users to `/student/signin`, and preserve the established role redirect policy.
- [ ] Ensure each shell uses the existing `signOutDashboard` implementation and does not introduce a second logout path.
- [ ] Add or update tests for role-specific navigation config and active-route behavior; run the relevant test files.

## Task 4: Apply card polish and remove internal SQL guidance

**Files:**
- Inspect and modify as needed: admin, moderator, instructor, and student dashboard overview/card components listed in the File Map.
- Modify: `app/teacher/(workspace)/students/page.tsx`
- Modify: `lib/dashboard/service.ts`
- Add/update relevant `*.test.mjs`

- [ ] Add icons and soft token-based tints to existing stat cards while preserving their real database values, loading states, and honest unavailable states.
- [ ] Display existing course `cover_image_url` values where course cards are rendered; show a meaningful Lucide icon fallback when absent. Do not add fabricated remote image URLs.
- [ ] Keep image dimensions/aspect ratio constrained so cards remain responsive and do not cause horizontal overflow.
- [ ] Replace any user-facing “Run SQL” or SQL Editor instructions with a neutral explanation that learner progress is currently unavailable; keep diagnostic detail in server logs/developer docs only.
- [ ] Add a test that the user-visible fallback contains no SQL command/path wording and does not expose raw Supabase errors.
- [ ] Run relevant dashboard/card tests and inspect the UI content for fake numbers or prices.

## Task 5: Update project status and run automated verification

**Files:**
- Modify: `AGENTS.md`
- Modify: `docs/audit/DASHBOARD-ISSUES.md`

- [ ] Update status/traps/checklists to describe the shared shell and accurate verification state; do not mark browser checks complete before they are performed.
- [ ] Run `node --test`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Resolve failures introduced by this work. Do not rewrite unrelated dirty tests or routes unless they block an accurate scoped verification.

## Task 6: Verify all role dashboards in browser and report

**Files:**
- No source changes unless a visual issue is found; fix and repeat verification if so.

- [ ] Check browser connection status before attempting navigation. If unavailable, report the browser tool's limitation and stop visual claims.
- [ ] Use Omar's authenticated admin session; visit one working dashboard route for each role: `/admin/dashboard`, `/moderator/dashboard`, `/teacher/dashboard`, and `/student/dashboard`.
- [ ] At desktop width, verify fixed sidebar, logo/nav/account footer, title/identity navbar, content spacing, stat/card layout, and no overlap/clipping/out-of-shell content. Save one screenshot per role.
- [ ] At mobile width, verify hamburger/drawer open and close, route access, sign-out reachability, sticky navbar, no horizontal scroll, no clipped cards, and no overlap. Save one screenshot per role.
- [ ] Recheck logged-out route protection if the browser session permits sign-out safely; do not use credentials or bypass an interactive login/2FA prompt.
- [ ] Report the eight screenshot paths, routes/viewports inspected, automated commands and results, and any unresolved issue. Do not start Phase 2 until this report is complete.
