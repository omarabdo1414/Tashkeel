'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createLesson, saveLesson } from '@/app/teacher/(workspace)/courses/[courseId]/lessons/actions';
import type { LessonActionResult } from '@/app/teacher/(workspace)/courses/[courseId]/lessons/actions';

export interface EditableLesson {
  id: string;
  title: string;
  position: number;
  duration_seconds: number | null;
  is_preview: boolean;
}

export default function LessonEditorForm({
  courseId,
  lesson,
}: {
  courseId: string;
  lesson?: EditableLesson;
}) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<LessonActionResult | null>(null);
  const formId = lesson ? `lesson-${lesson.id}` : 'new-lesson';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSaving(true);
    setResult(null);

    try {
      const saved = lesson
        ? await saveLesson(courseId, lesson.id, formData)
        : await createLesson(courseId, formData);
      setResult(saved);
      if (saved.ok) {
        if (!lesson) form.reset();
        router.refresh();
      }
    } catch {
      setResult({ ok: false, message: 'The save could not be confirmed. Check your connection and retry.' });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor={`${formId}-title`}>Lesson title</Label>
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
      <div className="space-y-2">
        <Label htmlFor={`${formId}-duration`}>Duration (seconds, optional)</Label>
        <Input
          id={`${formId}-duration`}
          name="duration_seconds"
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          defaultValue={lesson?.duration_seconds ?? ''}
          disabled={isSaving}
        />
      </div>
      <label className="flex min-h-10 items-center gap-3 self-end text-sm text-foreground">
        <Checkbox name="is_preview" value="on" defaultChecked={lesson?.is_preview ?? false} disabled={isSaving} />
        Free preview lesson
      </label>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={isSaving} className="bg-primary-strong hover:bg-primary-strong/90">
          {isSaving ? 'Saving…' : lesson ? 'Save lesson' : 'Add lesson'}
        </Button>
        {result ? (
          <p className={`mt-3 text-sm ${result.ok ? 'text-primary-strong' : 'text-brand-orange-strong'}`} role={result.ok ? 'status' : 'alert'} aria-live="polite">
            {result.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
