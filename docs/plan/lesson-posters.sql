-- Apply after recorded-lesson-pilot.sql. Videos and posters stay in a private bucket.
begin;

update storage.buckets
set allowed_mime_types = array['video/mp4', 'image/jpeg']
where id = 'lesson-videos';

drop policy if exists lesson_videos_private_insert on storage.objects;
create policy lesson_videos_private_insert on storage.objects as restrictive for insert
  to anon, authenticated with check (
    bucket_id <> 'lesson-videos' or (
      public.my_role() in ('instructor', 'admin') and
      exists (select 1 from public.course_instructors ci
              where ci.instructor_id = auth.uid()
                and split_part(name, '/', 1) = ci.course_id::text)
      and name ~ '^[0-9a-f-]{36}/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}[.](mp4|jpg)$'
    )
  );

commit;
