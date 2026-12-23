import OperationalState from '@/components/shared/OperationalState';
import TeacherCourseCard from './TeacherCourseCard';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherClassesPanel({ courses }: { courses: TeacherCourseSummary[] }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <section className="space-y-4" aria-label={t('myCourses')}>
      <p className="text-sm text-muted-foreground">{t('assignedCourses')}</p>

      {courses.length === 0 ? (
        <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
      ) : (
        <div className="grid min-w-0 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <TeacherCourseCard key={course.id} course={course} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
