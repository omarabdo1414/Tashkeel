import Link from 'next/link';

interface RoutePlaceholderProps {
  area: 'Admin' | 'Student' | 'Teacher' | 'Public';
  title: string;
  route: string;
  componentName: string;
  description: string;
  backHref?: string;
}

export default function RoutePlaceholder({
  area,
  title,
  route,
  componentName,
  description,
  backHref = '/',
}: RoutePlaceholderProps) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[70vh] max-w-4xl items-center">
        <div className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            {area} route
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-normal sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{description}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm font-semibold text-slate-500">Route</dt>
              <dd className="mt-1 font-mono text-sm text-slate-900">{route}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <dt className="text-sm font-semibold text-slate-500">Component</dt>
              <dd className="mt-1 font-mono text-sm text-slate-900">{componentName}</dd>
            </div>
          </dl>

          <Link
            href={backHref}
            className="mt-8 inline-flex h-11 items-center rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Back
          </Link>
        </div>
      </section>
    </main>
  );
}
