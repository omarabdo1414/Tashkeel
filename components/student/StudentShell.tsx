'use client';

import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Home } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import SidebarNav from '@/components/layout/SidebarNav';
import type { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';

const studentNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/student/dashboard' },
  { id: 'learning', label: 'My Learning', icon: BookOpen, href: '/student/learning' },
];

export default function StudentShell({
  children,
  displayName = '',
  roleLabel = 'Student',
}: {
  children: React.ReactNode;
  displayName?: string;
  roleLabel?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const activeItem = studentNavItems.find((item) => item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))) ?? studentNavItems[0];
  const name = displayName || 'Student';
  const initials = name.split(/\s+/).filter(Boolean).map((part) => part[0] ?? '').join('').slice(0, 2).toUpperCase();
  const profile = <DashboardProfile displayName={name} roleLabel={roleLabel} initials={initials} />;

  return (
    <DashboardShell
      identity={<DashboardProfile displayName={name} roleLabel={roleLabel} initials={initials} compact />}
      items={studentNavItems}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem.id}
          items={studentNavItems}
          profile={profile}
          onSettings={() => router.push('/student/settings')}
          onSignOut={() => signOutDashboard()}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
