import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentSettingsPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Settings"
      route="/student/settings"
      componentName="StudentSettingsPage"
      description="Manage account settings, notifications, privacy, and learning preferences."
      backHref="/student/dashboard"
    />
  );
}
