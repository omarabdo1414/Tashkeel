import AdminSettingsPanel from '@/components/features/admin/AdminSettingsPanel';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminSettingsPage() {
  return <AdminSettingsPanel settings={adminPreviewFixtures.settings} />;
}
