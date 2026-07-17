import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentMessagesPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Messages"
      route="/student/messages"
      componentName="StudentMessagesPage"
      description="Show conversations with instructors, classmates, and course teams."
      backHref="/student/dashboard"
    />
  );
}
