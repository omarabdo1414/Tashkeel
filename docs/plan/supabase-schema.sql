-- Tashkeel — Supabase schema (Phase 1)
-- Run this in Supabase Dashboard → SQL Editor → New query → Run.
-- Implements docs/plan/schema.md. Safe to re-run: tables use
-- IF NOT EXISTS, policies are dropped and recreated, seed uses
-- ON CONFLICT DO NOTHING.

create extension if not exists pgcrypto;

-- ============ TABLES ============

create table if not exists public.users (
  id uuid primary key,               -- = auth.users.id
  email text unique not null,
  display_name text,
  role text not null default 'student'
    check (role in ('admin','moderator','instructor','student')),
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  category text,
  status text not null default 'draft'
    check (status in ('draft','published','coming_soon')),
  price_egp integer,                 -- NULL = cannot publish
  one_to_one_price_egp integer,
  cover_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or price_egp is not null)
);

create table if not exists public.course_instructors (
  course_id uuid not null references public.courses(id) on delete cascade,
  instructor_id uuid not null references public.users(id) on delete cascade,
  role text not null default 'lead'
    check (role in ('lead','co_instructor','assistant')),
  primary key (course_id, instructor_id)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position integer not null,
  video_provider text,               -- e.g. 'youtube' / 'bunny'
  video_id text,
  duration_seconds integer,
  is_preview boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, position)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'pending_payment'
    check (status in ('pending_payment','active','rejected','revoked')),
  created_at timestamptz not null default now(),
  activated_at timestamptz
);
create unique index if not exists enrollments_one_live
  on public.enrollments (student_id, course_id)
  where status <> 'rejected';

create table if not exists public.progress (
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (student_id, lesson_id)
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments(id) on delete cascade,
  method text not null
    check (method in ('vodafone_cash','instapay','bank_transfer')),
  amount_egp integer not null,
  receipt_path text,
  status text not null default 'pending'
    check (status in ('pending','approved','rejected')),
  reviewed_by uuid references public.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============ ROLE HELPERS (for RLS) ============

create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as
$$ select role from public.users where id = auth.uid() $$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as
$$ select coalesce(public.my_role() = 'admin', false) $$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as
$$ select coalesce(public.my_role() in ('admin','moderator'), false) $$;

-- Cross-table checks used inside policies go through these
-- SECURITY DEFINER helpers on purpose: a policy that queries
-- another RLS table directly (lessons -> progress -> lessons)
-- makes Postgres fail with "infinite recursion detected in
-- policy". The helpers read as the function owner, so no cycle.
create or replace function public.is_assigned_instructor(cid uuid)
returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.course_instructors
                  where course_id = cid and instructor_id = auth.uid()) $$;

create or replace function public.has_active_enrollment(cid uuid)
returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.enrollments
                  where course_id = cid and student_id = auth.uid()
                    and status = 'active') $$;

create or replace function public.previous_lessons_completed(cid uuid, pos integer)
returns boolean language sql stable security definer set search_path = public as
$$ select not exists (
     select 1 from public.lessons prev
     where prev.course_id = cid and prev.position < pos
       and not exists (select 1 from public.progress p
                       where p.student_id = auth.uid()
                         and p.lesson_id = prev.id)) $$;

create or replace function public.course_is_visible(cid uuid)
returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.courses
                  where id = cid and status in ('published','coming_soon')) $$;

create or replace function public.my_email()
returns text language sql stable security definer set search_path = public as
$$ select email from public.users where id = auth.uid() $$;

-- ============ RLS ============

alter table public.users enable row level security;
alter table public.courses enable row level security;
alter table public.course_instructors enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.progress enable row level security;
alter table public.payments enable row level security;

-- users: read own row; staff read all; only admin changes roles
drop policy if exists users_read_own on public.users;
create policy users_read_own on public.users for select
  using (id = auth.uid() or public.is_staff());
drop policy if exists users_insert_own on public.users;
create policy users_insert_own on public.users for insert
  with check (id = auth.uid() and role = 'student');
-- a user may edit their own profile (display_name) but can never
-- change their own role or email through this policy
drop policy if exists users_update_own on public.users;
create policy users_update_own on public.users for update
  using (id = auth.uid())
  with check (id = auth.uid() and role = public.my_role()
              and email = public.my_email());
