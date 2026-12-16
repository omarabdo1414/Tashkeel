import AdminOverview from '@/components/features/admin/AdminOverview';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import type { AdminOverview as AdminOverviewData } from '@/types/dashboard';

export default async function AdminDashboardPage() {
  let overview: AdminOverviewData | null = null;
  let unavailable = false;
  try {
    overview = await dashboardService.getAdminOverview();
  } catch {
    unavailable = true;
  }
  if (unavailable || !overview) {
    return <OperationalState kind="error" title="Dashboard data unavailable" message="Could not load the platform totals from Supabase. Check the connection and permissions." />;
  }
  return <AdminOverview overview={overview} />;
}
