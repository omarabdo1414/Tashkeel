'use client';

import { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  BookCheck,
  FileWarning,
  History,
  Home,
  ShieldAlert,
  UserCheck,
  UsersRound,
} from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { NavItem } from '@/types/common';

const moderatorNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/moderator/dashboard' },
  { id: 'course-review', label: 'Course review', icon: BookCheck, href: '/moderator/course-review' },
  { id: 'tutor-verification', label: 'Tutor verification', icon: UserCheck, href: '/moderator/tutor-verification' },
  { id: 'content-reports', label: 'Content reports', icon: FileWarning, href: '/moderator/content-reports' },
  { id: 'reported-users', label: 'Reported users', icon: UsersRound, href: '/moderator/reported-users' },
  { id: 'escalations', label: 'Escalations', icon: ShieldAlert, href: '/moderator/escalations' },
  { id: 'history', label: 'Moderation history', icon: History, href: '/moderator/history' },
  { id: 'notifications', label: 'Notifications', icon: Bell, href: '/moderator/notifications' },
];

interface ModeratorWorkspaceShellProps {
  children: ReactNode;
  header: ReactNode;
  displayName: string;
}

export default function ModeratorWorkspaceShell({ children, header, displayName }: ModeratorWorkspaceShellProps) {
  const pathname = usePathname();
  const router = useRouter();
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
          onSettings={() => router.push('/moderator/notifications')}
          onSignOut={() => router.push('/')}
          profile={
            <div className={'flex items-center gap-3'}>
              <Avatar className={'h-11 w-11'}>
                <AvatarFallback className={'bg-green-100 text-sm font-semibold text-green-800'}>{initials || 'MO'}</AvatarFallback>
              </Avatar>
              <div className={'min-w-0'}>
                <p className={'truncate font-semibold text-gray-900'}>{displayName}</p>
                <p className={'text-sm text-gray-600'}>Moderator</p>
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
