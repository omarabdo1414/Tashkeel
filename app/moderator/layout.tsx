import { ReactNode } from 'react';
import ModeratorWorkspaceShell from '@/components/features/moderator/ModeratorWorkspaceShell';

export const dynamic = 'force-dynamic';

interface ModeratorLayoutProps {
  children: ReactNode;
}

export default function ModeratorLayout({ children }: ModeratorLayoutProps) {
  return (
    <ModeratorWorkspaceShell displayName="Moderator" header={null}>
      {children}
    </ModeratorWorkspaceShell>
  );
}
