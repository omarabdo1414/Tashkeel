import { redirect } from 'next/navigation';
import { isSupabaseAuthConfigured } from '@/lib/auth/config';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseAuthConfigured()) {
    redirect('/student/signin');
  }

  return children;
}
