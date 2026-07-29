import AdminReportsOverview from '@/components/features/admin/AdminReportsOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminReportsPage() {
  return (
    <AdminReportsOverview
      summaries={adminPreviewFixtures.reportSummaries}
      trend={adminPreviewFixtures.reportTrend}
    />
  );
}
