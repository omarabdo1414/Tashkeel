import { cookies, headers } from 'next/headers';
import { isLocale, localeCookieName, type Locale } from '@/lib/i18n/messages';

export const localeHeaderName = 'x-tashkeel-locale';

export async function getRequestLocale(): Promise<Locale> {
  const requestHeaders = await headers();
  const headerLocale = requestHeaders.get(localeHeaderName);
  if (isLocale(headerLocale)) return headerLocale;

  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(localeCookieName)?.value;
  return isLocale(cookieLocale) ? cookieLocale : 'en';
}
