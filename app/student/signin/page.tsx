'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, EyeOff, Lock, User } from 'lucide-react';

import signInImage from '../../../public/assets/signing/Sign-In_Image.png';
import Navbar from '@/components/sections/Navbar';

export default function StudentSignInPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          rememberMe: formData.rememberMe,
          userType: 'student',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/student/dashboard';
      } else {
        setErrors({ submit: data.message || 'Invalid email or password' });
      }
    } catch (error) {
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setIsLoading(false);
    }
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-slate-700">Username or Email</span>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className="h-11 w-full rounded-xl border border-[#dbeafe] bg-white pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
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
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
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
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </label>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300 text-[#1d4ed8] focus:ring-[#1d4ed8]"
              />
              Keep me signed in
            </label>

            {errors.submit && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">{errors.submit}</div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 h-12 w-full rounded-full bg-[#1d4ed8] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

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