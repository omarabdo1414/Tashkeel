'use client';

import { useEffect, useState } from 'react';
import { Bell, BookOpen, Code, Home, MessageCircle, TrendingUp, User, FolderOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import PageHeader from '@/components/shared/PageHeader';
import StudentOverview from '@/components/features/student/dashboard/StudentOverview';
import StudentCoursesPanel from '@/components/features/student/dashboard/StudentCoursesPanel';
import StudentProjectsPanel from '@/components/features/student/dashboard/StudentProjectsPanel';
import EmptyState from '@/components/shared/EmptyState';
import { NavItem } from '@/types/common';
import { StudentDashboardUser } from '@/types/student';

const sidebarItems: NavItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'community', label: 'Community', icon: MessageCircle },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function StudentDashboardPage() {
  const [user, setUser] = useState<StudentDashboardUser | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    setTimeout(() => {
      setUser({
        firstName: 'John',
        lastName: 'Doe',
        email: 'student@example.com',
        profileImage:
          'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        level: 'Intermediate',
        points: 1250,
        streak: 15,
        enrolledCourses: 6,
        completedCourses: 2,
        totalHours: 84,
      });
    }, 500);
  }, []);

  const handleSignOut = () => {
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/';
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-700">
            <Code className="h-8 w-8 animate-pulse text-white" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const pageTitles: Record<string, string> = {
    home: 'Dashboard',
    courses: 'My Courses',
    progress: 'Learning Progress',
    projects: 'My Projects',
    community: 'Community',
    profile: 'Profile',
    settings: 'Settings',
  };

  const pageSubtitles: Record<string, string> = {
    home: `Welcome back, ${user.firstName}! Continue your learning journey.`,
    courses: 'Track your course progress and continue learning.',
    progress: 'Review your points, streak, and milestones.',
    projects: 'Manage your project submissions and feedback.',
    community: 'Connect with classmates and mentors.',
    profile: 'Manage your account and public profile.',
    settings: 'Update your preferences and notifications.',
  };

  return (
    <DashboardShell
      backgroundClass="bg-green-50"
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeTab}
          items={sidebarItems}
          onTabChange={setActiveTab}
          onSettings={() => setActiveTab('settings')}
          onSignOut={handleSignOut}
          profile={
            <>
              <div className="mb-4 flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user.profileImage} alt={user.firstName} />
                  <AvatarFallback>
                    {user.firstName[0]}
                    {user.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">{user.level} Student</p>
                </div>
              </div>
              <div className="rounded-lg bg-green-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-green-700">Learning Points</span>
                  <span className="text-lg font-bold text-green-600">{user.points}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-green-200">
                  <div className="h-2 w-3/4 rounded-full bg-green-600" />
                </div>
              </div>
            </>
          }
        />
      }
      header={
        <PageHeader
          title={pageTitles[activeTab] ?? 'Dashboard'}
          subtitle={pageSubtitles[activeTab]}
          actions={
            <Button variant="ghost" size="sm" className="hover:text-green-600">
              <Bell className="h-4 w-4" />
            </Button>
          }
        />
      }
    >
      <div className="space-y-6">
        {activeTab === 'home' && <StudentOverview user={user} />}
        {activeTab === 'courses' && <StudentCoursesPanel />}
        {activeTab === 'projects' && <StudentProjectsPanel />}
        {(activeTab === 'progress' || activeTab === 'community' || activeTab === 'profile' || activeTab === 'settings') && (
          <EmptyState
            title={`No ${pageTitles[activeTab]} data yet`}
            description="This area is scaffolded and ready to connect with API data in the next phase."
          />
        )}
      </div>
    </DashboardShell>
  );
}
