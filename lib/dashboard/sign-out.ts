'use client';

import { signOutSupabase } from '@/lib/auth/service';
import { toast } from 'sonner';

export async function signOutDashboard(destination = '/') {
  const { error } = await signOutSupabase();
  if (error) {
    toast.error(error.message);
    return;
  }
  window.location.assign(destination);
}
