import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentProgressPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Progress"
      route="/student/progress"
      componentName="StudentProgressPage"
      description="Visualize learning hours, completed courses, streaks, points, and course progress."
      backHref="/student/dashboard"
    />
  );
}
