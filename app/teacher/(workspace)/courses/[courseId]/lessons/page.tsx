import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronDown, Plus } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import LessonEditorForm from '@/components/teacher/LessonEditorForm';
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

      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="min-w-0 break-words text-xl font-semibold text-secondary"><bdi>{course.title}</bdi></h2>
        <span className="text-sm text-muted-foreground">{t('dashboard.manageLessons')}</span>
      </header>

      <details className="group rounded-xl border bg-card">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl p-4 font-semibold text-primary-strong hover:bg-primary/5">
          <Plus className="size-5" aria-hidden="true" />
          {t('instructor.newLesson')}
          <ChevronDown className="ms-auto size-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="border-t p-4 sm:p-5">
          <LessonEditorForm courseId={courseId} enableDescription={!descriptions.error} />
        </div>
      </details>

      {editableLessons.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('instructor.noLessons')}</p>
      ) : (
        <section className="space-y-3" aria-labelledby="lesson-list-heading">
          <h3 id="lesson-list-heading" className="font-semibold text-secondary">{t('lessonEditor.courseLessons')}</h3>
          <ol className="divide-y rounded-xl border bg-card">
            {editableLessons.map((lesson) => (
              <li key={lesson.id}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl p-4 hover:bg-primary/5">
                    <span className="grid min-h-8 min-w-8 shrink-0 place-items-center rounded-lg bg-primary/10 px-1 text-sm font-semibold text-primary-strong" aria-label={t('lessonEditor.lessonNumber', { number: lesson.position })}>
                      {lesson.position?.toLocaleString(locale) ?? '—'}
                    </span>
                    <span className="min-w-0 flex-1">
                      <bdi className="break-words font-semibold text-secondary">{lesson.title}</bdi>
                      <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span>{t(lesson.is_preview ? 'common.freePreview' : 'lessonEditor.enrolledOnly')}</span>
                        <span className={lesson.hasRecording ? 'text-[color:var(--color-success)]' : 'text-brand-orange-strong'}>
                          {t(lesson.hasRecording ? 'lessonEditor.recordingAttached' : 'lessonEditor.noRecording')}
                        </span>
                      </span>
                    </span>
                    <span className="text-sm font-medium text-primary-strong max-sm:sr-only">{t('instructor.edit')}</span>
                    <ChevronDown className="size-4 shrink-0 text-primary group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="border-t p-4 sm:p-5">
                    <LessonEditorForm courseId={courseId} lesson={lesson} enableDescription={!descriptions.error} />
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}
    </section>
  );
}
