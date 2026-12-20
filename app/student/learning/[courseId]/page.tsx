import StudentCoursePlayer from '@/components/student/StudentCoursePlayer';

export default async function StudentCourseDetailPage({ params, searchParams }: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ lesson?: string | string[] }>;
}) {
  const [{ courseId }, { lesson }] = await Promise.all([params, searchParams]);
  return <StudentCoursePlayer courseId={courseId} lessonId={typeof lesson === 'string' ? lesson : undefined} />;
}
