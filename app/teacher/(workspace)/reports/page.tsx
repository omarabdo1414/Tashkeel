import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherReportsPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Reports"
      route="/teacher/reports"
      componentName="TeacherReportsPage"
      description="Review ratings, session counts, learner feedback, hours, and teaching quality metrics."
      backHref="/teacher/dashboard"
    />
  );
}
