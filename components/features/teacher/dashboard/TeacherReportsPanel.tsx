import { FileText } from 'lucide-react';
import EmptyState from '@/components/shared/EmptyState';

export default function TeacherReportsPanel() {
  return (
    <EmptyState
      icon={<FileText className="h-10 w-10 text-orange-600" />}
      title="No monthly reports generated"
      description="Reports will appear here after your first month of sessions is completed."
    />
  );
}
