'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Lock, Play } from 'lucide-react';
import RecordedVideo from '@/components/student/RecordedVideo';
import LockedLessonPlayer from '@/components/student/LockedLessonPlayer';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref } from '@/lib/i18n/messages';

type Lesson = {
  id: string;
  title: string;
  isPreview: boolean;
  playable: boolean;
  duration: string | null;
};

export default function CourseLessonPreviews({ lessons, children }: { lessons: Lesson[]; children?: ReactNode }) {
  const t = useT();
  const locale = useLocale();
  const firstPreviewId = lessons.find((lesson) => lesson.playable)?.id;
  const [selectedId, setSelectedId] = useState(firstPreviewId);
  const [autoPlay, setAutoPlay] = useState(false);
  const selected = lessons.find(({ id }) => id === selectedId);
  const next = selected?.playable
    ? lessons.slice(lessons.indexOf(selected) + 1).find((lesson) => lesson.playable)
    : undefined;

  useEffect(() => {
    function openPreview() {
      if (window.location.hash === '#free-preview' && firstPreviewId) {
        setSelectedId(firstPreviewId);
      }
    }
    window.addEventListener('hashchange', openPreview);
    return () => window.removeEventListener('hashchange', openPreview);
  }, [firstPreviewId]);

  return (
    <>
      <section id="free-preview" className="scroll-mt-28 space-y-3" aria-labelledby={selected ? 'free-preview-title' : undefined}>
        <div id="selected-lesson" className="scroll-mt-28" />
        {selected && (
          <>
            <h2 id="free-preview-title" className="text-xl font-semibold text-secondary" dir="auto">{selected.title}</h2>
            {selected.playable ? (
              <RecordedVideo
                key={selected.id}
                src={localizedHref(locale, `/api/recordings/${selected.id}?mode=preview`)}
                title={selected.title}
                playbackError={t('learningPilot.playbackError')}
                retryLabel={t('learningPilot.retry')}
                autoPlay={autoPlay}
                onPlaybackEnd={next ? () => {
                  setAutoPlay(true);
                  setSelectedId(next.id);
                } : undefined}
              />
            ) : !selected.isPreview ? (
              <LockedLessonPlayer key={selected.id} lessonId={selected.id} reason="previewEnrollmentRequired" />
            ) : (
              <p role="status" className="rounded-lg border border-brand-orange/20 bg-brand-orange/5 p-4 text-sm">
                {t('learningPilot.recordingUnavailableDescription')}
              </p>
            )}
          </>
        )}
      </section>
      {children}
      <section aria-labelledby="course-lessons">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange-strong">{t('courseDetail.sequence')}</p>
            <h2 id="course-lessons" className="mt-1 text-xl font-semibold text-secondary">{t('courseDetail.lessons')}</h2>
          </div>
          <p className="text-sm text-muted-foreground">{t('courseDetail.totalLessons', { count: lessons.length })}</p>
        </div>
        <ol className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {lessons.map((lesson, index) => {
            const rowClass = 'flex w-full min-w-0 flex-wrap items-center justify-between gap-3 px-4 py-4 text-start hover:bg-muted focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-ring aria-current:bg-primary/10 sm:px-5';
            const content = (
              <>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary" aria-hidden="true">{index + 1}</span>
                  <span className="min-w-0 break-words text-sm font-medium text-foreground" dir="auto">{lesson.title}</span>
                </span>
                <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {lesson.duration}
                  {lesson.isPreview ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                      {lesson.playable && <Play className="h-3 w-3" aria-hidden="true" />}{t('courseDetail.freePreview')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1"><Lock className="h-3 w-3" aria-hidden="true" />{t('learningPilot.locked')}</span>
                  )}
                </span>
              </>
            );
            return (
              <li key={lesson.id}>
                <a href="#selected-lesson" aria-current={selectedId === lesson.id ? 'true' : undefined}
                  className={rowClass} onClick={() => {
                    setAutoPlay(lesson.playable);
                    setSelectedId(lesson.id);
                  }}>{content}</a>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
