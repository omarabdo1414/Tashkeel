'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';

import signInImage from '../../../public/assets/signing/Sign-In_Image.png';
import Navbar from '@/components/sections/Navbar';
import { dashboardForRole, signInWithPassword } from '@/lib/auth/service';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { translateAuthError } from '@/lib/auth/ui';

const initialValues = {
  identifier: '',
  password: '',
};

export default function StudentSignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const localize = (path: string) => `/${locale}${path}`;
  const SigninSchema = Yup.object({
    identifier: Yup.string().trim().required(t('auth.identifierRequired')),
    password: Yup.string().required(t('auth.passwordRequired')),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    const result = await signInWithPassword(values.identifier.trim(), values.password);
    if (result.error) {
      toast.error(translateAuthError(result.error.message, t));
      return;
    }
    const next = new URLSearchParams(window.location.search).get('next');
    const role = result.role ?? 'student';
    router.replace(role === 'student' && next && /^\/(en|ar)\/courses\/[a-z0-9][a-z0-9-]*$/.test(next)
      ? next : localize(dashboardForRole(role)));
  };
  return (
    <main className="min-h-screen bg-linear-to-br from-white via-[#f2fbf8] to-[#eef5ff] px-4 pb-4 pt-24 md:px-8 md:pb-8 md:pt-28">
      <Navbar />
      <div className="mx-auto grid w-full max-w-6xl gap-4 rounded-3xl bg-white p-4 shadow-xl shadow-[#1d4ed8]/10 md:grid-cols-[1.2fr_0.88fr] md:gap-6 md:p-6">
        <section className="relative overflow-hidden rounded-[28px] p-7 md:p-10">
          <div>
            <Image src={signInImage.src} alt={t('auth.signInImageAlt')} fill className='object-cover w-full h-full' />
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-6 md:p-8">
          <h2 className="text-[42px] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#0a1d4d]">{t('auth.welcomeBack')}</h2>
          <p className="mt-2 text-sm text-slate-600">{t('auth.continueJourney')}</p>

          <Formik initialValues={initialValues} validationSchema={SigninSchema} onSubmit={handleSubmit}>
            {({ isSubmitting }) => (
          <Form className="mt-6 space-y-4">
            <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-slate-700">{t('auth.email')}</span>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Field
                  name="identifier"
                  id="identifier"
                  type="text"
                  placeholder={t('auth.enterEmail')}
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
              </div>
              <ErrorMessage name="identifier" component="p" className="mt-1 text-xs text-error" />
            </label>

            <label className="block">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">{t('auth.password')}</span>
                <Link href={localize('/student/forgot-password')} className="text-[11px] font-semibold text-[#ea580c] hover:underline">
                  {t('auth.forgotPassword')}
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Field
                  name="password"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="********"
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white pl-9 pr-11 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <ErrorMessage name="password" component="p" className="mt-1 text-xs text-error" />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 h-12 w-full cursor-pointer rounded-full bg-[#1d4ed8] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? t('auth.signingIn') : t('auth.signIn')}
            </button>
          </Form>
            )}
          </Formik>

          <div className="mt-6 text-center">
            <p className="mt-3 text-sm text-slate-500">{t('auth.useEmailPassword')}</p>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            {t('auth.noAccount')}{' '}
            <Link href={localize('/signup')} className="font-semibold text-[#ea580c] hover:underline">
              {t('auth.createOneFree')}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
