'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Code, 
  BookOpen, 
  Users, 
  Calendar,
  DollarSign,
  Star,
  LogOut,
  Settings,
  Bell,
  Home,
  ClipboardList,
  User,
  MessageCircle,
  BarChart3,
  FileText,
  Clock,
  TrendingUp,
  Award,
  Download,
  Eye
} from 'lucide-react';
import Link from 'next/link';

export default function TeacherDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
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
        expertise: ['React', 'Node.js', 'Python', 'AI/ML'],
        experience: '8 years',
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSignOut = () => {
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/';
  };

  const sidebarItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'classes', label: 'My Classes', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'payroll', label: 'Payroll', icon: DollarSign },
    { id: 'projects', label: 'Student Projects', icon: ClipboardList },
    { id: 'community', label: 'Community', icon: MessageCircle },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-orange-700 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 flex">
      {/* Sidebar - Fixed positioning */}
      <div className="fixed left-0 top-0 w-64 h-full bg-white shadow-lg border-r border-orange-100 z-40 overflow-y-auto">
        <div className="p-6">
          <Link href="/" className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
              <Code className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EDS</span>
          </Link>

          {/* User Profile */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.profileImage} alt={user.firstName} />
                <AvatarFallback>{user.firstName[0]}{user.lastName[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-gray-900">{user.firstName} {user.lastName}</h3>
                <p className="text-sm text-gray-600">Senior Instructor</p>
              </div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-orange-700">Monthly Rating</span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-orange-500 fill-current mr-1" />
                  <span className="text-lg font-bold text-orange-600">{user.monthlyRating}</span>
                </div>
              </div>
              <p className="text-xs text-orange-600">Based on {user.totalStudents} student reviews</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 mb-8">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-orange-100 text-orange-700 border-r-2 border-orange-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Actions - Fixed at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-orange-100 bg-white">
          <div className="space-y-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full justify-start hover:text-orange-600"
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="w-full justify-start hover:text-red-600">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content - Adjusted for fixed sidebar */}
      <div className="flex-1 ml-64 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-orange-100 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'home' && 'Teacher Dashboard'}
                {activeTab === 'classes' && 'My Classes'}
                {activeTab === 'profile' && 'Profile & Information'}
                {activeTab === 'schedule' && 'Teaching Schedule'}
                {activeTab === 'reports' && 'Session Reports'}
                {activeTab === 'payroll' && 'Payroll & Earnings'}
                {activeTab === 'projects' && 'Student Projects'}
                {activeTab === 'community' && 'Community'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-gray-600">
                {activeTab === 'home' && `Welcome back, ${user.firstName}! Manage your classes and students.`}
                {activeTab === 'classes' && 'View and manage your assigned classes and sessions'}
                {activeTab === 'profile' && 'Manage your profile information and expertise'}
                {activeTab === 'schedule' && 'View your upcoming teaching sessions'}
                {activeTab === 'reports' && 'Monthly session quality reports and feedback'}
                {activeTab === 'payroll' && 'Track your earnings and payment history'}
                {activeTab === 'projects' && 'Review and grade student project submissions'}
                {activeTab === 'community' && 'Connect with students and fellow teachers'}
                {activeTab === 'settings' && 'Manage your account settings and preferences'}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="hover:text-orange-600">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          {activeTab === 'home' && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="border-orange-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Students</p>
                        <p className="text-2xl font-bold text-gray-900">{user.totalStudents}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Active Courses</p>
                        <p className="text-2xl font-bold text-gray-900">{user.activeCourses}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Sessions Completed</p>
                        <p className="text-2xl font-bold text-gray-900">{user.completedSessions}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Monthly Earnings</p>
                        <p className="text-2xl font-bold text-gray-900">${user.monthlyEarnings}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Upcoming Sessions */}
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Today's Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center p-4 bg-orange-50 rounded-lg">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4 flex-1">
                        <h3 className="font-semibold text-gray-900">Full-Stack Web Development</h3>
                        <p className="text-sm text-gray-600">React Components & State Management</p>
                        <p className="text-sm text-orange-600">2:00 PM - 4:00 PM • 24 students</p>
                      </div>
                      <Button size="sm" className="ml-4 bg-orange-600 hover:bg-orange-700">
                        Join Session
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'classes' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-orange-100">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">Full-Stack Web Development</h3>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">24 enrolled students</p>
                    <p className="text-sm text-gray-600 mb-4">Next session: Today 2:00 PM</p>
                    <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700">
                      Manage Class
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Personal Information</h4>
                      <p className="text-gray-600">Name: {user.firstName} {user.lastName}</p>
                      <p className="text-gray-600">Email: {user.email}</p>
                      <p className="text-gray-600">Experience: {user.experience}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {user.expertise.map((skill: string) => (
                          <Badge key={skill} variant="outline" className="border-orange-200 text-orange-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>This Week's Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-7 gap-4 text-center">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                        <div key={day} className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-2">{day}</h4>
                          <div className="space-y-2">
                            <div className="text-xs bg-orange-100 text-orange-800 p-2 rounded">
                              2:00 PM<br />Web Dev
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Monthly Session Quality Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600 mb-2">{user.monthlyRating}</div>
                      <p className="text-gray-600">Average Rating</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">96%</div>
                      <p className="text-gray-600">Attendance Rate</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600 mb-2">89%</div>
                      <p className="text-gray-600">Completion Rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'payroll' && (
            <div className="space-y-6">
              {/* Earnings Overview */}
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                    Earnings Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">${user.monthlyEarnings}</div>
                      <p className="text-gray-600">This Month</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">$24,500</div>
                      <p className="text-gray-600">Last 3 Months</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">$95,000</div>
                      <p className="text-gray-600">This Year</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { month: 'January 2025', hours: 85, amount: 8500, status: 'Paid', date: '2025-02-01' },
                      { month: 'December 2024', hours: 78, amount: 7800, status: 'Paid', date: '2025-01-01' },
                      { month: 'November 2024', hours: 82, amount: 8200, status: 'Paid', date: '2024-12-01' },
                    ].map((payment, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">{payment.month}</h4>
                          <p className="text-sm text-gray-600">{payment.hours} hours • Paid on {payment.date}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-bold text-green-600">${payment.amount}</p>
                            <Badge className={payment.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                              {payment.status}
                            </Badge>
                          </div>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-orange-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">E-commerce Project</h3>
                    <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Student: John Doe</p>
                  <p className="text-sm text-gray-600 mb-4">Submitted: 2 days ago</p>
                  <Button size="sm" variant="outline" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    Review Project
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="space-y-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Recent Student Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">John Doe</p>
                        <p className="text-sm text-gray-600">How do I implement authentication in React?</p>
                        <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Reply
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <Card className="border-orange-100">
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Profile Settings</h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        <User className="h-4 w-4 mr-2" />
                        Edit Profile Information
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Settings className="h-4 w-4 mr-2" />
                        Change Password
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Bell className="h-4 w-4 mr-2" />
                        Notification Preferences
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Teaching Settings</h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Update Hourly Rate
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Calendar className="h-4 w-4 mr-2" />
                        Availability Settings
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Account Actions</h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                      <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                        <LogOut className="h-4 w-4 mr-2" />
                        Deactivate Account
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}