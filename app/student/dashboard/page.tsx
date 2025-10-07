'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Code, 
  BookOpen, 
  Trophy, 
  Clock, 
  Users, 
  Star,
  Play,
  ChevronRight,
  LogOut,
  User,
  Settings,
  Bell,
  Home,
  FolderOpen,
  MessageCircle,
  TrendingUp,
  Calendar,
  Target,
  Download,
  Eye
} from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    setTimeout(() => {
      setUser({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        profileImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        enrolledCourses: 3,
        completedCourses: 1,
        totalHours: 45,
        streak: 7,
        level: 'Intermediate',
        points: 2450,
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSignOut = () => {
    document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = '/';
  };

  const sidebarItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'community', label: 'Community', icon: MessageCircle },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Code className="h-8 w-8 text-white animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 flex">
      {/* Sidebar - Fixed positioning */}
      <div className="fixed left-0 top-0 w-64 h-full bg-white shadow-lg border-r border-green-100 z-40 overflow-y-auto">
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
                <p className="text-sm text-gray-600">{user.level} Student</p>
              </div>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-700">Learning Points</span>
                <span className="text-lg font-bold text-green-600">{user.points}</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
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
                    ? 'bg-green-100 text-green-700 border-r-2 border-green-600'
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
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-green-100 bg-white">
          <div className="space-y-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full justify-start hover:text-green-600"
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
        <header className="bg-white shadow-sm border-b border-green-100 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'home' && 'Dashboard'}
                {activeTab === 'courses' && 'My Courses'}
                {activeTab === 'progress' && 'Learning Progress'}
                {activeTab === 'projects' && 'My Projects'}
                {activeTab === 'community' && 'Community'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-gray-600">
                {activeTab === 'home' && `Welcome back, ${user.firstName}! Continue your learning journey.`}
                {activeTab === 'courses' && 'Manage and track your enrolled courses'}
                {activeTab === 'progress' && 'Track your learning achievements and milestones'}
                {activeTab === 'projects' && 'View and manage your course projects'}
                {activeTab === 'community' && 'Connect with teachers and fellow students'}
                {activeTab === 'settings' && 'Manage your account settings and preferences'}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="hover:text-green-600">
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
                <Card className="border-green-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
                        <p className="text-2xl font-bold text-gray-900">{user.enrolledCourses}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Trophy className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Completed</p>
                        <p className="text-2xl font-bold text-gray-900">{user.completedCourses}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Learning Hours</p>
                        <p className="text-2xl font-bold text-gray-900">{user.totalHours}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-100">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Star className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Day Streak</p>
                        <p className="text-2xl font-bold text-gray-900">{user.streak}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Continue Learning */}
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle>Continue Learning</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center p-4 bg-green-50 rounded-lg">
                      <img
                        src="https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
                        alt="Course"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="ml-4 flex-1">
                        <h3 className="font-semibold text-gray-900">Full-Stack Web Development</h3>
                        <p className="text-sm text-gray-600">React, Node.js, PostgreSQL</p>
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">65% complete</p>
                        </div>
                      </div>
                      <Button size="sm" className="ml-4 bg-green-600 hover:bg-green-700">
                        <Play className="h-4 w-4 mr-2" />
                        Continue
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Course cards would go here */}
              <Card className="border-green-100">
                <CardContent className="p-6">
                  <img
                    src="https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400&h=200"
                    alt="Course"
                    className="w-full h-32 rounded-lg object-cover mb-4"
                  />
                  <h3 className="font-semibold text-gray-900 mb-2">Full-Stack Web Development</h3>
                  <p className="text-sm text-gray-600 mb-4">Progress: 65%</p>
                  <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                    Continue Learning
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="space-y-6">
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle>Learning Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
                      <p className="text-gray-600">Overall Progress</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
                      <p className="text-gray-600">Certificates Earned</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">4.8</div>
                      <p className="text-gray-600">Average Score</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-green-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">E-commerce Website</h3>
                    <Badge className="bg-green-100 text-green-800">Completed</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">Built with React and Node.js</p>
                  <Button size="sm" variant="outline" className="w-full">
                    <Eye className="h-4 w-4 mr-2" />
                    View Project
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'community' && (
            <div className="space-y-6">
              <Card className="border-green-100">
                <CardHeader>
                  <CardTitle>Recent Discussions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100" />
                        <AvatarFallback>SC</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Sarah Chen</p>
                        <p className="text-sm text-gray-600">How do you handle state management in large React apps?</p>
                        <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <Card className="border-green-100">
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
                    <h4 className="font-semibold text-gray-900 mb-4">Learning Settings</h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        <Target className="h-4 w-4 mr-2" />
                        Learning Goals
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Calendar className="h-4 w-4 mr-2" />
                        Study Schedule
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Account Actions</h4>
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Export Progress Data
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