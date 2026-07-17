import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentLessonPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  return (
    <RoutePlaceholder
      area="Student"
      title="Lesson Player"
      route={`/student/courses/${params.courseId}/lessons/${params.lessonId}`}
      componentName="StudentLessonPage"
      description="Display lesson content, video, resources, quizzes, and progress controls."
      backHref={`/student/courses/${params.courseId}`}
    />
  );
}
