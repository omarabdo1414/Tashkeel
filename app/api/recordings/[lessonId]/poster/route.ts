import { getSupabaseServiceClient } from '@/lib/auth/service-role';
import { isUuid, recordingBucket, recordingVersion } from '@/lib/learning/recording';
import { getPreviewRecording, getStudentMedia } from '@/lib/learning/service';

export async function GET(_request: Request, { params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const notFound = () => new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  if (!isUuid(lessonId)) return notFound();
  const preview = await getPreviewRecording({ lessonId });
  const lesson = preview ? null : await getStudentMedia(lessonId);
  const path = preview?.path ?? (lesson && recordingVersion(lesson.course_id, lesson.recording_path)
    ? lesson.recording_path
    : null);
  if (!path) return notFound();
  const supabase = getSupabaseServiceClient();
  if (!supabase) return notFound();
  const { data: poster } = await supabase.storage.from(recordingBucket)
    .download(path.replace(/\.mp4$/, '.jpg'));
  if (!poster || poster.type !== 'image/jpeg') return notFound();
  return new Response(poster, {
    headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}
