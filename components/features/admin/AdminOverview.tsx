import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  Atom,
  BookOpen,
  Braces,
  CircleDollarSign,
  Code2,
  DollarSign,
  EllipsisVertical,
  FileCode2,
  GraduationCap,
  Star,
  UserRound,
  UserRoundPlus,
  UsersRound,
} from 'lucide-react';
import { adminDashboardMock } from '@/lib/admin/dashboard-mock';
import type {
  AdminDashboardActivity,
  AdminDashboardCourse,
  AdminDashboardMetric,
} from '@/types/admin-dashboard';
import AdminActivityCharts from './AdminActivityCharts';
import AdminPageHeading from './AdminPageHeading';
import AdminPreviewBadge from './AdminPreviewBadge';

const metricIcons: Record<AdminDashboardMetric['icon'], LucideIcon> = {
  courses: BookOpen,
  users: UsersRound,
  teachers: GraduationCap,
  revenue: CircleDollarSign,
};

const metricTones: Record<AdminDashboardMetric['tone'], { disc: string; icon: string }> = {
  orange: { disc: 'bg-orange-50', icon: 'text-orange-600' },
  green: { disc: 'bg-green-50', icon: 'text-green-600' },
  amber: { disc: 'bg-amber-50', icon: 'text-amber-500' },
  purple: { disc: 'bg-violet-50', icon: 'text-violet-600' },
};

const courseArtwork: Record<AdminDashboardCourse['artwork'], { classes: string; icon: LucideIcon; label: string }> = {
  javascript: { classes: 'bg-yellow-300 text-yellow-950', icon: Braces, label: 'JS' },
  react: { classes: 'bg-sky-100 text-sky-500', icon: Atom, label: 'React' },
  cpp: { classes: 'bg-indigo-200 text-indigo-950', icon: Code2, label: 'C++' },
  python: { classes: 'bg-amber-50 text-blue-600', icon: FileCode2, label: 'Python' },
};

const activityIcons: Record<AdminDashboardActivity['icon'], LucideIcon> = {
  course: BookOpen,
  user: UserRoundPlus,
  teacher: UserRound,
  payment: DollarSign,
};

const activityTones: Record<AdminDashboardActivity['tone'], string> = {
  green: 'bg-green-50 text-green-600',
  orange: 'bg-orange-50 text-orange-600',
  purple: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-500',
};

