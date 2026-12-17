'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { translate, type Locale, type TranslationKey, type TranslationValues } from '@/lib/i18n/messages';

const LocaleContext = createContext<Locale>('en');

function localeFromPath(pathname: string) {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return firstSegment === 'en' || firstSegment === 'ar' ? firstSegment : null;
}

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? '';
  const locale = localeFromPath(pathname) ?? initialLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function useT() {
  const locale = useLocale();
  return (key: TranslationKey, values?: TranslationValues) => translate(locale, key, values);
}
