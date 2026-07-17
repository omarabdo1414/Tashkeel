import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminDashboardPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Admin Dashboard"
      route="/admin/dashboard"
      componentName="AdminDashboardPage"
      description="Track platform activity, signups, courses, revenue, and system health."
      backHref="/admin"
    />
  );
}
