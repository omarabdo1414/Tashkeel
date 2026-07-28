import { ReactNode } from 'react';
import { requireDashboardRole } from '@/lib/session/guards';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default async function ModeratorLayout({ children }: ModeratorLayoutProps) {
  const session = await requireDashboardRole(['MODERATOR'], undefined, '/moderator/signin');

  return (
    <ModeratorWorkspaceShell displayName={session.displayName} header={null}>
      {children}
    </ModeratorWorkspaceShell>
  );
}
