# Recorded-First Plan — finish the platform, then ads

Standing context and settled decisions: [`../../AGENTS.md`](../../AGENTS.md).
Issue checklists: [`../audits/DASHBOARD-ISSUES.md`](../audits/DASHBOARD-ISSUES.md),
[`../audits/site-audit-2026-12-12.md`](../audits/site-audit-2026-12-12.md).

Decided by Omar 2026-12-12: **recorded lessons first, then ads.**
The 5-week plan and `week-3.md` (live sessions) are parked until
Phase 4 ships. Work phases in order; do not start a phase while
the previous phase's exit check fails. Definition of Done:
AGENTS.md §8.

---

## Phase 0 — Stop the bleeding (public site + dashboards)

Goal: nothing fake or unprotected is visible in production.
No new features in this phase.

- [ ] Wire `requireDashboardRole` into the 4 dashboard layouts
      (create `app/student/layout.tsx`); pass real session
      `displayName`, remove hardcoded "Admin"/"Moderator"/fixture
      identities from shells.
- [ ] Guard the moderator course-review server action
      (`app/moderator/course-review/[courseId]/actions.ts`).
- [ ] Fix sign-out in admin/moderator/student shells to POST
      `/api/auth/logout` and clear the real `jwt` cookie.
- [ ] Fix `applicationRole` prototype bug (`Object.hasOwn`).
- [ ] Moderator pages: with guards wired, unauthenticated visits
      redirect to sign-in instead of 500; add `error.tsx` under
      `app/moderator/**`.
- [ ] Bare roots: add redirect pages for `/moderator`, `/teacher`,
      `/student` (like `/admin`); branded `not-found.tsx`.
- [ ] Public honesty pass: remove/replace invented stats
      ("1000+/10,000+ learners", "95% satisfaction"), fake
      testimonials (Google/Tesla/Airbnb "Verified Graduates"),
      "EDS" branding, "Tashleel" footer typo, © year, EST hours.
      Prices: remove `$` mock prices or mark courses "قريباً /
      coming soon" until O1 prices exist (deadline 2026-12-29).
- [ ] Footer/nav: no `href="#"`, no empty social hrefs — link
      real pages or remove the links.
- [ ] Hide forgot-password links until Phase 1 reset flow exists
      (routes currently render component names in production).
- [ ] Label every fixture/mock dashboard surface visibly as
      preview, including `/admin/dashboard` and moderator pages,
      or take the numbers out. Remove USD amounts (EGP product).
- [ ] Add `.env.example` (names only) for current env vars.
- [ ] Fix the 1 failing test (teacher fixture identity) and the
      tests that assert guards are unused.

**Exit check:** logged out, all 4 dashboards redirect to sign-in;
no invented number/testimonial/price is visible anywhere public;
`npm run build` + `node --test` green.

## Phase 1 — Supabase foundation + remove Strapi

Goal: one backend. Auth first, delete Strapi after (AGENTS.md D8).

- [ ] Decide O5 (design system) and O7 (UI language/RTL) with
      Omar before UI-heavy work. Recommendation: shadcn + tokens.
- [ ] Install `@supabase/supabase-js` + `@supabase/ssr`; env vars
      in `.env.example` + Vercel.
- [ ] Schema: `users` (role), `courses` (status, `price_egp`
      nullable, `one_to_one_price_egp` nullable),
      `course_instructors`, `lessons` (recorded sessions: order,
      video provider + id, duration), `enrollments`, `progress`
      (per student per lesson: completed_at), `payments`
      (manual: method, receipt, status). RLS on every table;
      signed-in user can read own `users` row (AGENTS.md §5).
- [ ] Supabase Auth: sign-up, sign-in (one page, role-based
      redirect — retire the 4 separate sign-in pages or keep
      shells over one flow), sign-out, password reset (real
      forgot-password), email confirmation.
- [ ] Route protection via middleware + layout guards on
      Supabase session; role checks server-side.
- [ ] Seed: Omar as Admin (Auth first, then SQL promotion);
      his 8 courses (D9) as Draft rows, no prices yet.
