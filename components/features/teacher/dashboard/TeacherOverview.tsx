import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

import { courseCatalog } from '@/lib/courseCatalog';
import type {
  TeacherClass,
  TeacherCommunityItem,
  TeacherDashboardData,
  TeacherIdentity,
  TeacherScheduleSession,
} from '@/types/teacher';

export interface TeacherOverviewProps {
  identity: TeacherIdentity;
  data: TeacherDashboardData;
  classes: readonly TeacherClass[];
  schedule: readonly TeacherScheduleSession[];
  community: readonly TeacherCommunityItem[];
}

const messageAuthorImages = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=144&q=85',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=144&q=85',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=144&q=85',
] as const;

const scheduleBadgeTone: Record<TeacherScheduleSession['status'], string> = {
  SCHEDULED: 'badge-success badge-soft',
  COMPLETED: 'badge-info badge-soft',
  CANCELLED: 'badge-warning badge-soft',
};

const communityDotTone: Record<TeacherCommunityItem['type'], string> = {
  ANNOUNCEMENT: 'bg-emerald-500',
  DISCUSSION: 'bg-orange-500',
  GROUP: 'bg-violet-500',
};

export default function TeacherOverview({ identity, classes, schedule, community }: TeacherOverviewProps) {
  const firstName = getFirstName(identity.displayName);
  const dashboardClasses = classes.slice(0, 5);
  const upcomingSchedule = schedule.slice(0, 3);
  const recentMessages = community.slice(0, 3);

  return (
    <div className="space-y-6">
      <section>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Good morning, {firstName}! <span aria-hidden="true">👋</span></h1>
          <p className="mt-2 text-base text-slate-600">Here&apos;s what&apos;s happening with your classes today.</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.58fr)_minmax(360px,1fr)]">
        <article className="card card-border border-slate-200 bg-white shadow-sm">
          <div className="card-body gap-0 p-5 sm:p-7">
            <PanelHeader title="My Classes" href="/teacher/classes" action="View all classes" />
            <div className="mt-6 divide-y divide-slate-100">
              {dashboardClasses.map((teacherClass) => (
                <ClassDashboardRow key={teacherClass.id} teacherClass={teacherClass} image={getCourseImage(teacherClass.title)} />
              ))}
            </div>
            <div className="pt-5">
              <Link href="/teacher/classes" className="btn btn-outline btn-block rounded-lg border-slate-200 text-slate-950 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white">
                View all classes
              </Link>
            </div>
          </div>
        </article>

        <div className="space-y-6">
          <article className="card card-border border-slate-200 bg-white shadow-sm">
            <div className="card-body gap-0 p-5 sm:p-7">
              <PanelHeader title="Today's Schedule" href="/teacher/schedule" action="View full schedule" />
              <div className="mt-6 divide-y divide-slate-100">
                {upcomingSchedule.map((session) => (
                  <ScheduleRow key={session.id} session={session} />
                ))}
              </div>
            </div>
          </article>

          <article className="card card-border border-slate-200 bg-white shadow-sm">
            <div className="card-body gap-0 p-5 sm:p-7">
              <PanelHeader title="Recent Messages" href="/teacher/community" action="View all messages" />
              <div className="mt-6 divide-y divide-slate-100">
                {recentMessages.map((item, index) => (
                  <MessageRow key={item.id} item={item} image={messageAuthorImages[index % messageAuthorImages.length]} />
                ))}
              </div>
              <div className="pt-5">
                <Link href="/teacher/community" className="btn btn-outline btn-block rounded-lg border-slate-200 text-slate-950 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white">
                  View all messages
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function PanelHeader({ title, href, action }: { title: string; href: string; action: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-xl font-bold text-slate-950">{title}</h2>
      <Link href={href} className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:text-orange-700">
        {action}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function ClassDashboardRow({ teacherClass, image }: { teacherClass: TeacherClass; image: string }) {
  return (
    <div className="grid gap-4 py-4 first:pt-0 sm:grid-cols-[180px_minmax(0,1fr)_200px_96px] sm:items-center">
      <Link
        href={`/teacher/classes/${teacherClass.id}`}
        aria-label={`Open ${teacherClass.title}`}
        className="relative h-[76px] overflow-hidden rounded-lg bg-cover bg-center shadow-sm transition hover:brightness-95"
        style={{ backgroundImage: 'url(' + image + ')' }}
      >
        <span className="absolute inset-0 bg-gradient-to-r from-slate-950/15 to-transparent" />
      </Link>
      <div className="min-w-0">
        <Link href={`/teacher/classes/${teacherClass.id}`} className="block truncate text-base font-semibold text-slate-950 transition hover:text-emerald-700">
          {teacherClass.title}
        </Link>
        <p className="mt-2 text-sm font-medium text-slate-600">{teacherClass.learners.length} Students</p>
      </div>
      <div className="flex items-center gap-4">
        <progress className="progress progress-success h-2 min-w-24 flex-1" value={teacherClass.progressPercentage} max="100" />
        <span className="w-11 text-right text-sm font-bold text-slate-700">{teacherClass.progressPercentage}%</span>
      </div>
      <Link href={`/teacher/classes/${teacherClass.id}`} className="btn btn-success btn-soft rounded-lg text-sm font-bold">
        Manage
      </Link>
    </div>
  );
}

function ScheduleRow({ session }: { session: TeacherScheduleSession }) {
  const startsAt = new Date(session.startsAt);
  const [time, period] = startsAt
    .toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    .split(' ');

  return (
    <div className="grid gap-4 py-4 first:pt-0 sm:grid-cols-[72px_minmax(0,1fr)_auto] sm:items-center">
      <div className="rounded-lg bg-orange-50 px-3 py-2 text-center font-black text-orange-600">
        <p className="text-sm">{time}</p>
        <p className="mt-1 text-xs text-slate-950">{period}</p>
      </div>
      <div className="min-w-0">
        <p className="truncate text-base font-black text-slate-950">{session.classTitle}</p>
        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-600">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {session.durationMinutes} min with {session.learnerCount} students
        </p>
      </div>
      <span className={`badge ${scheduleBadgeTone[session.status]} whitespace-nowrap px-3 py-2 font-bold`}>{formatStatus(session.status)}</span>
    </div>
  );
}

function MessageRow({ item, image }: { item: TeacherCommunityItem; image: string }) {
  return (
    <Link href="/teacher/community" className="grid gap-3 py-4 first:pt-0 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-center">
      <span
        className="h-11 w-11 rounded-full bg-cover bg-center"
        style={{ backgroundImage: 'url(' + image + ')' }}
        role="img"
        aria-label={`${item.authorName} profile photo`}
      />
      <span className="min-w-0">
        <span className="block truncate text-sm font-black text-slate-950">{item.authorName}</span>
        <span className="mt-1 block truncate text-sm text-slate-600">{item.body}</span>
      </span>
      <span className="flex items-center gap-3 text-xs font-bold text-slate-500">
        {item.responseCount} replies
        <span className={`h-2.5 w-2.5 rounded-full ${communityDotTone[item.type]}`} />
      </span>
    </Link>
  );
}

function getFirstName(displayName: string) {
  return displayName.replace(/^Dr\.\s+/i, '').split(' ')[0] ?? displayName;
}

function getCourseImage(title: string) {
  return courseCatalog.find((course) => course.title === title)?.image ?? '/assets/courses/web-development-bootcamp.png';
}

function formatStatus(status: TeacherScheduleSession['status']) {
  return status
    .toLowerCase()
    .split('_')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}
