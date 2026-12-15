import TeacherShell from '@/components/teacher/TeacherShell';
import { getSupabaseProfile } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export default async function TeacherWorkspaceLayout({ children }: { children: React.ReactNode }) {
  const profile = await getSupabaseProfile();
  if (!profile) {
    redirect('/teacher/signin');
  }
  if (profile.role !== 'instructor' && profile.role !== 'admin') {
    redirect(`/${profile.role}/dashboard`);
  }

  return <TeacherShell identity={{
    displayName: profile.displayName,
    email: profile.email,
    roleLabel: profile.role === 'admin' ? 'Administrator' : 'Instructor',
    initials: profile.displayName.split(/\s+/).map((part) => part[0] ?? '').join('').slice(0, 2).toUpperCase(),
    notificationCount: 0,
  }}>{children}</TeacherShell>;
}
