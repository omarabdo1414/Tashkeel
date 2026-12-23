import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import StaffRecords, { recordDate } from '@/components/features/moderator/StaffRecords';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function ModeratorStudentsPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  let result;
  try {
    result = await dashboardService.listUsers({ role: 'STUDENT', pageSize: 1000 });
  } catch {
    result = null;
  }
  if (!result) return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  return (
    <StaffRecords
      emptyDescription={t('staff.noStudents')}
      rows={result.data}
      columns={[
        { key: 'displayName', header: t('dashboard.studentRole') },
        { key: 'email', header: t('dashboard.email'), render: ({ email }) => <bdi>{email}</bdi> },
        { key: 'createdAt', header: t('staff.joined'), render: ({ createdAt }) => recordDate(createdAt, locale) },
      ]}
    />
  );
}
