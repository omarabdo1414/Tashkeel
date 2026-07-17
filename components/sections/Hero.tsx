'use client';

import { Button } from '@/components/ui/button';
import { Play, ChevronRight, Code2, Cpu, Database, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-16">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Floating Tech Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 float-animation" style={{ animationDelay: '0s' }}>
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <Code2 className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="absolute top-40 right-20 float-animation" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
            <Cpu className="h-6 w-6 text-orange-600" />
          </div>
        </div>
        <div className="absolute bottom-40 left-20 float-animation" style={{ animationDelay: '4s' }}>
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
            <Database className="h-7 w-7 text-green-600" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 float-animation" style={{ animationDelay: '1s' }}>
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <Globe className="h-5 w-5 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            Join 1000+ Active Learners
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Learn Anywhere,{' '}
            <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
              Grow Everywhere
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Master Education, Development & Skills with <span className="text-orange-600 font-bold">Tashkeel</span>.
            Build real-world projects with expert mentors and advance your tech career.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl transition-all duration-100"
            asChild
          >
            <a href="#courses">
              Browse Courses
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white pl-1 pr-8 py-2 text-lg font-semibold rounded-full transition-all duration-100 group flex items-center gap-3"
            asChild
          >
            <Link href="/demo">
              <span className="bg-orange-500 text-white rounded-full p-2 flex items-center justify-center">
                <Play className="h-5 w-5" />
              </span>
              Watch Demo
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">1000+</div>
            <div className="text-gray-600 font-medium">Active Learners</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">95%</div>
            <div className="text-gray-600 font-medium">Student Satisfaction</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-green-100">
            <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">12+</div>
            <div className="text-gray-600 font-medium">Courses</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}