import { getRequestLocale } from '@/lib/i18n/server';

export default async function CoursesLayout({ children }: { children: React.ReactNode }) {
  const locale = await getRequestLocale();
  return <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>{children}</div>;
}
