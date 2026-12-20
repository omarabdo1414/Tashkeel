-- Apply after supabase-schema.sql and mvp-dashboards-tracks.sql.
begin;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lesson-videos', 'lesson-videos', false, 52428800, array['video/mp4'])
on conflict (id) do update set public = false,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Only the application server reads these objects. Instructors can upload
-- new objects in assigned courses; replacements use a new immutable name.
drop policy if exists lesson_videos_private_read on storage.objects;
create policy lesson_videos_private_read on storage.objects as restrictive for select
  to anon, authenticated using (bucket_id <> 'lesson-videos');
drop policy if exists lesson_videos_private_insert on storage.objects;
create policy lesson_videos_private_insert on storage.objects as restrictive for insert
  to anon, authenticated with check (
    bucket_id <> 'lesson-videos' or (
      public.my_role() in ('instructor', 'admin') and
      exists (select 1 from public.course_instructors ci
              where ci.instructor_id = auth.uid()
                and split_part(name, '/', 1) = ci.course_id::text)
      and name ~ '^[0-9a-f-]{36}/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}[.]mp4$'
    )
  );
drop policy if exists lesson_videos_assigned_insert on storage.objects;
create policy lesson_videos_assigned_insert on storage.objects for insert
  to authenticated with check (bucket_id = 'lesson-videos');
drop policy if exists lesson_videos_no_update on storage.objects;
create policy lesson_videos_no_update on storage.objects as restrictive for update
  to anon, authenticated using (bucket_id <> 'lesson-videos') with check (bucket_id <> 'lesson-videos');
drop policy if exists lesson_videos_no_delete on storage.objects;
create policy lesson_videos_no_delete on storage.objects as restrictive for delete
  to anon, authenticated using (bucket_id <> 'lesson-videos');

alter table public.lessons drop constraint if exists lessons_private_recording_path;
alter table public.lessons add constraint lessons_private_recording_path check (
  video_provider is distinct from 'supabase_storage' or
  (video_id is not null and video_id ~ (
    '^' || course_id::text || '/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}[.]mp4$'
  ))
) not valid;

create table if not exists public.lesson_playback (
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  recording_path text not null,
  position_seconds double precision not null check (position_seconds >= 0 and position_seconds <= 86400),
  primary key (student_id, lesson_id)
);
alter table public.lesson_playback enable row level security;
revoke all on public.lesson_playback from anon, authenticated;

-- Progress is written through the playback endpoint. Keep existing rows and
-- read policies for dashboards.
drop policy if exists progress_write_own on public.progress;
revoke insert, update, delete on public.progress from anon, authenticated;

drop policy if exists enrollments_student_or_staff_insert on public.enrollments;
create policy enrollments_student_or_staff_insert on public.enrollments as restrictive for insert
  to anon, authenticated with check (public.my_role() = 'student' or public.is_staff());

create or replace function public.student_can_watch_lesson(student uuid, course uuid, lesson_position integer)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e join public.users u on u.id = e.student_id
    where e.student_id = student and e.course_id = course and e.status = 'active' and u.role = 'student'
  ) and not exists (
    select 1 from public.lessons l
    where l.course_id = course and l.position < lesson_position
      and not exists (select 1 from public.progress p where p.lesson_id = l.id and p.student_id = student)
  );
$$;
revoke all on function public.student_can_watch_lesson(uuid, uuid, integer) from public, anon, authenticated;

create or replace function public.student_lesson_outline(course uuid)
returns table (title text, lessons jsonb)
language sql stable security definer set search_path = ''
as $$
  select c.title, coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', l.id, 'title', l.title, 'position', l.position,
      'complete', p.lesson_id is not null,
      'unlocked', public.student_can_watch_lesson(auth.uid(), course, l.position),
      'hasRecording', coalesce(l.video_provider = 'supabase_storage' and l.video_id is not null, false)
    ) order by l.position)
    from public.lessons l
    left join public.progress p on p.lesson_id = l.id and p.student_id = auth.uid()
    where l.course_id = c.id
  ), '[]'::jsonb)
  from public.courses c
  where c.id = course and public.student_can_watch_lesson(auth.uid(), course, null);
$$;
revoke all on function public.student_lesson_outline(uuid) from public, anon;
grant execute on function public.student_lesson_outline(uuid) to authenticated;

create or replace function public.student_lesson_recording(lesson uuid)
returns table (course_id uuid, title text, recording_path text, position_seconds double precision, complete boolean)
language sql stable security definer set search_path = ''
as $$
  select l.course_id, l.title, case when l.video_provider = 'supabase_storage' then l.video_id end,
    coalesce(b.position_seconds, 0), p.lesson_id is not null
  from public.lessons l
  left join public.progress p on p.lesson_id = l.id and p.student_id = auth.uid()
  left join public.lesson_playback b on b.lesson_id = l.id and b.student_id = auth.uid()
    and b.recording_path = l.video_id
  where l.id = lesson and public.student_can_watch_lesson(auth.uid(), l.course_id, l.position);
$$;
revoke all on function public.student_lesson_recording(uuid) from public, anon;
grant execute on function public.student_lesson_recording(uuid) to authenticated;

create or replace function public.save_lesson_playback(
  student uuid, course uuid, lesson uuid, recording_version uuid, seconds double precision, completed boolean
) returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  current_lesson public.lessons%rowtype;
begin
  if seconds is null or seconds < 0 or seconds > 86400 or completed is null
    or (completed and seconds = 0) then return false; end if;
  select * into current_lesson from public.lessons
    where id = lesson and course_id = course for share;
  if not found or current_lesson.video_provider is distinct from 'supabase_storage'
    or recording_version is null
    or current_lesson.video_id is distinct from (course::text || '/' || recording_version::text || '.mp4')
    or not public.student_can_watch_lesson(student, course, current_lesson.position)
  then return false; end if;

  if completed then
    insert into public.progress (student_id, lesson_id) values (student, lesson) on conflict do nothing;
  else
    insert into public.lesson_playback (student_id, lesson_id, recording_path, position_seconds)
    values (student, lesson, current_lesson.video_id, seconds)
    on conflict (student_id, lesson_id) do update
      set recording_path = excluded.recording_path, position_seconds = excluded.position_seconds;
  end if;
  return true;
end;
$$;
revoke all on function public.save_lesson_playback(uuid, uuid, uuid, uuid, double precision, boolean)
  from public, anon, authenticated;
grant execute on function public.save_lesson_playback(uuid, uuid, uuid, uuid, double precision, boolean) to service_role;

commit;
