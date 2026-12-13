# Tashkeel — Production Site Audit

> Audited: **2026-12-12, ~23:18 EET** · Target:
> https://tashkeel-ten.vercel.app/ · Method: observation only,
> logged out, no forms submitted. Companion code audit:
> `DASHBOARD-ISSUES.md` (same folder). Plan that fixes these:
> `../plan/recorded-first.md` (Phase 0 first).

## Most serious first

1. **3 of 4 dashboards render fully while logged out.**
   `/admin/dashboard`, `/teacher/dashboard`, `/student/dashboard`
   show full dashboard content with no redirect to sign-in;
   `/admin` redirects straight into the exposed admin dashboard.
   Data shown is mock, but routes and sidebar links (Users,
   Courses, Payments, Settings…) are public. Matches code audit:
   guards implemented, never called.
2. **`/moderator/dashboard` crashes** with the default Next.js
   server-error page (reproduced on reload), no redirect to
   sign-in. Matches code audit: throws when `STRAPI_URL`/cookie
   missing, no `error.tsx`.
3. **Fake data presented as real, internally inconsistent.**
   Homepage: "1000+ Active Learners" and "95% Student
   Satisfaction" up top, "10,000+ learners" lower down.
   Testimonials: "Sarah Chen — Full-Stack Developer at Google",
   "Marcus Johnson — AI Engineer at Tesla", "Emily Rodriguez —
   Mobile Developer at Airbnb", all "Verified Graduate".
   Admin: "Total Users 1,248", "Total Teachers 86" vs its own
   User Roles card "Teachers 250", "Total Courses 48" vs 12
   public courses, "Revenue $12,450". Teacher: "Total Students
   156", "Avg. Rating 4.8", "Revenue $2,450". Student: "John
   Doe", 12 enrolled / 8 completed / 5 certificates.
4. **Old branding and typos.** Testimonials/footer say "EDS";
   footer brand reads **"Tashleel"**; "© 2025" (it is Dec 2026);
   contact hours "Monday - Friday, 9AM - 6PM EST" for an Egypt
   business; personal Gmail + phone publicly listed; location
   "Bani-Suwayf, Bani-Suwayf, Egypt".
5. **Forgot-password pages are developer stubs.**
   `/student/forgot-password` renders only
   "StudentForgotPasswordPage"; `/teacher/forgot-password` only
   "TeacherForgotPasswordPage". No form, no styling.
6. **Dead UI.** All 16 footer links point to `#`; 4 social icons
   have empty hrefs. `/courses` search + category filter disabled
   ("not available yet" tooltips). Admin charts render blank
   (legend only), topbar search collapsed to a sliver, "View all
   activities" disabled. Teacher thumbnails/avatars are blank
   grey boxes.
7. **Stale hardcoded content.** Student assignments "Due: May 20,
   2025 — Due in 2 days", calendar fixed on "May 2025",
   "Good morning, John!" at 23:19 Cairo. Teacher messages cite
   "the August review" / "midterm schedule".
8. **Inconsistent roots, unbranded errors.** `/admin` →
   dashboard; `/moderator`, `/teacher`, `/student` → default
   Next.js 404 with no nav or way back.

## Route by route

- **`/`** — Loaded. "Learn Anywhere, Grow Everywhere". 6 course
  cards with `$` prices ($39–$69, no currency code), every
  "Start Now" → `/student/signup` (no course preselected).
  "Watch Demo" → `/demo` static mock preview. Nav Login →
  student sign-in only. Card text glitches ("20Hours",
  "5Projects"). Images load; layout otherwise clean.
- **`/courses`** — Loaded. 12 courses, `$` prices, no ratings or
  student counts on cards. Deployed catalog differs from repo
  catalog (includes TypeScript Fundamentals, Next.js Essentials,
  AI Basics, Data Science Introduction, UI/UX Design, Mobile App
  Development). Search/filter disabled. Nav exposes "Teacher
  Login"; no admin/moderator links anywhere.
- **`/student/signin`, `/teacher/signin`** — Load, no error text.
  Teacher page has Google/Microsoft buttons (dead per code
  audit). Forgot-password links lead to stubs (above).
- **`/admin/signin`, `/moderator/signin`** — Load by direct URL
  (unlinked). Bare unbranded cards, no logo/forgot/back link.
- **Dashboards logged out** — see items 1–2 above. Logout buttons
  render despite never logging in.
- **Other** — Site is English-only; title tag is just "Tashkeel"
  on nearly every page. No broken images on public pages.
  Sign-up/submission flows not tested (observation only).

## What this confirms

Production matches `DASHBOARD-ISSUES.md`: unguarded dashboards,
moderator 500, mock-as-real data, broken student auth path,
placeholder surfaces. Nothing here needs re-diagnosis — it needs
Phase 0 of `../plan/recorded-first.md`, in order.
