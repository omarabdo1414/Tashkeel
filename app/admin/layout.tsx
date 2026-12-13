import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';
import { getSupabaseServerUser } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!await getSupabaseServerUser()) {
    redirect('/admin/signin');
  }

  return <AdminWorkspace displayName="Admin">{children}</AdminWorkspace>;
}
