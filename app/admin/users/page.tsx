import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminUsersPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Users Management"
      route="/admin/users"
      componentName="AdminUsersPage"
      description="Manage student and teacher accounts, status, roles, and verification."
      backHref="/admin"
    />
  );
}
