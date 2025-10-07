import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EDS - Education, Development & Skills | Learn Anywhere, Grow Everywhere',
  description: 'Master Education, Development & Skills with EDS. Join 10,000+ learners building real apps with expert mentors. Learn programming, AI, web development, and more.',
  keywords: 'education, development, skills, programming courses, web development, AI, machine learning, tech education, coding bootcamp, EDS',
  authors: [{ name: 'EDS Team' }],
  openGraph: {
    title: 'EDS - Education, Development & Skills | Learn Anywhere, Grow Everywhere',
    description: 'Transform your career with expert-led tech courses and real-world projects.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans">{children}</body>
    </html>
  );
}