'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useRouter } from 'next/navigation';
import * as Yup from 'yup';
import toast from 'react-hot-toast';

import signInImage from '../../../public/assets/signing/Sign-In_Image.png';
import Navbar from '@/components/sections/Navbar';
import domain from '@/store/index';


const SigninSchema = Yup.object({
  identifier: Yup.string().trim().required('Username or email is required'),
  password: Yup.string().required('Password is required'),
});

const initialValues = {
  identifier: '',
  password: '',
};

export default function StudentSignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values: typeof initialValues) => {
    
    const url = `${domain}api/auth/local`;
      await axios.post(url, {
        identifier: values.identifier.trim(),
        password: values.password,
        populate: "*"
      }).then((res) => {
        console.log(res);
        const user = res.data.user;
        console.log(user.system_role);
        if (user.system_role === "Student" || user.system_role === "App Admin") {
          router.push('/student/dashboard');
          toast.success('Welcome back!');
        }
      }).catch((error) => {
        console.log(error);
        const message = axios.isAxiosError(error)
          ? error.response?.data?.error?.message ?? 'Unable to sign in.'
          : 'Unable to sign in.';
        toast.error(message);
      })
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-[#f2fbf8] to-[#eef5ff] p-4 md:p-8">
      <Navbar />
      <div className="mx-auto grid w-full max-w-6xl gap-4 rounded-[24px] mt-10 bg-white p-4 shadow-xl shadow-[#1d4ed8]/10 md:grid-cols-[1.2fr_0.88fr] md:gap-6 md:p-6">
        <section className="relative overflow-hidden rounded-[28px] p-7 md:p-10">
          <div>
            <Image src={signInImage.src} alt="Sign In Image" fill className='object-cover w-full h-full' />
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-6 md:p-8">
          <h2 className="text-[42px] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#0a1d4d]">Welcome Back!</h2>
          <p className="mt-2 text-sm text-slate-600">Sign in to continue your journey.</p>

          <Formik initialValues={initialValues} validationSchema={SigninSchema} onSubmit={handleSubmit}>
            {({ isSubmitting }) => (
          <Form className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-700">Username or Email</span>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Field
                  name="identifier"
                  id="identifier"
                  type="text"
                  placeholder="Enter your username or email"
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
              </div>
              <ErrorMessage name="identifier" component="p" className="mt-1 text-xs text-error" />
            </label>

            <label className="block">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Password</span>
                <Link href="/student/forgot-password" className="text-[11px] font-semibold text-[#ea580c] hover:underline">
                  Forgot password?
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
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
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
              className="mt-1 h-12 w-full rounded-full bg-[#1d4ed8] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </Form>
            )}
          </Formik>

          <div className="mt-6 text-center">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Or continue with</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button type="button" className="h-11 rounded-full border border-[#c7d2fe] bg-[#eff6ff] text-sm font-semibold text-[#1a2454]">
                GOOGLE
              </button>
              <button type="button" className="h-11 rounded-full border border-[#bbf7d0] bg-[#f0fdf4] text-sm font-semibold text-[#1a2454]">
                School ID
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-semibold text-[#ea580c] hover:underline">
              Create one for free
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
