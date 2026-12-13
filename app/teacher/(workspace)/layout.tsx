import TeacherShell from '@/components/teacher/TeacherShell';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';
import { isSupabaseAuthConfigured } from '@/lib/auth/config';
import { redirect } from 'next/navigation';

export default function TeacherWorkspaceLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseAuthConfigured()) {
    redirect('/teacher/signin');
  }

  return <TeacherShell identity={teacherWorkspaceFixture.identity}>{children}</TeacherShell>;
}
