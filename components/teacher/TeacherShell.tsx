'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  FileBarChart2,
  FolderKanban,
  Home,
  LogOut,
  Menu,
  Settings,
  UserRound,
  UsersRound,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';

import {
  isTeacherRouteActive,
  teacherPrimaryNavigation,
  teacherSettingsNavigation,
  type TeacherNavigationItem,
} from '@/components/teacher/teacherNavigation';
import type { TeacherIdentity } from '@/types/teacher';

export interface TeacherShellProps {
  identity: TeacherIdentity;
  children: ReactNode;
}

const teacherTopNavigation = teacherPrimaryNavigation.filter(({ href }) =>
  ['/teacher/classes', '/teacher/schedule', '/teacher/reports', '/teacher/community'].includes(href),
);

const teacherOverflowNavigation = [
  ...teacherPrimaryNavigation.filter(({ href }) =>
    ['/teacher/dashboard', '/teacher/profile', '/teacher/payroll', '/teacher/projects'].includes(href),
  ),
  ...teacherSettingsNavigation,
] as readonly TeacherNavigationItem[];

const navigationIcons: Record<TeacherNavigationItem['href'], LucideIcon> = {
  '/teacher/dashboard': Home,
  '/teacher/classes': BookOpen,
  '/teacher/profile': UserRound,
  '/teacher/schedule': CalendarDays,
  '/teacher/reports': FileBarChart2,
  '/teacher/payroll': WalletCards,
  '/teacher/projects': FolderKanban,
  '/teacher/community': UsersRound,
  '/teacher/settings': Settings,
};

const topNavigationLabels: Partial<Record<TeacherNavigationItem['href'], string>> = {
  '/teacher/classes': 'Classes',
  '/teacher/community': 'Community',
};

const teacherProfileImage =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85';

