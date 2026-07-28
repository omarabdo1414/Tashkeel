'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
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
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { isTeacherRouteActive, teacherPrimaryNavigation, teacherSettingsNavigation, type TeacherNavigationItem } from '@/components/teacher/teacherNavigation';
import type { TeacherIdentity } from '@/types/teacher';

export interface TeacherShellProps {
  identity: TeacherIdentity;
  children: ReactNode;
}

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
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-slate-200/80 bg-white lg:flex">
        <TeacherSidebar
          identity={identity}
          pathname={pathname}
          isLoggingOut={isLoggingOut}
          onLogout={handleLogout}
        />
      </aside>

      <section className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#fbfbf9]/95 backdrop-blur lg:border-b-0">
          <div className="mx-auto flex h-[72px] max-w-[1460px] items-center justify-between px-4 sm:px-6 lg:h-[88px] lg:px-10">
            <MobileNavigation
              identity={identity}
              pathname={pathname}
              isLoggingOut={isLoggingOut}
              onLogout={handleLogout}
            />

            <Link href="/teacher/dashboard" className="flex items-center gap-2.5 lg:hidden" aria-label="Tashkeel instructor home">
              <Image
                src="/Tashkeel_Logo-removebg-preview.png"
                alt="Tashkeel"
                width={42}
                height={42}
                className="h-9 w-9 object-contain"
                priority
              />
              <span className="text-lg font-black tracking-tight text-slate-950">Tashkeel</span>
            </Link>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                aria-label={`${identity.notificationCount} notifications`}
                className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-white hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <Bell className="h-5 w-5" aria-hidden="true" />
                {identity.notificationCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-[#fbfbf9]" />
                )}
              </button>
              <div className="hidden items-center gap-3 sm:flex">
                <InitialsAvatar initials={identity.initials} />
                <div className="hidden text-left xl:block">
                  <p className="max-w-44 truncate text-sm font-semibold text-slate-900">{identity.displayName}</p>
                  <p className="text-xs text-slate-500">{identity.roleLabel}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="hidden h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:inline-flex"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {isLoggingOut ? 'Signing out…' : 'Logout'}
              </button>
            </div>
          </div>
        </header>

        {logoutError && (
          <div className="mx-auto max-w-[1460px] px-4 pt-4 sm:px-6 lg:px-10">
            <p role="alert" aria-live="assertive" className="rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-medium text-orange-900">
              {logoutError}
            </p>
          </div>
        )}

        <div className="mx-auto max-w-[1460px] px-4 pb-10 pt-6 sm:px-6 lg:px-10 lg:pt-3">{children}</div>
      </section>
    </main>
  );
}

function MobileNavigation({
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
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open instructor navigation"
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[min(260px,88vw)] flex-col gap-0 border-slate-200 bg-white p-0">
        <SheetHeader className="border-b border-slate-100 px-5 py-6 text-left">
          <SheetTitle className="flex items-center gap-3 text-xl font-black tracking-tight text-slate-950">
            <Image src="/Tashkeel_Logo-removebg-preview.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
            Tashkeel
          </SheetTitle>
          <SheetDescription>Instructor workspace navigation</SheetDescription>
        </SheetHeader>
        <TeacherNavigation pathname={pathname} closeOnNavigate />
        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="mb-4 flex items-center gap-3 px-2">
            <InitialsAvatar initials={identity.initials} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{identity.displayName}</p>
              <p className="truncate text-xs text-slate-500">{identity.roleLabel}</p>
            </div>
          </div>
          <SheetClose asChild>
            <button
              type="button"
              onClick={onLogout}
              disabled={isLoggingOut}
              className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              {isLoggingOut ? 'Signing out…' : 'Logout'}
            </button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function TeacherSidebar({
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
    <>
      <Link href="/teacher/dashboard" className="flex items-center gap-3 border-b border-slate-100 px-5 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600">
        <Image src="/Tashkeel_Logo-removebg-preview.png" alt="Tashkeel" width={44} height={44} className="h-11 w-11 object-contain" priority />
        <span className="text-xl font-black tracking-tight text-slate-950">Tashkeel</span>
      </Link>
      <TeacherNavigation pathname={pathname} />
      <div className="border-t border-slate-100 p-4">
        <div className="mb-4 flex items-center gap-3 px-2">
          <InitialsAvatar initials={identity.initials} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{identity.displayName}</p>
            <p className="truncate text-xs text-slate-500">{identity.roleLabel}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          {isLoggingOut ? 'Signing out…' : 'Logout'}
        </button>
      </div>
    </>
  );
}

function TeacherNavigation({ pathname, closeOnNavigate = false }: { pathname: string; closeOnNavigate?: boolean }) {
  return (
    <nav aria-label="Instructor navigation" className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
      <ul className="menu menu-sm gap-1 p-0">
        {teacherPrimaryNavigation.map((item) => (
          <TeacherNavigationLink key={item.href} item={item} pathname={pathname} closeOnNavigate={closeOnNavigate} />
        ))}
      </ul>
      <div className="my-4 border-t border-slate-100" />
      <ul className="menu menu-sm p-0">
        {teacherSettingsNavigation.map((item) => (
          <TeacherNavigationLink key={item.href} item={item} pathname={pathname} closeOnNavigate={closeOnNavigate} />
        ))}
      </ul>
    </nav>
  );
}

function TeacherNavigationLink({
  item,
  pathname,
  closeOnNavigate,
}: {
  item: TeacherNavigationItem;
  pathname: string;
  closeOnNavigate: boolean;
}) {
  const Icon = navigationIcons[item.href];
  const active = isTeacherRouteActive(pathname, item.href);
  const link = (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={`flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
        active ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-800'
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {item.label}
    </Link>
  );

  return <li>{closeOnNavigate ? <SheetClose asChild>{link}</SheetClose> : link}</li>;
}

function InitialsAvatar({ initials }: { initials: string }) {
  return (
    <span aria-label={`Instructor ${initials}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
      {initials}
    </span>
  );
}
