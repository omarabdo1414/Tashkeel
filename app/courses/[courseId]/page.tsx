import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import { getPublicCourseDetails } from '@/lib/catalog/service';

export default async function PublicCourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId: slug } = await params;
  let course;
  try {
    course = await getPublicCourseDetails(slug);
  } catch {
    course = undefined;
  }
  if (course === undefined) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen px-4 pb-20 pt-28"><OperationalState kind="error" title="Course details unavailable" message="Could not load this course from Supabase." /></main>
        <Footer />
      </>
    );
  }
  if (!course) notFound();
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] px-4 pb-20 pt-28 text-slate-950">
        <article className="mx-auto max-w-4xl">
          <Link href="/courses" className="text-sm font-semibold text-emerald-700 hover:underline">← All courses</Link>
          <header className="mt-6 border-b border-slate-200 pb-7">
            {course.category ? <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">{course.category}</p> : null}
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{course.title}</h1>
            {course.description ? <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{course.description}</p> : null}
            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700">
              <div><dt className="sr-only">Status</dt><dd className="capitalize">{course.status.replace('_', ' ')}</dd></div>
              {course.lessons ? <div><dt className="sr-only">Sessions</dt><dd>{course.lessons.length} sessions</dd></div> : null}
              {course.estimatedWeeks !== null ? <div><dt className="sr-only">Duration</dt><dd>{course.estimatedWeeks} weeks</dd></div> : null}
              {course.priceEgp !== null ? <div><dt className="sr-only">Price</dt><dd>{course.priceEgp.toLocaleString('en-EG')} EGP</dd></div> : null}
            </dl>
          </header>
          <section className="mt-8" aria-labelledby="course-sessions">
            <h2 id="course-sessions" className="text-xl font-bold">Sessions</h2>
            {course.lessons === null ? (
              <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-600">
                Session details are temporarily unavailable.
              </p>
            ) : course.lessons.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-600">No sessions have been added yet.</p>
            ) : (
              <ol className="mt-4 divide-y rounded-lg border border-slate-200 bg-white">
                {course.lessons.map((lesson, index) => (
                  <li key={lesson.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <span><span className="mr-3 font-mono text-sm text-slate-500">{index + 1}.</span>{lesson.title}</span>
                    {lesson.isPreview ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Free preview</span> : null}
                  </li>
                ))}
              </ol>
            )}
          </section>
          {course.tracks.length > 0 ? (
            <section className="mt-8" aria-labelledby="course-tracks">
              <h2 id="course-tracks" className="text-xl font-bold">Included in tracks</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {course.tracks.map((track) => <li key={track.id}><Link href={`/tracks/${track.slug}`} className="text-sm font-semibold text-emerald-700 hover:underline">{track.title}</Link></li>)}
              </ul>
            </section>
          ) : null}
          {course.status === 'coming_soon' ? (
            <p className="mt-8 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-900">Enrollment is not open yet. This course is coming soon.</p>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
