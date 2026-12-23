import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ListVideo, Lock, Play } from 'lucide-react';
import LockedLessonPlayer from '@/components/student/LockedLessonPlayer';
import RecordedVideo from '@/components/student/RecordedVideo';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { getStudentLearning, getStudentRecording } from '@/lib/learning/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentCoursePlayer({ courseId, lessonId }: { courseId: string; lessonId?: string }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, 'learningPilot.' + key);
  const learningHref = localizedHref(locale, '/student/learning');
  const courseHref = learningHref + '/' + courseId;
  const lessonHref = (id: string) => courseHref + '/lessons/' + id;

  const result = await getStudentLearning(courseId).then((course) => ({ course })).catch(() => null);
  if (!result) return <OperationalState kind="error" iconSize={24} title={t('courseUnavailable')} message={t('loadError')} />;
  const { course } = result;
  if (!course) {
    const profile = await getSupabaseProfile();
    return (
      <main className="mx-auto max-w-4xl space-y-5 p-6">
        <Link className="text-sm font-medium text-primary-strong underline" href={learningHref}>{t('backToLearning')}</Link>
        <OperationalState kind="forbidden" iconSize={24} title={t('courseUnavailable')} description={t(profile && profile.role !== 'student' ? 'studentAccountRequired' : 'courseUnavailableDescription')} />
      </main>
    );
  }

  const { lessons } = course;
  const selected = lessonId
    ? lessons.find(({ id }) => id === lessonId)
    : lessons.find((item) => item.unlocked && !item.complete) ?? lessons.find((item) => item.unlocked && item.hasRecording) ?? lessons[0];
  const currentIndex = selected ? lessons.indexOf(selected) : -1;
  const completed = lessons.filter((item) => item.complete).length;
  const percentage = lessons.length ? Math.round(completed * 100 / lessons.length) : 0;
  const next = selected?.complete ? lessons.slice(currentIndex + 1).find((item) => !item.complete && item.unlocked && item.hasRecording) : undefined;
  const recordingResult = selected?.unlocked && selected.hasRecording
    ? await getStudentRecording(courseId, selected.id).then((recording) => ({ recording })).catch(() => null)
    : { recording: null };
  const recording = recordingResult?.recording;
  const endpoint = selected ? localizedHref(locale, '/api/recordings/' + selected.id) : '';
  const supabase = await getSupabaseServerClient();
  const [courseDetails, lessonDetails, lessonTiming] = await Promise.all([
    supabase?.from('courses').select('description').eq('id', courseId).maybeSingle(),
    selected?.unlocked ? supabase?.from('lessons').select('description').eq('id', selected.id).eq('course_id', courseId).maybeSingle() : null,
    selected?.unlocked ? supabase?.from('lessons').select('duration_seconds').eq('id', selected.id).eq('course_id', courseId).maybeSingle() : null,
  ]);
  const lessonDescription = lessonDetails?.data?.description?.trim();
  const duration = lessonTiming?.data?.duration_seconds;
  const durationLabel = duration && duration > 0
    ? Math.floor(duration / 60) + ':' + String(duration % 60).padStart(2, '0')
    : null;

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link href={learningHref} className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ArrowLeft size={16} strokeWidth={2} className="shrink-0 rtl:-scale-x-100" aria-hidden="true" />{t('backToLearning')}
          </Link>
          <span className="break-words text-sm font-semibold text-secondary" dir="auto">{course.title}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] items-start gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,23rem)]" dir="ltr">
        <div className="min-w-0 space-y-5" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          {selected ? (
            <>
              {selected.unlocked ? recording?.recordingId ? (
                <RecordedVideo
                  key={selected.id + ':' + recording.recordingId}
                  src={endpoint + '?mode=student&recordingId=' + encodeURIComponent(recording.recordingId)}
                  title={selected.title}
                  playbackError={t('playbackError')}
                  retryLabel={t('retry')}
                  progress={{ endpoint: endpoint + '/progress', courseId, recordingId: recording.recordingId, positionSeconds: recording.positionSeconds, complete: recording.complete, errorLabel: t('progressError') }}
                />
              ) : recordingResult
                ? <OperationalState kind="empty" iconSize={24} title={t('recordingUnavailable')} description={t('recordingUnavailableDescription')} />
                : <OperationalState kind="error" iconSize={24} title={t('recordingUnavailable')} message={t('loadError')} />
                : <LockedLessonPlayer key={selected.id} lessonId={selected.id} reason="previousLessonsRequired" iconSize={24} />}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-brand-orange-strong">
                      {translate(locale, 'learningPilot.lessonNumber', { number: currentIndex + 1 })}{durationLabel && <> · <bdi>{durationLabel}</bdi></>}
                    </p>
                    <h1 className="break-words text-2xl font-semibold text-secondary" dir="auto">{selected.title}</h1>
                  </div>
                  {next && (
                    <Button asChild className="gap-2">
                      <Link href={lessonHref(next.id)}>
                        {t('nextLesson')}
                        <ArrowRight size={16} strokeWidth={2} className="shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    </Button>
                  )}
                </div>
                {lessonDescription && <div className="space-y-2 border-t pt-4">
                  <h2 className="font-semibold text-secondary">{t('lessonDetails')}</h2>
                  <p className="whitespace-pre-line break-words text-sm leading-7 text-muted-foreground" dir="auto">{lessonDescription}</p>
                </div>}
              </section>
            </>
          ) : <OperationalState kind="empty" iconSize={24} title={t(lessonId ? 'lessonUnavailable' : 'courseContent')} description={lessonId ? t('loadError') : translate(locale, 'dashboard.noLessons')} />}
          {courseDetails?.data?.description && (
            <section className="space-y-2 border-t pt-4">
              <h2 className="font-semibold text-secondary">{t('courseAbout')}</h2>
              <p className="whitespace-pre-line break-words text-sm leading-7 text-muted-foreground" dir="auto">{courseDetails.data.description}</p>
            </section>
          )}
        </div>

        <aside className="min-w-0 overflow-hidden rounded-lg border bg-card lg:sticky lg:top-5" aria-labelledby="course-content-heading" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="space-y-3 border-b bg-beige/35 p-4">
            <h2 id="course-content-heading" className="flex items-center gap-2 font-semibold text-secondary">
              <ListVideo size={20} strokeWidth={2} className="shrink-0 text-primary-strong" aria-hidden="true" />
              {t('courseContent')}
            </h2>
            <div className="flex flex-wrap justify-between gap-x-2 text-sm">
              <span>{translate(locale, 'dashboard.lessonsComplete', { done: completed, total: lessons.length })}</span>
              <span className="font-semibold tabular-nums text-primary-strong">{percentage}%</span>
            </div>
            <progress aria-labelledby="course-content-heading" max={100} value={percentage} className="block h-2 w-full accent-primary-strong" />
            {percentage === 100 && <p role="status" className="text-sm font-semibold text-primary-strong">{t('courseComplete')}</p>}
          </div>
          <ol className="divide-y lg:max-h-[65vh] lg:overflow-y-auto">
            {lessons.map((item, index) => {
              const Icon = !item.unlocked ? Lock : item.complete ? Check : Play;
              return (
                <li key={item.id}>
                  <Link href={lessonHref(item.id)} aria-current={item.id === selected?.id ? 'page' : undefined}
                    className="flex min-h-16 items-center gap-3 border-s-2 border-transparent px-3 py-2 text-start hover:bg-muted focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-ring aria-current:border-primary aria-current:bg-primary/10">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary-strong">
                      <Icon size={20} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 space-y-0.5">
                      <span className="block break-words text-sm font-medium text-secondary" dir="auto">{index + 1}. {item.title}</span>
                      <span className="block text-xs text-muted-foreground">{t(!item.unlocked ? 'locked' : item.complete ? 'completed' : item.hasRecording ? 'recordedLesson' : 'recordingUnavailable')}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </main>
  );
}
