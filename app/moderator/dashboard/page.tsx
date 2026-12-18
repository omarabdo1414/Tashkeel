import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import ModeratorOverview from '@/components/features/moderator/ModeratorOverview';
import OperationalState from '@/components/shared/OperationalState';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function ModeratorDashboardPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  let overview: ModeratorOverviewData;
  try {
    overview = await dashboardService.getModeratorOverview();
  } catch {
    return <OperationalState kind={'error'} title={'Dashboard data unavailable'} message={'Could not load moderation totals from Supabase. Check the connection and permissions.'} />;
  }

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={t('moderatorDashboard')}
        subtitle={t('moderatorIntro')}
      />
      <ModeratorOverview overview={overview} />
    </div>
  );
}
