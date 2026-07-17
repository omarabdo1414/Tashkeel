import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminTeachersPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Teachers Management"
      route="/admin/teachers"
      componentName="AdminTeachersPage"
      description="Review teacher profiles, verification status, teaching load, and performance."
      backHref="/admin"
    />
  );
}