export default function TeacherShell({ identity, children }: TeacherShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLogoutError(null);
    setIsLoggingOut(true);

    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });

      if (!response.ok) {
        throw new Error('Unable to sign out. Please try again.');
      }

      router.replace('/teacher/signin');
    } catch {
      setLogoutError('We could not sign you out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fbfbf9] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#fbfbf9]/95 backdrop-blur">
        <div className="relative mx-auto flex h-[72px] min-h-0 max-w-[1460px] items-center px-4 sm:px-6 lg:h-[92px] lg:px-10">
          <div className="min-w-0 flex-1">
            <Link href="/teacher/dashboard" className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2" aria-label="Tashkeel instructor dashboard">
              <Image src="/Tashkeel_Logo-removebg-preview.png" alt="Tashkeel" width={44} height={44} className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11" priority />
              <span className="truncate text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Tashkeel</span>
            </Link>
          </div>

          <nav aria-label="Instructor primary navigation" className="hidden flex-1 items-center justify-center lg:flex">
            <ul className="flex h-[68px] shrink-0 items-stretch gap-10 whitespace-nowrap">
              {teacherTopNavigation.map((item) => (
                <TopNavigationLink key={item.href} item={item} pathname={pathname} />
              ))}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-3">
            <IconButton label={`${identity.notificationCount} notifications`} icon={Bell} badge={identity.notificationCount} />
            <Link href="/teacher/schedule" aria-label="Open teaching calendar" className="btn btn-ghost btn-square hidden text-slate-700 hover:bg-slate-50 hover:text-emerald-700 sm:inline-flex">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </Link>
            <ProfileDropdown
              identity={identity}
              pathname={pathname}
              isLoggingOut={isLoggingOut}
              onLogout={handleLogout}
            />
          </div>
        </div>

        <nav aria-label="Instructor mobile navigation" className="mx-auto flex max-w-[1460px] gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:hidden">
          {teacherTopNavigation.map((item) => (
            <MobileNavigationPill key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>
      </header>

      {logoutError && (
        <div className="mx-auto max-w-[1460px] px-4 pt-4 sm:px-6 lg:px-10">
          <p role="alert" aria-live="assertive" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
            {logoutError}
          </p>
        </div>
      )}

      <div className="mx-auto max-w-[1460px] px-4 pb-12 pt-8 sm:px-6 lg:px-10 lg:pt-9">{children}</div>
    </main>
  );
}

function TopNavigationLink({ item, pathname }: { item: TeacherNavigationItem; pathname: string }) {
  const Icon = navigationIcons[item.href];
  const active = isTeacherRouteActive(pathname, item.href);

  return (
    <li className="flex shrink-0">
      <Link
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={`relative inline-flex h-[68px] items-center gap-3 rounded-none border-b-2 px-3 text-base font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
          active
            ? 'border-emerald-600 bg-transparent text-emerald-700'
            : 'border-transparent bg-transparent text-slate-950 hover:bg-transparent hover:text-emerald-700'
        }`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
        {topNavigationLabels[item.href] ?? item.label}
      </Link>
    </li>
  );
}

function MobileNavigationPill({ item, pathname }: { item: TeacherNavigationItem; pathname: string }) {
  const Icon = navigationIcons[item.href];
  const active = isTeacherRouteActive(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
        active
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:text-emerald-700'
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {topNavigationLabels[item.href] ?? item.label}
    </Link>
  );
}

function IconButton({ label, icon: Icon, badge }: { label: string; icon: LucideIcon; badge?: number }) {
  return (
    <button type="button" aria-label={label} className="btn btn-ghost btn-square relative text-slate-700 hover:bg-slate-50 hover:text-emerald-700">
      <Icon className="h-5 w-5" aria-hidden="true" />
      {!!badge && (
        <span className="badge badge-sm absolute -right-1 -top-1 grid h-5 w-5 min-w-5 place-items-center rounded-full border-0 bg-orange-500 p-0 leading-none text-white">
          {badge}
        </span>
      )}
    </button>
  );
}

function ProfileDropdown({
  identity,
  pathname,
  isLoggingOut,
  onLogout,
}: {
  identity: TeacherIdentity;
  pathname: string;
  isLoggingOut: boolean;
  onLogout: () => Promise<void>;
}) {
  return (
    <details className="dropdown dropdown-end">
      <summary aria-label="Open instructor navigation" className="btn btn-ghost h-12 min-h-0 gap-3 rounded-lg px-2 text-left hover:bg-slate-50 sm:h-14 sm:px-3">
        <span className="avatar">
          <span
            className="h-10 w-10 rounded-full bg-cover bg-center sm:h-12 sm:w-12"
            style={{ backgroundImage: 'url(' + teacherProfileImage + ')' }}
            role="img"
            aria-label={`${identity.displayName} profile photo`}
          />
        </span>
        <span className="hidden min-w-0 text-left lg:block">
          <span className="block max-w-40 truncate text-sm font-black text-slate-950">{identity.displayName}</span>
          <span className="block text-xs font-medium text-slate-500">{identity.roleLabel}</span>
        </span>
        <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" aria-hidden="true" />
        <Menu className="h-4 w-4 text-slate-500 sm:hidden" aria-hidden="true" />
      </summary>
      <div className="dropdown-content z-50 mt-3 w-72 rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
        <div className="border-b border-slate-100 px-3 py-3">
          <p className="truncate text-sm font-black text-slate-950">{identity.displayName}</p>
          <p className="truncate text-xs text-slate-500">{identity.email}</p>
        </div>
        <ul className="menu menu-sm p-0 py-2">
          {teacherOverflowNavigation.map((item) => (
            <DropdownNavigationLink key={item.href} item={item} pathname={pathname} />
          ))}
        </ul>
        <div className="border-t border-slate-100 pt-2">
          <button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            {isLoggingOut ? 'Signing out...' : 'Logout'}
          </button>
        </div>
      </div>
    </details>
  );
}

function DropdownNavigationLink({ item, pathname }: { item: TeacherNavigationItem; pathname: string }) {
  const Icon = navigationIcons[item.href];
  const active = isTeacherRouteActive(pathname, item.href);

  return (
    <li>
      <Link
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={`h-10 gap-3 rounded-lg text-sm font-semibold ${
          active ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-800'
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        {item.label}
      </Link>
    </li>
  );
}
