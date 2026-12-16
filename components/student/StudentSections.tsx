import PageHeader from '@/components/shared/PageHeader';

export function SettingsContent({ displayName, email }: { displayName: string; email: string }) {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Account information. Password reset will be available when the Supabase reset flow is enabled." />
      <section className="max-w-2xl rounded-lg border bg-card p-5" aria-labelledby="student-account">
        <h2 id="student-account" className="font-semibold">Account</h2>
        <dl className="mt-4 divide-y">
          <div className="py-3"><dt className="text-sm text-muted-foreground">Name</dt><dd className="mt-1 font-medium">{displayName || 'Not provided'}</dd></div>
          <div className="py-3"><dt className="text-sm text-muted-foreground">Email</dt><dd className="mt-1 font-medium">{email}</dd></div>
        </dl>
      </section>
    </div>
  );
}
