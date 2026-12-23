import Link from 'next/link';
import { BookOpen, Play } from 'lucide-react';
import CourseCover from '@/components/shared/CourseCover';
import { Button } from '@/components/ui/button';
import type { StudentCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentDashboardCourses({
  displayName,
  courses,
  overview = false,
}: {
  displayName: string;
  courses: StudentCourseSummary[];
  overview?: boolean;
}) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  return (
    <div className="space-y-6">
      {overview && (
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-beige/60 px-5 py-4">
          <div className="min-w-0 space-y-1">
            <h2 className="break-words text-xl font-semibold text-secondary">{t('studentWelcome', { name: displayName })}</h2>
            <p className="text-sm text-muted-foreground">
              {courses.length > 0 ? t('activeCoursesIntro') : translate(locale, 'booking.noActiveCourses')}
            </p>
          </div>
          {courses.length > 3 && (
            <Link className="shrink-0 text-sm font-medium text-primary-strong hover:underline" href={localizedHref(locale, '/student/learning')}>
              {t('myLearning')} ({courses.length})
            </Link>
          )}
        </header>
      )}
      {courses.length === 0 && !overview && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-4">
          <p className="text-sm text-muted-foreground">{translate(locale, 'booking.noActiveCourses')}</p>
          <Button asChild><Link href={localizedHref(locale, '/student/explore')}>{t('browseCourses')}</Link></Button>
        </div>
      )}
      <section className="min-w-0 divide-y rounded-xl border bg-card empty:hidden" aria-label={t('activeCourses')}>
        {(overview ? courses.slice(0, 3) : courses).map((course) => {
          const percentage = course.totalLessons === null || course.totalLessons === 0
            ? null
            : Math.floor(course.completedLessons * 100 / course.totalLessons);
          const progress = percentage === null ? (
            <p className="text-sm leading-6 text-muted-foreground">
              {course.totalLessons === null
                ? t('progressUnavailable')
                : t('noLessons')}
            </p>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <span>{t('lessonsComplete', { done: course.completedLessons, total: course.totalLessons ?? 0 })}</span>
                <span className="font-semibold tabular-nums text-[color:var(--color-success)]">{percentage}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label={t('progressLabel', { title: course.title })}>
                <div className="h-full rounded-full bg-[var(--color-success)]" style={{ width: `${percentage}%` }} />
              </div>
              {course.nextLesson ? <p className="mt-2 break-words text-sm text-muted-foreground">{t('nextLesson')} <span className="font-medium text-foreground" dir="auto">{course.nextLesson.title}</span></p> : null}
            </div>
          );

          const courseHref = localizedHref(locale, `/student/learning/${course.id}`);
          const actionHref = course.nextLesson ? `${courseHref}/lessons/${course.nextLesson.id}` : courseHref;

          return (
            <article key={course.id} className="grid min-w-0 items-center gap-4 p-4 sm:grid-cols-[9rem_minmax(0,1fr)] xl:grid-cols-[11rem_minmax(0,1fr)_auto] xl:gap-6">
              {course.coverImageUrl ? (
                <CourseCover coverUrl={course.coverImageUrl} title={course.title} className="w-full rounded-lg" />
              ) : (
                <div className="hidden aspect-[2/1] place-items-center rounded-lg bg-[var(--color-primary-soft)] text-secondary sm:grid">
                  <BookOpen size={24} strokeWidth={2} aria-hidden="true" />
                </div>
              )}
              <div className="min-w-0 space-y-2">
                <h2 className="break-words text-lg font-semibold text-secondary" dir="auto">{course.title}</h2>
                {progress}
              </div>
              <Button asChild className="gap-2 hover:bg-primary-strong sm:col-start-2 sm:justify-self-start xl:col-start-3">
                <Link href={actionHref}>
                  {course.nextLesson ? (
                    <><Play size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />{t('continueLearning')}</>
                  ) : percentage === 100 ? translate(locale, 'learningPilot.replay') : t('viewProgress')}
                </Link>
              </Button>
            </article>
          );
        })}
      </section>
    </div>
  );
}
