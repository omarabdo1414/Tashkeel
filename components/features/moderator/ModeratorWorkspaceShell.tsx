'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { BookCheck, CreditCard, Home, UsersRound } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import DashboardAccountMenu from '@/components/layout/DashboardAccountMenu';
import SidebarNav from '@/components/layout/SidebarNav';
import { getActiveDashboardItem } from '@/components/layout/dashboard-pathname';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { localizedHref, translate } from '@/lib/i18n/messages';

interface ModeratorWorkspaceShellProps {
  children: ReactNode;
  displayName: string;
  roleLabel?: string;
}

export default function ModeratorWorkspaceShell({
  children,
  displayName,
  roleLabel = 'Moderator',
}: ModeratorWorkspaceShellProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const moderatorNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: localizedHref(locale, '/moderator/dashboard') },
    { id: 'course-review', label: translate(locale, 'dashboard.courseReview'), icon: BookCheck, href: localizedHref(locale, '/moderator/course-review') },
    { id: 'students', label: translate(locale, 'dashboard.students'), icon: UsersRound, href: localizedHref(locale, '/moderator/students') },
    { id: 'payments', label: translate(locale, 'dashboard.payments'), icon: CreditCard, href: localizedHref(locale, '/moderator/payments') },
  ];
  const activeItem = getActiveDashboardItem(pathname, moderatorNavItems);
  const resolvedRoleLabel = roleLabel === 'Administrator' ? translate(locale, 'dashboard.admin')
    : roleLabel === 'Moderator' ? translate(locale, 'dashboard.moderator') : roleLabel;
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const profile = <DashboardProfile displayName={displayName} roleLabel={resolvedRoleLabel} initials={initials} />;

  return (
    <DashboardShell
      identity={<DashboardAccountMenu displayName={displayName} roleLabel={resolvedRoleLabel} initials={initials} settingsHref={localizedHref(locale, '/moderator/settings')} onSignOut={() => signOutDashboard(localizedHref(locale, '/'))} />}
      items={moderatorNavItems}
      sidebar={
        <SidebarNav
          accent="orange"
          activeTab={activeItem?.id ?? ''}
          items={moderatorNavItems}
          onSignOut={() => signOutDashboard(localizedHref(locale, '/'))}
          profile={profile}
          settingsHref={localizedHref(locale, '/moderator/settings')}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
