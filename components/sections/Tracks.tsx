import Link from 'next/link';
import { ArrowRight, Clock3, Layers3, ListVideo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TrackCover from '@/components/shared/TrackCover';
import type { PublicTrack } from '@/lib/catalog/service';

export default function Tracks({ tracks }: { tracks: PublicTrack[] | null }) {
  return (
    <section className="bg-[#fbfbf9] py-20" aria-labelledby="tracks-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Structured learning</p>
            <h2 id="tracks-heading" className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">Tracks</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Follow an ordered set of courses around a learning goal.</p>
          </div>
          <Button asChild variant="outline" className="cursor-pointer">
            <Link href="/tracks">View all tracks <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
        {tracks === null ? (
          <p className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            Tracks are temporarily unavailable.
          </p>
        ) : tracks.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            Tracks will appear here when they are available in the catalog.
          </p>
        ) : (
          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {tracks.slice(0, 6).map((track) => (
              <article key={track.id} className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <TrackCover coverUrl={track.coverImageUrl} slug={track.slug} title={track.title} className="h-48 w-full aspect-auto" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <Layers3 className="h-6 w-6 text-emerald-700" aria-hidden="true" />
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">{track.status.replace('_', ' ')}</span>
                  </div>
                  <h3 className="mt-4 min-h-14 text-lg font-bold leading-7 text-slate-950">{track.title}</h3>
                  <div className="mt-2 min-h-10">
                    {track.description ? <p className="line-clamp-2 text-sm leading-5 text-slate-600" dir="auto">{track.description}</p> : null}
                  </div>
                  <ol className="mt-4 space-y-2 border-l border-emerald-200 pl-4 text-sm text-slate-700">
                    {track.courses.map((course) => <li key={course.id}>{course.title}</li>)}
                    {track.courses.length === 0 ? <li className="text-slate-500">Courses will be added soon.</li> : null}
                  </ol>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
                    <span>{track.courses.length} {track.courses.length === 1 ? 'course' : 'courses'}</span>
                    {track.lessonCount !== null && track.lessonCount > 0 ? (
                      <span className="inline-flex items-center gap-1.5">
                        <ListVideo className="h-4 w-4" aria-hidden="true" />
                        {track.lessonCount} {track.lessonCount === 1 ? 'lesson' : 'lessons'}
                      </span>
                    ) : null}
                    {track.estimatedWeeks !== null ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-4 w-4" aria-hidden="true" />
                        {track.estimatedWeeks} {track.estimatedWeeks === 1 ? 'week' : 'weeks'}
                      </span>
                    ) : null}
                    {track.priceEgp !== null ? <span>{track.priceEgp.toLocaleString('en-EG')} EGP</span> : null}
                  </div>
                  <Link href={`/tracks/${track.slug}`} className="mt-auto inline-flex items-center pt-5 text-sm font-semibold text-emerald-700 hover:underline">
                    Track details <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