function MetricCard({ metric }: { metric: AdminDashboardMetric }) {
  const Icon = metricIcons[metric.icon];
  const tone = metricTones[metric.tone];

  return (
    <article className={'card card-border bg-base-100 shadow-sm'}>
      <div className={'card-body flex-row items-center gap-5 p-5'}>
        <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-full ${tone.disc}`} aria-hidden={'true'}>
          <Icon className={`h-8 w-8 ${tone.icon}`} strokeWidth={1.8} />
        </span>
        <div className={'min-w-0'}>
          <p className={'text-sm text-base-content/65'}>{metric.label}</p>
          <p className={'mt-1 text-2xl font-extrabold tracking-tight'}>{metric.value}</p>
          <p className={'mt-1 text-xs font-semibold text-success'}>{metric.change}</p>
        </div>
      </div>
    </article>
  );
}

function RecentCourses() {
  const courses = adminDashboardMock.courses;

  return (
    <article className={'card card-border bg-base-100 shadow-sm'}>
      <div className={'card-body gap-4 p-5'}>
        <div className={'flex items-center justify-between gap-4'}>
          <h2 className={'card-title text-base font-bold'}>Recent Courses</h2>
          <Link href={'/admin/courses'} className={'link text-xs font-semibold text-accent no-underline hover:underline'}>View all</Link>
        </div>
        {courses.length === 0 ? (
          <p className={'grid min-h-64 place-items-center text-sm text-base-content/60'}>No recent courses</p>
        ) : (
          <ul className={'list divide-y divide-base-300'}>
            {courses.map((course) => {
              const artwork = courseArtwork[course.artwork];
              const ArtworkIcon = artwork.icon;

              return (
                <li key={course.id} className={'list-row grid grid-cols-[3.25rem_minmax(0,1fr)_auto_auto] items-center gap-3 px-0 py-3'}>
                  <span className={`grid h-11 w-13 place-items-center rounded-lg ${artwork.classes}`} aria-label={`${artwork.label} course artwork`}>
                    <ArtworkIcon className={'h-6 w-6'} aria-hidden={'true'} />
                  </span>
                  <div className={'min-w-0'}>
                    <p className={'truncate text-sm font-semibold'}>{course.title}</p>
                    <p className={'mt-1 truncate text-xs text-base-content/55'}>Created by {course.creator}</p>
                  </div>
                  <span className={`badge badge-sm badge-soft ${course.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>{course.status}</span>
                  <button type={'button'} disabled className={'btn btn-ghost btn-xs btn-square'} aria-label={`More options for ${course.title}`} title={'Course actions are unavailable in preview mode'}>
                    <EllipsisVertical className={'h-4 w-4'} aria-hidden={'true'} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <div className={'card-actions mt-auto'}>
          <Link href={'/admin/courses'} className={'btn btn-outline btn-sm btn-block border-base-300 font-medium'}>View all courses</Link>
        </div>
      </div>
    </article>
  );
}

function TopTeachers() {
  const teachers = adminDashboardMock.teachers;

  return (
    <article className={'card card-border bg-base-100 shadow-sm'}>
      <div className={'card-body gap-4 p-5'}>
        <div className={'flex items-center justify-between gap-4'}>
          <h2 className={'card-title text-base font-bold'}>Top Teachers</h2>
          <Link href={'/admin/teachers'} className={'link text-xs font-semibold text-accent no-underline hover:underline'}>View all</Link>
        </div>
        {teachers.length === 0 ? (
          <p className={'grid min-h-64 place-items-center text-sm text-base-content/60'}>No teachers to show</p>
        ) : (
          <ol className={'list divide-y divide-base-300'}>
            {teachers.map((teacher, index) => (
              <li key={teacher.id} className={'list-row grid grid-cols-[1.25rem_auto_minmax(0,1fr)_auto] items-center gap-3 px-0 py-3'}>
                <span className={'text-sm font-bold'}>{index + 1}</span>
                <div className={'avatar avatar-placeholder'}>
                  <div className={'grid h-10 w-10 place-items-center rounded-full bg-orange-50 text-xs font-bold text-orange-800'}>{teacher.initials}</div>
                </div>
                <div className={'min-w-0'}>
                  <p className={'truncate text-sm font-semibold'}>{teacher.name}</p>
                  <p className={'mt-1 text-xs text-base-content/55'}>{teacher.courseCount} Courses</p>
                </div>
                <span className={'inline-flex items-center gap-2 text-sm font-semibold'}>
                  {teacher.rating.toFixed(1)}
                  <Star className={'h-4 w-4 fill-orange-500 text-orange-500'} aria-label={'star rating'} />
                </span>
              </li>
            ))}
          </ol>
        )}
        <div className={'card-actions mt-auto'}>
          <Link href={'/admin/teachers'} className={'btn btn-outline btn-sm btn-block border-base-300 font-medium'}>View all teachers</Link>
        </div>
      </div>
    </article>
  );
}

function RecentActivities() {
  const activities = adminDashboardMock.activities;

  return (
    <article className={'card card-border bg-base-100 shadow-sm'}>
      <div className={'card-body gap-4 p-5'}>
        <h2 className={'card-title text-base font-bold'}>Recent Activities</h2>
        {activities.length === 0 ? (
          <p className={'grid min-h-64 place-items-center text-sm text-base-content/60'}>No recent activities</p>
        ) : (
          <ul className={'list divide-y divide-base-300'}>
            {activities.map((activity) => {
              const Icon = activityIcons[activity.icon];

              return (
                <li key={activity.id} className={'list-row grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-3 px-0 py-3'}>
                  <span className={`grid h-10 w-10 place-items-center rounded-lg ${activityTones[activity.tone]}`} aria-hidden={'true'}>
                    <Icon className={'h-5 w-5'} />
                  </span>
                  <div className={'min-w-0'}>
                    <p className={'text-sm leading-5 text-base-content/75'}>{activity.description}</p>
                    <p className={'mt-1 text-xs text-base-content/50'}>{activity.occurred}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className={'card-actions mt-auto'}>
          <button type={'button'} disabled className={'btn btn-outline btn-sm btn-block border-base-300 font-medium'} aria-label={'View all activities'} title={'Activity history is unavailable in preview mode'}>
            View all activities
          </button>
        </div>
      </div>
    </article>
  );
}

export default function AdminOverview() {
  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Platform command center'}
        title={'Welcome back, Admin'}
        description={'Track learning operations, people, and platform performance.'}
        actions={<AdminPreviewBadge />}
      />
      <section className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Platform metrics'}>
        {adminDashboardMock.metrics.map((metric) => <MetricCard key={metric.id} metric={metric} />)}
      </section>
      <AdminActivityCharts trends={adminDashboardMock.trends} roles={adminDashboardMock.roles} />
      <section className={'grid grid-cols-1 gap-5 xl:grid-cols-[1.05fr_1fr_1.1fr]'} aria-label={'Latest platform summaries'}>
        <RecentCourses />
        <TopTeachers />
        <RecentActivities />
      </section>
    </div>
  );
}
