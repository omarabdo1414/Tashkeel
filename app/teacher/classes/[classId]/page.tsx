import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherClassDetailPage({ params }: { params: { classId: string } }) {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Class Details"
      route={`/teacher/classes/${params.classId}`}
      componentName="TeacherClassDetailPage"
      description="Manage a class roster, sessions, resources, attendance, and learner progress."
      backHref="/teacher/classes"
    />
  );
}
