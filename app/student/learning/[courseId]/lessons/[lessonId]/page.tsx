import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSupabaseServerClient } from '@/lib/auth/server';
import OperationalState from '@/components/shared/OperationalState';

export default async function StudentLessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <OperationalState kind="error" title="Lesson unavailable" message="Supabase is not configured." />;
  }
  const { data: lesson, error } = await supabase
    .from('lessons')
    .select('id,course_id,title,video_provider')
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .maybeSingle();
  if (error) {
    return <OperationalState kind="error" title="Lesson unavailable" message="Could not load lesson metadata from Supabase." />;
  }
  if (!lesson) notFound();
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <Link href={`/student/learning/${courseId}`} className="text-sm font-medium text-primary underline">Back to course</Link>
      <header>
        <p className="text-sm text-muted-foreground">Recorded lesson</p>
        <h1 className="mt-1 text-2xl font-semibold">{lesson.title}</h1>
      </header>
      <OperationalState
        kind="empty"
        title="Video player is not configured"
        description={lesson.video_provider
          ? `This lesson uses ${lesson.video_provider}, but video playback and completion tracking are not enabled yet.`
          : 'A recording has not been attached to this lesson yet.'}
      />
    </main>
  );
}
