import StudentShell from '@/components/student/StudentShell';
import { SettingsContent } from '@/components/student/StudentSections';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';

export default async function StudentSettingsPage() {
  const profile = await getSupabaseProfile();
  if (!profile) return <OperationalState kind="error" title="Account information unavailable" message="Could not load your signed-in profile." />;
  return (
    <StudentShell displayName={profile.displayName || profile.email} roleLabel={profile.role === 'admin' ? 'Administrator' : 'Student'}>
      <SettingsContent displayName={profile.displayName} email={profile.email} />
    </StudentShell>
  );
}
