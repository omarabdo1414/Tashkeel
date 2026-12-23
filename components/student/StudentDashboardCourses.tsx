import Link from 'next/link';
import { Play } from 'lucide-react';
import CourseCard from '@/components/shared/CourseCard';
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
      <header className={overview ? 'rounded-lg border border-brand-orange/20 bg-beige/50 px-5 py-5' : undefined}>
        <h1 className="text-2xl font-semibold text-secondary">{overview ? t('studentWelcome', { name: displayName }) : t('myLearning')}</h1>
        {overview && <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link className="font-medium text-primary-strong hover:underline" href={localizedHref(locale, '/student/learning')}>{t('myLearning')} ({courses.length})</Link>
          <Link className="font-medium text-secondary hover:underline" href={localizedHref(locale, '/student/requests')}>{translate(locale, 'booking.title')}</Link>
        </div>}
      </header>
      {courses.length === 0 && !overview && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-card p-4">
          <p className="text-sm text-muted-foreground">{translate(locale, 'booking.noActiveCourses')}</p>
          <Button asChild variant="outline"><Link href={localizedHref(locale, '/student/explore')}>{t('browseCourses')}</Link></Button>
        </div>
      )}
      <section className="grid min-w-0 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3" aria-label={t('activeCourses')}>
        {courses.map((course) => {
          const percentage = course.totalLessons === null || course.totalLessons === 0
            ? null
            : Math.round((course.completedLessons / course.totalLessons) * 100);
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
                <span className="font-semibold text-secondary">{percentage}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label={t('progressLabel', { title: course.title })}>
                <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
              </div>
              {course.nextLesson ? <p className="mt-3 text-sm text-muted-foreground">{t('nextLesson')} <span className="font-medium text-foreground" dir="auto">{course.nextLesson.title}</span></p> : null}
            </div>
          );

          const actionHref = localizedHref(locale, `/student/learning/${course.id}`);

          return (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                lessonCount: course.totalLessons,
              }}
              coverFallbackIconSize={24}
              footer={(
                <Button asChild className="w-full bg-primary-strong hover:bg-primary-strong/90">
                  <Link href={actionHref}>
                    {course.nextLesson ? <><Play size={16} strokeWidth={2} className="me-2 shrink-0" aria-hidden="true" />{t('continueLearning')}</> : t('viewProgress')}
                  </Link>
                </Button>
              )}
            >
              {progress}
            </CourseCard>
          );
        })}
      </section>
    </div>
  );
}