drop policy if exists users_admin_all on public.users;
create policy users_admin_all on public.users for all
  using (public.is_admin()) with check (public.is_admin());

-- courses: public reads published/coming_soon; staff write
drop policy if exists courses_public_read on public.courses;
create policy courses_public_read on public.courses for select
  using (status in ('published','coming_soon') or public.is_staff()
         or public.is_assigned_instructor(courses.id));
drop policy if exists courses_staff_write on public.courses;
create policy courses_staff_write on public.courses for all
  using (public.is_staff()) with check (public.is_staff());

-- course_instructors: staff manage; instructor reads own rows
drop policy if exists ci_read on public.course_instructors;
create policy ci_read on public.course_instructors for select
  using (public.is_staff() or instructor_id = auth.uid());
drop policy if exists ci_staff_write on public.course_instructors;
create policy ci_staff_write on public.course_instructors for all
  using (public.is_staff()) with check (public.is_staff());

-- lessons: preview of a visible course, or active enrollment with
-- sequential unlock (all lower positions completed); staff and
-- assigned instructors write
drop policy if exists lessons_read on public.lessons;
create policy lessons_read on public.lessons for select using (
  public.is_staff()
  or public.is_assigned_instructor(lessons.course_id)
  or (is_preview and public.course_is_visible(lessons.course_id))
  or (public.has_active_enrollment(lessons.course_id)
      and public.previous_lessons_completed(lessons.course_id, lessons.position))
);
drop policy if exists lessons_write on public.lessons;
create policy lessons_write on public.lessons for all
  using (public.is_staff()
         or public.is_assigned_instructor(lessons.course_id))
  with check (public.is_staff()
         or public.is_assigned_instructor(lessons.course_id));

-- enrollments: student own; staff all; instructor reads own students
drop policy if exists enrollments_read on public.enrollments;
create policy enrollments_read on public.enrollments for select using (
  student_id = auth.uid() or public.is_staff()
  or public.is_assigned_instructor(enrollments.course_id));
-- Paid published course: student may only create a pending_payment
-- enrollment (staff approval flips it active). Free published
-- course (price_egp = 0): enrollment is created active instantly,
-- no payment. Draft/coming_soon courses are not enrollable.
drop policy if exists enrollments_insert_own on public.enrollments;
create policy enrollments_insert_own on public.enrollments for insert
  with check (student_id = auth.uid()
    and exists (select 1 from public.courses c
                where c.id = enrollments.course_id
                  and c.status = 'published'
                  and ((enrollments.status = 'pending_payment'
                        and coalesce(c.price_egp, 0) > 0)
                       or (enrollments.status = 'active'
                           and c.price_egp = 0))));
drop policy if exists enrollments_staff_write on public.enrollments;
create policy enrollments_staff_write on public.enrollments for all
  using (public.is_staff()) with check (public.is_staff());

-- progress: student own; staff read; instructor reads own students
drop policy if exists progress_read on public.progress;
create policy progress_read on public.progress for select using (
  student_id = auth.uid() or public.is_staff()
  or exists (select 1 from public.lessons l
             where l.id = progress.lesson_id
               and public.is_assigned_instructor(l.course_id)));
-- Marking complete requires an active enrollment AND every earlier
-- lesson already completed, so a student cannot insert progress
-- rows for locked lessons to skip the sequential unlock.
drop policy if exists progress_write_own on public.progress;
create policy progress_write_own on public.progress for insert
  with check (student_id = auth.uid()
    and exists (select 1 from public.lessons l
                where l.id = progress.lesson_id
                  and public.has_active_enrollment(l.course_id)
                  and public.previous_lessons_completed(l.course_id, l.position)));

-- payments: student creates/reads own (via enrollment); staff review
drop policy if exists payments_read on public.payments;
create policy payments_read on public.payments for select using (
  public.is_staff()
  or exists (select 1 from public.enrollments e
             where e.id = payments.enrollment_id
               and e.student_id = auth.uid()));
drop policy if exists payments_insert_own on public.payments;
create policy payments_insert_own on public.payments for insert
  with check (status = 'pending'
    and exists (select 1 from public.enrollments e
                where e.id = payments.enrollment_id
                  and e.student_id = auth.uid()));
drop policy if exists payments_staff_write on public.payments;
create policy payments_staff_write on public.payments for all
  using (public.is_staff()) with check (public.is_staff());

