# Public Courses Catalog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a paginated public course catalog and move enrolled lesson navigation from `/student/courses` to `/student/learning`.

**Architecture:** A pure pagination helper normalizes the URL page value and slices the existing static catalog into 12-item pages. The public App Router page awaits `searchParams`, renders the shared three-column course grid, and emits URL-based pagination links. Student learning pages retain the video component while all route references move under `/student/learning`.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Tailwind CSS, existing UI primitives, Node test runner

## Global Constraints

- Use the existing static course catalog.
- Show 12 courses per public catalog page.
- Implement pagination only; do not add search or filtering behavior.
- Preserve user-authored and unrelated working-tree changes.

---

### Task 1: Pagination behavior

**Files:**
- Create: `lib/coursePagination.ts`
- Test: `lib/coursePagination.test.mjs`

**Interfaces:**
- Produces: `COURSES_PER_PAGE`
- Produces: `paginateItems<T>(items, requestedPage, pageSize)`

- [ ] Write tests for first-page slicing, second-page slicing, and invalid page fallback.
- [ ] Run `node --experimental-strip-types --test lib/coursePagination.test.mjs` and confirm it fails because the helper does not exist.
- [ ] Implement page normalization and array slicing.
- [ ] Run the focused test and confirm all cases pass.

### Task 2: Public catalog page

**Files:**
- Modify: `app/courses/page.tsx`
- Modify: `components/shared/CourseCatalogGrid.tsx`

**Interfaces:**
- Consumes: `paginateItems` and `COURSES_PER_PAGE`
- Consumes: `courseCatalog`

- [ ] Replace the placeholder with a public page that awaits `searchParams`.
- [ ] Render the current 12-item slice in a responsive three-column grid.
- [ ] Render accessible previous, numbered-page, and next links using `?page=N`.
- [ ] Link course actions to `/courses/[courseId]`.

### Task 3: Navigation and homepage

**Files:**
- Modify: `components/sections/Navbar.tsx`
- Modify: `components/sections/Courses.tsx`

- [ ] Point the navbar Courses item to `/courses`.
- [ ] Keep the homepage preview static and make its final action link to `/courses`.

### Task 4: Student learning migration

**Files:**
- Modify: `components/student/StudentShell.tsx`
- Modify: `components/student/StudentSections.tsx`
- Modify: `components/student/CourseVideoPage.tsx`
- Modify: `app/student/learning/[courseId]/page.tsx`
- Delete: `app/student/courses/page.tsx`

- [ ] Remove the Courses sidebar item.
- [ ] Update every enrolled-course and lesson link to `/student/learning`.
- [ ] Fix the moved course entry page to redirect to its first lesson inside `/student/learning`.
- [ ] Remove the remaining student catalog page.
- [ ] Confirm no source references to `/student/courses` remain.

### Task 5: Verification

**Files:**
- Verify all changed source and test files.

- [ ] Run the focused pagination tests.
- [ ] Run `npm run lint` and confirm there are no errors.
- [ ] Run `npm run build` and confirm the route tree and TypeScript compilation succeed.
- [ ] Inspect the route output and confirm `/student/courses` is absent.
