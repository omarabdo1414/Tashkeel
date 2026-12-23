import StaffRecords, { recordDate, RecordStatus } from '@/components/features/moderator/StaffRecords';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import { Button } from '@/components/ui/button';
import { reviewEnrollmentRequest } from '@/lib/learning/request-enrollment';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function AdminEnrollmentsPage({ searchParams }: { searchParams: Promise<{ review?: string; filter?: string }> }) {
  const [{ review, filter }, locale] = await Promise.all([searchParams, getRequestLocale()]);
  const t = (key: string) => translate(locale, `booking.${key}`);
  let rows;
  try {
    rows = await dashboardService.listEnrollments();
  } catch {
    rows = null;
  }
  if (!rows) return <OperationalState kind="error" title={translate(locale, 'staff.error')} message={t('error')} />;
  const pending = rows.filter(({ status }) => status === 'pending_review');
  const pendingOnly = filter === 'pending';
  const filters = [
    { href: '/admin/enrollments', label: 'staff.allRecords', count: rows.length, current: !pendingOnly },
    { href: '/admin/enrollments?filter=pending', label: 'staff.awaiting', count: pending.length, current: pendingOnly },
  ];
  return (
    <section className="space-y-4">
      {review === 'failed' && <p role="alert" className="mb-4 text-sm text-destructive">{t('error')}</p>}
      {review === 'saved' && <p role="status" className="mb-4 text-sm text-[var(--color-success)]">{t('saved')}</p>}
      <nav aria-label={translate(locale, 'dashboard.enrollments')} className="flex flex-wrap gap-2">
        {filters.map(({ href, label, count, current }) => (
          <Link
            key={href}
            href={localizedHref(locale, href)}
            aria-current={current ? 'page' : undefined}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium text-secondary hover:bg-primary/5 aria-current:border-primary aria-current:bg-primary/10"
          >
            {translate(locale, label)}
            <span className="text-xs font-semibold tabular-nums">{count.toLocaleString(locale)}</span>
          </Link>
        ))}
      </nav>
      <StaffRecords
        emptyDescription={pendingOnly ? translate(locale, 'staff.pendingOnlyEmpty') : t('adminEmpty')}
        rows={pendingOnly ? pending : [...pending, ...rows.filter(({ status }) => status !== 'pending_review')]}
        columns={[
          { key: 'studentId', header: t('studentLabel'), render: ({ studentName, studentEmail, studentId }) => (
            <div><p className="font-semibold" dir="auto">{studentName || studentEmail || studentId}</p>
              {studentName && studentEmail && <p className="text-xs text-muted-foreground" dir="ltr">{studentEmail}</p>}</div>
          ) },
          { key: 'courseId', header: t('course'), render: ({ courseTitle, courseId }) => <span dir="auto">{courseTitle || courseId}</span> },
          { key: 'status', header: translate(locale, 'courseDetail.status'), render: ({ status }) => (
            <RecordStatus status={status} locale={locale} label={t(status)} />
          ) },
          { key: 'createdAt', header: t('dateLabel'), render: ({ createdAt }) => recordDate(createdAt, locale) },
          { key: 'id', header: t('review'), render: ({ id, status, studentName, studentEmail, studentId, courseTitle, courseId }) => status === 'pending_review' ? (
            <form
              action={reviewEnrollmentRequest}
              aria-label={`${t('review')} — ${studentName || studentEmail || studentId} · ${courseTitle || courseId}`}
              className="flex flex-wrap items-center gap-2"
            >
              <input type="hidden" name="id" value={id} />
              <Button size="sm" className="h-auto whitespace-normal py-2 gap-1.5" name="decision" value="active"><Check className="size-4" aria-hidden="true" />{t('approve')}</Button>
              <Button size="sm" variant="outline" className="h-auto whitespace-normal py-2 gap-1.5 hover:bg-destructive/10 hover:text-destructive" name="decision" value="rejected"><X className="size-4" aria-hidden="true" />{t('decline')}</Button>
            </form>
          ) : <span aria-hidden="true" className="text-muted-foreground">—</span> },
        ]}
      />
    </section>
  );
}
