import Link from 'next/link';
import { ArrowRight, UserRound } from 'lucide-react';
import LearnerProgress from '@/components/features/teacher/dashboard/LearnerProgress';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService, type TeacherStudentProgress } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function TeacherStudentsPage() {
  const locale = await getRequestLocale();
  const label = (key: string) => translate(locale, 'instructor.' + key);
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, `dashboard.${key}`, values);
  let rows: TeacherStudentProgress[] | null = null;
  try {
    rows = await dashboardService.getTeacherStudents();
  } catch {
    // A failed read is not an empty roster.
  }
  return (
    <section className="space-y-4" aria-label={t('students')}>
      <p className="text-sm text-muted-foreground">{label('roster')}</p>
      {!rows ? (
        <OperationalState
          kind="error"
          title={label('unavailable')}
          message={translate(locale, 'common.tryAgainLater')}
        />
      ) : rows.length === 0 ? (
        <OperationalState
          kind="empty"
          title={label('empty')}
          description={label('emptyDetail')}
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((row) => {
            const name = row.displayName?.trim() || row.email || t('notProvided');
            const initial = name.slice(0, 1).toLocaleUpperCase(locale);
            return (
              <li key={row.id} className="min-w-0">
                <Link
                  href={localizedHref(locale, '/teacher/students/' + row.studentId)}
                  className="group flex h-full min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 shadow-sm transition-colors hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary-strong" aria-hidden="true">
                      {initial || <UserRound className="size-4" />}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h2 className="break-words font-semibold text-secondary"><bdi>{name}</bdi></h2>
                      <p className="break-words text-sm text-muted-foreground"><bdi>{row.courseTitle}</bdi></p>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <LearnerProgress row={row} locale={locale} />
                  </div>
                  <span className="flex items-center justify-between border-t pt-3 text-sm font-semibold text-primary-strong group-hover:text-primary">
                    {label('viewProgress')}
                    <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
