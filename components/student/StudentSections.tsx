import Image from 'next/image';
import Link from 'next/link';

import { studentLearningCourses } from '@/lib/studentLearning';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardList,
  Clock3,
  FileText,
  Flame,
  Folder,
  Play,
  Trophy,
} from 'lucide-react';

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

const studentCourseProgress = studentLearningCourses.map(
  ({ course, progress, currentLessonId, currentLessonTitle }, index) => ({
    ...course,
    progress,
    currentLessonId,
    currentLessonTitle,
    tone: ['green', 'orange', 'teal'][index],
    icon: course.technologies[0] === 'React' ? '</>' : course.technologies[0].slice(0, 3),
  })
);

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

export function DashboardContent() {
  return (
    <>
      <PageHeading title="Good morning, John!" description="Keep learning and grow every day." />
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


export function MyLearningContent() {
  return (
    <>
      <PageHeading title="My Learning" description="Continue the courses you are currently studying and track your progress." />
      <LearningCoursesGrid />
    </>
  );
}

export function AssignmentsContent() {
  return (
    <>
      <PageHeading title="Assignments" description="Track pending assignments, due dates, and submission status." />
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
    </>
  );
}

export function ProgressContent() {
  return (
    <>
      <PageHeading title="Progress" description="Visualize learning hours, completed courses, streaks, and course progress." />
      <StatsGrid />
      <Panel title="Learning Progress">
        <div className="grid gap-5 md:grid-cols-3">
          {studentCourseProgress.map((course) => {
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

export function CalendarContent() {
  return (
    <>
      <PageHeading title="Calendar" description="Plan around upcoming classes, deadlines, milestones, and reminders." />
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
    </>
  );
}

export function MessagesContent() {
  return (
    <>
      <PageHeading title="Messages" description="View conversations with instructors, classmates, and course teams." />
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
    </>
  );
}

export function ProjectsContent() {
  return (
    <>
      <PageHeading title="Projects" description="Manage project submissions, feedback, grades, and revision status." />
      <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.55fr)]">
        <Panel title="Active Projects">
          <div className="space-y-4">
            {[
              { title: 'Portfolio Website', status: 'In Review', progress: 80 },
              { title: 'Data Structures Visualizer', status: 'Building', progress: 55 },
              { title: 'UX Case Study', status: 'Planning', progress: 25 },
            ].map((project) => (
              <div key={project.title} className="rounded-lg bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-bold text-slate-950">{project.title}</h3>
                  <span className="text-sm font-semibold text-emerald-600">{project.status}</span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white">
                  <div className="h-full rounded-full bg-emerald-600" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Next Milestone">
          <div className="rounded-lg bg-orange-50 p-5">
            <p className="text-sm font-semibold text-orange-600">Due May 25, 2025</p>
            <h3 className="mt-3 text-lg font-bold text-slate-950">Project Milestone</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Submit the revised prototype and short implementation note.</p>
          </div>
        </Panel>
      </div>
    </>
  );
}

export function ResourcesContent() {
  return (
    <>
      <PageHeading title="Resources" description="Collect PDFs, links, guides, starter files, and lesson attachments." />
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
    </>
  );
}

export function SettingsContent() {
  return (
    <>
      <PageHeading title="Settings" description="Manage account settings, notifications, privacy, and learning preferences." />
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
    </>
  );
}

function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <section className="mb-8">
      <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Preview data</span>
      <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">{title}</h1>
      <p className="mt-4 text-lg text-slate-500">{description}</p>
    </section>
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
  const course = studentCourseProgress[0];

  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-950">Continue Learning</h2>
        <Link href="/student/learning" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          View all
        </Link>
      </div>

      <div className="grid min-w-0 gap-7 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:items-center">
        <div className="relative aspect-[16/9] min-h-0 w-full min-w-0 overflow-hidden rounded-lg bg-slate-100 lg:aspect-[4/3]">
          <Image
            src={course.image}
            alt=""
            fill
            sizes="(min-width: 768px) 240px, 100vw"
            className="object-contain"
          />
        </div>

        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            In Progress
          </span>
          <h3 className="mt-6 text-2xl font-bold text-slate-950">{course.title}</h3>
          <p className="mt-3 text-base text-slate-600">{course.currentLessonTitle}</p>
          <div className="mt-8 flex items-center gap-7">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-600" style={{ width: `${course.progress}%` }} />
            </div>
            <span className="text-sm font-medium text-slate-700">{course.progress}%</span>
          </div>
          <Link
            href={`/student/learning/${course.id}/lessons/${course.currentLessonId}`}
            className="mt-8 inline-flex h-12 items-center gap-3 rounded-lg bg-emerald-600 px-7 text-base font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:bg-emerald-700"
          >
            <Play className="h-5 w-5 fill-current" />
            Continue Learning
          </Link>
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
        <Link href="/student/learning" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          View all
        </Link>
      </div>

      <div className={`grid gap-6 ${compact ? 'md:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
        {studentCourseProgress.map((course) => (
          <Link
            key={course.title}
            href={`/student/learning/${course.id}/lessons/${course.currentLessonId}`}
            className="group overflow-hidden rounded-lg border border-slate-100 bg-white shadow-[0_10px_22px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(15,23,42,0.1)]"
          >
            <div className="relative h-28 overflow-hidden bg-slate-100">
              <Image
                src={course.image}
                alt=""
                fill
                sizes="(min-width: 768px) 220px, 100vw"
                className="object-cover transition duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-4">
              <h3 className="truncate text-sm font-bold text-slate-950">{course.title}</h3>
              <p className="mt-2 truncate text-xs font-medium text-slate-500">{course.currentLessonTitle}</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-600" style={{ width: `${course.progress}%` }} />
                </div>
                <span className="text-xs font-semibold text-emerald-700">{course.progress}%</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </article>
  );
}

function LearningCoursesGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
      {studentCourseProgress.map((course) => (
        <article
          key={course.id}
          className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(15,23,42,0.1)]"
        >
          <div className="relative aspect-[16/7] overflow-hidden bg-slate-100">
            <Image
              src={course.image}
              alt=""
              fill
              sizes="(min-width: 1536px) 30vw, (min-width: 768px) 45vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                In progress
              </span>
              <span className="text-sm font-bold text-emerald-700">{course.progress}%</span>
            </div>

            <h2 className="mt-4 line-clamp-2 text-xl font-bold leading-7 text-slate-950">{course.title}</h2>
            <p className="mt-2 text-sm text-slate-500">Current lesson</p>
            <p className="mt-1 truncate font-semibold text-slate-700">{course.currentLessonTitle}</p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600"
                style={{ width: `${course.progress}%` }}
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <span className="text-sm font-medium capitalize text-slate-500">{course.duration}</span>
              <Link
                href={`/student/learning/${course.id}/lessons/${course.currentLessonId}`}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
function ConsistencyCard() {
  return (
    <article className="relative min-h-[260px] overflow-hidden rounded-xl border border-orange-50 bg-[#fff8ee] p-8 shadow-[0_14px_32px_rgba(15,23,42,0.05)]">
      <div className="relative z-10 flex h-full max-w-[260px] flex-col justify-center">
        <h2 className="text-lg font-bold text-slate-950">Stay consistent</h2>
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

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.07)] md:p-8">
      <h2 className="mb-6 text-xl font-bold text-slate-950">{title}</h2>
      {children}
    </article>
  );
}

function getToneClasses(tone: string) {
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
}
