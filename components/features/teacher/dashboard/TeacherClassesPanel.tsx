import Link from 'next/link';
import { ArrowRight, CalendarDays, UsersRound } from 'lucide-react';

import type { TeacherClass } from '@/types/teacher';

export interface TeacherClassesPanelProps {
  classes: readonly TeacherClass[];
}

export default function TeacherClassesPanel({ classes }: TeacherClassesPanelProps) {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">My Classes</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Active teaching rooms</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Track learner progress, upcoming sessions, and submissions that need instructor review.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3" aria-label="Class cards">
        {classes.map((teacherClass) => (
          <article key={teacherClass.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-orange-600">{teacherClass.level}</p>
                <h2 className="mt-2 text-lg font-black leading-6 text-slate-950">{teacherClass.title}</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">{teacherClass.subject}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{teacherClass.description}</p>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                <span>Progress</span>
                <span>{teacherClass.progressPercentage}%</span>
              </div>
              <progress className="progress progress-success h-2 w-full" value={teacherClass.progressPercentage} max="100" />
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="inline-flex items-center gap-2"><UsersRound className="h-4 w-4" aria-hidden="true" />{teacherClass.learners.length} learners</span>
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />{new Date(teacherClass.nextSessionAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            </div>
            <Link href={`/teacher/classes/${teacherClass.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800">
              Open class
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-black text-slate-950">Class roster overview</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="table min-w-[720px]">
            <thead>
              <tr>
                <th>Class</th>
                <th>Level</th>
                <th>Learners</th>
                <th>Progress</th>
                <th>Next session</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {classes.map((teacherClass) => (
                <tr key={teacherClass.id}>
                  <td className="font-semibold text-slate-900">{teacherClass.title}</td>
                  <td>{teacherClass.level}</td>
                  <td>{teacherClass.learners.length}</td>
                  <td>{teacherClass.progressPercentage}%</td>
                  <td>{new Date(teacherClass.nextSessionAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric' })}</td>
                  <td>
                    <Link href={`/teacher/classes/${teacherClass.id}`} className="font-bold text-emerald-700 hover:text-emerald-800">Details</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
