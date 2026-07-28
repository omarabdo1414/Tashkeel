import { CalendarDays, CheckCircle2, Clock, FileText, UsersRound } from 'lucide-react';

import type { TeacherClass, TeacherScheduleSession } from '@/types/teacher';

export interface TeacherClassDetailProps {
  teacherClass: TeacherClass;
  sessions: readonly TeacherScheduleSession[];
}

const sessionTone = {
  SCHEDULED: 'bg-orange-50 text-orange-700',
  COMPLETED: 'bg-emerald-50 text-emerald-700',
  CANCELLED: 'bg-slate-100 text-slate-700',
} as const;

const submissionTone = {
  PENDING_REVIEW: 'bg-orange-50 text-orange-700',
  REVIEWED: 'bg-emerald-50 text-emerald-700',
  REVISION_REQUESTED: 'bg-slate-100 text-slate-700',
} as const;

export default function TeacherClassDetail({ teacherClass, sessions }: TeacherClassDetailProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Class workspace</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">{teacherClass.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{teacherClass.description}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">
            <p>{teacherClass.subject}</p>
            <p className="mt-1 text-orange-700">{teacherClass.level}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Progress summary">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="mt-3 text-sm font-bold uppercase tracking-wide text-slate-500">Progress</h2>
          <p className="mt-2 text-3xl font-black text-slate-950">{teacherClass.progressPercentage}%</p>
          <progress className="progress progress-success mt-3 h-2 w-full" value={teacherClass.progressPercentage} max="100" />
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <UsersRound className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="mt-3 text-sm font-bold uppercase tracking-wide text-slate-500">Learners</h2>
          <p className="mt-2 text-3xl font-black text-slate-950">{teacherClass.learners.length}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <FileText className="h-5 w-5 text-orange-600" aria-hidden="true" />
          <h2 className="mt-3 text-sm font-bold uppercase tracking-wide text-slate-500">Recent submissions</h2>
          <p className="mt-2 text-3xl font-black text-slate-950">{teacherClass.submissions.length}</p>
        </article>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-slate-950">Learners</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {teacherClass.learners.map((learner) => (
              <div key={learner.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-50 text-sm font-black text-emerald-700">{learner.initials}</span>
                  <div className="min-w-0">
                    <p className="truncate font-bold text-slate-950">{learner.displayName}</p>
                    <p className="truncate text-sm text-slate-500">{learner.email}</p>
                  </div>
                </div>
                <div className="w-full sm:w-40">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Progress</span>
                    <span>{learner.progressPercentage}%</span>
                  </div>
                  <progress className="progress progress-success mt-2 h-2 w-full" value={learner.progressPercentage} max="100" />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <h2 className="text-lg font-black text-slate-950">Schedule</h2>
          </div>
          <div className="mt-4 space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="rounded-xl border border-slate-100 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold text-slate-950">{new Date(session.startsAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${sessionTone[session.status]}`}>{session.status.replace('_', ' ')}</span>
                </div>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600"><Clock className="h-4 w-4" aria-hidden="true" />{session.durationMinutes} minutes with {session.learnerCount} learners</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-black text-slate-950">Recent submissions</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="table min-w-[680px]">
            <thead>
              <tr>
                <th>Submission</th>
                <th>Learner</th>
                <th>Status</th>
                <th>Score</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {teacherClass.submissions.map((submission) => {
                const learner = teacherClass.learners.find(({ id }) => id === submission.learnerId);
                return (
                  <tr key={submission.id}>
                    <td className="font-semibold text-slate-900">{submission.title}</td>
                    <td>{learner?.displayName ?? 'Learner'}</td>
                    <td><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${submissionTone[submission.status]}`}>{submission.status.replace('_', ' ')}</span></td>
                    <td>{submission.score ?? 'Pending'}</td>
                    <td>{new Date(submission.submittedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
