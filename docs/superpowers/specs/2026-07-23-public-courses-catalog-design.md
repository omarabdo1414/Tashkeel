# Public Courses Catalog Design

## Goal

Make `/courses` the only catalog for discovering all available courses, while keeping enrolled lessons under the student learning area.

## Public Catalog

- Replace the `/courses` placeholder with the static course catalog.
- Show 12 courses per page: three columns and four rows on desktop.
- Use responsive two-column and one-column layouts on smaller screens.
- Read the current page from `?page=N`.
- Render previous, numbered, and next pagination links.
- Treat missing, malformed, negative, and out-of-range page values as page 1.
- Keep search and filtering out of scope.
- Link each course action to `/courses/[courseId]`.

## Navigation

- Change the public navbar Courses item to `/courses`.
- Change the homepage course-section button to navigate to `/courses` instead of expanding the list.
- Remove Courses from the student sidebar and retain My Learning.

## Learning Routes

- Remove the entire `/student/courses` route tree.
- Keep enrolled courses at `/student/learning`.
- Use `/student/learning/[courseId]` as the enrolled-course entry route.
- Use `/student/learning/[courseId]/lessons/[lessonId]` for the video lesson page.
- Update dashboard, My Learning, breadcrumbs, and lesson playlist links to the new route.

## Verification

- Unit-test pagination normalization and slicing.
- Run ESLint and a production Next.js build.
- Confirm the generated route list contains the public catalog and learning routes, with no `/student/courses` route.
