# Temporary Admin and Moderator Guard Removal

## Goal

Temporarily remove the existing frontend role guards from the admin and moderator areas. The user will add replacement guards later.

## Scope

- Remove the `ADMIN` role guard from `app/admin/layout.tsx`.
- Remove the `MODERATOR` role guard from `app/moderator/layout.tsx`.
- Remove the `MODERATOR` role guard from the course-review server action.
- Keep the shared session guard utilities, authentication routes, and sign-in pages unchanged.
- Keep all existing review-decision input validation unchanged.

## Design

The admin and moderator layouts will no longer load a session. They will render their existing workspace shells directly and use temporary static display names: `Admin` and `Moderator`.

The moderator review-decision action will validate its input and then call the dashboard service directly. Its existing error handling and path revalidation remain unchanged.

This is intentionally a narrow, reversible change. No replacement authorization mechanism will be introduced.

## Verification

Add a focused regression test that confirms the three scoped files no longer import or call `requireDashboardRole`. Run that test, the existing test suite, TypeScript checking, and the production build.

