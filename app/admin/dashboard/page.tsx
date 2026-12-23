import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import AdminOverview from '@/components/features/admin/AdminOverview';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import type { AdminOverview as AdminOverviewData } from '@/types/dashboard';

export default async function AdminDashboardPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  let overview: AdminOverviewData | null = null;
  let unavailable = false;
  try {
    overview = await dashboardService.getAdminOverview();
  } catch {
    unavailable = true;
  }
  if (unavailable || !overview) {
    return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  }
  return <AdminOverview overview={overview} />;
}
