import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import LessonEditorForm from '@/components/teacher/LessonEditorForm';
import { Card, CardContent } from '@/components/ui/card';
import { dashboardService } from '@/lib/dashboard/service';
import { getSupabaseServerClient } from '@/lib/auth/server';

export default async function TeacherCourseLessonsPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  let courses;
  try {
    courses = await dashboardService.getTeacherCourses();
  } catch {
    courses = null;
  }
  if (!courses) {
    return <OperationalState kind="error" title="Course data unavailable" message="Could not confirm course assignment from Supabase." />;
  }
  const course = courses.find((item) => item.id === courseId);
  if (!course) notFound();

  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <OperationalState kind="error" title="Lesson data unavailable" message="Supabase is not configured." />;
  }
  const { data: lessons, error } = await supabase
    .from('lessons')
    .select('id,title,position,duration_seconds,is_preview')
    .eq('course_id', courseId)
    .order('position');
  if (error) {
    return <OperationalState kind="error" title="Lesson data unavailable" message="Could not load lessons from Supabase. Check instructor permissions." />;
  }

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <Link href="/teacher/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />My courses
      </Link>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Manage lessons</p>
          <h1 className="mt-1 break-words text-2xl font-semibold tracking-tight text-secondary" dir="auto">{course.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Lessons are ordered automatically. Video attachment and reordering tools are not available yet.</p>
        </div>
      </header>

      <Card className="rounded-xl border-border bg-card">
        <CardContent className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-secondary">Add a lesson</h2>
          <div className="mt-4"><LessonEditorForm courseId={courseId} /></div>
        </CardContent>
      </Card>

      <section className="space-y-4" aria-labelledby="lesson-list-heading">
        <div>
          <h2 id="lesson-list-heading" className="text-lg font-semibold text-secondary">Course lessons</h2>
          <p className="mt-1 text-sm text-muted-foreground">Update lesson titles, duration, and free-preview access.</p>
        </div>
        {lessons.length === 0 ? (
          <OperationalState kind="empty" title="No lessons yet" description="Add the first lesson above. It will be placed at the end of the course sequence." />
        ) : (
          <ol className="space-y-4">
            {lessons.map((lesson) => (
              <li key={lesson.id}>
                <Card className="rounded-xl border-border bg-card">
                  <CardContent className="p-5 sm:p-6">
                    <div className="mb-4 flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-label={`Lesson ${lesson.position}`}>
                        {lesson.position}
                      </span>
                      <div className="min-w-0 pt-1">
                        <h3 className="break-words font-semibold text-secondary" dir="auto">{lesson.title}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">{lesson.is_preview ? 'Free preview' : 'Enrolled students only'}</p>
                      </div>
                    </div>
                    <LessonEditorForm courseId={courseId} lesson={lesson} />
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        )}
      </section>
    </section>
  );
}
