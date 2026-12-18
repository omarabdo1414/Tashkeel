import Link from 'next/link';
import { Play } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import CourseCard from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import type { StudentCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentDashboardCourses({
  displayName,
  courses,
}: {
  displayName: string;
  courses: StudentCourseSummary[];
}) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  if (courses.length === 0) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-secondary">{t('studentWelcome', { name: displayName })}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('studentEmptyIntro')}</p>
        </header>
        <OperationalState
          kind="empty"
          title={t('noActiveEnrollments')}
          description={t('noEnrollmentsText')}
          action={<Button asChild className="bg-primary-strong hover:bg-primary-strong/90"><Link href={localizedHref(locale, '/courses')}>{t('browseCourses')}</Link></Button>}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-secondary">{t('studentWelcome', { name: displayName })}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('activeCoursesIntro')}</p>
      </header>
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

          const actionHref = course.nextLesson
            ? `/student/learning/${course.id}/lessons/${course.nextLesson.id}`
            : `/student/learning/${course.id}`;

          return (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                lessonCount: course.totalLessons,
              }}
              footer={(
                <Button asChild className="w-full bg-primary-strong hover:bg-primary-strong/90">
                  <Link href={actionHref}>
                    {course.nextLesson ? <><Play className="me-2 h-4 w-4" aria-hidden="true" />{t('continueLearning')}</> : t('viewProgress')}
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