- [ ] Delete Strapi: `tashkeel_backend/`, `/api/auth/*` BFF,
      `lib/dashboard/service.ts` dead endpoints, legacy env vars,
      0-byte files (`lib/strapi-auth.ts`, `store/auth-store.ts`,
      `providers/auth-store-provider.tsx`), stub `lib/database.ts`.
- [ ] Standardize form stack (react-hook-form + zod) and toast
      (sonner); remove formik/react-hot-toast/shadcn-toast.

**Exit check:** Omar signs in as Admin via Supabase; a test
student signs up, confirms email, signs in/out, resets password;
no Strapi code or env var remains; dashboards still guarded.

## Phase 2 — Recorded course core

Goal: a student can watch a real course with sequential unlock.

- [ ] Decide O6 (video hosting) with Omar before the player.
- [ ] Admin course CRUD: create/edit course, lessons CRUD with
      ordering, publish gate (no price → stays Draft, §5),
      instructor assignment (`course_instructors` roles).
- [ ] Catalog reads real courses from Supabase: status shown
      honestly (published / coming soon), EGP prices only when
      set, no invented counts/ratings. Search/filter work or are
      removed.
- [ ] Student learning: enrolled courses list (real), course
      page with lesson list showing locked/unlocked state,
      lesson player (real video), mark-complete, next lesson
      unlocks only after completion — enforced server-side (§5).
- [ ] Progress: per-course % from real `progress` rows.
- [ ] Teacher dashboard minimum: assigned courses + their
      lessons (read), real identity. Placeholders either built
      or removed from nav — no `RoutePlaceholder` in production.
- [ ] Moderator minimum: course review queue on real data with
      publish gate; missing nav pages built or removed.
- [ ] Sweep UI to the chosen design system (O5) dashboard by
      dashboard; delete the losing system and unused components.

**Exit check:** Omar creates a course with 3 recorded lessons,
enrolls a test student manually, student watches lesson 1,
marks complete, lesson 2 unlocks, lesson 3 stays locked;
direct URL to lesson 3 is refused server-side.

## Phase 3 — Enrollment + manual payment

Goal: a stranger can buy a course without Omar touching code.

- [ ] Course page → enroll request → payment instructions
      (Vodafone Cash / InstaPay / bank transfer) → receipt
      upload (Supabase Storage) → pending state.
- [ ] Admin/moderator payment review: approve → enrollment
      active; reject with reason. Student sees status.
- [ ] Prices set (O1, by 2026-12-29) for launch courses;
      publish only priced courses.
- [ ] Basic notifications (email) on approval/rejection if
      cheap; otherwise in-app status only.

**Exit check:** end-to-end purchase with a real receipt by a
test account; approval grants access; rejection does not.

## Phase 4 — Omar's first courses live

Goal: real content to sell. Content production is the bottleneck,
not code — one complete course beats eight half courses.

- [ ] Record + upload first course end-to-end (recommendation:
      HTML & CSS or JavaScript for Beginners as the entry course,
      plus Git & GitHub as the short low-price entry product).
- [ ] Course page copy honest: syllabus from real lessons,
      instructor = Omar, price in EGP, no invented outcomes.
- [ ] Remaining D9 courses follow in Omar's order; each ships
      only when its lessons are complete.
- [ ] Landing page rebuilt around the real offer (fix Phase 0
      leftovers: contact block, hours, location, language per O7).

**Exit check:** at least one course purchasable and watchable
start to finish by a paying student.

## Phase 5 — Ads / marketing

Goal: traffic to a product that exists.

- [ ] LinkedIn Company Page finished; Facebook page connected;
      daily content workflow points at the live course.
- [ ] First ad test: one course, one audience, small budget,
      landing page = course page, measure enrollments not clicks.
- [ ] Collect real testimonials from first students — only then
      do testimonials return to the site.

**Exit check:** first paid enrollment from an ad or post.

## After Phase 4/5 — Live sessions (parked work resumes)

`week-3.md` scope: sessions table, instructor availability
(D3), scheduling, join links (O2 Zoom vs Meet), attendance,
recording upload + granted access (D6), Group vs One-to-One
(D4). Re-plan against the recorded core that actually shipped;
do not resurrect the old week dates.
