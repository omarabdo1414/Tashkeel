'use server';

import { revalidatePath } from 'next/cache';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';

export interface LessonActionResult {
  ok: boolean;
  message: string;
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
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
  const durationRaw = String(formData.get('duration_seconds') ?? '').trim();
  const durationSeconds = durationRaw === '' ? null : Number(durationRaw);
  if (!title || title.length > 160) return null;
  if (durationSeconds !== null && (!Number.isInteger(durationSeconds) || durationSeconds < 1)) return null;
  return {
    title,
    durationSeconds,
    isPreview: formData.get('is_preview') === 'on',
  };
}

export async function createLesson(courseId: string, formData: FormData): Promise<LessonActionResult> {
  const input = lessonInput(formData);
  if (!input) return { ok: false, message: 'Check the title and duration, then try again.' };
  const supabase = await getAssignedCourseClient(courseId);
  if (!supabase) return { ok: false, message: 'This course is not assigned to your instructor profile, or your Supabase session is unavailable.' };

  const { data: lastLesson, error: orderError } = await supabase
    .from('lessons')
    .select('position')
    .eq('course_id', courseId)
    .order('position', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (orderError) return { ok: false, message: 'Supabase could not load the lesson order.' };

  const { error } = await supabase.from('lessons').insert({
    course_id: courseId,
    title: input.title,
    position: (lastLesson?.position ?? 0) + 1,
    duration_seconds: input.durationSeconds,
    is_preview: input.isPreview,
  });
  if (error) return { ok: false, message: 'Supabase could not add this lesson. Check the connection and lesson permissions.' };

  revalidatePath('/teacher/courses');
  revalidatePath(`/teacher/courses/${courseId}/lessons`);
  return { ok: true, message: 'Lesson added.' };
}

export async function saveLesson(courseId: string, lessonId: string, formData: FormData): Promise<LessonActionResult> {
  const input = lessonInput(formData);
  if (!input || !isUuid(lessonId)) return { ok: false, message: 'Check the title and duration, then try again.' };
  const supabase = await getAssignedCourseClient(courseId);
  if (!supabase) return { ok: false, message: 'This course is not assigned to your instructor profile, or your Supabase session is unavailable.' };

  const { data, error } = await supabase
    .from('lessons')
    .update({
      title: input.title,
      duration_seconds: input.durationSeconds,
      is_preview: input.isPreview,
    })
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .select('id')
    .maybeSingle();
  if (error || !data) return { ok: false, message: 'Supabase could not save this lesson. Check the connection and lesson permissions.' };

  revalidatePath('/teacher/courses');
  revalidatePath(`/teacher/courses/${courseId}/lessons`);
  return { ok: true, message: 'Lesson changes saved.' };
}
