'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowserClient } from '@/lib/auth/supabase-browser';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';

export default function UpdatePasswordPage() {
  const locale = useLocale();
  const t = useT();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError(t('auth.updateUnavailable'));
      setSaving(false);
      return;
    }
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) setError(updateError.message);
    else {
      setMessage(t('auth.passwordUpdated'));
      setPassword('');
      await supabase.auth.signOut();
    }
    setSaving(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold">{t('auth.updatePasswordTitle')}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t('auth.updatePasswordSubtitle')}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">
            {t('auth.newPassword')}
            <Input
              type="password"
              minLength={6}
              required
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2"
            />
          </label>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="text-sm text-primary">{message}</p>}
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? t('auth.saving') : t('auth.saveNewPassword')}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm">
          <Link href={`/${locale}/student/signin`} className="text-primary underline">{t('auth.returnToSignIn')}</Link>
        </p>
      </section>
    </main>
  );
}
