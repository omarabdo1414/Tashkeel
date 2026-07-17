'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileText,
  Flame,
  Folder,
  Home,
  LineChart,
  LogOut,
  Menu,
  MessageSquare,
  Play,
  Settings,
  Trophy,
  X,
} from 'lucide-react';
import Link from 'next/link';

type TabId = 'dashboard' | 'courses' | 'assignments' | 'progress' | 'calendar' | 'messages' | 'resources' | 'settings';

const navItems: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'assignments', label: 'Assignments', icon: ClipboardList },
  { id: 'progress', label: 'Progress', icon: LineChart },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'resources', label: 'Resources', icon: Folder },
];

const stats = [
  { label: 'Enrolled Courses', value: '6', icon: BookOpen, tone: 'green' },
  { label: 'Completed', value: '2', icon: Trophy, tone: 'orange' },
  { label: 'Learning Hours', value: '84', icon: Clock3, tone: 'green' },
  { label: 'Day Streak', value: '15', icon: Flame, tone: 'orange' },
];

const upcomingItems = [
  { title: 'Algorithms Quiz', subtitle: 'Due in 2 days', date: 'May 18, 2025', icon: Calendar, tone: 'orange' },
  { title: 'OOP Assignment', subtitle: 'Due in 4 days', date: 'May 20, 2025', icon: FileText, tone: 'green' },
  { title: 'Project Milestone', subtitle: 'Due in 1 week', date: 'May 25, 2025', icon: ClipboardList, tone: 'orange' },
];

const courses = [
  { title: 'Programming in C++', progress: 75, tone: 'green', icon: 'C++' },
  { title: 'Web Development', progress: 40, tone: 'orange', icon: '</>' },
  { title: 'UI/UX Design', progress: 20, tone: 'teal', icon: 'ID' },
];

const resources = [
  { title: 'C++ Reference Notes', type: 'PDF', icon: FileText },
  { title: 'Design System Checklist', type: 'Guide', icon: ClipboardList },
  { title: 'Project Starter Files', type: 'Folder', icon: Folder },
];

const messages = [
  { from: 'Sarah Mentor', text: 'Your milestone feedback is ready.', time: '10:30 AM' },
  { from: 'Course Team', text: 'New practice problems were added.', time: 'Yesterday' },
  { from: 'Ahmed Ali', text: 'Can we review the stack exercise?', time: 'May 14' },
];

const handleSignOut = () => {
  document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  window.location.href = '/';
};

const getToneClasses = (tone: string) => {
  if (tone === 'orange') {
    return {
      bg: 'bg-orange-50',
      soft: 'bg-orange-100',
      text: 'text-orange-600',
      fill: 'bg-orange-500',
      gradient: 'from-orange-500 to-orange-600',
    };
  }

  if (tone === 'teal') {
    return {
      bg: 'bg-teal-50',
      soft: 'bg-teal-100',
      text: 'text-teal-600',
      fill: 'bg-teal-600',
      gradient: 'from-teal-700 to-teal-800',
    };
  }

  return {
    bg: 'bg-emerald-50',
    soft: 'bg-emerald-100',
    text: 'text-emerald-600',
    fill: 'bg-emerald-600',
    gradient: 'from-emerald-700 to-emerald-900',
  };
};

export default function StudentDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeTitle =
    activeTab === 'dashboard'
      ? 'Good morning, John!'
      : activeTab === 'settings'
        ? 'Settings'
        : navItems.find((item) => item.id === activeTab)?.label ?? 'Dashboard';

  const selectTab = (tab: TabId) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#fbfbf9] text-slate-950">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[260px] flex-col border-r border-slate-100 bg-white/95 px-5 py-8 shadow-sm xl:flex">
        <SidebarContent activeTab={activeTab} onSelectTab={selectTab} />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <button
            aria-label="Close sidebar"
            className="absolute inset-0 bg-slate-950/30"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex h-full w-[min(310px,86vw)] flex-col border-r border-slate-100 bg-white px-5 py-6 shadow-2xl">
            <SidebarContent activeTab={activeTab} onSelectTab={selectTab} onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <section className="xl:pl-[260px]">
        <TopNavbar onMenuClick={() => setSidebarOpen(true)} onSignOut={handleSignOut} />

        <div className="mx-auto max-w-[1460px] px-5 pb-10 pt-8 md:px-10 xl:px-16 xl:pt-2">
          {activeTab === 'dashboard' ? (
            <DashboardContent />
          ) : (
            <TabContent activeTab={activeTab} title={activeTitle} />
          )}
        </div>
      </section>
    </main>
  );
}

