import englishMessages from '@/locales/en.json';
import arabicMessages from '@/locales/ar.json';

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export type TranslationKey = string;
export type TranslationValues = Record<string, string | number>;
export const localeCookieName = 'tashkeel_locale';

const dictionaries = {
  en: englishMessages,
  ar: arabicMessages,
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'ar';
}

export function localizedHref(locale: Locale, href: string) {
  if (!href.startsWith('/')) return href;
  const hashIndex = href.indexOf('#');
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';
  const beforeHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = beforeHash.indexOf('?');
  const pathname = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const suffix = queryIndex >= 0 ? beforeHash.slice(queryIndex) : '';
  const unlocalizedPath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  return `/${locale}${unlocalizedPath === '/' ? '' : unlocalizedPath}${suffix}${hash}`;
}

export function translate(
  locale: Locale,
  key: TranslationKey,
  values: TranslationValues = {},
) {
  const message = key.split('.').reduce<unknown>((current, segment) => {
    if (!current || typeof current !== 'object') return undefined;
    return (current as Record<string, unknown>)[segment];
  }, dictionaries[locale]);

  if (typeof message !== 'string') return key;

  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    message,
  );
}
