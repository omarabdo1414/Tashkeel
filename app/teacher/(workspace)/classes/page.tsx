import TeacherClassesPanel from '@/components/features/teacher/dashboard/TeacherClassesPanel';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';

export default function TeacherClassesPage() {
  return <TeacherClassesPanel classes={teacherWorkspaceFixture.classes} />;
}
