import AdminCoursesOverview from '@/components/features/admin/AdminCoursesOverview';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminCoursesPage() {
  return <AdminCoursesOverview courses={adminPreviewFixtures.courses} />;
}
