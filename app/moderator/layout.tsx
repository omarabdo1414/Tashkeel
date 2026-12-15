import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';
import { getSupabaseProfile } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default async function ModeratorLayout({ children }: ModeratorLayoutProps) {
  const profile = await getSupabaseProfile();
  if (!profile) {
    redirect('/moderator/signin');
  }
  if (profile.role !== 'moderator' && profile.role !== 'admin') {
    redirect(`/${profile.role === 'instructor' ? 'teacher' : profile.role}/dashboard`);
  }

  return (
    <ModeratorWorkspaceShell
      displayName={profile.displayName}
      roleLabel={profile.role === 'admin' ? 'Administrator' : 'Moderator'}
      header={null}
    >
      {children}
    </ModeratorWorkspaceShell>
  );
}
