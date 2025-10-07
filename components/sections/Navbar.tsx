'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Code, User, GraduationCap, Users } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Courses', href: '#courses' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
              <Code className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EDS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Link href="/student/signin">
                <Button variant="ghost" size="sm" className="hover:text-green-600">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Student
                </Button>
              </Link>
              <Link href="/teacher/signin">
                <Button variant="ghost" size="sm" className="hover:text-orange-600">
                  <Users className="h-4 w-4 mr-2" />
                  Teacher
                </Button>
              </Link>
            </div>
            <Link href="/signup">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white rounded-full">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-green-100">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-700 hover:text-green-600 font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-green-100">
                <Link href="/student/signin">
                  <Button variant="ghost" size="sm" className="w-full justify-start hover:text-green-600">
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Student Portal
                  </Button>
                </Link>
                <Link href="/teacher/signin">
                  <Button variant="ghost" size="sm" className="w-full justify-start hover:text-orange-600">
                    <Users className="h-4 w-4 mr-2" />
                    Teacher Portal
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}