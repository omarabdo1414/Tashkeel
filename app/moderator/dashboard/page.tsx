import { dashboardService } from '@/lib/dashboard/service';
import ModeratorOverview from '@/components/features/moderator/ModeratorOverview';
import OperationalState from '@/components/shared/OperationalState';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function ModeratorDashboardPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  let overview: ModeratorOverviewData;
  try {
    overview = await dashboardService.getModeratorOverview();
  } catch {
    return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  }

  return <ModeratorOverview overview={overview} />;
}
