# Two-lesson recorded course pilot

Use a local or dedicated test Supabase project and run the app with that project's `.env.local` configuration. This setup uses the existing **Coming soon** catalog status so guests can reach the preview with the price unset.

## Prepare the test project

1. In Supabase **SQL Editor**, apply [supabase-schema.sql](supabase-schema.sql) and [mvp-dashboards-tracks.sql](mvp-dashboards-tracks.sql) if the test database does not already have them. Then run [recorded-lesson-pilot.sql](recorded-lesson-pilot.sql). If you want generated recording thumbnails, run [lesson-posters.sql](lesson-posters.sql) afterward. Check that **Storage → Files → lesson-videos** shows a private bucket.
2. In the frontend's `.env.local`, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the test project's URL and anon key. Set the server-only `SUPABASE_SERVICE_ROLE_KEY` to its service_role key. Restart `npm run dev` after changing these values.
3. In **Table Editor → public → courses**, filter `slug` to `recorded-lesson-pilot`. If absent, insert one row with `slug = recorded-lesson-pilot`, `title = Recorded Lesson Pilot`, and `status = coming_soon`. Leave both prices NULL and keep the default ID. Copy its `id`.
4. Create a test instructor through app signup or **Authentication → Users → Add user**. Confirm the email and use **Student sign in** once to populate `public.users`. In **Table Editor → public → users**, filter by their email, copy `id`, and set `role = instructor` on that row. In **course_instructors**, insert `course_id` from step 3, `instructor_id` from this step, and `role = lead`, or reuse the existing matching assignment. Sign out and use **Instructor sign in** to open the instructor dashboard.
5. Open **My Courses → Manage Lessons** for the pilot. Add or edit the following rows and save each. Select two short MP4 files (up to 50 MiB each) that you can upload to the test project.

   | Title | Position | Free preview | Recording |
   | --- | --- | --- | --- |
   | Sample Lesson 1 | 1 | Checked | First MP4 |
   | Sample Lesson 2 | 2 | Unchecked | Second MP4 |

   The list should show **Recording attached** for both. To swap two occupied positions, move one lesson to a spare position, move the other, then save the first lesson in its final position. Replacing a recording uploads a new private object. The app preserves existing completions and resumes incomplete learners from the beginning of the replacement. Supabase staff can remove superseded or unattached objects after confirming no lesson references their path.

The personal MP4s in `public/test-videos` are ignored by Git and Vercel. Use those files only in a local playback check. For a shared test project use two other sample recordings you have permission to upload. Verify lesson 2 with its private Storage object and the app recording endpoint.

## Activate a test student in Table Editor

For the in-app request workflow, first apply
[enrollment-requests.sql](enrollment-requests.sql). A student can request a
visible course from its course page and follow the status in **My requests**.
An admin can activate or decline a pending request under **Enrollments**.
No payment record is needed. The manual setup below is still available.

1. Create or identify the test student in **Authentication → Users**. App signup works as well. Confirm the address when required and sign in through **Student sign in** once so the app creates the student's profile.
2. In **Table Editor → public → users**, filter `email` to the test student's email. Verify `role = student` and copy the row's `id`.
3. In **Table Editor → public → courses**, filter `slug = recorded-lesson-pilot` and copy the row's `id`.
4. In **Table Editor → public → enrollments**, filter on **both** `student_id` and `course_id` using those IDs. If a matching non-rejected row exists, open that row for editing. If the only matches are rejected, reuse the most recent matching row. If there are no matches, choose **Insert → Insert row**, enter `student_id` and `course_id`, and keep the defaults for `id` and `created_at`.
5. Set `status` to `active` and `activated_at` to the current UTC timestamp in the edit or insert form. Save the row. The partial unique index allows only one non-rejected row per student and course. Leave **public.payments** untouched.

## Verify the pilot

The student course URL opens the player and lesson outline together. Apply
[lesson-descriptions.sql](lesson-descriptions.sql) to enable the optional
description in **Manage Lessons** and show it beneath the student player.

For locked-lesson thumbnails, apply [lesson-posters.sql](lesson-posters.sql) after the pilot SQL.
The editor captures a JPEG when a recording is uploaded or replaced. Existing recordings show a
plain locked surface until they are reattached. The image is visible for public catalog
courses; the full recording still uses the existing access checks.

1. In a signed-out window open `/en/courses/recorded-lesson-pilot`, click **Watch free preview**, then play the video to the end. The guest player sends no progress request.
2. Before step 5 of enrollment, sign in as the student. Copy the lesson IDs from **Table Editor → public → lessons** filtered to the course. Open `/en/student/learning/<course-id>/lessons/<lesson-2-id>` directly. It should show **Lesson unavailable**. The media URL `/en/api/recordings/<lesson-2-id>` and its `?mode=preview` variant should return 404.
3. Activate the enrollment and open lesson 1 from **My Learning**. Play for a few seconds and pause. After the progress request returns 204, reload, then try another signed-in browser or device. It should restore within about a second of the saved position. Verify the same row in the `lesson_playback` table. Check lesson 2's page and media URL again before finishing lesson 1.
4. Finish lesson 1 and follow **Next lesson**. Lesson 2 should play through the app URL. Try the same URL in the signed-out window and confirm it still returns 404. For Storage itself, requests to the public object URL or authenticated object URL with a student token should fail. Then finish lesson 2, check **Course complete**, and replay each lesson from the course view.
5. Sign in as the assigned instructor, replace the first MP4, and turn the preview flag off and back on. Check the catalog action disappears and returns. Sign in as a second instructor without the assignment and confirm the course is absent from **My Courses** and its direct Manage Lessons URL is unavailable.
6. For a fresh run, use a fresh test student or use Table Editor to delete only the test student's matching two lesson rows in `progress` and `lesson_playback`.

Completion uses the browser's video-ended event. The server checks the current attachment, student role, active enrollment, and earlier completions. It does not attest to how much of the video the student watched before reaching the end.
