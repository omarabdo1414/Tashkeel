import DataTable from '@/components/shared/DataTable';
import { Check, X } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import { Button } from '@/components/ui/button';
import { reviewEnrollmentRequest } from '@/lib/learning/request-enrollment';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function AdminEnrollmentsPage({ searchParams }: { searchParams: Promise<{ review?: string }> }) {
  const [{ review }, locale] = await Promise.all([searchParams, getRequestLocale()]);
  const t = (key: string) => translate(locale, `booking.${key}`);
  let rows;
  try {
    rows = await dashboardService.listEnrollments();
  } catch {
    rows = null;
  }
  if (!rows) return <OperationalState kind="error" title="Enrollments unavailable" message="Could not load enrollment records from Supabase." />;
  return (
    <section className="space-y-4">
    {review === 'failed' && <p role="alert" className="mb-4 text-sm text-destructive">{t('error')}</p>}
    {review === 'saved' && <p role="status" className="mb-4 text-sm text-primary-strong">{t('saved')}</p>}
    <h1 className="text-xl font-semibold text-secondary">{translate(locale, 'dashboard.enrollments')}</h1>
    {rows.length === 0 ? <p className="rounded-lg border bg-card p-4 text-sm text-muted-foreground">{t('adminEmpty')}</p> : <DataTable
      rows={[...rows.filter(({ status }) => status === 'pending_review'), ...rows.filter(({ status }) => status !== 'pending_review')]}
      rowKey={({ id }) => id}
      columns={[
        { key: 'studentId', header: t('studentLabel'), render: ({ studentName, studentEmail, studentId }) => (
          <div><p className="font-semibold" dir="auto">{studentName || studentEmail || studentId}</p>
            {studentName && studentEmail && <p className="text-xs text-muted-foreground" dir="ltr">{studentEmail}</p>}</div>
        ) },
        { key: 'courseId', header: t('course'), render: ({ courseTitle, courseId }) => <span dir="auto">{courseTitle || courseId}</span> },
        { key: 'status', header: translate(locale, 'courseDetail.status'), render: ({ status }) => (
          <span className={status === 'pending_review' ? 'rounded-md bg-beige px-2 py-1 text-brand-orange-strong' : status === 'active' ? 'rounded-md bg-primary/10 px-2 py-1 text-primary-strong' : 'text-muted-foreground'}>{t(status)}</span>
        ) },
        { key: 'createdAt', header: t('dateLabel'), render: ({ createdAt }) => new Date(createdAt).toLocaleDateString(locale) },
        { key: 'id', header: t('review'), render: ({ id, status }) => status === 'pending_review' ? (
          <form action={reviewEnrollmentRequest} className="flex flex-wrap items-center gap-2">
            <input type="hidden" name="id" value={id} />
            <Button size="sm" className="gap-1.5 bg-primary-strong" name="decision" value="active"><Check className="size-4" aria-hidden="true" />{t('approve')}</Button>
            <Button size="sm" variant="outline" className="gap-1.5 hover:bg-destructive/10 hover:text-destructive" name="decision" value="rejected"><X className="size-4" aria-hidden="true" />{t('decline')}</Button>
          </form>
        ) : null },
      ]}
    />}
    </section>
  );
}
