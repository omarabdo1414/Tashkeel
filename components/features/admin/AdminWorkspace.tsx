'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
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
import DashboardAccountMenu from '@/components/layout/DashboardAccountMenu';
import SidebarNav from '@/components/layout/SidebarNav';
import { getActiveDashboardItem, isDashboardRouteActive } from '@/components/layout/dashboard-pathname';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { localizedHref, translate } from '@/lib/i18n/messages';

interface AdminWorkspaceProps {
  displayName: string;
  children: ReactNode;
}

export function isAdminRouteActive(pathname: string, href: string) {
  return isDashboardRouteActive(pathname, href);
}

export default function AdminWorkspace({ displayName, children }: AdminWorkspaceProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const adminNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: localizedHref(locale, '/admin/dashboard') },
    { id: 'courses', label: translate(locale, 'dashboard.courses'), icon: BookOpen, href: localizedHref(locale, '/admin/courses') },
    { id: 'tracks', label: translate(locale, 'dashboard.tracks'), icon: Layers3, href: localizedHref(locale, '/admin/tracks') },
    { id: 'users', label: translate(locale, 'dashboard.users'), icon: Users, href: localizedHref(locale, '/admin/users') },
    { id: 'enrollments', label: translate(locale, 'dashboard.enrollments'), icon: ClipboardList, href: localizedHref(locale, '/admin/enrollments') },
    { id: 'payments', label: translate(locale, 'dashboard.payments'), icon: CreditCard, href: localizedHref(locale, '/admin/payments') },
  ];
  const activeItem = getActiveDashboardItem(pathname, adminNavItems);
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const profile = <DashboardProfile displayName={displayName} roleLabel={translate(locale, 'dashboard.admin')} initials={initials} />;

  return (
    <DashboardShell
      identity={<DashboardAccountMenu displayName={displayName} roleLabel={translate(locale, 'dashboard.admin')} initials={initials} settingsHref={localizedHref(locale, '/admin/settings')} onSignOut={() => signOutDashboard(localizedHref(locale, '/'))} />}
      items={adminNavItems}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem?.id ?? ''}
          items={adminNavItems}
          profile={profile}
          settingsHref={localizedHref(locale, '/admin/settings')}
          onSignOut={() => signOutDashboard(localizedHref(locale, '/'))}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
