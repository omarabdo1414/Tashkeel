'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardList,
  Folder,
  Home,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  X,
  type LucideIcon,
} from 'lucide-react';

type StudentNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const navItems: StudentNavItem[] = [
  { href: '/student/dashboard', label: 'Dashboard', icon: Home },
  { href: '/student/courses', label: 'Courses', icon: BookOpen },
  { href: '/student/learning', label: 'My Learning', icon: BookOpen },
  { href: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  { href: '/student/progress', label: 'Progress', icon: LineChart },
  { href: '/student/calendar', label: 'Calendar', icon: Calendar },
  { href: '/student/messages', label: 'Messages', icon: MessageSquare },
  { href: '/student/projects', label: 'Projects', icon: ClipboardList },
  { href: '/student/resources', label: 'Resources', icon: Folder },
];

const handleSignOut = () => {
  document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  window.location.href = '/';
};

export default function StudentShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#fbfbf9] text-slate-950">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-slate-950/30 xl:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[min(310px,86vw)] flex-col border-r border-slate-100 bg-white px-5 py-6 shadow-2xl transition-transform duration-200 xl:z-30 xl:w-[260px] xl:translate-x-0 xl:bg-white/95 xl:py-8 xl:shadow-sm ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent pathname={pathname} onClose={() => setSidebarOpen(false)} />
      </aside>

      <section className="xl:pl-[260px]">
        <TopNavbar sidebarOpen={sidebarOpen} onMenuClick={() => setSidebarOpen(true)} onSignOut={handleSignOut} />
        <div className="mx-auto max-w-[1460px] px-5 pb-10 pt-8 md:px-10 xl:px-16 xl:pt-2">{children}</div>
      </section>
    </main>
  );
}

function SidebarContent({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  return (
    <>
      <div className="mb-10 flex items-center justify-between xl:mb-12">
        <Link href="/student/dashboard" className="flex min-w-0 items-center gap-3" onClick={onClose}>
          <Image
            src="/Tashkeel_Logo-removebg-preview.png"
            alt="Tashkeel"
            width={42}
            height={42}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="truncate text-2xl font-extrabold tracking-normal text-slate-950">Tashkeel</span>
        </Link>

        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 xl:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => (
            <SidebarLink key={item.href} item={item} active={isActivePath(pathname, item.href)} onClick={onClose} />
          ))}
        </div>

        <div className="shrink-0 space-y-1 border-t border-slate-100 pt-3">
          <SidebarLink
            item={{ href: '/student/settings', label: 'Settings', icon: Settings }}
            active={isActivePath(pathname, '/student/settings')}
            onClick={onClose}
          />
          <button
            type="button"
            onClick={handleSignOut}
            className="flex h-12 w-full items-center gap-4 rounded-lg px-5 text-left text-sm font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
}

function SidebarLink({ item, active, onClick }: { item: StudentNavItem; active: boolean; onClick: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`flex h-12 w-full items-center gap-4 rounded-lg px-5 text-left text-sm font-medium transition ${
        active ? 'bg-emerald-50 text-emerald-700 shadow-sm' : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-700'
      }`}
    >
      <item.icon className="h-5 w-5 shrink-0" />
      <span>{item.label}</span>
    </Link>
  );
}

function TopNavbar({
  sidebarOpen,
  onMenuClick,
  onSignOut,
}: {
  sidebarOpen: boolean;
  onMenuClick: () => void;
  onSignOut: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-5 backdrop-blur md:px-10 xl:h-24 xl:border-b-0 xl:bg-transparent xl:px-16">
      <button
        type="button"
        aria-label="Open sidebar"
        aria-expanded={sidebarOpen}
        onClick={onMenuClick}
        className="flex h-12 w-12 touch-manipulation items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm xl:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      <div className="xl:hidden">
        <Image
          src="/Tashkeel_Logo-removebg-preview.png"
          alt="Tashkeel"
          width={90}
          height={48}
          className="h-12 w-auto object-contain"
        />
      </div>

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <button type="button" className="relative rounded-full p-2 text-slate-800 transition hover:bg-slate-100">
          <Bell className="h-6 w-6" />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-orange-500 ring-2 ring-white" />
        </button>
        <div className="hidden items-center gap-4 sm:flex">
          <div
            aria-label="John Doe"
            className="h-12 w-12 rounded-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120')",
            }}
          />
          <span className="text-[15px] font-medium text-slate-800">John Doe</span>
          <ChevronDown className="h-5 w-5 text-slate-800" />
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="hidden h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 md:inline-flex"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  );
}

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
