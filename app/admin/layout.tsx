import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import AdminWorkspace from '@/components/features/admin/AdminWorkspace';
import { getSupabaseProfile } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const profile = await getSupabaseProfile();
  if (!profile) {
    redirect('/admin/signin');
  }
  if (profile.role !== 'admin') redirect(`/${profile.role === 'instructor' ? 'teacher' : profile.role}/dashboard`);

  return <AdminWorkspace displayName={profile.displayName}>{children}</AdminWorkspace>;
}
