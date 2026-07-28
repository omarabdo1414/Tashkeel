import Link from 'next/link';
import { ArrowRight, BarChart3, BookOpen, CalendarDays, Star, TrendingUp } from 'lucide-react';

import type { TeacherClass, TeacherDashboardData } from '@/types/teacher';

export interface TeacherOverviewProps {
  data: TeacherDashboardData;
  classes: readonly TeacherClass[];
}

const trendTone = {
  UP: 'text-emerald-700 bg-emerald-50',
  DOWN: 'text-orange-700 bg-orange-50',
  STEADY: 'text-slate-700 bg-slate-100',
} as const;

export default function TeacherOverview({ data, classes }: TeacherOverviewProps) {
  const upcomingClasses = classes.slice(0, 3);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Instructor dashboard</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Teaching command center</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Monitor live classes, learner progress, review work, and quality signals from one focused instructor workspace.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Rating</p>
          <div className="mt-1 flex items-center gap-2 text-2xl font-black text-slate-950">
            <Star className="h-5 w-5 fill-orange-400 text-orange-400" aria-hidden="true" />
            {data.rating.toFixed(1)}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Teaching overview metrics">
        {data.metrics.map((metric) => (
          <article key={metric.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{metric.label}</p>
            <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">{metric.value}</p>
            <span className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${trendTone[metric.trend]}`}>
              {metric.change}
            </span>
          </article>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-950">Upcoming classes</h2>
              <p className="mt-1 text-sm text-slate-600">The next sessions that need preparation.</p>
            </div>
            <Link href="/teacher/classes" className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-800">
              View all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-5 space-y-3">
            {upcomingClasses.map((teacherClass) => (
              <Link
                key={teacherClass.id}
                href={`/teacher/classes/${teacherClass.id}`}
                className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-emerald-200 hover:bg-emerald-50/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-bold text-slate-950">{teacherClass.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{teacherClass.subject} - {teacherClass.level}</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-orange-700">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  {new Date(teacherClass.nextSessionAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </Link>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-slate-950">Teaching overview</h2>
          <div className="mt-5 space-y-5">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Completion progress</span>
                <span>{data.completionRate}%</span>
              </div>
              <progress className="progress progress-success mt-2 h-2 w-full" value={data.completionRate} max="100" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <p className="mt-3 text-2xl font-black text-slate-950">{classes.length}</p>
                <p className="text-xs font-semibold text-slate-500">Active classes</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <TrendingUp className="h-5 w-5 text-orange-600" aria-hidden="true" />
                <p className="mt-3 text-2xl font-black text-slate-950">{data.recentActivity.length}</p>
                <p className="text-xs font-semibold text-slate-500">Recent updates</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-lg font-black text-slate-950">Recent activity</h2>
        </div>
        <div className="mt-4 divide-y divide-slate-100">
          {data.recentActivity.map((activity) => (
            <article key={activity.id} className="py-4 first:pt-0 last:pb-0">
              <p className="font-bold text-slate-950">{activity.title}</p>
              <p className="mt-1 text-sm text-slate-600">{activity.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
