'use client';

import { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Activity, Bell, BookOpen, FileWarning, Home, Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import PageHeader from '@/components/shared/PageHeader';
import { NavItem } from '@/types/common';

interface AdminWorkspaceProps {
  displayName: string;
  children: ReactNode;
}

const adminNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'reports', label: 'Reports', icon: FileWarning, href: '/admin/reports' },
  { id: 'activity', label: 'Audit activity', icon: Activity, href: '/admin/audit-logs' },
];

const pageMetadata: Record<string, { title: string; subtitle: string }> = {
  '/admin/dashboard': {
    title: 'Admin dashboard',
    subtitle: 'Monitor platform health and resolve operational work.',
  },
  '/admin/users': {
    title: 'User management',
    subtitle: 'Manage roles and account access with auditable controls.',
  },
  '/admin/courses': {
    title: 'Courses',
    subtitle: 'Review course operations across the platform.',
  },
  '/admin/reports': {
    title: 'Reports',
    subtitle: 'Investigate reports that need administrative attention.',
  },
  '/admin/audit-logs': {
    title: 'Audit activity',
    subtitle: 'Review recent sensitive administrative actions.',
  },
};

export default function AdminWorkspace({ displayName, children }: AdminWorkspaceProps) {
  const pathname = usePathname();
  const router = useRouter();
  const metadata = pageMetadata[pathname] ?? pageMetadata['/admin/dashboard'];
  const activeTab = adminNavItems.find((item) => item.href === pathname)?.id ?? 'dashboard';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <DashboardShell
      backgroundClass={'bg-slate-50'}
      sidebar={
        <SidebarNav
          accent={'green'}
          activeTab={activeTab}
          items={adminNavItems}
          profile={
            <div className={'flex items-center gap-3'}>
              <Avatar className={'h-10 w-10'}>
                <AvatarFallback>{initials || 'AD'}</AvatarFallback>
              </Avatar>
              <div className={'min-w-0'}>
                <p className={'truncate text-sm font-semibold text-gray-900'}>{displayName}</p>
                <p className={'text-xs text-gray-600'}>Platform Admin</p>
              </div>
            </div>
          }
          onSettings={() => router.push('/admin/settings')}
          onSignOut={() => router.push('/')}
        />
      }
      header={
        <PageHeader
          title={metadata.title}
          subtitle={metadata.subtitle}
          actions={
            <Button type={'button'} variant={'outline'} size={'sm'} aria-label={'View notifications'}>
              <Bell className={'h-4 w-4'} aria-hidden={'true'} />
              <span className={'hidden sm:inline'}>Notifications</span>
            </Button>
          }
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
