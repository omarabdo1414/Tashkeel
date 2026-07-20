import CourseVideoPage from '@/components/student/CourseVideoPage';

export default async function StudentLessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = await params;

  return <CourseVideoPage courseId={courseId} lessonId={lessonId} />;
}
