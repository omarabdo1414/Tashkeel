import StudentShell from '@/components/student/StudentShell';
import { MyLearningContent } from '@/components/student/StudentSections';

export default function StudentLearningPage() {
  return (
    <StudentShell>
      <MyLearningContent />
    </StudentShell>
  );
}
