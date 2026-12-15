'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/auth/supabase-browser';

interface PasswordResetFormProps {
  role: 'Student' | 'Teacher' | 'Admin' | 'Moderator';
  signInHref: string;
}

export default function PasswordResetForm({ role, signInHref }: PasswordResetFormProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setError('');
    setIsSubmitting(true);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Password recovery is not available right now. Please try again later.');
      setIsSubmitting(false);
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/auth/update-password`,
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      setMessage('If an account exists for this email, a password reset link is on its way.');
      setEmail('');
    }
    setIsSubmitting(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-[#f2fbf8] to-[#eef5ff] px-4 pb-4 pt-24 md:flex md:items-center md:justify-center md:px-8 md:pb-8 md:pt-28">
      <section className="mx-auto w-full max-w-xl rounded-[32px] bg-gradient-to-br from-white via-[#f7fffb] to-[#eff6ff] p-7 shadow-xl md:p-10">
        <h1 className="text-[44px] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#2b355a]">
          Reset your password
        </h1>
        <p className="mt-2 text-sm text-[#5f6990]">
          Enter your {role.toLowerCase()}{' '}account&apos;s email and we&apos;ll send you a reset link.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold text-[#4a5278]">Email address</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b94b4]" />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                required
                className="h-11 w-full rounded-full border border-[#dbeafe] bg-white pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
              />
            </div>
          </label>

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          {message && <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6a7397]">
          Remember your password?{' '}
          <Link href={signInHref} className="font-semibold text-[#ea580c] hover:underline">
            Back to sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
