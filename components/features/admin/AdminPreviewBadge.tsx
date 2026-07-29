import { Eye } from 'lucide-react';

export default function AdminPreviewBadge(): JSX.Element {
  return (
    <span className={'badge badge-warning badge-soft gap-1.5 font-semibold'}>
      <Eye className={'h-3.5 w-3.5'} aria-hidden={'true'} />
      Preview data
    </span>
  );
}
