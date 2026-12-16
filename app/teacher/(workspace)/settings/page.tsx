import OperationalState from '@/components/shared/OperationalState';
import PageHeader from '@/components/shared/PageHeader';
import { getSupabaseProfile } from '@/lib/auth/server';

export default async function TeacherSettingsPage() {
  const profile = await getSupabaseProfile();
  if (!profile) return <OperationalState kind="error" title="Account information unavailable" message="Could not load your signed-in profile." />;
  return (
    <div className="space-y-5">
      <PageHeader title="Settings" subtitle="Account information. Password reset will be available when the Supabase reset flow is enabled." />
      <section className="max-w-2xl rounded-lg border bg-card p-5" aria-labelledby="teacher-account">
        <h2 id="teacher-account" className="font-semibold">Account</h2>
        <dl className="mt-4 divide-y">
          <div className="py-3"><dt className="text-sm text-muted-foreground">Name</dt><dd className="mt-1 font-medium">{profile.displayName || 'Not provided'}</dd></div>
          <div className="py-3"><dt className="text-sm text-muted-foreground">Email</dt><dd className="mt-1 font-medium">{profile.email}</dd></div>
          <div className="py-3"><dt className="text-sm text-muted-foreground">Role</dt><dd className="mt-1 font-medium">{profile.role}</dd></div>
        </dl>
      </section>
    </div>
  );
}
