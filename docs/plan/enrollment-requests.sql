-- Apply after recorded-lesson-pilot.sql. Requests do not grant lesson access.
begin;
alter table public.enrollments drop constraint if exists enrollments_status_check;
alter table public.enrollments add constraint enrollments_status_check
  check (status in ('pending_review', 'pending_payment', 'active', 'rejected', 'revoked'));

drop policy if exists enrollment_request_insert on public.enrollments;
create policy enrollment_request_insert on public.enrollments for insert to authenticated
  with check (student_id = auth.uid() and public.my_role() = 'student'
    and status = 'pending_review' and activated_at is null
    and public.course_is_visible(course_id));
commit;
