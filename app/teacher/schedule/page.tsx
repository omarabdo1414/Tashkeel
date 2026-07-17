import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherSchedulePage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Schedule"
      route="/teacher/schedule"
      componentName="TeacherSchedulePage"
      description="View and manage teaching sessions, availability, cancellations, and upcoming classes."
      backHref="/teacher/dashboard"
    />
  );
}
