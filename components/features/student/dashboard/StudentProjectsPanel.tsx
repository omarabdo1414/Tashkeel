import { FolderOpen } from 'lucide-react';
import EmptyState from '@/components/shared/EmptyState';

export default function StudentProjectsPanel() {
  return (
    <EmptyState
      icon={<FolderOpen className="h-10 w-10 text-green-600" />}
      title="No project submissions yet"
      description="Start a course project and submit it here for instructor review."
      actionLabel="Browse Courses"
      onAction={() => {
        window.location.href = '/#courses';
      }}
    />
  );
}
