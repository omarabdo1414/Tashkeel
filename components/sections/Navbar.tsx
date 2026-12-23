import NavbarMenu from './NavbarMenu';
import { dashboardForRole } from '@/lib/auth/roles';
import { getSupabaseViewer, type SupabaseViewer } from '@/lib/auth/server';

export default async function Navbar({ viewer }: { viewer?: SupabaseViewer }) {
  const currentViewer = viewer ?? await getSupabaseViewer();

  return (
    <NavbarMenu
      dashboardHref={currentViewer.profile ? dashboardForRole(currentViewer.profile.role) : undefined}
      showGuestActions={currentViewer.status === 'guest'}
    />
  );
}
