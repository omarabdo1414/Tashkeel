'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Gauge, Globe, LogIn, Menu, UserPlus, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localeCookieName, localizedHref, type Locale } from '@/lib/i18n/messages';

export default function NavbarMenu({ dashboardHref, showGuestActions }: {
  dashboardHref?: string;
  showGuestActions: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() ?? '/';
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en';
  const dashboardButton = dashboardHref ? (
    <Button asChild size="sm" className="h-10 gap-2 rounded-lg bg-blue-600 px-4 text-white hover:bg-blue-700">
      <Link href={localizedHref(locale, dashboardHref)} onClick={() => setIsOpen(false)}>
        <Gauge size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />{t('nav.dashboard')}
      </Link>
    </Button>
  ) : null;

  const toggleLocale = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const pathWithoutLocale = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
    const destination = new URL(window.location.href);
    destination.pathname = `/${otherLocale}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;
    document.cookie = `${localeCookieName}=${otherLocale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    window.location.assign(destination.toString());
  };

  const navItems = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/#about' },
    { label: t('nav.courses'), href: '/courses' },
    { label: t('nav.tracks'), href: '/tracks' },
    { label: t('nav.contact'), href: '/#contact' },
  ];

  return (
    <nav dir={locale === 'ar' ? 'rtl' : 'ltr'} className="fixed top-0 z-50 w-full border-b border-green-100 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={localizedHref(locale, '/')} className="flex items-center space-x-2 transition-opacity hover:opacity-80">
            <Image
              src="/Tashkeel_Logo-removebg-preview.png"
              alt={t('nav.logoAlt')}
              width={70}
              height={70}
              priority
              className="object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            <div className="flex items-center gap-5">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={localizedHref(locale, item.href)}
                  className="font-medium text-gray-700 transition-colors duration-200 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3 border-s border-gray-200 ps-4">
              <a
                href={localizedHref(otherLocale, pathname)}
                onClick={toggleLocale}
                aria-label={t('nav.language')}
                title={t('nav.language')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 text-blue-700 transition-colors duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                lang={otherLocale}
              >
                <Globe className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
              {dashboardButton ?? (showGuestActions && <div className="flex items-center gap-1.5">
                <Button asChild variant="outline" size="sm" className="h-10 gap-2 rounded-full border-blue-200 bg-white px-4 text-blue-800 transition-all duration-200 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-900">
                  <Link href={localizedHref(locale, '/student/signin')}>
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    {t('nav.signIn')}
                  </Link>
                </Button>
                <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-4 text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md">
                  <Link href={localizedHref(locale, '/signup')}>
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    {t('nav.signUp')}
                  </Link>
                </Button>
              </div>)}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="relative z-20 lg:hidden">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-expanded={isOpen}
              aria-label={isOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              onClick={() => setIsOpen((open) => !open)}
              className="relative z-20"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="fixed left-0 right-0 top-16 z-50 border-t border-green-100 bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={localizedHref(locale, item.href)}
                  className="py-2 font-medium text-gray-700 transition-colors hover:text-blue-700"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <a
                  href={localizedHref(otherLocale, pathname)}
                  onClick={(event) => {
                    setIsOpen(false);
                    toggleLocale(event);
                  }}
                  aria-label={t('nav.language')}
                  title={t('nav.language')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  lang={otherLocale}
                >
                  <Globe className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
                {dashboardButton ?? (showGuestActions && <div className="flex items-center gap-1.5">
                  <Button asChild variant="outline" size="sm" className="h-10 gap-2 rounded-full border-blue-200 bg-white px-3 text-blue-800 transition-all duration-200 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-900">
                    <Link href={localizedHref(locale, '/student/signin')} onClick={() => setIsOpen(false)}>
                      <LogIn className="h-4 w-4" aria-hidden="true" />
                      {t('nav.signIn')}
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-3 text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md">
                    <Link href={localizedHref(locale, '/signup')} onClick={() => setIsOpen(false)}>
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      {t('nav.signUp')}
                    </Link>
                  </Button>
                </div>)}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
