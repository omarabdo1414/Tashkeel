-- Tashkeel MVP additive schema changes
-- Run manually in Supabase Dashboard → SQL Editor.
-- Does not change lessons table RLS or expose video provider/IDs.

alter table public.courses
  add column if not exists estimated_weeks integer
  check (estimated_weeks is null or estimated_weeks > 0);

alter table public.tracks
  add column if not exists estimated_weeks integer
  check (estimated_weeks is null or estimated_weeks > 0);

create or replace function public.public_lesson_metadata()
returns table (
  id uuid,
  course_id uuid,
  title text,
  "position" integer,
  is_preview boolean,
  duration_seconds integer
)
language sql
stable
security definer
set search_path = public
as $$
  select l.id, l.course_id, l.title, l.position, l.is_preview, l.duration_seconds
  from public.lessons l
  join public.courses c on c.id = l.course_id
  where c.status in ('published', 'coming_soon')
  order by l.course_id, l.position;
$$;

revoke all on function public.public_lesson_metadata() from public;
grant execute on function public.public_lesson_metadata() to anon, authenticated;

-- Instructor-only learner progress. The function is scoped to the
-- caller's own course_instructors rows, including an admin's explicit
-- instructor assignments, and returns no learners from other courses.
create or replace function public.instructor_students_summary()
returns table (
  course_id uuid,
  course_title text,
  student_id uuid,
  student_name text,
  student_email text,
  completed_lessons bigint,
  total_lessons bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    c.id,
    c.title,
    u.id,
    coalesce(u.display_name, u.email),
    u.email,
    count(distinct p.lesson_id),
    count(distinct l.id)
  from public.course_instructors ci
  join public.courses c on c.id = ci.course_id
  join public.enrollments e on e.course_id = c.id and e.status = 'active'
  join public.users u on u.id = e.student_id
  left join public.lessons l on l.course_id = c.id
  left join public.progress p on p.lesson_id = l.id and p.student_id = e.student_id
  where ci.instructor_id = auth.uid()
  group by c.id, c.title, u.id, u.display_name, u.email
  order by c.title, u.display_name, u.email;
$$;

revoke all on function public.instructor_students_summary() from public, anon;
grant execute on function public.instructor_students_summary() to authenticated;
