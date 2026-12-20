'use client';

import { Globe } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref } from '@/lib/i18n/messages';

export default function LanguageSwitch() {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname();
  const other = locale === 'en' ? 'ar' : 'en';

  return (
    <a
      href={localizedHref(other, pathname)}
      lang={other}
      hrefLang={other}
      className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-secondary hover:bg-primary-soft"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const url = new URL(window.location.href);
        url.pathname = localizedHref(other, url.pathname);
        window.location.assign(url);
      }}
    >
      <Globe className="size-4" aria-hidden="true" />
      {t('nav.language')}
    </a>
  );
}
