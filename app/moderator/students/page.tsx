import RecordList from '@/components/shared/RecordList';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function ModeratorStudentsPage() {
  let result;
  try {
    result = await dashboardService.listUsers({ role: 'STUDENT', pageSize: 1000 });
  } catch {
    result = null;
  }
  if (!result) return <OperationalState kind="error" title="Student records unavailable" message="Could not load student accounts from Supabase." />;
  return (
    <RecordList
      title="Students"
      description="Student accounts from Supabase."
      emptyDescription="No student accounts are present."
      rows={result.data}
      columns={[
        { key: 'displayName', header: 'Student' },
        { key: 'email', header: 'Email' },
        { key: 'createdAt', header: 'Joined', render: ({ createdAt }) => new Date(createdAt).toLocaleDateString() },
      ]}
    />
  );
}
