import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import OperationalState from '@/components/shared/OperationalState';

export default async function StudentDashboardLoading() {
  return <OperationalState kind="loading" iconSize={24} label={translate(await getRequestLocale(), 'learner.loading')} />;
}
