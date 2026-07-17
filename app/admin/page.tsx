import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminHomePage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Admin Home"
      route="/admin"
      componentName="AdminHomePage"
      description="Entry point for platform administration and operational shortcuts."
    />
  );
}
