import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://www.youtube.com/@tashkeel-14', label: 'YouTube' },
  { icon: Instagram, href: 'https://www.instagram.com/tashkeel887/?hl=en', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61591802827064', label: 'Facebook' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="mb-6 flex items-center space-x-2 transition-opacity hover:opacity-80">
              <Image src="/Tashkeel_Logo-removebg-preview.png" alt="Tashkeel Logo" width={50} height={50} />
              <span className="text-xl font-bold">Tashkeel</span>
            </Link>
            <p className="mb-6 leading-relaxed text-gray-400">
              Practical programming courses for learners building their skills in Egypt.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 transition-colors duration-200 hover:bg-green-600"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Explore</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/courses" className="transition-colors hover:text-white">All Courses</Link></li>
              <li><Link href="/#about" className="transition-colors hover:text-white">About Tashkeel</Link></li>
              <li><Link href="/#contact" className="transition-colors hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Featured courses</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/courses/3" className="transition-colors hover:text-white">JavaScript for Beginners</Link></li>
              <li><Link href="/courses/4" className="transition-colors hover:text-white">React Basics</Link></li>
              <li><Link href="/courses/8" className="transition-colors hover:text-white">Unity Game Development</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">© 2026 Tashkeel. All rights reserved.</p>
          <p className="mt-4 text-sm text-gray-400 md:mt-0">Learn Anywhere, Grow Everywhere ❤️</p>
        </div>
      </div>
    </footer>
  );
}
