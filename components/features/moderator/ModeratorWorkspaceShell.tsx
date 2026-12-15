'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { BookCheck, Home } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';

const moderatorNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/moderator/dashboard' },
  { id: 'course-review', label: 'Course review', icon: BookCheck, href: '/moderator/course-review' },
];

interface ModeratorWorkspaceShellProps {
  children: ReactNode;
  header: ReactNode;
  displayName: string;
  roleLabel?: string;
}

export default function ModeratorWorkspaceShell({
  children,
  header,
  displayName,
  roleLabel = 'Moderator',
}: ModeratorWorkspaceShellProps) {
  const pathname = usePathname();
  const activeItem = moderatorNavItems.find((item) => item.href === pathname) ?? moderatorNavItems[0];
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <DashboardShell
      backgroundClass={'bg-gray-50'}
      header={header}
      sidebar={
        <SidebarNav
          accent={'green'}
          activeTab={activeItem.id}
          items={moderatorNavItems}
          onSignOut={() => signOutDashboard()}
          profile={
            <div className={'flex items-center gap-3'}>
              <Avatar className={'h-11 w-11'}>
                <AvatarFallback className={'bg-green-100 text-sm font-semibold text-green-800'}>{initials || 'MO'}</AvatarFallback>
              </Avatar>
              <div className={'min-w-0'}>
                <p className={'truncate font-semibold text-gray-900'}>{displayName}</p>
                <p className={'text-sm text-gray-600'}>{roleLabel}</p>
              </div>
            </div>
          }
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
