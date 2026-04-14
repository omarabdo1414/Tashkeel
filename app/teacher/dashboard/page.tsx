'use client';

import { useEffect, useState } from 'react';
import { Bell, BookOpen, Calendar, Code, DollarSign, Home, MessageCircle, User, ClipboardList, BarChart3, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import PageHeader from '@/components/shared/PageHeader';
import EmptyState from '@/components/shared/EmptyState';
import TeacherOverview from '@/components/features/teacher/dashboard/TeacherOverview';
import TeacherClassesPanel from '@/components/features/teacher/dashboard/TeacherClassesPanel';
import TeacherReportsPanel from '@/components/features/teacher/dashboard/TeacherReportsPanel';
import { NavItem } from '@/types/common';
import { TeacherDashboardUser } from '@/types/teacher';

const sidebarItems: NavItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'classes', label: 'My Classes', icon: BookOpen },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'payroll', label: 'Payroll', icon: DollarSign },
  { id: 'projects', label: 'Student Projects', icon: ClipboardList },
  { id: 'community', label: 'Community', icon: MessageCircle },
];

export default function TeacherDashboardPage() {
  const [user, setUser] = useState<TeacherDashboardUser | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    setTimeout(() => {
      setUser({
        firstName: 'Dr. Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@eds.com',
        profileImage: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        totalStudents: 245,
        activeCourses: 4,
        completedSessions: 128,
        monthlyRating: 4.9,
        monthlyEarnings: 8500,
      });
    }, 500);
  }, []);

  const handleSignOut = () => {
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/';
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-700">
            <Users className="h-8 w-8 animate-pulse text-white" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const pageTitles: Record<string, string> = {
    home: 'Teacher Dashboard',
    classes: 'My Classes',
    profile: 'Profile',
    schedule: 'Schedule',
    reports: 'Reports',
    payroll: 'Payroll',
    projects: 'Student Projects',
    community: 'Community',
    settings: 'Settings',
  };

  const pageSubtitles: Record<string, string> = {
    home: `Welcome back, ${user.firstName}! Manage your classes and students.`,
    classes: 'View your active classes and upcoming sessions.',
    profile: 'Keep your profile and teaching bio up to date.',
    schedule: 'Track all upcoming teaching sessions.',
    reports: 'Review monthly teaching quality metrics.',
    payroll: 'Check your earnings and payment history.',
    projects: 'Review student project submissions.',
    community: 'Stay connected with learners and fellow teachers.',
    settings: 'Manage account preferences and notifications.',
  };

  return (
    <DashboardShell
      backgroundClass="bg-orange-50"
      sidebar={
        <SidebarNav
          accent="orange"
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
                  <p className="text-sm text-gray-600">Senior Instructor</p>
                </div>
              </div>
              <div className="rounded-lg bg-orange-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-orange-700">Monthly Rating</span>
                  <span className="text-lg font-bold text-orange-600">{user.monthlyRating}</span>
                </div>
                <p className="text-xs text-orange-600">Based on {user.totalStudents} student reviews</p>
              </div>
            </>
          }
        />
      }
      header={
        <PageHeader
          title={pageTitles[activeTab] ?? 'Teacher Dashboard'}
          subtitle={pageSubtitles[activeTab]}
          actions={
            <Button variant="ghost" size="sm" className="hover:text-orange-600">
              <Bell className="h-4 w-4" />
            </Button>
          }
        />
      }
    >
      <div className="space-y-6">
        {activeTab === 'home' && <TeacherOverview user={user} />}
        {activeTab === 'classes' && <TeacherClassesPanel />}
        {activeTab === 'reports' && <TeacherReportsPanel />}
        {(activeTab === 'profile' ||
          activeTab === 'schedule' ||
          activeTab === 'payroll' ||
          activeTab === 'projects' ||
          activeTab === 'community' ||
          activeTab === 'settings') && (
          <EmptyState
            title={`No ${pageTitles[activeTab]} data yet`}
            description="This screen is scaffolded and ready to be connected to backend APIs in the next phase."
          />
        )}
      </div>
    </DashboardShell>
  );
}
