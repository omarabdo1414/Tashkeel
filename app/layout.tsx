import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Tashkeel',
  description: 'Master Education, Development & Skills with EDS. Join 10,000+ learners building real apps with expert mentors. Learn programming, AI, web development, and more.',
  keywords: 'education, development, skills, programming courses, web development, AI, machine learning, tech education, coding bootcamp, EDS',
  authors: [{ name: 'EDS Team' }],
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
