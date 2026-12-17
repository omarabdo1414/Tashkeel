'use client';

import Image from 'next/image';
import Link from 'next/link';

import signUpImage from '../../public/assets/signing/sign-up_pic.png';
import Navbar from '@/components/sections/Navbar';



// Login validation
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { signUpStudent } from '@/lib/auth/service';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { translateAuthError } from '@/lib/auth/ui';

export default function SignUpPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const localize = (path: string) => `/${locale}${path}`;
  // SignUpSchema
  const SignupSchema = Yup.object({
    username: Yup.string().required(t('auth.userNameRequired')),
    email: Yup.string().email(t('auth.invalidEmail')).required(t('auth.emailRequired')),
    password: Yup.string().min(6, t('auth.passwordMinimum')).required(t('auth.passwordRequired')),
  })

  const initialValues = {
    username: "",
    email: "",
    password: "",
  }

  const handelSignUp = async (values: typeof initialValues) => {
    const result = await signUpStudent(values.username.trim(), values.email.trim(), values.password);
    if (result.error) {
      toast.error(translateAuthError(result.error.message, t));
      return;
    }
    if (result.confirmationRequired) {
      toast.success(t('auth.accountCheckEmail'));
      router.replace(localize('/student/signin'));
      return;
    }
    toast.success(t('auth.accountReady'));
    router.replace(localize('/student/dashboard'));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-[#f2fbf8] to-[#eef5ff] px-3 pb-3 pt-24 sm:px-4 sm:pb-4 md:px-7 md:pb-7 md:pt-28">
      <Navbar />
      <div className="mx-auto grid justify-center min-h-[calc(100vh-6.75rem)] w-full max-w-7xl rounded-[20px] bg-white p-4 shadow-xl shadow-[#1d4ed8]/10 sm:min-h-[calc(100vh-7rem)] sm:p-5 md:min-h-[calc(100vh-8.75rem)] md:rounded-[24px] md:grid-cols-[1fr_1fr] md:gap-8 md:p-8">
        <section className="flex flex-col justify-center items-center py-1 sm:py-2 md:py-8">
          <Image 
            src={signUpImage}
            alt={t('auth.signUpImageAlt')}
            className="object-contain w-full h-full"
          />
        </section>

        <section className="flex items-center justify-center py-3 sm:py-4 md:py-0">
          <div className="w-full max-w-xl rounded-[28px] bg-gradient-to-br from-white via-[#f7fffb] to-[#eff6ff] p-5 shadow-xl shadow-[#14532d]/10 sm:p-6 md:rounded-[32px] md:p-9">
            <h2 className="text-[clamp(2.25rem,7vw,3.25rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-slate-900 md:text-[40px]">
              {t('auth.createAccountTitle')}
            </h2>
            <p className="mt-1.5 text-[15px] text-slate-600 sm:mt-2 sm:text-base">{t('auth.createAccountSubtitle')}</p>

            <Formik onSubmit={handelSignUp} initialValues={initialValues} validationSchema={SignupSchema}>
              {({ isSubmitting }) => (
              <Form className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
              <div className="block">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">{t('auth.userName')}</span>
                  <Field
                    name="username"
                    id="username"
                    type="text"
                    placeholder={t('auth.userNamePlaceholder')}
                    className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd] sm:h-12"
                  />
                  <ErrorMessage name="username" component="div" className="text-red-500 text-sm mt-1" />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">{t('auth.emailAddress')}</span>
                <Field
                name="email"
                  id="email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder')}
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd] sm:h-12"
                />
                <ErrorMessage name="email" component="div" className="mt-1 text-sm text-error" />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">{t('auth.secretPassword')}</span>
                <Field
                name="password"
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd] sm:h-12"
                />
                <ErrorMessage name="password" component="div" className="mt-1 text-sm text-error" />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 h-12 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#1d4ed8] via-[#16a34a] to-[#15803d] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/25 transition hover:brightness-110 sm:h-14"
              >
                {isSubmitting ? t('auth.creatingAccount') : t('auth.letsStart')}
              </button>
              </Form>
              )}
            </Formik>

            <p className="mt-6 text-center text-sm text-slate-600">
              {t('auth.haveAccount')}{' '}
              <Link href={localize('/student/signin')} className="font-semibold text-[#ea580c] hover:underline">
                {t('auth.signInHere')}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
