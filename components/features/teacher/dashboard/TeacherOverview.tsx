import Link from 'next/link';
import { Users } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';
import TeacherCourseCard from './TeacherCourseCard';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function TeacherOverview({
  displayName,
  courses,
}: {
  displayName: string;
  courses: TeacherCourseSummary[] | null;
}) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-beige/60 px-5 py-4">
        <div className="min-w-0">
          <h2 className="break-words text-2xl font-semibold text-secondary">{displayName ? t('teacherWelcome', { name: displayName }) : t('instructorWorkspace')}</h2>
          <p className="mt-1 text-sm text-secondary">{t('teacherIntro')}</p>
        </div>
        <Button asChild variant="outline" className="gap-2 bg-card text-secondary hover:text-secondary">
          <Link href={localizedHref(locale, '/teacher/students')}><Users className="size-4" aria-hidden="true" />{t('students')}</Link>
        </Button>
      </header>
      <section className="space-y-3" aria-labelledby="teacher-overview-courses">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="teacher-overview-courses" className="text-lg font-semibold text-secondary">{t('myCourses')}</h2>
          {courses && courses.length > 3 && (
            <Link href={localizedHref(locale, '/teacher/courses')} className="rounded-sm text-sm font-medium text-primary-strong underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-ring">
              {t('viewMyCourses')}
            </Link>
          )}
        </div>
        {!courses ? (
          <OperationalState
            kind="error"
            title={translate(locale, 'lessonEditor.courseUnavailable')}
            message={translate(locale, 'common.tryAgainLater')}
          />
        ) : courses.length === 0 ? (
          <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {courses.slice(0, 3).map((course) => <TeacherCourseCard key={course.id} course={course} locale={locale} heading="h3" />)}
          </div>
        )}
      </section>
    </div>
  );
}
