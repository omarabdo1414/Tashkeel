import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import TrackCover from '@/components/shared/TrackCover';
import { getPublicTracks } from '@/lib/catalog/service';

export default async function TrackDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let tracks;
  try {
    tracks = await getPublicTracks();
  } catch {
    tracks = null;
  }
  if (!tracks) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen px-4 pb-20 pt-28"><OperationalState kind="error" title="Track details unavailable" message="Could not load track data from Supabase." /></main>
        <Footer />
      </>
    );
  }
  const track = tracks.find((item) => item.slug === slug);
  if (!track) notFound();
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fffdf9] px-4 pb-20 pt-28 text-slate-950">
        <article className="mx-auto max-w-4xl">
          <Link href="/tracks" className="text-sm font-semibold text-emerald-700 hover:underline">← All tracks</Link>
          <TrackCover coverUrl={track.coverImageUrl} slug={track.slug} title={track.title} className="mt-6 w-full rounded-xl" />
          <header className="mt-6 border-b border-slate-200 pb-7">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 capitalize">{track.status.replace('_', ' ')}</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{track.title}</h1>
            {track.description ? <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">{track.description}</p> : null}
            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700">
              <div><dt className="sr-only">Courses</dt><dd>{track.courses.length} {track.courses.length === 1 ? 'course' : 'courses'}</dd></div>
              {track.lessonCount !== null ? <div><dt className="sr-only">Sessions</dt><dd>{track.lessonCount} sessions</dd></div> : null}
              {track.estimatedWeeks !== null ? <div><dt className="sr-only">Duration</dt><dd>{track.estimatedWeeks} weeks</dd></div> : null}
              {track.priceEgp !== null ? <div><dt className="sr-only">Bundle price</dt><dd>{track.priceEgp.toLocaleString('en-EG')} EGP</dd></div> : null}
            </dl>
          </header>
          <section className="mt-8" aria-labelledby="track-courses">
            <h2 id="track-courses" className="text-xl font-bold">Courses in this track</h2>
            {track.courses.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-600">Courses will appear here when they are added to the track.</p>
            ) : (
              <ol className="mt-4 space-y-3">
                {track.courses.map((course, index) => (
                  <li key={course.id} className="grid gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:items-center">
                    <span className="font-mono text-sm text-emerald-700">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="mt-1 text-sm capitalize text-slate-600">{course.status.replace('_', ' ')}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                      {course.lessonCount !== null ? <span>{course.lessonCount} sessions</span> : null}
                      {course.estimatedWeeks !== null ? <span>{course.estimatedWeeks} weeks</span> : null}
                      {course.priceEgp !== null ? <span>{course.priceEgp.toLocaleString('en-EG')} EGP</span> : null}
                      <Link href={`/courses/${course.slug}`} className="font-semibold text-emerald-700 hover:underline">Course details</Link>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
          {track.status === 'coming_soon' || track.priceEgp === null ? (
            <p className="mt-8 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-900">
              This track is not available for enrollment yet.
            </p>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
