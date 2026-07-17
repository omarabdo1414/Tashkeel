import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentCalendarPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Calendar"
      route="/student/calendar"
      componentName="StudentCalendarPage"
      description="Show upcoming classes, assignment deadlines, project milestones, and reminders."
      backHref="/student/dashboard"
    />
  );
}
