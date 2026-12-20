import StudentCoursePlayer from '@/components/student/StudentCoursePlayer';

export default async function StudentLessonPage({ params }: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;
  return <StudentCoursePlayer courseId={courseId} lessonId={lessonId} />;
}
