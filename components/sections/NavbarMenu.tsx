'use client';

import { useState, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CircleUserRound, Gauge, Globe, LogIn, UserPlus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref, type Locale } from '@/lib/i18n/messages';

export default function NavbarMenu({ dashboardHref, showGuestActions }: { dashboardHref?: string; showGuestActions: boolean }) {
  const [accountOpen, setAccountOpen] = useState(false);
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() ?? '/';
  const pathWithoutLocale = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en';
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  const toggleLocale = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const destination = new URL(window.location.href);
    destination.pathname = localizedHref(otherLocale, pathWithoutLocale);
    window.location.assign(destination.toString());
  };

  const navItems = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.courses'), href: '/courses' },
    // { label: t('nav.tracks'), href: '/tracks' },
    // { label: t('nav.about'), href: '/#about' },
    { label: t('nav.contact'), href: '/#contact' },
  ];
  const isCurrent = (href: string) => href === '/'
    ? pathWithoutLocale === '/'
    : !href.includes('#') && (pathWithoutLocale === href || pathWithoutLocale.startsWith(`${href}/`));

  const closeAccount = () => setAccountOpen(false);
  const accountActions = dashboardHref ? (
    <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-4 text-white hover:bg-blue-700">
      <Link href={localizedHref(locale, dashboardHref)} onClick={closeAccount}>
        <Gauge size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
        {t('nav.dashboard')}
      </Link>
    </Button>
  ) : showGuestActions ? (
    <>
      <Button asChild variant="outline" size="sm" className="h-10 gap-2 rounded-full border-blue-200 bg-white px-4 text-blue-800 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-900">
        <Link href={localizedHref(locale, '/student/signin')} onClick={closeAccount}>
          <LogIn className="size-4" aria-hidden="true" />
          {t('nav.signIn')}
        </Link>
      </Button>
      <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-4 text-white shadow-sm hover:bg-blue-700">
        <Link href={localizedHref(locale, '/signup')} onClick={closeAccount}>
          <UserPlus className="size-4" aria-hidden="true" />
          {t('nav.signUp')}
        </Link>
      </Button>
    </>
  ) : null;

  return (
    <nav dir={direction} className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-3 sm:px-6 md:h-16 md:flex-nowrap md:gap-4 lg:px-8">
        <Link href={localizedHref(locale, '/')} className="inline-flex h-11 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 md:h-14">
          <Image
            src="/Tashkeel_Logo-removebg-preview.png"
            alt={t('nav.logoAlt')}
            width={56}
            height={56}
            priority
            className="size-11 object-contain md:size-14"
          />
        </Link>

        <ul className="order-last flex h-11 w-full items-center justify-between gap-0.5 rounded-full border border-slate-200 bg-slate-50/80 px-1 md:order-0 md:w-auto md:justify-center md:gap-1">
          {navItems.map((item) => (
            <li key={item.href} className="flex">
              <Link
                href={localizedHref(locale, item.href)}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
                className="flex min-h-9 items-center whitespace-nowrap rounded-full px-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-100/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 aria-current:bg-blue-50 aria-current:font-bold aria-current:text-blue-800 aria-current:hover:bg-blue-100/40 sm:px-4 sm:text-base"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1 xl:gap-3">
          <a
            href={localizedHref(otherLocale, pathWithoutLocale)}
            onClick={toggleLocale}
            aria-label={t('nav.language')}
            title={t('nav.language')}
            lang={otherLocale}
            className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-full text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 xl:px-3"
          >
            <Globe className="size-4.5" aria-hidden="true" />
            <span className="hidden xl:inline">{t('nav.language')}</span>
          </a>
          <div className="hidden items-center gap-2 border-s border-slate-200 ps-3 xl:flex">
            {accountActions}
          </div>
          {accountActions && <div className="xl:hidden">
            <Popover open={accountOpen} onOpenChange={setAccountOpen}>
              <PopoverTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="size-10 rounded-full text-slate-700 hover:bg-blue-50 hover:text-blue-800" aria-label={t('dashboard.account')}>
                  <CircleUserRound className="size-5" aria-hidden="true" />
                </Button>
              </PopoverTrigger>
              <PopoverContent dir={direction} align="end" sideOffset={8} aria-label={t('dashboard.account')} className="mt-11 flex w-48 flex-col gap-2 p-2 md:mt-0 xl:hidden">
                {accountActions}
              </PopoverContent>
            </Popover>
          </div>}
        </div>
      </div>
    </nav>
  );
}
