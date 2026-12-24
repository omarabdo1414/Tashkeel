import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { LocaleProvider } from '@/components/i18n/LocaleProvider';
import { DashboardSidebarProvider } from '@/components/layout/DashboardSidebarProvider';
import { getRequestLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Tashkeel',
  description: 'Practical programming courses for learners building real skills.',
  keywords: 'programming courses, web development, coding, technology education',
  authors: [{ name: 'Tashkeel' }],
  openGraph: {
    title: 'Tashkeel',
    description: 'Transform your career with expert-led tech courses and real-world projects.',
    type: 'website',
  },
  icons: {
    icon: '/Tashkeel_Logo-removebg-preview.png',
    apple: '/Tashkeel_Logo-removebg-preview.png',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale} className="scroll-smooth" suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <LocaleProvider initialLocale={locale}>
          <DashboardSidebarProvider>{children}</DashboardSidebarProvider>
        </LocaleProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
