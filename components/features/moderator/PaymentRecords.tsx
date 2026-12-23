import { dashboardService } from '@/lib/dashboard/service';
import OperationalState from '@/components/shared/OperationalState';
import StaffRecords, { recordDate, RecordStatus } from './StaffRecords';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function PaymentRecords() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const rows = await dashboardService.listPayments().catch(() => null);
  if (!rows) return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;

  const pending = rows.filter(({ status }) => status === 'pending');
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-secondary">{translate(locale, 'staff.pendingCount', { count: pending.length.toLocaleString(locale) })}</p>
        {rows.length > 0 && <p className="text-sm text-muted-foreground">{t('staff.readOnly')}</p>}
      </div>
      <StaffRecords
        emptyDescription={t('staff.noPayments')}
        rows={[...pending, ...rows.filter(({ status }) => status !== 'pending')]}
        columns={[
          { key: 'method', header: t('staff.method'), render: ({ method }) => t(`staff.${method}`) },
          { key: 'amountEgp', header: t('staff.amount'), render: ({ amountEgp }) => amountEgp.toLocaleString(locale) },
          { key: 'status', header: t('courseDetail.status'), render: ({ status }) => <RecordStatus status={status} locale={locale} /> },
          { key: 'createdAt', header: t('staff.created'), render: ({ createdAt }) => recordDate(createdAt, locale) },
        ]}
      />
    </section>
  );
}
