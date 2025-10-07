'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, ArrowLeft, GraduationCap, Users } from 'lucide-react';
import Link from 'next/link';

export default function SignUpPage() {
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | null>(null);

  const handleRoleSelect = (role: 'student' | 'teacher') => {
    setSelectedRole(role);
    
    // Redirect immediately to the appropriate dashboard
    if (role === 'student') {
      window.location.href = '/student/dashboard';
    } else {
      window.location.href = '/teacher/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
              <Code className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">EDS</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join EDS Platform</h1>
          <p className="text-gray-600">Choose your role to get started</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-center text-xl">Select Your Role</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Student Option */}
            <Button
              onClick={() => handleRoleSelect('student')}
              className="w-full h-20 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center space-x-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              disabled={selectedRole !== null}
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="font-bold">Join as Student</div>
                <div className="text-sm font-normal opacity-90">Learn and grow your skills</div>
              </div>
            </Button>

            {/* Teacher Option */}
            <Button
              onClick={() => handleRoleSelect('teacher')}
              className="w-full h-20 bg-orange-600 hover:bg-orange-700 text-white rounded-lg flex items-center justify-center space-x-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              disabled={selectedRole !== null}
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <div className="text-left">
                <div className="font-bold">Join as Teacher</div>
                <div className="text-sm font-normal opacity-90">Share your expertise</div>
              </div>
            </Button>

            {selectedRole && (
              <div className="text-center mt-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-sm font-medium">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                  Redirecting to {selectedRole} dashboard...
                </div>
              </div>
            )}

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link href="/student/signin" className="text-green-600 hover:underline font-medium">
                  Sign in as Student
                </Link>
                {' or '}
                <Link href="/teacher/signin" className="text-orange-600 hover:underline font-medium">
                  Sign in as Teacher
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}