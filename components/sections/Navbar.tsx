'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Languages, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localeCookieName, localizedHref, type Locale } from '@/lib/i18n/messages';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() ?? '/';
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en';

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
          <div className="hidden items-center space-x-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={localizedHref(locale, item.href)}
                className="font-medium text-gray-700 transition-colors duration-200 hover:text-green-600"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={localizedHref(otherLocale, pathname)}
              onClick={toggleLocale}
              className="inline-flex items-center gap-2 rounded-full border border-green-200 px-3 py-1.5 font-medium text-gray-700 transition-colors duration-200 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
              lang={otherLocale}
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              {t('nav.language')}
            </a>
            <Button asChild variant="outline" size="sm" className="rounded-full border-green-200 text-green-700 hover:bg-green-50">
              <Link href={localizedHref(locale, '/student/signin')}>{t('nav.signIn')}</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full bg-green-600 text-white hover:bg-green-700">
              <Link href={localizedHref(locale, '/signup')}>{t('nav.signUp')}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="relative z-20 md:hidden">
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
          <div className="fixed left-0 right-0 top-16 z-50 border-t border-green-100 bg-white px-4 py-4 shadow-lg md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={localizedHref(locale, item.href)}
                  className="py-2 font-medium text-gray-700 hover:text-green-600"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={localizedHref(otherLocale, pathname)}
                onClick={(event) => {
                  setIsOpen(false);
                  toggleLocale(event);
                }}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 px-3 py-2 font-medium text-gray-700 hover:bg-green-50 hover:text-green-700"
                lang={otherLocale}
              >
                <Languages className="h-4 w-4" aria-hidden="true" />
                {t('nav.language')}
              </a>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Button asChild variant="outline" size="sm" className="rounded-full border-green-200 text-green-700 hover:bg-green-50">
                  <Link href={localizedHref(locale, '/student/signin')} onClick={() => setIsOpen(false)}>{t('nav.signIn')}</Link>
                </Button>
                <Button asChild size="sm" className="rounded-full bg-green-600 text-white hover:bg-green-700">
                  <Link href={localizedHref(locale, '/signup')} onClick={() => setIsOpen(false)}>{t('nav.signUp')}</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
