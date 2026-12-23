'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { createLesson, saveLesson } from '@/app/teacher/(workspace)/courses/[courseId]/lessons/actions';
import type { LessonActionResult } from '@/app/teacher/(workspace)/courses/[courseId]/lessons/actions';
import { useT } from '@/components/i18n/LocaleProvider';
import { getSupabaseBrowserClient } from '@/lib/auth/supabase-browser';
import { recordingBucket } from '@/lib/learning/recording';
import { capturePoster } from '@/lib/learning/capture-poster';

const maxRecordingBytes = 50 * 1024 * 1024;

export interface EditableLesson {
  id: string;
  title: string;
  description: string | null;
  position: number;
  duration_seconds: number | null;
  is_preview: boolean;
  hasRecording: boolean;
}

export default function LessonEditorForm({
  courseId,
  lesson,
  enableDescription = false,
}: {
  courseId: string;
  lesson?: EditableLesson;
  enableDescription?: boolean;
}) {
  const router = useRouter();
  const t = useT();
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<LessonActionResult | null>(null);
  const uploadedRecording = useRef<{ file: File; path: string } | null>(null);
  const formId = lesson ? `lesson-${lesson.id}` : 'new-lesson';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const recordingInput = form.elements.namedItem('recording') as HTMLInputElement;
    const recording = recordingInput.files?.[0];
    formData.delete('recording');
    setIsSaving(true);
    setResult(null);

    try {
      if (recording) {
        if (recording.size === 0 || recording.size > maxRecordingBytes || !/\.mp4$/i.test(recording.name)) {
          setResult({ ok: false, message: 'lessonEditor.invalidRecording' });
          return;
        }
        if (uploadedRecording.current?.file !== recording) {
          const supabase = getSupabaseBrowserClient();
          if (!supabase) {
            setResult({ ok: false, message: 'lessonEditor.uploadFailed' });
            return;
          }
          const path = `${courseId}/${crypto.randomUUID()}.mp4`;
          const { error } = await supabase.storage.from(recordingBucket).upload(path, recording, {
            contentType: 'video/mp4',
            upsert: false,
          });
          if (error) {
            setResult({ ok: false, message: 'lessonEditor.uploadFailed' });
            return;
          }
          const poster = await capturePoster(recording).catch(() => null);
          if (poster) {
            await supabase.storage.from(recordingBucket).upload(path.replace(/\.mp4$/, '.jpg'), poster, {
              contentType: 'image/jpeg',
              upsert: false,
            });
          }
          uploadedRecording.current = { file: recording, path };
        }
        formData.set('recording_path', uploadedRecording.current.path);
      }

      const saved = lesson
        ? await saveLesson(courseId, lesson.id, formData)
        : await createLesson(courseId, formData);
      setResult(saved);
      if (saved.ok) {
        uploadedRecording.current = null;
        recordingInput.value = '';
        if (!lesson) form.reset();
        router.refresh();
      }
    } catch {
      setResult({ ok: false, message: 'lessonEditor.saveFailed' });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => { if (!isSaving) setResult(null); }} className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div className="min-w-0 space-y-2 sm:col-span-2">
        <Label htmlFor={`${formId}-title`}>{t('lessonEditor.title')}</Label>
        <Input
          id={`${formId}-title`}
          name="title"
          required
          maxLength={160}
          dir="auto"
          defaultValue={lesson?.title ?? ''}
          disabled={isSaving}
        />
      </div>
      {enableDescription && (
        <div className="min-w-0 space-y-2 sm:col-span-2">
          <Label htmlFor={`${formId}-description`}>{t('lessonEditor.descriptionLabel')}</Label>
          <Textarea id={`${formId}-description`} name="description" dir="auto" maxLength={4000}
            defaultValue={lesson?.description ?? ''} disabled={isSaving} />
        </div>
      )}
      <div className="min-w-0 space-y-2">
        <Label htmlFor={`${formId}-duration`}>{t('lessonEditor.duration')}</Label>
        <Input
          id={`${formId}-duration`}
          name="duration_seconds"
          type="number"
          min={1}
          max={2147483647}
          step={1}
          inputMode="numeric"
          defaultValue={lesson?.duration_seconds ?? ''}
          disabled={isSaving}
        />
      </div>
      <div className="min-w-0 space-y-2">
        <Label htmlFor={`${formId}-position`}>{t('lessonEditor.position')}</Label>
        <Input
          id={`${formId}-position`}
          name="position"
          type="number"
          min={1}
          max={2147483647}
          step={1}
          inputMode="numeric"
          defaultValue={lesson?.position ?? ''}
          disabled={isSaving}
          aria-describedby={`${formId}-position-help`}
        />
        <p id={`${formId}-position-help`} className="text-xs text-muted-foreground">
          {t(lesson ? 'lessonEditor.editPositionHelp' : 'lessonEditor.newPositionHelp')}
        </p>
      </div>
      <div className="min-w-0 space-y-2 sm:col-span-2">
        <Label htmlFor={`${formId}-recording`}>
          {t(lesson?.hasRecording ? 'lessonEditor.replaceRecording' : 'lessonEditor.attachRecording')}
        </Label>
        <Input
          id={`${formId}-recording`}
          name="recording"
          type="file"
          accept="video/mp4,.mp4"
          disabled={isSaving}
          aria-describedby={`${formId}-recording-help`}
        />
        <p id={`${formId}-recording-help`} className="text-xs text-muted-foreground">
          {t('lessonEditor.recordingHelp')}
        </p>
      </div>
      <label className="flex min-h-10 items-center gap-3 self-end text-sm text-foreground">
        <Checkbox name="is_preview" value="on" defaultChecked={lesson?.is_preview ?? false} disabled={isSaving} />
        {t('courseDetail.freePreview')}
      </label>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Button type="submit" disabled={isSaving} className="w-full hover:bg-primary-strong sm:w-auto">
          {t(isSaving ? 'auth.saving' : lesson ? 'lessonEditor.save' : 'lessonEditor.add')}
        </Button>
        {result ? (
          <p className={`text-sm font-medium ${result.ok ? 'text-[color:var(--color-success)]' : 'text-destructive'}`} role={result.ok ? 'status' : 'alert'} aria-live="polite">
            {t(result.message)}
          </p>
        ) : null}
      </div>
    </form>
  );
}
