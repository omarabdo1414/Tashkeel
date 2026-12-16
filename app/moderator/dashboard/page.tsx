import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import ModeratorOverview from '@/components/features/moderator/ModeratorOverview';
import OperationalState from '@/components/shared/OperationalState';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';

export default async function ModeratorDashboardPage() {
  let overview: ModeratorOverviewData;
  try {
    overview = await dashboardService.getModeratorOverview();
  } catch {
    return <OperationalState kind={'error'} title={'Dashboard data unavailable'} message={'Could not load moderation totals from Supabase. Check the connection and permissions.'} />;
  }

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={'Moderator dashboard'}
        subtitle={'Review course availability, pending payments, and student account totals.'}
      />
      <ModeratorOverview overview={overview} />
    </div>
  );
}
