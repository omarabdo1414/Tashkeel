export interface StudentDashboardUser {
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  points: number;
  streak: number;
  enrolledCourses: number;
  completedCourses: number;
  totalHours: number;
}

export interface StudentCourseRow {
  id: string;
  course: string;
  progress: string;
  status: 'In Progress' | 'Completed';
}
