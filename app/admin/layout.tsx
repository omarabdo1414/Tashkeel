import { ReactNode } from 'react';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';
import { requireDashboardRole } from '@/lib/session/guards';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireDashboardRole(['ADMIN'], undefined, '/admin/signin');

  return <AdminWorkspace displayName={session.displayName}>{children}</AdminWorkspace>;
}
