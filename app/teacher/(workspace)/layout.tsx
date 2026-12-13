import TeacherShell from '@/components/teacher/TeacherShell';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';
import { getSupabaseServerUser } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export default async function TeacherWorkspaceLayout({ children }: { children: React.ReactNode }) {
  if (!await getSupabaseServerUser()) {
    redirect('/teacher/signin');
  }

  return <TeacherShell identity={teacherWorkspaceFixture.identity}>{children}</TeacherShell>;
}
