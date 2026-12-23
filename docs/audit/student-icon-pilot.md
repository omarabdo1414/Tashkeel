# Student icon pilot

The pilot covers `/{en|ar}/student/dashboard` and the enrolled player at
`/{en|ar}/student/learning/[courseId]` and its lesson URL. The dashboard
includes the Student sidebar and the mobile drawer. The player has its own
header and lesson list. Sizes below are the CSS display sizes in pixels. The
inventory comes from tracing the route render branches before editing.

| Route and state | Source and purpose | Size before → after | Client-renderable component |
|---|---|---|---|
| Dashboard sidebar | Lucide `Home`, `BookOpen`, `Compass`, `ClipboardList`, `Settings` for the five destinations | 20 → 20 | Yes, Student shell and sidebar |
| Dashboard sidebar footer | Lucide `LogOut` for sign-out, mirrored in Arabic | 16 → 16 | Yes |
| Dashboard mobile drawer | Lucide `Menu` for opening and `X` for closing; the latter renders when the drawer opens | 20 / 16 → 20 / 16 | Yes |
| Dashboard sidebar brand | `/Tashkeel_Logo-removebg-preview.png` beside the visible brand name | 36 × 36 display box; 40 × 40 image attributes | Yes |
| Dashboard course cards | Database-provided course cover URL, or Lucide `BookOpen` for missing artwork | Responsive 2:1 cover box; 36 → 24 fallback | Yes, via `CourseCard` |
| Dashboard course cards | Lucide `Clock3` for estimated weeks and `ListVideo` for lesson count, when present; `ArrowUpRight` for discovery card details | 16 → 16 | Yes |
| Dashboard enrolled cards | Lucide `Play` for Continue learning when a next lesson exists | 16 → 16 | No, server-rendered footer |
| Dashboard fallback | Lucide `LoaderCircle` while loading, or `AlertCircle` when data is unavailable | 32 / 36 → 24 | Yes |
| Player navigation | Lucide `ArrowLeft` back to My Learning and `ArrowRight` to a next lesson when available; both mirror in Arabic | 16 → 16 | No |
| Player lesson list | Lucide `ListVideo` for Course content; one of `Play`, `Lock`, or `Check` per lesson, accompanied by a text status | 20 for the heading; 16 → 20 for lesson rows | No |
| Player locked overlay | Lucide `Lock` with the prerequisite explanation; optional image at `/api/recordings/[lessonId]/poster` through the locale-prefixed URL | 20 mobile / 24 desktop → 24; responsive 16:9 poster box | Yes |
| Player fallback | Lucide `LoaderCircle`, `Inbox`, `AlertCircle`, `ShieldAlert` for loading, empty, error, or enrollment/access states | 32 / 36 → 24 | Yes |
| Player unlocked video | Browser-native media controls, including play and pause | Browser-defined | Yes, native video inside `RecordedVideo` |
| Both routes | Root metadata references the same PNG for favicon and Apple touch icon | Browser-defined | No |

There are no separate image requests for Lucide glyphs. The dashboard cover
requests depend on enrollment and catalog rows. The locked poster is an image
resource, and the unlocked video is a media resource. Browser-native player
controls sit outside the page DOM SVG count. Avatars use text initials.

The existing Tashkeel logo is available in this checkout as a PNG. An approved
vector master was unavailable. The checked-in
`/assets/courses/git-github.svg` is a course illustration. The dashboard uses
it only if a course row points to its URL. The pilot added no new vector export,
so there was no SVGO or visual optimization comparison to run.

## Production measurements

Before editing, `npm run build` and `next experimental-analyze --output` ran
with the installed Next.js 16.2.10 and Turbopack. The same commands were used
after editing. Both production servers redirect logged-out requests to the
matching locale’s Student sign-in. The configured Supabase endpoint is remote
and its test status is unconfirmed. No enrolled test session was available.

| Route | Cold transferred JS | Cold icon/image requests and bytes | Warm navigation JS, icon/image requests and bytes | Rendered DOM SVGs |
|---|---|---|---|---|
| Student dashboard | Unmeasured → unmeasured | Unmeasured → unmeasured | Unmeasured → unmeasured | Unmeasured → unmeasured |
| Enrolled course player | Unmeasured → unmeasured | Unmeasured → unmeasured | Unmeasured → unmeasured | Unmeasured → unmeasured |

The analyzer sizes below cover only JavaScript attributed to `lucide-react`
in each route’s client output. Its compressed column adds the estimates for
individual module parts. These are build metrics, independent of which
component branches render for a student and how the browser caches a chunk.

| Route | Lucide modules before → after | Raw bytes before → after | Analyzer compressed bytes before → after |
|---|---:|---:|---:|
| Student dashboard | 18 → 18 | 7,354 → 7,354 | 4,733 → 4,733 |
| Enrolled course player and direct lesson URL | 9 → 9 | 4,355 → 4,355 | 2,972 → 2,969 |

Direct requests to the existing PNG and Git/GitHub SVG both returned HTTP 200
and `Cache-Control: public, max-age=0` on the production server. Their identity
response sizes were 112,021 and 1,200 bytes, respectively. These checks describe
the individual resources, separate from route transfer. The client Lucide
module set and raw size matched. The three-byte difference in the player’s
compressed estimate does not establish a route transfer or speed improvement.

Production build, standalone TypeScript, targeted ESLint, and
`git diff --check` passed. `node --test` reported 43 passing and three
pre-existing assertions against the Admin workspace, Teacher shell, and
shared sidebar. Their failing source patterns predate this pilot.

## Changed files

- Student entry points and UI — `app/student/dashboard/page.tsx`,
  `app/student/dashboard/loading.tsx`, `app/student/learning/loading.tsx`,
  `components/student/StudentShell.tsx`,
  `components/student/StudentDashboardCourses.tsx`,
  `components/student/StudentCoursePlayer.tsx`, and
  `components/student/LockedLessonPlayer.tsx`.
- Shared opt-ins — `components/layout/DashboardShell.tsx`,
  `components/ui/sheet.tsx`, `components/shared/CourseCatalogGrid.tsx`,
  `components/shared/CourseCard.tsx`, `components/shared/CourseCover.tsx`,
  and `components/shared/OperationalState.tsx`.
- Documentation — `AGENTS.md`, `docs/audit/DASHBOARD-ISSUES.md`, this audit,
  and the [asset guide](../design/icon-assets.md).

## Authenticated verification still needed

- Use an enrolled test Student with a sample course containing recordings, a
  completed lesson, an available lesson, and a locked lesson. Restore the same
  progress state before each pass.
- Use the same browser, account, sample course, and viewports on both production
  builds. Record 1440px desktop and 390px mobile in English and Arabic. Set the
  same network and CPU throttling for each pair of runs. Clear the browser
  cache while preserving the login for cold direct loads. With caching enabled,
  repeat navigation through My Learning and report the warm requests separately.
- Record network script bytes, image request count and transferred bytes,
  cache hits, and `document.querySelectorAll('svg').length` after the route
  settles. Include the document and RSC requests separately if comparing inline
  icon markup. Compare the mobile drawer closed and open at matched points.
- Check the active row and lesson, keyboard focus, the drawer’s localized
  open and close names, RTL arrow direction, and lesson status text. Exercise
  blocked direct access, private playback, saved position, completion, and
  the resulting unlock in that test course.
