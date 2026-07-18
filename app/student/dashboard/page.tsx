import StudentShell from '@/components/student/StudentShell';
import { DashboardContent } from '@/components/student/StudentSections';

export default function StudentDashboardPage() {
  return (
    <StudentShell>
      <DashboardContent />
    </StudentShell>
  );
}
