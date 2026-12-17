'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { dashboardForRole, signInWithPassword } from '@/lib/auth/service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { translateAuthError } from '@/lib/auth/ui';

export default function ModeratorSignInPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const localize = (path: string) => `/${locale}${path}`;
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await signInWithPassword(identifier.trim(), password);
    if (result.error) setError(translateAuthError(result.error.message, t));
    else router.replace(localize(dashboardForRole(result.role ?? 'student')));
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-foreground">{t('auth.moderatorTitle')}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t('auth.moderatorDescription')}</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-foreground">
            {t('auth.email')}
            <Input
              className="mt-1"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <p className="text-right text-sm"><Link href={localize('/moderator/forgot-password')} className="text-primary underline">{t('auth.forgotPassword')}</Link></p>
          <label className="block text-sm font-medium text-foreground">
            {t('auth.password')}
            <Input
              className="mt-1"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">{error}</p>}
          <Button className="w-full" type="submit">
            {t('auth.signIn')}
          </Button>
        </form>
      </section>
    </main>
  );
}
