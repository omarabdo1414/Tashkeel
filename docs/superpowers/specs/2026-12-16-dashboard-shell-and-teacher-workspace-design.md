# Dashboard Shell and Teacher Workspace Design

**Status:** Approved by Omar, 2026-12-16  
**Scope:** Two sequential phases. Phase 1 is the current implementation. Phase 2 starts only after Phase 1 is verified and reported.

## Phase 1 — Shared dashboard shell and visual polish

### Problem

The four role dashboards use different layout implementations. The admin layout relies on daisyUI drawer/navbar classes despite the daisyUI plugin having been removed. Other roles use independent shell structures, which has led to inconsistent sidebar placement, duplicated identity/logout controls, and collisions between the header and dashboard content.

### Design

- Replace role-specific outer layouts with one shared responsive dashboard shell configured by role.
- At desktop widths, render a fixed 16rem left sidebar spanning the viewport height. The brand sits at the top, navigation scrolls independently, and the account area (identity, Settings, Logout) is pinned at the bottom.
- Render the main column to the right of the sidebar. Its sticky navbar contains the current route title/breadcrumb on the left and the signed-in identity on the right. Keep existing page headings in the content.
- Give the content a consistent responsive gutter and max-width. It flows below the navbar and must not overlap it; long pages scroll in the content/document, not through a sidebar that moves away.
- At mobile widths, use a drawer opened from a persistent top navbar. Keep sign-out reachable and prevent horizontal overflow.
- Use the same structure, widths, spacing, and typography for admin, moderator, instructor, and student. Role config supplies navigation, role label, and accent only.
- Preserve server-side role guards, real session identity, working route links, and the existing sign-out boundary. Admin may inspect all four dashboards according to the existing role policy.
- Polish existing dashboard course cards with real `cover_image_url` imagery and an icon fallback. Polish stat cards with meaningful icons and soft brand-token tints. Do not invent metrics, covers, prices, or testimonials; do not alter course pricing/status behavior.
- Replace user-visible SQL installation instructions with a neutral availability message. Keep operational SQL instructions in developer documentation only.

### Verification

- Automated shell behavior checks cover route links, active-page semantics, mobile drawer/sign-out access, and shared responsive structure without relying on source-only assertions where behavior can be tested.
- Run lint, build, and relevant tests.
- In the connected browser, sign in as Omar's admin account and inspect admin, moderator, instructor, and student dashboards at desktop and mobile widths. Verify no clipping, overlap, horizontal scrolling, or shell escape. Save one screenshot per dashboard per viewport (eight total) and include their paths in the report.
- If browser connection or the admin session is unavailable, stop at that boundary and report exactly what remains; do not claim visual verification.

## Phase 2 — Teacher course lesson workspace

### Scope

After Phase 1 passes its verification gate, add a teacher workspace for assigned courses only. Instructors may add, edit, reorder, and delete lessons; attach a video provider and ID; and toggle free preview. Course ownership/assignment must be checked server-side for reads and mutations.

### Design constraints

- Reuse the existing Supabase `lessons` model (`course_id`, `title`, `position`, `video_provider`, `video_id`, `duration_seconds`, `is_preview`) and existing `course_instructors` assignments.
- Do not select or hardcode a video host. Store provider plus ID, consistent with the unresolved hosting decision.
- Instructor lesson actions must not edit course price or status. Preserve the established server-side authorization and published-course price gate.
- Provide a read-only “view as student” draft preview for the assigned course, including draft lessons, without impersonating a real user or changing enrollment, progress, or unlock state.
- Do not weaken student sequential-unlock rules to implement instructor preview.

### Verification

- Add behavior tests for assignment scoping, lesson ordering/mutations, preview isolation, and the instructor's inability to change course price/status.
- Verify an instructor cannot access an unassigned course by route or direct server action; verify preview does not create student progress or bypass student access rules.
- Run the project build, lint, and relevant tests before reporting Phase 2.
