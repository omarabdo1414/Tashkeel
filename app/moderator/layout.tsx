import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';
import { isSupabaseAuthConfigured } from '@/lib/auth/config';

export const dynamic = 'force-dynamic';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default function ModeratorLayout({ children }: ModeratorLayoutProps) {
  if (!isSupabaseAuthConfigured()) {
    redirect('/moderator/signin');
  }

  return (
    <ModeratorWorkspaceShell displayName="Moderator" header={null}>
      {children}
    </ModeratorWorkspaceShell>
  );
}
