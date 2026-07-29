import AdminTeachersOverview from '@/components/features/admin/AdminTeachersOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminTeachersPage() {
  return <AdminTeachersOverview teachers={adminPreviewFixtures.teachers} />;
}
