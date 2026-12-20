import OperationalState from '@/components/shared/OperationalState';
import { dashboardService, type TeacherStudentProgress } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherStudentsPage() {
  const locale = await getRequestLocale();
  const ar = locale === 'ar';
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  const numbers = new Intl.NumberFormat(locale);
  let rows: TeacherStudentProgress[] | null = null;
  try {
    rows = await dashboardService.getTeacherStudents();
  } catch {
    // A failed read is not an empty roster.
  }
  return (
    <section className="space-y-4" aria-labelledby="teacher-students">
      <header>
        <h1 id="teacher-students" className="text-2xl font-semibold text-secondary">{t('students')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ar ? 'التسجيلات النشطة وتقدّم الطلاب في الدورات المسندة إليك.' : 'Active enrollments and lesson progress in your assigned courses.'}
        </p>
      </header>
      {!rows ? (
        <OperationalState
          kind="error"
          title={ar ? 'تعذر تحميل تقدّم الطلاب' : 'Learner progress unavailable'}
          message={ar ? 'تعذر تحميل التسجيلات أو تقدّم الطلاب. حاول مرة أخرى لاحقًا.' : 'Could not load enrollments or lesson progress. Please try again later.'}
        />
      ) : rows.length === 0 ? (
        <OperationalState
          kind="empty"
          title={ar ? 'لا يوجد طلاب مسجلون بعد' : 'No enrolled students yet'}
          description={ar ? 'لا توجد تسجيلات نشطة في الدورات المسندة إليك.' : 'There are no active enrollments in your assigned courses.'}
        />
      ) : (
        <ul role="list" className="divide-y rounded-lg border bg-card text-card-foreground">
          {rows.map((row) => {
            const name = row.displayName.trim() || row.email || t('notProvided');
            const hasLessons = row.totalLessons > 0;
            return (
              <li key={row.id} className="grid min-w-0 gap-3 px-4 py-3 md:grid-cols-3 md:items-start md:gap-5">
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold" dir="auto">{name}</p>
                  {row.email && row.email !== name && (
                    <p className="mt-0.5 break-all text-xs text-muted-foreground"><bdi>{row.email}</bdi></p>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{ar ? 'الدورة المسندة' : 'Assigned course'}</p>
                  <p className="break-words text-sm font-medium" dir="auto">{row.courseTitle}</p>
                </div>
                <div className="min-w-0">
                  {hasLessons ? (
                    <>
                      <p className="text-sm tabular-nums">
                        {t('lessonsComplete', { done: numbers.format(row.completedLessons), total: numbers.format(row.totalLessons) })}
                      </p>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (row.completedLessons / row.totalLessons) * 100)}%` }} />
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">{ar ? 'لا توجد دروس بعد' : 'No lessons yet'}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
