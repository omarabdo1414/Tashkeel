import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import LessonEditorForm from '@/components/teacher/LessonEditorForm';
import { Card, CardContent } from '@/components/ui/card';
import { dashboardService } from '@/lib/dashboard/service';
import { getSupabaseServerClient } from '@/lib/auth/server';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function TeacherCourseLessonsPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const [{ courseId }, locale] = await Promise.all([params, getRequestLocale()]);
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, key, values);
  let courses;
  try {
    courses = await dashboardService.getTeacherCourses();
  } catch {
    courses = null;
  }
  if (!courses) {
    return <OperationalState kind="error" title={t('lessonEditor.courseUnavailable')} message={t('lessonEditor.assignmentRequired')} />;
  }
  const course = courses.find((item) => item.id === courseId);
  if (!course) notFound();

  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <OperationalState kind="error" title={t('lessonEditor.lessonsUnavailable')} message={t('auth.notConfigured')} />;
  }
  const { data: lessons, error } = await supabase
    .from('lessons')
    .select('id,title,position,duration_seconds,is_preview,video_provider,video_id')
    .eq('course_id', courseId)
    .order('position');
  if (error) {
    return <OperationalState kind="error" title={t('lessonEditor.lessonsUnavailable')} message={t('common.tryAgainLater')} />;
  }
  const descriptions = await supabase.from('lessons').select('id,description').eq('course_id', courseId);
  const descriptionById = new Map(descriptions.data?.map((row) => [row.id, row.description]));
  const editableLessons = lessons.map(({ video_provider, video_id, ...lesson }) => ({
    ...lesson,
    description: descriptionById.get(lesson.id) ?? null,
    hasRecording: Boolean(video_provider && video_id),
  }));

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <Link href={localizedHref(locale, '/teacher/courses')} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />{t('dashboard.myCourses')}
      </Link>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('dashboard.manageLessons')}</p>
          <h1 className="mt-1 break-words text-2xl font-semibold tracking-tight text-secondary" dir="auto">{course.title}</h1>
        </div>
      </header>

      <Card className="rounded-xl border-border bg-card">
        <CardContent className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-secondary">{t('lessonEditor.add')}</h2>
          <div className="mt-4"><LessonEditorForm courseId={courseId} enableDescription={!descriptions.error} /></div>
        </CardContent>
      </Card>

      <section className="space-y-4" aria-labelledby="lesson-list-heading">
        <div>
          <h2 id="lesson-list-heading" className="text-lg font-semibold text-secondary">{t('lessonEditor.courseLessons')}</h2>
        </div>
        {editableLessons.length === 0 ? (
          <OperationalState kind="empty" title={t('dashboard.noLessons')} description={t('lessonEditor.emptyDescription')} />
        ) : (
          <ol className="space-y-4">
            {editableLessons.map((lesson) => (
              <li key={lesson.id}>
                <Card className="rounded-xl border-border bg-card">
                  <CardContent className="p-5 sm:p-6">
                    <div className="mb-4 flex items-start gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-label={t('lessonEditor.lessonNumber', { number: lesson.position })}>
                        {lesson.position}
                      </span>
                      <div className="min-w-0 pt-1">
                        <h3 className="break-words font-semibold text-secondary" dir="auto">{lesson.title}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t(lesson.is_preview ? 'common.freePreview' : 'lessonEditor.enrolledOnly')}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t(lesson.hasRecording ? 'lessonEditor.recordingAttached' : 'lessonEditor.noRecording')}
                        </p>
                      </div>
                    </div>
                    <LessonEditorForm courseId={courseId} lesson={lesson} enableDescription={!descriptions.error} />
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
