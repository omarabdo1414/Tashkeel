# Tashkeel — Design System & Page Spec

> Place at `docs/design/shadcn-design-system.md` (project root).
> Standing rules: [`../../AGENTS.md`](../../AGENTS.md) §8.
> Missing/broken pages detail: [`../audits/DASHBOARD-ISSUES.md`](../audits/DASHBOARD-ISSUES.md).
> Last updated: 2026-12-12. Owner: Omar.

**Decided:** design system is **shadcn + tokens** (Omar,
2026-12-12). Palette below confirmed by Omar 2026-12-12.
before agents write new UI. No new daisyUI classes.

---

## 1. Colour tokens — one source of truth

All colours live as CSS variables in **one file**:
`tashkeel_frontend/app/globals.css` (tokens section at the top).
Components reference variables (or Tailwind utilities mapped to
them) — **never hex values, never raw palette scales**
(`bg-green-700`, `text-slate-500`…) in new or touched code.
Changing the brand = editing this one block.

Draft values below are extracted from the current codebase
(emerald primary, navy sign-ins, navy→teal logo) and are
**unconfirmed** — Omar confirms or replaces them once, here.

```css
:root {
  /* Brand */
  --color-primary: #059669;        /* emerald — main actions */
  --color-primary-hover: #047857;
  --color-primary-soft: #ecfdf5;   /* tinted backgrounds */
  --color-secondary: #0a1d4d;      /* deep navy — headings, sidebar */
  --color-accent: #14b8a6;         /* teal — highlights, logo gradient end */

  /* Surfaces & text */
  --color-background: #fbfbf9;     /* app background */
  --color-surface: #ffffff;        /* cards, panels */
  --color-beige: #f7edd4;          /* warm course surfaces; pairs with orange */
  --color-surface-muted: #f3f4f6;  /* table headers, wells */
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;         /* ONE definition — see trap below */

  /* Status */
  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-error: #dc2626;
  --color-info: #2563eb;

  /* Shape */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
}
```

Rules:

- **Kill the `--border` collision:** today `--border` is defined
  3× with incompatible meanings (daisyUI width vs shadcn colour).
  After O5, exactly one definition survives (the colour above).
- Dual primaries (`--color-primary` vs shadcn `--primary`) merge
  into the tokens above; Tailwind config maps utilities to them.
- Dark mode: variables exist in code but no toggle/provider.
  Do not build dark UI until Omar asks; tokens above are
  light-only for now.
- Chart/data colours are the only allowed literal palette, kept
  in one shared chart-theme file, not per component.

## 2. Component rules (every new/changed screen)

- Chosen system only (O5): shadcn **or** daisyUI components —
  no raw `<button>/<input>/<select>/<textarea>/<table>` where a
  system component exists.
- Colours/spacing/radius from tokens (§1). No hex, no arbitrary
  `-[…]` colour values, no inline `style={{}}` except genuinely
  dynamic values (progress widths).
- One form stack (react-hook-form + zod), one toast system
  (sonner). Shared states from `components/shared/*`
  (`DataTable`, `PageHeader`, `StatCard`, `OperationalState`,
  `EmptyState`) — no per-page reinvention.
- Real session identity in shells — no hardcoded
  "Admin"/"Moderator"/"John Doe"/fixture names.
- No dead controls: works, visibly disabled with a reason, or
  not rendered. No `href="#"`.
- Every list/table has loading, empty, and error states.
- Images via `next/image`; no hardcoded Unsplash/Pexels URLs in
  new code.

## 3. Page layout patterns

One shell pattern for all dashboards (converge; today there are
four):

```
┌────────────┬──────────────────────────────────┐
│  Sidebar   │  Topbar: page title · search ·   │
│  logo      │  notifications · user menu       │
│  nav       ├──────────────────────────────────┤
│  (role     │  Content: PageHeader + cards /   │
│   based)   │  table / form, max-width,        │
│            │  consistent padding              │
│  user card │                                  │
│  sign out  │                                  │
└────────────┴──────────────────────────────────┘
```

- **Dashboard pages:** shell above; stat cards row (real data
  only, §5 invariants), then table/list or form. Bare roots
  (`/admin`, `/moderator`, `/teacher`, `/student`) redirect to
  their dashboard.
- **Auth pages:** one shared layout (brand panel + form card),
  same palette as the app — retire the per-role hex palettes.
  Sign-in, sign-up, forgot-password, reset.
- **Marketing pages:** header nav + hero + sections + footer
  with real links only; course cards from real catalog data
  (status, EGP price when set, no invented counts/ratings).
- **Course page:** title, instructor, syllabus (lesson list with
  locked/unlocked state), price/enroll or continue CTA.
- **Lesson page:** player area + lesson list sidebar (progress,
  lock icons) + mark-complete / next-lesson actions. Locked
  lessons are refused server-side, not just greyed out.
- **Error/404:** branded `not-found.tsx` + `error.tsx` per
  dashboard, with a way back.

## 4. Missing / unfinished pages (consolidated)

Full evidence: `../audits/DASHBOARD-ISSUES.md` §2–§5. Build
order follows `../plan/recorded-first.md` phases — do not build
live-session pages before the recorded core ships.

**Student** (0 real routes today — largest surface):
- Real dashboard, my-learning list, course page, lesson player
  with sequential unlock + mark-complete (Phase 2 core)
- Enrollment + payment status (Phase 3)
- Settings with save; calendar/assignments/projects/messages/
  resources: build real or remove from nav
- Forgot-password (real reset, Phase 1); `layout.tsx` + guard

**Admin** (mock, read-only today):
- Dashboard on real data with preview labeling until then
- Course CRUD + lesson CRUD + instructor assignment (Phase 2)
- Users management on real data; payment review (Phase 3)
- Teachers/payroll/reports/audit/settings: real actions or
  honest read-only; payroll in EGP, never invented revenue

**Moderator** (smallest; 6 nav routes 404):
- `/moderator` root redirect; dashboard + course-review on real
  data with publish price gate (Phase 2)
- Payment/receipt review (Phase 3)
- Tutor-verification, content-reports, reported-users,
  escalations, history, notifications: build or remove from nav

**Teacher** (8 placeholders):
- Assigned courses + lessons (read), real identity (Phase 2)
- Profile, schedule, reports, payroll, projects, community,
  settings: build or remove from nav — no `RoutePlaceholder`
  in production
- Forgot-password (real reset, Phase 1)

**Public:** honest homepage/catalog (Phase 0), course detail
page, branded 404/error pages.
