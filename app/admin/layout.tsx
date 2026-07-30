import { ReactNode } from 'react';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';

export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminWorkspace displayName="Admin">{children}</AdminWorkspace>;
}
