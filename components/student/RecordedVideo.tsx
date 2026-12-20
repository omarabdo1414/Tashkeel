'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

const SAVE_INTERVAL_MS = 10_000;

type Progress = {
  endpoint: string;
  courseId: string;
  recordingId: string;
  positionSeconds: number;
  complete: boolean;
  errorLabel: string;
};

type Playback = { positionSeconds: number; completed: boolean };

export default function RecordedVideo({
  src,
  title,
  playbackError,
  retryLabel,
  autoPlay = false,
  onPlaybackEnd,
  progress,
}: {
  src: string;
  title: string;
  playbackError: string;
  retryLabel: string;
  autoPlay?: boolean;
  onPlaybackEnd?: () => void;
  progress?: Progress;
}) {
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const initialPosition = progress?.complete ? 0 : progress?.positionSeconds ?? 0;
  const position = useRef(initialPosition);
  const lastSaved = useRef<Playback>({ positionSeconds: initialPosition, completed: false });
  const requested = useRef<Playback | null>(null);
  const inFlight = useRef<Playback | null>(null);
  const lastAttemptAt = useRef(0);
  const endPosition = useRef<number | null>(null);
  const finished = useRef(false);
  const mounted = useRef(false);
  const pending = useRef(Promise.resolve());
  const [saveFailed, setSaveFailed] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const endpoint = progress?.endpoint;
  const courseId = progress?.courseId;
  const recordingId = progress?.recordingId;
  const alreadyComplete = progress?.complete;

  function readPosition(element: HTMLVideoElement) {
    if (element.readyState > 0 && Number.isFinite(element.currentTime)) {
      position.current = element.currentTime;
    }
  }

  function save(element: HTMLVideoElement, complete: boolean, force = false) {
    if (!endpoint || !courseId || !recordingId || alreadyComplete || finished.current) return;
    readPosition(element);
    if (complete && endPosition.current === null) endPosition.current = position.current;
    const snapshot = {
      positionSeconds: Math.round((endPosition.current ?? position.current) * 1000) / 1000,
      completed: endPosition.current !== null,
    };
    const previous = requested.current ?? lastSaved.current;
    if (!force && snapshot.positionSeconds === previous.positionSeconds && snapshot.completed === previous.completed) return;

    lastAttemptAt.current = Date.now();
    requested.current = snapshot;
    pending.current = pending.current.then(async () => {
      if (finished.current) return;
      inFlight.current = snapshot;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ courseId, recordingId, ...snapshot }),
          keepalive: true,
        });
        if (!response.ok) throw new Error();
        lastSaved.current = snapshot;
        if (snapshot.completed) finished.current = true;
        if (mounted.current) {
          setSaveFailed(false);
          if (snapshot.completed) router.refresh();
        }
      } catch {
        if (mounted.current) setSaveFailed(true);
      } finally {
        inFlight.current = null;
        if (requested.current === snapshot) requested.current = null;
      }
    });
  }

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    function restorePosition() {
      if (element && position.current > 0 && Number.isFinite(element.duration)) {
        element.currentTime = Math.min(position.current, Math.max(0, element.duration - 0.25));
      }
    }

    element.addEventListener('loadedmetadata', restorePosition);
    if (element.readyState >= 1) restorePosition();
    return () => element.removeEventListener('loadedmetadata', restorePosition);
  }, []);

  useEffect(() => {
    mounted.current = true;
    const element = video.current;
    function flush() {
      if (!element || !endpoint || !courseId || !recordingId || alreadyComplete || finished.current) return;
      if (element.readyState > 0 && Number.isFinite(element.currentTime)) {
        position.current = element.currentTime;
      }
      const snapshot = {
        positionSeconds: Math.round((endPosition.current ?? position.current) * 1000) / 1000,
        completed: endPosition.current !== null || element.ended,
      };
      const previous = inFlight.current ?? lastSaved.current;
      if (snapshot.positionSeconds === previous.positionSeconds && snapshot.completed === previous.completed) return;
      void fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, recordingId, ...snapshot }),
        keepalive: true,
      }).catch(() => {});
    }

    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      mounted.current = false;
      flush();
    };
  }, [alreadyComplete, courseId, endpoint, recordingId]);

  return (
    <div className="space-y-3">
      <video
        ref={video}
        src={src}
        aria-label={title}
        controls
        autoPlay={autoPlay}
        playsInline
        preload="metadata"
        className="aspect-video w-full rounded-lg bg-muted"
        onPlay={() => { lastAttemptAt.current = Date.now(); }}
        onTimeUpdate={({ currentTarget }) => {
          readPosition(currentTarget);
          if (!currentTarget.paused && Date.now() - lastAttemptAt.current >= SAVE_INTERVAL_MS) {
            save(currentTarget, false);
          }
        }}
        onPause={({ currentTarget }) => {
          if (!currentTarget.ended) save(currentTarget, false);
        }}
        onEnded={({ currentTarget }) => {
          save(currentTarget, true);
          onPlaybackEnd?.();
        }}
        onError={() => setPlaybackFailed(true)}
      />
      {playbackFailed && (
        <div className="flex flex-wrap items-center gap-3 text-sm" role="alert">
          <span>{playbackError}</span>
          <Button type="button" size="sm" variant="outline" onClick={() => {
            setPlaybackFailed(false);
            video.current?.load();
          }}>{retryLabel}</Button>
        </div>
      )}
      {saveFailed && progress && (
        <div className="flex flex-wrap items-center gap-3 text-sm" role="alert">
          <span>{progress.errorLabel}</span>
          <Button type="button" size="sm" variant="outline" onClick={() => {
            if (video.current) save(video.current, endPosition.current !== null, true);
          }}>{retryLabel}</Button>
        </div>
      )}
    </div>
  );
}
