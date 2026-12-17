"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import SingInTutor from "../../../public/assets/signing/Sign_in_Teacher.png";
import Navbar from "@/components/sections/Navbar";
import { dashboardForRole, signInWithPassword } from "@/lib/auth/service";
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { translateAuthError } from '@/lib/auth/ui';

export default function TeacherSignInPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useT();
  const localize = (path: string) => `/${locale}${path}`;
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = t('auth.emailRequired');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('auth.validEmail');
    }

    if (!formData.password) {
      newErrors.password = t('auth.passwordRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const result = await signInWithPassword(formData.email.trim(), formData.password);
    if (result.error) {
      setErrors({ submit: translateAuthError(result.error.message, t) });
      return;
    }
    router.replace(localize(dashboardForRole(result.role ?? 'student')));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-[#f2fbf8] to-[#eef5ff] px-4 pb-4 pt-24 md:flex md:items-center md:justify-center md:px-8 md:pb-8 md:pt-28">
      <Navbar />
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-4 lg:grid-cols-[0.95fr_1.2fr] md:gap-6">
        <section className="hidden lg:flex relative min-h-[220px] overflow-hidden rounded-[32px] bg-white">
          <Image
            src={SingInTutor}
            alt={t('auth.teacherSignInImageAlt')}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-contain object-center"
          />
        </section>

        <section className="flex flex-col justify-center rounded-[32px] bg-gradient-to-br from-white via-[#f7fffb] to-[#eff6ff] p-7 shadow-xl md:p-10">
          <h2 className="text-[44px] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#2b355a]">
            {t('auth.educatorWelcome')}
          </h2>
          <p className="mt-2 text-sm text-[#5f6990]">
            {t('auth.educatorDescription')}
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-[#4a5278]">
                {t('auth.institutionalEmail')}
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b94b4]" />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('auth.schoolEmailPlaceholder')}
                  className="h-11 w-full rounded-full border border-[#dbeafe] bg-white pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </label>

            <label className="block">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4a5278]">
                  {t('auth.password')}
                </span>
                <Link
                  href={localize('/teacher/forgot-password')}
                  className="text-[11px] font-semibold text-[#ea580c] hover:underline"
                >
                  {t('auth.forgotPassword')}
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b94b4]" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="********"
                  className="h-11 w-full rounded-full border border-[#dbeafe] bg-white pl-9 pr-11 text-sm text-slate-800 outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#93c5fd]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </label>

            <label className="flex items-center gap-2 text-sm text-[#6a7397]">
              <input
                name="rememberMe"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300 text-[#1d4ed8] focus:ring-[#1d4ed8]"
              />
              {t('auth.staySignedIn')}
            </label>

            {errors.submit && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                {errors.submit}
              </div>
            )}

            <button
              type="submit"
              className="h-12 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] text-base font-semibold text-white shadow-lg shadow-[#1d4ed8]/20 transition hover:brightness-110"
            >
              {t('auth.signInToDashboard')}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
