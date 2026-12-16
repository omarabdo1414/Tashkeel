import RecordList from '@/components/shared/RecordList';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function AdminEnrollmentsPage() {
  let rows;
  try {
    rows = await dashboardService.listEnrollments();
  } catch {
    rows = null;
  }
  if (!rows) return <OperationalState kind="error" title="Enrollments unavailable" message="Could not load enrollment records from Supabase." />;
  return (
    <RecordList
      title="Enrollments"
      description="Enrollment records from Supabase."
      emptyDescription="Enrollment records will appear here when students enroll."
      rows={rows}
      columns={[
        { key: 'studentId', header: 'Student ID' },
        { key: 'courseId', header: 'Course ID' },
        { key: 'status', header: 'Status', render: ({ status }) => status.replace('_', ' ') },
        { key: 'createdAt', header: 'Created', render: ({ createdAt }) => new Date(createdAt).toLocaleDateString() },
      ]}
    />
  );
}
