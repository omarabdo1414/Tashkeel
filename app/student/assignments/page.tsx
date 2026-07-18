import StudentShell from '@/components/student/StudentShell';
import { AssignmentsContent } from '@/components/student/StudentSections';

export default function StudentAssignmentsPage() {
  return (
    <StudentShell>
      <AssignmentsContent />
    </StudentShell>
  );
}
