import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import TrackCover from '@/components/shared/TrackCover';
import { getPublicTracks } from '@/lib/catalog/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TrackDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, key, values);
  const localize = (path: string) => `/${locale}${path}`;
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
        <main className="min-h-screen px-4 pb-20 pt-28"><OperationalState kind="error" title={t('trackDetail.unavailableTitle')} message={t('trackDetail.unavailableMessage')} /></main>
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
          <Link href={localize('/tracks')} className="text-sm font-semibold text-emerald-700 hover:underline">← {t('trackDetail.allTracks')}</Link>
          <TrackCover coverUrl={track.coverImageUrl} slug={track.slug} title={track.title} className="mt-6 w-full rounded-xl" />
          <header className="mt-6 border-b border-slate-200 pb-7">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 capitalize">{t(track.status === 'published' ? 'common.statusPublished' : track.status === 'coming_soon' ? 'common.statusComingSoon' : track.status === 'draft' ? 'common.statusDraft' : 'common.statusArchived')}</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{track.title}</h1>
            {track.description ? <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">{track.description}</p> : null}
            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700">
              <div><dt className="sr-only">{t('trackDetail.coursesInTrack')}</dt><dd>{t(track.courses.length === 1 ? 'trackDetail.courseCountSingular' : 'trackDetail.courseCountPlural', { count: track.courses.length })}</dd></div>
              {track.lessonCount !== null ? <div><dt className="sr-only">{t('common.sessions')}</dt><dd>{t('trackDetail.sessionsCount', { count: track.lessonCount })}</dd></div> : null}
              {track.estimatedWeeks !== null ? <div><dt className="sr-only">{t('courseDetail.duration')}</dt><dd>{track.estimatedWeeks} {track.estimatedWeeks === 1 ? t('common.week') : t('common.weeks')}</dd></div> : null}
              {track.priceEgp !== null ? <div><dt className="sr-only">{t('trackDetail.bundlePrice')}</dt><dd>{track.priceEgp.toLocaleString('en-EG')} {t('common.egp')}</dd></div> : null}
            </dl>
          </header>
          <section className="mt-8" aria-labelledby="track-courses">
            <h2 id="track-courses" className="text-xl font-bold">{t('trackDetail.coursesInTrack')}</h2>
            {track.courses.length === 0 ? (
              <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-600">{t('trackDetail.coursesWillAppear')}</p>
            ) : (
              <ol className="mt-4 space-y-3">
                {track.courses.map((course, index) => (
                  <li key={course.id} className="grid gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:items-center">
                    <span className="font-mono text-sm text-emerald-700">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="mt-1 text-sm capitalize text-slate-600">{t(course.status === 'published' ? 'common.statusPublished' : course.status === 'coming_soon' ? 'common.statusComingSoon' : course.status === 'draft' ? 'common.statusDraft' : 'common.statusArchived')}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                      {course.lessonCount !== null ? <span>{t('trackDetail.sessionsCount', { count: course.lessonCount })}</span> : null}
                      {course.estimatedWeeks !== null ? <span>{course.estimatedWeeks} {course.estimatedWeeks === 1 ? t('common.week') : t('common.weeks')}</span> : null}
                      {course.priceEgp !== null ? <span>{course.priceEgp.toLocaleString('en-EG')} {t('common.egp')}</span> : null}
                      <Link href={localize(`/courses/${course.slug}`)} className="font-semibold text-emerald-700 hover:underline">{t('trackDetail.courseDetails')}</Link>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
          {track.status === 'coming_soon' || track.priceEgp === null ? (
            <p className="mt-8 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-900">
              {t('trackDetail.enrollmentUnavailable')}
            </p>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
