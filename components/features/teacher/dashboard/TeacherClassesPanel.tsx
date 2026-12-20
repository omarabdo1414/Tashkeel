import { AlertCircle, Plus } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import TeacherCourseCard from './TeacherCourseCard';
import { Button } from '@/components/ui/button';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherClassesPanel({ courses }: { courses: TeacherCourseSummary[] }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <section className="space-y-4" aria-labelledby="teacher-my-courses">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 id="teacher-my-courses" className="text-2xl font-semibold text-secondary">{t('myCourses')}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('assignedCourses')}</p>
        </div>
        <Button type="button" disabled aria-describedby="course-management-status" title={t('createUnavailable')}>
          <Plus className="me-2 h-4 w-4" aria-hidden="true" />{t('createCourse')}
        </Button>
      </header>

      <aside id="course-management-status" className="flex gap-2 rounded-lg border border-brand-orange/20 bg-brand-orange/5 p-3 text-sm text-foreground" role="note">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
        <p>
          {t('createUnavailable')}
        </p>
      </aside>

      {courses.length === 0 ? (
        <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
      ) : (
        <div className="grid min-w-0 items-stretch gap-3 sm:grid-cols-2 2xl:grid-cols-3">
          {courses.map((course) => (
            <TeacherCourseCard key={course.id} course={course} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
