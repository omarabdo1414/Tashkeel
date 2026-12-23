import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import LearnerProgress from '@/components/features/teacher/dashboard/LearnerProgress';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function TeacherStudentPage({ params }: { params: Promise<{ studentId: string }> }) {
  const [{ studentId }, locale] = await Promise.all([params, getRequestLocale()]);
  const t = (key: string) => translate(locale, key);
  const courses = await dashboardService.getTeacherStudentDetails(studentId).catch(() => null);
  if (!courses) {
    return <OperationalState kind="error" title={t('instructor.unavailable')} message={t('common.tryAgainLater')} />;
  }
  const student = courses[0];
  if (!student) notFound();
  const name = student.displayName?.trim() || student.email || t('dashboard.notProvided');

  return (
    <div className="max-w-4xl space-y-5">
      <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label={t('dashboard.students')}>
        <Link className="font-medium text-primary hover:underline" href={localizedHref(locale, '/teacher/students')}>
          {t('dashboard.students')}
        </Link>
        <ChevronRight className="size-4 text-muted-foreground rtl:rotate-180" aria-hidden="true" />
        <bdi aria-current="page" className="min-w-0 break-words font-medium text-secondary">{name}</bdi>
      </nav>
      <header className="rounded-xl bg-beige/60 px-5 py-4">
        <h1 className="break-words text-2xl font-semibold text-secondary"><bdi>{name}</bdi></h1>
        <p className="mt-1 text-sm text-secondary">{t('dashboard.students')}</p>
      </header>
      {courses.map((course) => (
        <section key={course.courseId} className="space-y-4 rounded-xl border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="break-words text-lg font-semibold text-secondary"><bdi>{course.courseTitle}</bdi></h2>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-strong">{t('dashboard.myCourses')}</span>
          </div>
          <LearnerProgress row={course} locale={locale} />
          {course.totalLessons > 0 && (
            <div className="space-y-2 border-t pt-4 text-sm">
              <h3 className="font-semibold text-secondary">{t('instructor.completedLessons')}</h3>
              {course.completed === null ? (
                <p className="text-muted-foreground">{t('instructor.detailsUnavailable')}</p>
              ) : course.completed.length === 0 ? (
                <p className="text-muted-foreground">{t('instructor.noneCompleted')}</p>
              ) : (
                <ul className="divide-y">
                  {course.completed.map((lesson) => (
                    <li key={lesson.id} className="flex items-start gap-2 py-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
                      <bdi className="min-w-0 break-words">{lesson.title}</bdi>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
