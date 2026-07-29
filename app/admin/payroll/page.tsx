import AdminPayrollOverview from '@/components/features/admin/AdminPayrollOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminPayrollPage() {
  return <AdminPayrollOverview payouts={adminPreviewFixtures.payroll} />;
}
