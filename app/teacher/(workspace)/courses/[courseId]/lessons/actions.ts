'use server';

import { revalidatePath } from 'next/cache';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { getSupabaseServiceClient } from '@/lib/auth/service-role';
import { isUuid, recordingBucket, recordingProvider, recordingVersion } from '@/lib/learning/recording';

export interface LessonActionResult {
  ok: boolean;
  message: string;
}

async function getAssignedCourseClient(courseId: string) {
  if (!isUuid(courseId)) return null;
  const [profile, supabase] = await Promise.all([getSupabaseProfile(), getSupabaseServerClient()]);
  if (!profile || (profile.role !== 'instructor' && profile.role !== 'admin') || !supabase) return null;

  const { data, error } = await supabase
    .from('course_instructors')
    .select('course_id')
    .eq('course_id', courseId)
    .eq('instructor_id', profile.id)
    .maybeSingle();
  if (error || !data) return null;
  return supabase;
}

function lessonInput(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  const descriptionValue = formData.get('description');
  const description = typeof descriptionValue === 'string' ? descriptionValue.trim() : undefined;
  const durationRaw = String(formData.get('duration_seconds') ?? '').trim();
  const durationSeconds = durationRaw === '' ? null : Number(durationRaw);
  const positionRaw = String(formData.get('position') ?? '').trim();
  const position = positionRaw === '' ? null : Number(positionRaw);
  const recordingPath = String(formData.get('recording_path') ?? '').trim();
  if (!title || title.length > 160) return null;
  if (description && description.length > 4000) return null;
  if (durationSeconds !== null && !isPositiveInteger(durationSeconds)) return null;
  if (position !== null && !isPositiveInteger(position)) return null;
  return {
    title,
    description,
    durationSeconds,
    position,
    recordingPath,
    isPreview: formData.get('is_preview') === 'on',
  };
}

function isPositiveInteger(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= 2147483647;
}

async function verifyRecording(courseId: string, recordingPath: string) {
  if (!recordingVersion(courseId, recordingPath)) return false;

  const storage = getSupabaseServiceClient();
  if (!storage) return false;
  const { data, error } = await storage.storage.from(recordingBucket).exists(recordingPath);
  return !error && data;
}

function lessonFields(input: NonNullable<ReturnType<typeof lessonInput>>) {
  return {
    title: input.title,
    ...(input.description === undefined ? {} : { description: input.description || null }),
    duration_seconds: input.durationSeconds,
    is_preview: input.isPreview,
    ...(input.recordingPath ? { video_provider: recordingProvider, video_id: input.recordingPath } : {}),
  };
}

export async function createLesson(courseId: string, formData: FormData): Promise<LessonActionResult> {
  const input = lessonInput(formData);
  if (!input) return { ok: false, message: 'lessonEditor.invalidInput' };
  const supabase = await getAssignedCourseClient(courseId);
  if (!supabase) return { ok: false, message: 'lessonEditor.assignmentRequired' };
  if (input.recordingPath && !await verifyRecording(courseId, input.recordingPath)) {
    return { ok: false, message: 'lessonEditor.recordingUnavailable' };
  }

  let position = input.position;
  if (position === null) {
    const { data: lastLesson, error } = await supabase
      .from('lessons')
      .select('position')
      .eq('course_id', courseId)
      .order('position', { ascending: false })
      .limit(1)
      .maybeSingle();
    const nextPosition = Number(lastLesson?.position ?? 0) + 1;
    if (error || !isPositiveInteger(nextPosition)) return { ok: false, message: 'lessonEditor.orderUnavailable' };
    position = nextPosition;
  }

  const { error } = await supabase.from('lessons').insert({
    ...lessonFields(input),
    course_id: courseId,
    position,
  });
  if (error) return { ok: false, message: error.code === '23505' ? 'lessonEditor.positionTaken' : 'lessonEditor.saveFailed' };

  revalidatePath('/teacher/courses');
  revalidatePath(`/teacher/courses/${courseId}/lessons`);
  return { ok: true, message: 'lessonEditor.added' };
}

export async function saveLesson(courseId: string, lessonId: string, formData: FormData): Promise<LessonActionResult> {
  const input = lessonInput(formData);
  if (!input || !isUuid(lessonId)) return { ok: false, message: 'lessonEditor.invalidInput' };
  const supabase = await getAssignedCourseClient(courseId);
  if (!supabase) return { ok: false, message: 'lessonEditor.assignmentRequired' };
  if (input.recordingPath && !await verifyRecording(courseId, input.recordingPath)) {
    return { ok: false, message: 'lessonEditor.recordingUnavailable' };
  }

  const { data, error } = await supabase
    .from('lessons')
    .update({
      ...lessonFields(input),
      ...(input.position !== null ? { position: input.position } : {}),
    })
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .select('id')
    .maybeSingle();
  if (error || !data) {
    return { ok: false, message: error?.code === '23505' ? 'lessonEditor.positionTaken' : 'lessonEditor.saveFailed' };
  }

  revalidatePath('/teacher/courses');
  revalidatePath(`/teacher/courses/${courseId}/lessons`);
  return { ok: true, message: 'lessonEditor.saved' };
}
