import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentCoursesPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="My Courses"
      route="/student/courses"
      componentName="StudentCoursesPage"
      description="Show enrolled courses, progress, current lessons, and completion status."
      backHref="/student/dashboard"
    />
  );
}
