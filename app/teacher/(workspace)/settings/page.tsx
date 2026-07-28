import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherSettingsPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Settings"
      route="/teacher/settings"
      componentName="TeacherSettingsPage"
      description="Manage account preferences, notifications, security, and teaching settings."
      backHref="/teacher/dashboard"
    />
  );
}
