import TeacherShell from '@/components/teacher/TeacherShell';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';

export default function TeacherWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <TeacherShell identity={teacherWorkspaceFixture.identity}>{children}</TeacherShell>;
}
