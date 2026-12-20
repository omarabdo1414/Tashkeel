import 'server-only';

import { getSupabaseServerClient } from '@/lib/auth/server';
import { isUuid, recordingProvider, recordingVersion } from './recording';

type LessonOutline = {
  id: string;
  title: string;
  position: number;
  complete: boolean;
  unlocked: boolean;
  hasRecording: boolean;
};

type StudentRecording = {
  course_id: string;
  title: string;
  recording_path: string | null;
  position_seconds: number;
  complete: boolean;
};

export async function getStudentLearning(courseId: string) {
  if (!isUuid(courseId)) return null;
  const supabase = await getSupabaseServerClient();
  if (!supabase) throw new Error('Learning data unavailable');
  const { data, error } = await supabase.rpc('student_lesson_outline', { course: courseId }).maybeSingle();
  if (error) throw new Error('Learning data unavailable');
  return data as { title: string; lessons: LessonOutline[] } | null;
}

export async function getStudentMedia(lessonId: string) {
  if (!isUuid(lessonId)) return null;
  const supabase = await getSupabaseServerClient();
  if (!supabase) throw new Error('Learning data unavailable');
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;
  const { data, error } = await supabase.rpc('student_lesson_recording', { lesson: lessonId }).maybeSingle();
  if (error) throw new Error('Learning data unavailable');
  return data as StudentRecording | null;
}

export async function getStudentRecording(courseId: string, lessonId: string) {
  const lesson = await getStudentMedia(lessonId);
  if (!lesson || lesson.course_id !== courseId) return null;
  return {
    title: lesson.title,
    recordingId: recordingVersion(courseId, lesson.recording_path),
    positionSeconds: lesson.position_seconds,
    complete: lesson.complete,
  };
}

async function listPreviewRecordings(filter: { courseId: string } | { lessonId: string }) {
  const value = 'courseId' in filter ? filter.courseId : filter.lessonId;
  if (!isUuid(value)) return [];
  const supabase = await getSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase.from('lessons')
    .select('id,course_id,title,video_id,courses!inner(status)')
    .eq('is_preview', true)
    .eq('video_provider', recordingProvider)
    .not('video_id', 'is', null)
    .in('courses.status', ['published', 'coming_soon'])
    .eq('courseId' in filter ? 'course_id' : 'id', value)
    .order('position');
  return (data ?? []).flatMap((lesson) =>
    recordingVersion(lesson.course_id, lesson.video_id) && lesson.video_id
      ? [{ id: lesson.id as string, title: lesson.title as string, path: lesson.video_id as string }]
      : [],
  );
}

export async function getCoursePreviews(courseId: string) {
  return (await listPreviewRecordings({ courseId })).map(({ id, title }) => ({ id, title }));
}

export async function getPreviewRecording(filter: { lessonId: string }) {
  return (await listPreviewRecordings(filter))[0] ?? null;
}
