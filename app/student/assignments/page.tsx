import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentAssignmentsPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Assignments"
      route="/student/assignments"
      componentName="StudentAssignmentsPage"
      description="Track pending assignments, due dates, submission states, and feedback."
      backHref="/student/dashboard"
    />
  );
}
