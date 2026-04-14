export interface TeacherDashboardUser {
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  totalStudents: number;
  activeCourses: number;
  completedSessions: number;
  monthlyRating: number;
  monthlyEarnings: number;
}

export interface TeacherClassRow {
  id: string;
  className: string;
  nextSession: string;
  students: number;
}
