import AdminAuditTimeline from '@/components/features/admin/AdminAuditTimeline';
import { adminPreviewFixtures } from '@/lib/admin/fixtures';

export default function AdminAuditLogsPage() {
  return <AdminAuditTimeline entries={adminPreviewFixtures.auditLogs} />;
}
