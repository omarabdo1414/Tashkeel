import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';
import { isSupabaseAuthConfigured } from '@/lib/auth/config';

export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }: { children: ReactNode }) {
  if (!isSupabaseAuthConfigured()) {
    redirect('/admin/signin');
  }

  return <AdminWorkspace displayName="Admin">{children}</AdminWorkspace>;
}
