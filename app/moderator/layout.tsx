import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';
import { getSupabaseServerUser } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default async function ModeratorLayout({ children }: ModeratorLayoutProps) {
  if (!await getSupabaseServerUser()) {
    redirect('/moderator/signin');
  }

  return (
    <ModeratorWorkspaceShell displayName="Moderator" header={null}>
      {children}
    </ModeratorWorkspaceShell>
  );
}
