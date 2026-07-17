import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminReportsPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Reports"
      route="/admin/reports"
      componentName="AdminReportsPage"
      description="Analyze platform metrics, learning progress, feedback, and revenue reports."
      backHref="/admin"
    />
  );
}
