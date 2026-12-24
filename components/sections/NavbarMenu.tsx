'use client';

import { useState, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CircleUserRound, Gauge, Globe, LogIn, Menu, UserPlus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref, type Locale } from '@/lib/i18n/messages';

export default function NavbarMenu({ dashboardHref, showGuestActions }: { dashboardHref?: string; showGuestActions: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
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

  const closeMenu = () => setMenuOpen(false);
  const navLinks = navItems.map((item) => (
    <li key={item.href} className="flex">
      <Link
        href={localizedHref(locale, item.href)}
        onClick={closeMenu}
        aria-current={isCurrent(item.href) ? 'page' : undefined}
        className="flex min-h-11 grow items-center whitespace-nowrap rounded-xl px-4 text-sm font-medium text-slate-900 transition-colors hover:bg-blue-100/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 aria-current:bg-blue-50 aria-current:font-semibold aria-current:text-blue-800 aria-current:hover:bg-blue-100/40 md:min-h-9 md:rounded-full md:px-5 md:text-base"
      >
        {item.label}
      </Link>
    </li>
  ));
  const languageLink = (
    <a
      href={localizedHref(otherLocale, pathWithoutLocale)}
      onClick={toggleLocale}
      aria-label={t('nav.language')}
      title={t('nav.language')}
      lang={otherLocale}
      className="inline-flex h-11 min-w-10 items-center gap-2 rounded-xl px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 md:h-10 md:justify-center md:rounded-full md:px-0 xl:px-3"
    >
      <Globe className="size-4.5" aria-hidden="true" />
      <span className="md:hidden xl:inline">{t('nav.language')}</span>
    </a>
  );
  const accountActions = dashboardHref ? (
    <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-4 text-white hover:bg-blue-700">
      <Link href={localizedHref(locale, dashboardHref)} onClick={closeMenu}>
        <Gauge size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
        {t('nav.dashboard')}
      </Link>
    </Button>
  ) : showGuestActions ? (
    <>
      <Button asChild variant="outline" size="sm" className="h-10 gap-2 rounded-full border-blue-200 bg-white px-4 text-blue-800 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-900">
        <Link href={localizedHref(locale, '/student/signin')} onClick={closeMenu}>
          <LogIn className="size-4" aria-hidden="true" />
          {t('nav.signIn')}
        </Link>
      </Button>
      <Button asChild size="sm" className="h-10 gap-2 rounded-full bg-blue-600 px-4 text-white shadow-sm hover:bg-blue-700">
        <Link href={localizedHref(locale, '/signup')} onClick={closeMenu}>
          <UserPlus className="size-4" aria-hidden="true" />
          {t('nav.signUp')}
        </Link>
      </Button>
    </>
  ) : null;

  return (
    <nav dir={direction} className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-6 md:h-16 md:gap-4 lg:px-8">
        <Link href={localizedHref(locale, '/')} onClick={closeMenu} className="inline-flex h-11 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 md:h-14">
          <Image
            src="/Tashkeel_Logo-removebg-preview.png"
            alt={t('nav.logoAlt')}
            width={56}
            height={56}
            priority
            className="size-11 object-contain md:size-14"
          />
        </Link>

        <ul className="hidden h-11 items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-50/80 px-1 md:flex">
          {navLinks}
        </ul>

        <div className="flex shrink-0 items-center gap-1 xl:gap-3">
          <div className="hidden md:flex">{languageLink}</div>
          <div className="hidden items-center gap-2 border-s border-slate-200 ps-3 xl:flex">
            {accountActions}
          </div>
          <div className={accountActions ? 'xl:hidden' : 'md:hidden'}>
            <Popover open={menuOpen} onOpenChange={setMenuOpen}>
              <PopoverTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="size-11 rounded-full text-slate-700 hover:bg-blue-50 hover:text-blue-800 data-[state=open]:bg-blue-50 data-[state=open]:text-blue-800 md:size-10">
                  <Menu className="size-5 md:hidden" aria-hidden="true" />
                  <CircleUserRound className="hidden size-5 md:block" aria-hidden="true" />
                  <span className="sr-only md:hidden">{t('nav.menu')}</span>
                  <span className="sr-only hidden md:inline">{t('dashboard.account')}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent dir={direction} align="end" sideOffset={8} collisionPadding={12} aria-label={t('nav.menu')} className={`flex w-72 max-w-[calc(100vw-1.5rem)] max-h-(--radix-popover-content-available-height) flex-col gap-2 overflow-y-auto rounded-xl p-2 md:w-48 ${accountActions ? 'xl:hidden' : 'md:hidden'}`}>
                <ul className="flex flex-col gap-1 md:hidden">{navLinks}</ul>
                <div className="flex flex-col border-t border-border pt-2 md:hidden">{languageLink}</div>
                {accountActions && (
                  <div className="flex flex-col gap-2 border-t border-border pt-2 md:border-0 md:pt-0">
                    {accountActions}
                  </div>
                )}
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
    </nav>
  );
}
