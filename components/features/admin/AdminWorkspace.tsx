'use client';

import { ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  ClipboardList,
  CreditCard,
  Home,
  Layers3,
  Users,
} from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import SidebarNav from '@/components/layout/SidebarNav';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';

interface AdminWorkspaceProps {
  displayName: string;
  children: ReactNode;
}

const adminNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'tracks', label: 'Tracks', icon: Layers3, href: '/admin/tracks' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'enrollments', label: 'Enrollments', icon: ClipboardList, href: '/admin/enrollments' },
  { id: 'payments', label: 'Payments', icon: CreditCard, href: '/admin/payments' },
];

export function isAdminRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminWorkspace({ displayName, children }: AdminWorkspaceProps) {
  const pathname = usePathname();
  const router = useRouter();
  const activeItem = adminNavItems.find((item) => item.href && isAdminRouteActive(pathname, item.href)) ?? adminNavItems[0];
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const profile = <DashboardProfile displayName={displayName} roleLabel="Administrator" initials={initials} />;

  return (
    <DashboardShell
      backgroundClass="bg-muted/40"
      identity={<DashboardProfile displayName={displayName} roleLabel="Administrator" initials={initials} compact />}
      items={adminNavItems}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem.id}
          items={adminNavItems}
          profile={profile}
          onSettings={() => router.push('/admin/settings')}
          onSignOut={() => signOutDashboard()}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
