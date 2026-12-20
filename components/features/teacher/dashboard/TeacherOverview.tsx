import Link from 'next/link';
import { CalendarClock, Users } from 'lucide-react';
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
  const ar = locale === 'ar';
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-semibold text-secondary">{displayName ? t('teacherWelcome', { name: displayName }) : t('instructorWorkspace')}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('teacherIntro')}</p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href={localizedHref(locale, '/teacher/students')}><Users className="me-2 size-4" aria-hidden="true" />{t('students')}</Link>
        </Button>
      </header>
      <section className="space-y-3" aria-labelledby="teacher-overview-courses">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="teacher-overview-courses" className="text-lg font-semibold">{t('myCourses')}</h2>
          <Link href={localizedHref(locale, '/teacher/courses')} className="rounded-sm text-sm font-medium text-primary-strong underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-ring">
            {t('viewMyCourses')}
          </Link>
        </div>
        {!courses ? (
          <OperationalState
            kind="error"
            title={ar ? 'بيانات الدورات غير متاحة' : 'Course data unavailable'}
            message={ar ? 'تعذر تحميل الدورات المسندة إليك. حاول مرة أخرى لاحقًا.' : 'Could not load your assigned courses. Please try again later.'}
          />
        ) : courses.length === 0 ? (
          <OperationalState kind="empty" title={t('noAssignedCourses')} description={t('noAssignedCoursesText')} />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            {courses.map((course) => <TeacherCourseCard key={course.id} course={course} locale={locale} heading="h3" />)}
          </div>
        )}
      </section>
      <section className="flex items-start gap-3 border-t border-dashed pt-4" aria-labelledby="teacher-session-preview">
        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-orange/10 text-brand-orange-strong">
          <CalendarClock className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-1">
          <h2 id="teacher-session-preview" className="text-base font-semibold">
            {ar ? 'معاينة جلسة قادمة (مثال فقط)' : 'Upcoming session preview (mock)'}
          </h2>
          <p className="text-sm font-medium">{ar ? 'مراجعة جماعية · الخميس، ٦ مساءً بتوقيت القاهرة' : 'Group review · Thursday, 6 PM Cairo time'}</p>
          <p className="text-sm text-muted-foreground">{ar ? 'هذا مثال فقط. لا توجد جلسة مجدولة لهذا المثال.' : 'Example only. This session is not scheduled.'}</p>
        </div>
      </section>
    </div>
  );
}
