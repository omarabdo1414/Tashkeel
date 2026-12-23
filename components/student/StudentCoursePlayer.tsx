import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, ListVideo, Lock, Play, VideoOff } from 'lucide-react';
import LockedLessonPlayer from '@/components/student/LockedLessonPlayer';
import RecordedVideo from '@/components/student/RecordedVideo';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { getStudentLearning, getStudentRecording } from '@/lib/learning/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

function formatVideoTime(seconds: number) {
  const wholeSeconds = Math.floor(seconds);
  return Math.floor(wholeSeconds / 60) + ':' + String(wholeSeconds % 60).padStart(2, '0');
}

export default async function StudentCoursePlayer({ courseId, lessonId }: { courseId: string; lessonId?: string }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, 'learningPilot.' + key);
  const learningHref = localizedHref(locale, '/student/learning');
  const courseHref = learningHref + '/' + courseId;
  const lessonHref = (id: string) => courseHref + '/lessons/' + id;

  const result = await getStudentLearning(courseId).then((course) => ({ course })).catch(() => null);
  const course = result?.course;
  if (!course) {
    const profile = result ? await getSupabaseProfile() : null;
    return (
      <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="dashboard-workspace mx-auto max-w-4xl space-y-5 p-6">
        <Link className="text-sm font-medium text-primary-strong underline" href={learningHref}>{t('backToLearning')}</Link>
        {result ? (
          <OperationalState kind="forbidden" iconSize={24} title={t('courseUnavailable')} description={t(profile && profile.role !== 'student' ? 'studentAccountRequired' : 'courseUnavailableDescription')} />
        ) : (
          <OperationalState kind="error" iconSize={24} title={t('courseUnavailable')} message={t('loadError')} />
        )}
      </main>
    );
  }

  const { lessons } = course;
  const selected = lessonId
    ? lessons.find(({ id }) => id === lessonId)
    : lessons.find((item) => item.unlocked && !item.complete) ?? lessons.find((item) => item.unlocked && item.hasRecording) ?? lessons[0];
  const currentIndex = selected ? lessons.indexOf(selected) : -1;
  const completed = lessons.filter((item) => item.complete).length;
  const percentage = lessons.length ? Math.floor(completed * 100 / lessons.length) : 0;
  const next = selected?.complete && selected.unlocked
    ? lessons.slice(currentIndex + 1).find((item) => !item.complete && item.unlocked && item.hasRecording)
    : undefined;
  const prerequisite = selected && !selected.unlocked
    ? lessons.slice(0, currentIndex).find((item) => !item.complete && item.unlocked && item.hasRecording)
    : undefined;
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
  const durationLabel = duration && duration > 0 ? formatVideoTime(duration) : null;
  const resumeLabel = recording?.recordingId && !recording.complete && recording.positionSeconds >= 1
    ? translate(locale, 'learner.resumeFrom', { time: formatVideoTime(recording.positionSeconds) })
    : null;

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="dashboard-workspace min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link href={learningHref} className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ArrowLeft size={16} strokeWidth={2} className="shrink-0 rtl:-scale-x-100" aria-hidden="true" />{t('backToLearning')}
          </Link>
          <a href="#course-content-heading" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline lg:hidden">
            <ListVideo className="size-4" aria-hidden="true" />{t('courseContent')}
          </a>
          <span className="min-w-0 basis-full break-words text-sm font-semibold text-secondary lg:basis-auto" dir="auto">{course.title}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,23rem)]" dir="ltr">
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
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted-foreground">
                      <span>{translate(locale, 'learningPilot.lessonNumber', { number: currentIndex + 1 })}</span>
                      {durationLabel && <bdi>{durationLabel}</bdi>}
                      {resumeLabel && <span>{resumeLabel}</span>}
                      {selected.complete && (
                        <span className="inline-flex items-center gap-1 text-[color:var(--color-success)]">
                          <Check className="size-4" aria-hidden="true" />{t('completed')}
                        </span>
                      )}
                    </div>
                    <h1 className="break-words text-xl font-semibold text-secondary sm:text-2xl" dir="auto">{selected.title}</h1>
                  </div>
                  {next && <Button asChild className="gap-2 hover:bg-primary-strong"><Link href={lessonHref(next.id)}>{t('nextLesson')}<ArrowRight size={16} strokeWidth={2} className="shrink-0 rtl:-scale-x-100" aria-hidden="true" /></Link></Button>}
                  {prerequisite && (
                    <Button asChild className="gap-2 hover:bg-primary-strong">
                      <Link href={lessonHref(prerequisite.id)}>
                        <Play className="size-4" aria-hidden="true" />{translate(locale, 'dashboard.continueLearning')}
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
            <details className="space-y-2 border-t pt-4">
              <summary className="cursor-pointer font-semibold text-secondary">{t('courseAbout')}</summary>
              <p className="whitespace-pre-line break-words text-sm leading-7 text-muted-foreground" dir="auto">{courseDetails.data.description}</p>
            </details>
          )}
        </div>

        <aside className="min-w-0 overflow-hidden rounded-xl border bg-card lg:sticky lg:top-5" aria-labelledby="course-content-heading" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="space-y-2 border-b bg-beige/35 p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              <h2 id="course-content-heading" tabIndex={-1} className="scroll-mt-5 font-semibold text-secondary">{translate(locale, 'learner.completion')}</h2>
              <bdi className="text-lg font-bold tabular-nums text-secondary">{percentage}%</bdi>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-card" role="progressbar" aria-labelledby="course-content-heading" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
              <div className="h-full rounded-full bg-[var(--color-success)]" style={{ width: `${percentage}%` }} />
            </div>
            <p role="status" aria-atomic="true" className="flex flex-wrap items-center gap-x-2 text-sm text-secondary">
              {translate(locale, 'dashboard.lessonsComplete', { done: completed, total: lessons.length })}
              {percentage === 100 && <span className="inline-flex items-center gap-1 font-semibold"><Check className="size-4 text-[color:var(--color-success)]" aria-hidden="true" />{t('courseComplete')}</span>}
            </p>
          </div>
          <ol aria-label={t('courseContent')} className="divide-y lg:max-h-[65vh] lg:overflow-y-auto">
            {lessons.map((item, index) => {
              const current = item.id === selected?.id;
              const Icon = !item.unlocked ? Lock : item.complete ? Check : item.hasRecording ? Play : VideoOff;
              const iconStyle = !item.unlocked ? 'bg-muted text-muted-foreground'
                : item.complete ? 'text-[color:var(--color-success)]' : 'bg-[var(--color-primary-soft)] text-primary';
              return (
                <li key={item.id}>
                  <Link href={lessonHref(item.id)} aria-current={current ? 'page' : undefined}
                    className="flex min-h-16 items-center gap-3 border-s-2 border-transparent px-3 py-2 text-start hover:bg-[var(--color-primary-soft)] focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-ring aria-current:border-primary aria-current:bg-[var(--color-primary-soft)]">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-md ${iconStyle}`}><Icon size={20} strokeWidth={2} aria-hidden="true" /></span>
                    <span className="min-w-0 space-y-0.5">
                      <span className="block break-words text-sm font-medium text-secondary" dir="auto">{index + 1}. {item.title}</span>
                      <span className="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
                        {current && <span className="font-semibold text-primary-strong">{translate(locale, 'learner.currentLesson')}</span>}
                        {!item.unlocked && <span>{t('locked')}</span>}
                        {item.complete && <span className={current ? 'text-secondary' : 'text-[color:var(--color-success)]'}>{t('completed')}</span>}
                        {item.unlocked && !item.hasRecording && <span>{t('recordingUnavailable')}</span>}
                        {item.unlocked && !item.complete && item.hasRecording && !current && <span>{t('recordedLesson')}</span>}
                      </span>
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
