import RecordList from '@/components/shared/RecordList';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function TeacherStudentsPage() {
  let rows = null;
  try {
    rows = await dashboardService.getTeacherStudents();
  } catch {
    // Learner progress is optional and must not block the workspace.
  }
  if (!rows) {
    return (
      <OperationalState
        kind="error"
        title="Learner progress is not enabled yet"
        message="Learner progress is temporarily unavailable. Please try again later."
      />
    );
  }
  return (
    <RecordList
      title="Students"
      description="Active students in courses assigned to your profile, with lesson completion totals."
      emptyDescription="No active students are enrolled in your assigned courses yet."
      rows={rows}
      columns={[
        { key: 'displayName', header: 'Student' },
        { key: 'email', header: 'Email' },
        { key: 'courseTitle', header: 'Assigned course' },
        { key: 'completedLessons', header: 'Lessons complete' },
        { key: 'totalLessons', header: 'Course lessons' },
      ]}
    />
  );
}
