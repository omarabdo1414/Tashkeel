import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
