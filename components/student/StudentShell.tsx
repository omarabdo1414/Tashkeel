'use client';

import { usePathname } from 'next/navigation';
import { BookOpen, ClipboardList, Compass, Home } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import DashboardAccountMenu from '@/components/layout/DashboardAccountMenu';
import SidebarNav from '@/components/layout/SidebarNav';
import type { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getActiveDashboardItem } from '@/components/layout/dashboard-pathname';

export default function StudentShell({
  children,
  displayName = '',
  roleLabel,
}: {
  children: React.ReactNode;
  displayName?: string;
  roleLabel?: string;
}) {
  const pathname = usePathname();
  const locale = useLocale();
  const studentNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: '/student/dashboard' },
    { id: 'learning', label: translate(locale, 'dashboard.myLearning'), icon: BookOpen, href: '/student/learning' },
    { id: 'explore', label: translate(locale, 'dashboard.browseCourses'), icon: Compass, href: '/student/explore' },
    { id: 'requests', label: translate(locale, 'booking.title'), icon: ClipboardList, href: '/student/requests' },
  ];
  const activeItem = getActiveDashboardItem(pathname, studentNavItems);
  const items = studentNavItems.map((item) => ({ ...item, href: localizedHref(locale, item.href!) }));
  const name = displayName || translate(locale, 'dashboard.studentRole');
  const resolvedRoleLabel = roleLabel || translate(locale, 'dashboard.studentRole');
  const initials = name.split(/\s+/).filter(Boolean).map((part) => part[0] ?? '').join('').slice(0, 2).toUpperCase();
  const profile = <DashboardProfile displayName={name} roleLabel={resolvedRoleLabel} initials={initials} />;

  return (
    <DashboardShell
      identity={<DashboardAccountMenu displayName={name} roleLabel={resolvedRoleLabel} initials={initials} settingsHref={localizedHref(locale, '/student/settings')} onSignOut={() => signOutDashboard()} />}
      items={items}
      closeNavigationLabel={translate(locale, 'nav.closeMenu')}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem?.id ?? ''}
          items={items}
          profile={profile}
          settingsHref={localizedHref(locale, '/student/settings')}
          onSignOut={() => signOutDashboard()}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
