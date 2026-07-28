import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default async function TeacherClassDetailPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;

  return (
    <RoutePlaceholder
      area="Teacher"
      title="Class Details"
      route={`/teacher/classes/${classId}`}
      componentName="TeacherClassDetailPage"
      description="Manage a class roster, sessions, resources, attendance, and learner progress."
      backHref="/teacher/classes"
    />
  );
}
