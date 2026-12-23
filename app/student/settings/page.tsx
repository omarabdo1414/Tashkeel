import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import StudentShell from '@/components/student/StudentShell';
import { SettingsContent } from '@/components/student/StudentSections';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';

export default async function StudentSettingsPage() {
  const locale = await getRequestLocale();
  const profile = await getSupabaseProfile();
  if (!profile) return <OperationalState kind="error" title={translate(locale, 'learner.profileError')} message={translate(locale, 'learningPilot.loadError')} />;
  return (
    <StudentShell displayName={profile.displayName || profile.email} roleLabel={translate(locale, profile?.role === 'admin' ? 'dashboard.admin' : 'dashboard.studentRole')}>
      <SettingsContent displayName={profile.displayName} email={profile.email} />
    </StudentShell>
  );
}
