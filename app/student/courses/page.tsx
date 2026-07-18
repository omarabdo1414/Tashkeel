import StudentShell from '@/components/student/StudentShell';
import { CoursesContent } from '@/components/student/StudentSections';

export default function StudentCoursesPage() {
  return (
    <StudentShell>
      <CoursesContent />
    </StudentShell>
  );
}