function SidebarContent({
  activeTab,
  onSelectTab,
  onClose,
}: {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onClose?: () => void;
}) {
  return (
    <>
      <div className="mb-10 flex items-center justify-between xl:mb-12">
        <Link href="/student/dashboard" className="flex min-w-0 items-center gap-3">
          <Image
            src="/Tashkeel_Logo-removebg-preview.png"
            alt="Tashkeel"
            width={42}
            height={42}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="truncate text-2xl font-extrabold tracking-normal text-slate-950">Tashkeel</span>
        </Link>

        {onClose && (
          <button
            aria-label="Close sidebar"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 xl:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex h-12 w-full items-center gap-4 rounded-lg px-5 text-left text-sm font-medium transition ${
                activeTab === item.id
                  ? 'bg-emerald-50 text-emerald-700 shadow-sm'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-700'
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="shrink-0 space-y-1 border-t border-slate-100 pt-3">
          <button
            onClick={() => onSelectTab('settings')}
            className={`flex h-12 w-full items-center gap-4 rounded-lg px-5 text-left text-sm font-medium transition ${
              activeTab === 'settings'
                ? 'bg-emerald-50 text-emerald-700 shadow-sm'
                : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-700'
            }`}
          >
            <Settings className="h-5 w-5 shrink-0" />
            <span>Settings</span>
          </button>
          <button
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

function TopNavbar({ onMenuClick, onSignOut }: { onMenuClick: () => void; onSignOut: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur md:px-10 xl:h-24 xl:border-b-0 xl:bg-transparent xl:px-16">
      <button
        aria-label="Open sidebar"
        onClick={onMenuClick}
        className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 xl:hidden"
      >
        <Menu className="h-5 w-5" />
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
        <button className="relative rounded-full p-2 text-slate-800 transition hover:bg-slate-100">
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

function DashboardContent() {
  return (
    <>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
          Good morning, John! <span aria-hidden="true">👋</span>
        </h1>
        <p className="mt-4 text-lg text-slate-500">Keep learning and grow every day.</p>
      </section>

      <StatsGrid />

      <section className="mb-10 grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.9fr)]">
        <ContinueLearningCard />
        <UpcomingCard />
      </section>

      <section className="grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.7fr)]">
        <CoursesCard compact />
        <ConsistencyCard />
      </section>
    </>
  );
}

function TabContent({ activeTab, title }: { activeTab: TabId; title: string }) {
  return (
    <>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-slate-500">Your sidebar and navbar stay in place while this content changes.</p>
      </section>

      {activeTab === 'courses' && <CoursesCard />}
      {activeTab === 'assignments' && <AssignmentsContent />}
      {activeTab === 'progress' && <ProgressContent />}
      {activeTab === 'calendar' && <CalendarContent />}
      {activeTab === 'messages' && <MessagesContent />}
      {activeTab === 'resources' && <ResourcesContent />}
      {activeTab === 'settings' && <SettingsContent />}
    </>
  );
}

function StatsGrid() {
  return (
    <section className="mb-10 grid gap-6 sm:grid-cols-2 2xl:grid-cols-4">
      {stats.map((stat) => {
        const tone = getToneClasses(stat.tone);

        return (
          <article
            key={stat.label}
            className="flex min-h-[132px] items-center gap-7 rounded-xl border border-slate-100 bg-white px-7 py-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)]"
          >
            <div className={`flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full ${tone.soft}`}>
              <stat.icon className={`h-9 w-9 ${tone.text}`} />
            </div>
            <div>
              <p className="text-[15px] font-medium text-slate-700">{stat.label}</p>
              <p className={`mt-3 text-4xl font-bold leading-none ${tone.text}`}>{stat.value}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function ContinueLearningCard() {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-950">Continue Learning</h2>
        <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">View all</button>
      </div>

      <div className="grid gap-7 md:grid-cols-[240px_minmax(0,1fr)] md:items-center">
        <div className="flex aspect-square min-h-[220px] items-center justify-center overflow-hidden rounded-lg bg-emerald-950">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <div className="absolute inset-0 rotate-[30deg] rounded-[28px] bg-gradient-to-br from-emerald-500 to-emerald-800 shadow-2xl" />
            <span className="relative text-5xl font-extrabold text-white">C++</span>
          </div>
        </div>

        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            In Progress
          </span>
          <h3 className="mt-6 text-2xl font-bold text-slate-950">Data Structures in C++</h3>
          <p className="mt-3 text-base text-slate-600">Chapter 4: Stacks and Queues</p>
          <div className="mt-8 flex items-center gap-7">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[65%] rounded-full bg-emerald-600" />
            </div>
            <span className="text-sm font-medium text-slate-700">65%</span>
          </div>
          <button className="mt-8 inline-flex h-12 items-center gap-3 rounded-lg bg-gradient-to-r from-emerald-700 to-emerald-600 px-7 text-base font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:from-emerald-800 hover:to-emerald-700">
            <Play className="h-5 w-5 fill-current" />
            Continue Learning
          </button>
        </div>
      </div>
    </article>
  );
}

function UpcomingCard() {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-950">Upcoming</h2>
        <button className="text-sm font-semibold text-orange-600 hover:text-orange-700">View calendar</button>
      </div>

      <div className="divide-y divide-slate-100">
        {upcomingItems.map((item) => {
          const tone = getToneClasses(item.tone);

          return (
            <div key={item.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 py-5 first:pt-2 sm:grid-cols-[56px_minmax(0,1fr)_auto]">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${tone.bg}`}>
                <item.icon className={`h-6 w-6 ${tone.text}`} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.subtitle}</p>
              </div>
              <div className="col-start-2 text-left text-sm text-slate-600 sm:col-start-auto sm:text-right">
                <p>{item.date}</p>
                <p className="mt-1">11:59 PM</p>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function CoursesCard({ compact = false }: { compact?: boolean }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-950">Your Courses</h2>
        <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">View all</button>
      </div>

      <div className={`grid gap-6 ${compact ? 'md:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
        {courses.map((course) => {
          const tone = getToneClasses(course.tone);

          return (
            <article
              key={course.title}
              className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-[0_10px_22px_rgba(15,23,42,0.06)]"
            >
              <div className={`flex h-28 items-center justify-center bg-gradient-to-br ${tone.gradient}`}>
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <div className="absolute inset-0 rotate-[30deg] rounded-2xl bg-white/10" />
                  <span className="relative text-2xl font-extrabold text-white">{course.icon}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="truncate text-sm font-bold text-slate-950">{course.title}</h3>
                <div className="mt-6 flex items-center gap-4">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${tone.fill}`} style={{ width: `${course.progress}%` }} />
                  </div>
                  <span className="text-xs font-medium text-slate-600">{course.progress}%</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </article>
  );
}

function ConsistencyCard() {
  return (
    <article className="relative min-h-[260px] overflow-hidden rounded-xl border border-orange-50 bg-[#fff8ee] p-8 shadow-[0_14px_32px_rgba(15,23,42,0.05)]">
      <div className="relative z-10 flex h-full max-w-[260px] flex-col justify-center">
        <h2 className="text-lg font-bold text-slate-950">Stay consistent ✨</h2>
        <p className="mt-4 text-sm leading-7 text-slate-700">A little progress every day adds up to big results.</p>
      </div>

      <div className="absolute bottom-6 right-8 h-14 w-36 rounded-full bg-orange-200/35" />
      <div className="absolute bottom-14 right-20 h-5 w-28 rounded-md bg-orange-500" />
      <div className="absolute bottom-20 right-20 h-5 w-32 rounded-md bg-orange-300" />
      <div className="absolute bottom-[6.5rem] right-[4.5rem] h-5 w-24 rounded-md bg-emerald-700" />
      <div className="absolute bottom-12 right-6 h-20 w-9 rounded-b-lg bg-orange-500" />
      <div className="absolute bottom-[104px] right-8 h-16 w-3 rotate-12 rounded-full bg-emerald-600" />
      <div className="absolute bottom-[116px] right-12 h-14 w-10 rounded-t-full bg-emerald-500" />
      <div className="absolute bottom-[118px] right-2 h-12 w-9 rounded-t-full bg-emerald-400" />
      <div className="absolute right-20 top-14 h-10 w-20 rotate-[-25deg] rounded-b-full rounded-tl-lg bg-emerald-700" />
      <div className="absolute right-16 top-20 h-28 w-2 rotate-[-36deg] rounded-full bg-emerald-400" />
      <div className="absolute right-10 top-32 h-5 w-5 rounded-full border-4 border-emerald-700" />
    </article>
  );
}

function AssignmentsContent() {
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.55fr)]">
      <UpcomingCard />
      <Panel title="Submission Status">
        <div className="space-y-4">
          {['Algorithms Quiz', 'OOP Assignment', 'Project Milestone'].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
              <span className="font-semibold text-slate-800">{item}</span>
              <span className={`text-sm font-semibold ${index === 0 ? 'text-orange-600' : 'text-emerald-600'}`}>
                {index === 0 ? 'Pending' : 'Open'}
              </span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function ProgressContent() {
  return (
    <>
      <StatsGrid />
      <Panel title="Learning Progress">
        <div className="grid gap-5 md:grid-cols-3">
          {courses.map((course) => {
            const tone = getToneClasses(course.tone);

            return (
              <div key={course.title} className="rounded-lg bg-slate-50 p-5">
                <h3 className="font-bold text-slate-950">{course.title}</h3>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white">
                  <div className={`h-full rounded-full ${tone.fill}`} style={{ width: `${course.progress}%` }} />
                </div>
                <p className={`mt-4 text-2xl font-bold ${tone.text}`}>{course.progress}%</p>
              </div>
            );
          })}
        </div>
      </Panel>
    </>
  );
}

function CalendarContent() {
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.6fr)]">
      <Panel title="May 2025">
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="py-2 font-bold text-slate-500">
              {day}
            </div>
          ))}
          {Array.from({ length: 35 }, (_, index) => {
            const day = index + 1;
            const active = [18, 20, 25].includes(day);

            return (
              <div
                key={day}
                className={`flex aspect-square items-center justify-center rounded-lg font-semibold ${
                  active ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-700'
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </Panel>
      <UpcomingCard />
    </div>
  );
}

function MessagesContent() {
  return (
    <Panel title="Messages">
      <div className="divide-y divide-slate-100">
        {messages.map((message) => (
          <div key={message.from} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-bold text-slate-950">{message.from}</h3>
              <p className="mt-1 text-slate-600">{message.text}</p>
            </div>
            <span className="text-sm font-medium text-slate-500">{message.time}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ResourcesContent() {
  return (
    <Panel title="Resources">
      <div className="grid gap-5 md:grid-cols-3">
        {resources.map((resource) => (
          <article key={resource.title} className="rounded-lg border border-slate-100 bg-slate-50 p-5">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <resource.icon className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-950">{resource.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{resource.type}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}

function SettingsContent() {
  return (
    <Panel title="Account Settings">
      <div className="grid gap-5 md:grid-cols-2">
        {['Email notifications', 'Course reminders', 'Assignment alerts', 'Weekly progress summary'].map((setting) => (
          <label key={setting} className="flex items-center justify-between rounded-lg bg-slate-50 p-5">
            <span className="font-semibold text-slate-800">{setting}</span>
            <input type="checkbox" defaultChecked className="h-5 w-5 accent-emerald-600" />
          </label>
        ))}
      </div>
    </Panel>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <h2 className="mb-6 text-xl font-bold text-slate-950">{title}</h2>
      {children}
    </article>
  );
}
