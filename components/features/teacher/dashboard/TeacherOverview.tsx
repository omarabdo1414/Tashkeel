import Link from 'next/link';
import OperationalState from '@/components/shared/OperationalState';
import CourseCover from '@/components/shared/CourseCover';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherOverview({
  displayName,
  courses,
}: {
  displayName: string;
  courses: TeacherCourseSummary[];
}) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">{t('teacherWelcome', { name: displayName })}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('teacherIntro')}</p>
      </header>
      {courses.length === 0 ? (
        <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
      ) : (
        <section className="grid gap-4 lg:grid-cols-2" aria-label="Assigned courses">
          {courses.map((course) => (
            <article key={course.id} className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
              <CourseCover coverUrl={course.coverImageUrl} title={course.title} />
              <div className="p-5">
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
                <h2 className="min-w-0 break-words font-semibold">{course.title}</h2>
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs capitalize text-muted-foreground">{course.status.replace('_', ' ')}</span>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted-foreground">{t('lessons')}</dt><dd className="mt-1 font-medium">{course.lessonCount}</dd></div>
                <div><dt className="text-muted-foreground">{t('activeStudents')}</dt><dd className="mt-1 font-medium">{course.activeStudentCount}</dd></div>
              </dl>
              <Link href="/teacher/courses" className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline">
                {t('viewMyCourses')}
              </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
