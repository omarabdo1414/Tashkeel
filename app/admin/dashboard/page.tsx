import { Suspense } from 'react';
import AdminOverview from '@/components/features/admin/AdminOverview';
import OperationalState from '@/components/shared/OperationalState';

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<OperationalState kind={'loading'} label={'Loading platform overview...'} />}>
      <AdminOverview />
    </Suspense>
  );
}
