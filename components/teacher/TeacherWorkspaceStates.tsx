'use client';

import { AlertTriangle, RefreshCw, Sparkles } from 'lucide-react';

export function TeacherWorkspaceSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading instructor workspace" aria-busy="true">
      <div className="space-y-3">
        <div className="skeleton h-4 w-28 rounded-full" />
        <div className="skeleton h-9 w-64 max-w-full rounded-xl" />
        <div className="skeleton h-4 w-96 max-w-full rounded-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="skeleton h-4 w-24 rounded-full" />
            <div className="skeleton mt-4 h-9 w-20 rounded-lg" />
            <div className="skeleton mt-4 h-3 w-32 rounded-full" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="skeleton h-5 w-40 rounded-full" />
          <div className="skeleton mt-6 h-52 w-full rounded-2xl" />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="skeleton h-5 w-32 rounded-full" />
          <div className="space-y-4 pt-6">
            {[0, 1, 2].map((item) => <div key={item} className="skeleton h-12 w-full rounded-xl" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeacherEmptyState({
  title = 'Nothing here yet',
  description = 'When new teaching activity arrives, it will appear in this workspace.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Sparkles className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-lg font-bold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>
    </section>
  );
}

export function TeacherErrorState({ reset }: { reset: () => void }) {
  return (
    <section className="rounded-2xl border border-orange-200 bg-white px-6 py-16 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-700">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-lg font-bold text-slate-900">This page could not load</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">Please retry. Your instructor navigation remains available.</p>
      <button type="button" onClick={reset} className="btn btn-sm mt-6 border-emerald-700 bg-emerald-700 text-white hover:border-emerald-800 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    </section>
  );
}
