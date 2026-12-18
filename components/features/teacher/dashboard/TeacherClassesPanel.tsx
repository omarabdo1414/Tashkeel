import Link from 'next/link';
import { AlertCircle, Eye, ListVideo, PencilLine, Plus } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import CourseCard from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherClassesPanel({ courses }: { courses: TeacherCourseSummary[] }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <section className="space-y-6" aria-label="My courses">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('instructorWorkspace')}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-secondary">{t('myCourses')}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('assignedCourses')}</p>
        </div>
        <Button type="button" disabled aria-describedby="course-management-status" title={t('createUnavailable')}>
          <Plus className="me-2 h-4 w-4" aria-hidden="true" />{t('createCourse')}
        </Button>
      </header>

      <aside id="course-management-status" className="flex gap-3 rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-4 text-sm leading-6 text-foreground" role="note">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" aria-hidden="true" />
        <p>
          {t('createUnavailable')}
        </p>
      </aside>

      {courses.length === 0 ? (
        <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
      ) : (
        <div className="grid min-w-0 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={{ ...course, lessonCount: course.lessonCount }}
              footer={(
                <>
                  <dl className="mb-4 rounded-lg bg-muted/60 px-3 py-2.5">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <dt className="text-muted-foreground">{t('activeStudents')}</dt>
                      <dd className="font-semibold text-secondary">{course.activeStudentCount}</dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                    <Button type="button" variant="outline" size="sm" disabled aria-describedby="course-management-status" title="Instructor course editing is not enabled by the current Supabase policy." className="min-w-32 flex-1">
                      <PencilLine className="me-2 h-4 w-4" aria-hidden="true" />{t('editCourse')}
                    </Button>
                    <Button asChild variant="outline" size="sm" className="min-w-32 flex-1">
                      <Link href={`/teacher/courses/${course.id}/lessons`}>
                        <ListVideo className="me-2 h-4 w-4" aria-hidden="true" />{t('manageLessons')}
                      </Link>
                    </Button>
                    <Button type="button" variant="outline" size="sm" disabled aria-describedby="course-management-status" title="A read-only student preview is not available yet." className="min-w-32 flex-1">
                      <Eye className="me-2 h-4 w-4" aria-hidden="true" />{t('previewAsStudent')}
                    </Button>
                  </div>
                </>
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
