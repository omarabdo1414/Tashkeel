# Tashkeel — Supabase Schema Spec (Phase 1)

> Place at `docs/plan/schema.md` (project root).
> Decisions: [`../../AGENTS.md`](../../AGENTS.md) §3/§5.
> Plan: [`recorded-first.md`](recorded-first.md) Phase 1.
> Last updated: 2026-12-12. Owner: Omar.

Agents implement this schema as SQL migrations; do not invent
tables/columns beyond it without Omar's say-so. IDs are `uuid`
(`gen_random_uuid()`), timestamps `timestamptz` UTC, money
`integer` EGP (no floats), enums as `text` + `check`.

## Tables

### `users` (mirrors Supabase Auth; id = auth user id)
| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | = `auth.users.id` |
| `email` | text unique | |
| `display_name` | text | real name, shown in shells |
| `role` | text | `admin` / `moderator` / `instructor` / `student` |
| `created_at` | timestamptz | default now() |

Seed accounts: create in Supabase Auth first, then insert/promote
here by SQL (AGENTS.md §5). Never insert auth users directly.

### `courses`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `slug` | text unique | URL |
| `title` / `description` | text | |
| `status` | text | `draft` / `published` / `coming_soon` |
| `price_egp` | integer NULL | NULL ⇒ cannot publish (§5) |
| `one_to_one_price_egp` | integer NULL | independent price |
| `cover_image_url` | text NULL | |
| `created_at` / `updated_at` | timestamptz | |

Seed Omar's 8 courses (AGENTS.md D9) as `draft`, prices NULL.

### `course_instructors` (many-to-many, D2)
`course_id` FK, `instructor_id` FK → users, `role`
(`lead`/`co_instructor`/`assistant`). PK (course_id, instructor_id).
Assignment at course level only — no `lesson_id`.

### `lessons` (recorded sessions, D6)
| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | |
| `course_id` | FK | |
| `title` | text | |
| `position` | integer | order in course; unique per course |
| `video_provider` | text NULL | e.g. `youtube` / `bunny` (O6) |
| `video_id` | text NULL | provider's id, never a raw secret URL |
| `duration_seconds` | integer NULL | |
| `is_preview` | boolean | free preview lesson, default false |
| `created_at` / `updated_at` | timestamptz | |

### `enrollments`
`id`, `student_id` FK, `course_id` FK, `status`
(`pending_payment` / `active` / `rejected` / `revoked`),
`created_at`, `activated_at` NULL.
Unique (student_id, course_id) for non-rejected rows.

### `progress` (completion → sequential unlock)
`student_id` FK, `lesson_id` FK, `completed_at` timestamptz.
PK (student_id, lesson_id). A lesson is unlocked for a student
iff enrollment is `active` AND every lesson with lower
`position` in the course has a progress row (or `is_preview`).
Enforce in server code/RLS — never UI-only (§5).

### `payments` (manual, D7)
`id`, `enrollment_id` FK, `method`
(`vodafone_cash` / `instapay` / `bank_transfer`),
`amount_egp` integer, `receipt_path` text (Supabase Storage),
`status` (`pending` / `approved` / `rejected`),
`reviewed_by` FK NULL, `reviewed_at` NULL, `created_at`.
Approval flips enrollment to `active` in one transaction.

## RLS outline (enable on every table)

- `users`: read own row (critical — §5); admin/moderator read
  all; only admin changes roles.
- `courses`: public read `published`/`coming_soon`; admin +
  moderator write; instructor read assigned, update
  title/description only via Server Action (RLS can't limit
  columns — §5).
- `lessons`: read if course published AND (preview OR active
  enrollment with unlock rule); write admin/moderator/assigned
  instructor.
- `enrollments`/`progress`: student reads/writes own;
  admin/moderator read all; instructor reads own students'.
- `payments`: student creates/reads own; admin/moderator
  review; receipt files in a private Storage bucket, signed
  URLs only.

## Later (do not build yet)

Live sessions (`sessions`, `availability`, `attendance`),
projects/grading, notifications. Schema lands when the recorded
core ships (recorded-first.md, final section).
