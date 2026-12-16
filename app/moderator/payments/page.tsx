import RecordList from '@/components/shared/RecordList';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function ModeratorPaymentsPage() {
  let rows;
  try {
    rows = await dashboardService.listPayments();
  } catch {
    rows = null;
  }
  if (!rows) return <OperationalState kind="error" title="Payments unavailable" message="Could not load payment records from Supabase." />;
  return (
    <RecordList
      title="Payments"
      description="Manual payment records requiring staff review."
      emptyDescription="No payment records have been submitted yet."
      rows={rows}
      columns={[
        { key: 'method', header: 'Method', render: ({ method }) => method.replaceAll('_', ' ') },
        { key: 'amountEgp', header: 'Amount (EGP)' },
        { key: 'status', header: 'Status' },
        { key: 'createdAt', header: 'Created', render: ({ createdAt }) => new Date(createdAt).toLocaleDateString() },
      ]}
    />
  );
}
