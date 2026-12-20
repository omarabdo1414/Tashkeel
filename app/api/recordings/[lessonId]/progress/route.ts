import { getSupabaseServerUser } from '@/lib/auth/server';
import { getSupabaseServiceClient } from '@/lib/auth/service-role';
import { isUuid } from '@/lib/learning/recording';

export async function POST(request: Request, { params }: { params: Promise<{ lessonId: string }> }) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
    return new Response(null, { status: 415 });
  }
  const { lessonId } = await params;
  const input = await request.json().catch(() => null);
  if (!isUuid(lessonId) || !isUuid(input?.courseId) || !isUuid(input?.recordingId) ||
    !Number.isFinite(input?.positionSeconds) || input.positionSeconds < 0 || input.positionSeconds > 86400 ||
    typeof input?.completed !== 'boolean') {
    return new Response(null, { status: 400 });
  }

  const user = await getSupabaseServerUser();
  if (!user) return new Response(null, { status: 401 });
  const supabase = getSupabaseServiceClient();
  if (!supabase) return new Response(null, { status: 503 });
  const { data, error } = await supabase.rpc('save_lesson_playback', {
    student: user.id,
    course: input.courseId,
    lesson: lessonId,
    recording_version: input.recordingId,
    seconds: input.positionSeconds,
    completed: input.completed,
  });
  return new Response(null, { status: error ? 503 : data ? 204 : 404 });
}
