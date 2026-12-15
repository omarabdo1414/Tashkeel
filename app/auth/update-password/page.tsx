'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowserClient } from '@/lib/auth/supabase-browser';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function UpdatePasswordPage() {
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
      setError('Password updates are unavailable right now. Please try again later.');
      setSaving(false);
      return;
    }
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) setError(updateError.message);
    else {
      setMessage('Your password has been updated. You can now sign in.');
      setPassword('');
      await supabase.auth.signOut();
    }
    setSaving(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Choose a new password</h1>
        <p className="mt-2 text-sm text-muted-foreground">Set a new password for your Tashkeel account.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">
            New password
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
            {saving ? 'Saving…' : 'Save new password'}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm">
          <Link href="/student/signin" className="text-primary underline">Return to sign in</Link>
        </p>
      </section>
    </main>
  );
}