-- ============ SEED: Omar's 8 courses (coming_soon, approved prices) ============

insert into public.courses (slug, title, category, status, price_egp) values
  ('git-github',        'Git & GitHub',            'Tools',            'coming_soon', 249),
  ('html-css',          'HTML & CSS',              'Web Development',  'coming_soon', 599),
  ('javascript',        'JavaScript for Beginners','Programming',      'coming_soon', 799),
  ('react-basics',      'React Basics',            'Web Development',  'coming_soon', 799),
  ('nextjs-frontend',   'Next.js Frontend',        'Web Development',  'coming_soon', 899),
  ('python',            'Python Programming',      'Programming',      'coming_soon', 799),
  ('cpp-fundamentals',  'C++ Fundamentals',        'Programming',      'coming_soon', 799),
  ('unity',             'Unity Game Development',  'Game Development', 'coming_soon', 1199)
on conflict (slug) do nothing;

-- ============ AFTER YOU SIGN UP: make yourself admin ============
-- 1) Sign up once through the site (or Supabase Auth → Users → Add user).
-- 2) Replace the email below, remove the leading dashes, and run:
--
-- insert into public.users (id, email, display_name, role)
-- select id, email, 'Omar', 'admin' from auth.users
-- where email = 'YOUR-EMAIL@example.com'
-- on conflict (id) do update set role = 'admin';

-- ============ TRACKS (added 2026-12-15 at Omar's request) ============
-- A track is an ordered bundle of courses. Bundle price is Omar's
-- call later (NULL until he sets it; a track without a price
-- cannot be sold, same publish gate as courses).

create table if not exists public.tracks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  status text not null default 'draft'
    check (status in ('draft','published','coming_soon')),
  price_egp integer,
  cover_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or price_egp is not null)
);

create table if not exists public.track_courses (
  track_id uuid not null references public.tracks(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  position integer not null,
  primary key (track_id, course_id),
  unique (track_id, position)
);

alter table public.tracks enable row level security;
alter table public.track_courses enable row level security;

drop policy if exists tracks_public_read on public.tracks;
create policy tracks_public_read on public.tracks for select
  using (status in ('published','coming_soon') or public.is_staff());
drop policy if exists tracks_staff_write on public.tracks;
create policy tracks_staff_write on public.tracks for all
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists track_courses_read on public.track_courses;
create policy track_courses_read on public.track_courses for select
  using (public.is_staff()
         or exists (select 1 from public.tracks t
                    where t.id = track_courses.track_id
                      and t.status in ('published','coming_soon')));
drop policy if exists track_courses_staff_write on public.track_courses;
create policy track_courses_staff_write on public.track_courses for all
  using (public.is_staff()) with check (public.is_staff());

-- DSA course (Omar teaches it; price not set yet = NULL, coming_soon)
insert into public.courses (slug, title, category, status, price_egp) values
  ('data-structures-algorithms', 'Data Structures and Algorithms',
   'Computer Science', 'coming_soon', null)
on conflict (slug) do nothing;

insert into public.tracks (slug, title, status) values
  ('web-development-starter',  'Web Development (Starter)',  'coming_soon'),
  ('web-development-advanced', 'Web Development (Advanced)', 'coming_soon'),
  ('python-for-beginners',     'Python for Beginners',       'coming_soon'),
  ('game-development',         'Game Development (Godot, Unity)', 'coming_soon'),
  ('computer-science-basics',  'Computer Science Basics',    'coming_soon'),
  ('mobile-development',       'Mobile Development',         'coming_soon')
on conflict (slug) do nothing;

insert into public.track_courses (track_id, course_id, position)
select t.id, c.id, v.position
from (values
  ('web-development-starter',  'html-css', 1),
  ('web-development-starter',  'javascript', 2),
  ('web-development-starter',  'git-github', 3),
  ('web-development-advanced', 'react-basics', 1),
  ('web-development-advanced', 'nextjs-frontend', 2),
  ('python-for-beginners',     'python', 1),
  ('game-development',         'unity', 1),
  ('computer-science-basics',  'cpp-fundamentals', 1),
  ('computer-science-basics',  'data-structures-algorithms', 2)
) as v(track_slug, course_slug, position)
join public.tracks t on t.slug = v.track_slug
join public.courses c on c.slug = v.course_slug
on conflict (track_id, course_id) do nothing;
