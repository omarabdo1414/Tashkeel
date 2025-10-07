// Database schema and connection utilities
// This would typically connect to PostgreSQL or MySQL

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  userType: 'student' | 'teacher';
  subscribeNewsletter: boolean;
  createdAt: string;
  updatedAt?: string;
  lastLogin?: string;
  emailVerified: boolean;
  isActive: boolean;
  profileImage?: string;
  bio?: string;
  skills?: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  price: number;
  originalPrice?: number;
  teacherId: string;
  techTags: string[];
  rating: number;
  studentsCount: number;
  isPopular: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt?: string;
  syllabus?: CourseLesson[];
}

export interface CourseLesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number; // in minutes
  order: number;
  isPreview: boolean;
  resources?: LessonResource[];
}

export interface LessonResource {
  id: string;
  lessonId: string;
  title: string;
  type: 'pdf' | 'link' | 'code' | 'quiz';
  url: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: string;
  completedAt?: string;
  progressPercent: number; // 0-100
  currentLessonId?: string;
  certificateIssued: boolean;
}

export interface Session {
  id: string;
  courseId: string;
  teacherId: string;
  dateTime: string;
  duration: number; // in minutes
  title: string;
  description?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  attendeeCount?: number;
}

export interface Project {
  id: string;
  studentId: string;
  courseId: string;
  title: string;
  description: string;
  repoUrl?: string;
  submittedAt: string;
  status: 'submitted' | 'reviewed' | 'approved' | 'needs_revision';
  teacherFeedback?: string;
  grade?: number;
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  courseId?: string; // if related to a specific course
}

export interface SessionReport {
  id: string;
  teacherId: string;
  month: string; // YYYY-MM format
  sessionCount: number;
  avgRating: number;
  totalHours: number;
  studentFeedback: string[];
  createdAt: string;
}

export interface PayrollRecord {
  id: string;
  teacherId: string;
  month: string; // YYYY-MM format
  totalHours: number;
  hourlyRate: number;
  totalPaid: number;
  status: 'pending' | 'paid';
  paidAt?: string;
  paymentMethod?: string;
}

export interface Teacher {
  id: string;
  userId: string;
  bio: string;
  expertise: string[];
  experience: string;
  hourlyRate: number;
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    website?: string;
  };
  rating: number;
  studentsCount: number;
  coursesCount: number;
  isVerified: boolean;
  joinedAt: string;
}

export interface Student {
  id: string;
  userId: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  points: number;
  streak: number;
  joinedAt: string;
  interests: string[];
}

// Database connection (would be implemented with actual DB)
export class Database {
  static async connect() {
    // Connect to PostgreSQL/MySQL
    console.log('Database connected');
  }

  static async disconnect() {
    // Disconnect from database
    console.log('Database disconnected');
  }

  // User operations
  static async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    // Implementation would insert into users table
    throw new Error('Not implemented');
  }

  static async getUserByEmail(email: string, userType: string): Promise<User | null> {
    // Implementation would query users table
    throw new Error('Not implemented');
  }

  static async getUserById(id: string): Promise<User | null> {
    // Implementation would query users table
    throw new Error('Not implemented');
  }

  static async updateUser(id: string, updates: Partial<User>): Promise<User> {
    // Implementation would update users table
    throw new Error('Not implemented');
  }

  // Course operations
  static async getCourses(filters?: {
    level?: string;
    techTag?: string;
    teacherId?: string;
    limit?: number;
    offset?: number;
  }): Promise<Course[]> {
    // Implementation would query courses table
    throw new Error('Not implemented');
  }

  static async getCourseById(id: string): Promise<Course | null> {
    // Implementation would query courses table with joins
    throw new Error('Not implemented');
  }

  static async createCourse(courseData: Omit<Course, 'id' | 'createdAt'>): Promise<Course> {
    // Implementation would insert into courses table
    throw new Error('Not implemented');
  }

  // Enrollment operations
  static async enrollStudent(studentId: string, courseId: string): Promise<Enrollment> {
    // Implementation would insert into enrollments table
    throw new Error('Not implemented');
  }

  static async getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
    // Implementation would query enrollments with course data
    throw new Error('Not implemented');
  }

  static async updateProgress(enrollmentId: string, progressPercent: number, currentLessonId?: string): Promise<void> {
    // Implementation would update enrollment progress
    throw new Error('Not implemented');
  }

  // Session operations
  static async createSession(sessionData: Omit<Session, 'id'>): Promise<Session> {
    throw new Error('Not implemented');
  }

  static async getTeacherSessions(teacherId: string, startDate?: string, endDate?: string): Promise<Session[]> {
    throw new Error('Not implemented');
  }

  // Project operations
  static async submitProject(projectData: Omit<Project, 'id' | 'submittedAt'>): Promise<Project> {
    throw new Error('Not implemented');
  }

  static async getStudentProjects(studentId: string): Promise<Project[]> {
    throw new Error('Not implemented');
  }

  static async getTeacherProjects(teacherId: string): Promise<Project[]> {
    throw new Error('Not implemented');
  }

  // Message operations
  static async sendMessage(messageData: Omit<Message, 'id' | 'timestamp' | 'isRead'>): Promise<Message> {
    throw new Error('Not implemented');
  }

  static async getUserMessages(userId: string): Promise<Message[]> {
    throw new Error('Not implemented');
  }

  // Report operations
  static async createSessionReport(reportData: Omit<SessionReport, 'id' | 'createdAt'>): Promise<SessionReport> {
    throw new Error('Not implemented');
  }

  static async getTeacherReports(teacherId: string): Promise<SessionReport[]> {
    throw new Error('Not implemented');
  }

  // Payroll operations
  static async createPayrollRecord(payrollData: Omit<PayrollRecord, 'id'>): Promise<PayrollRecord> {
    throw new Error('Not implemented');
  }

  static async getTeacherPayroll(teacherId: string): Promise<PayrollRecord[]> {
    throw new Error('Not implemented');
  }
}

// SQL Schema for PostgreSQL (Updated to match documentation)
export const SQL_SCHEMA = `
-- Users table (supports both students and teachers)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('student', 'teacher')),
  avatar TEXT,
  subscribe_newsletter BOOLEAN DEFAULT false,
  email_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  UNIQUE(email, user_type)
);

-- Teachers table (extended profile for teachers)
CREATE TABLE teachers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  expertise TEXT[] NOT NULL,
  experience TEXT NOT NULL,
  hourly_rate DECIMAL(10,2) DEFAULT 0,
  social_links JSONB,
  rating DECIMAL(3,2) DEFAULT 0,
  students_count INTEGER DEFAULT 0,
  courses_count INTEGER DEFAULT 0,
  is_verified BOOLEAN DEFAULT false,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Students table (extended profile for students)
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  level VARCHAR(20) DEFAULT 'Beginner' CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  points INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  interests TEXT[],
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT NOT NULL,
  image TEXT NOT NULL,
  level VARCHAR(20) NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  duration VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  teacher_id UUID REFERENCES teachers(id),
  tech_tags TEXT[] NOT NULL,
  rating DECIMAL(3,2) DEFAULT 0,
  students_count INTEGER DEFAULT 0,
  is_popular BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Course lessons table
CREATE TABLE course_lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  video_url TEXT,
  duration INTEGER NOT NULL, -- in minutes
  order_index INTEGER NOT NULL,
  is_preview BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lesson resources table
CREATE TABLE lesson_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID REFERENCES course_lessons(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('pdf', 'link', 'code', 'quiz')),
  url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enrollments table
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  progress_percent INTEGER DEFAULT 0 CHECK (progress_percent >= 0 AND progress_percent <= 100),
  current_lesson_id UUID REFERENCES course_lessons(id),
  certificate_issued BOOLEAN DEFAULT false,
  UNIQUE(student_id, course_id)
);

-- Sessions table (for scheduled classes)
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES teachers(id) ON DELETE CASCADE,
  date_time TIMESTAMP NOT NULL,
  duration INTEGER NOT NULL, -- in minutes
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  attendee_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects table (student submissions)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  repo_url TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewed', 'approved', 'needs_revision')),
  teacher_feedback TEXT,
  grade INTEGER CHECK (grade >= 0 AND grade <= 100)
);

-- Messages table (communication between users)
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  to_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_read BOOLEAN DEFAULT false,
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL
);

-- Session reports table (teacher performance tracking)
CREATE TABLE session_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID REFERENCES teachers(id) ON DELETE CASCADE,
  month VARCHAR(7) NOT NULL, -- YYYY-MM format
  session_count INTEGER NOT NULL,
  avg_rating DECIMAL(3,2) NOT NULL,
  total_hours INTEGER NOT NULL,
  student_feedback TEXT[],
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(teacher_id, month)
);

-- Payroll table (teacher payments)
CREATE TABLE payroll (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID REFERENCES teachers(id) ON DELETE CASCADE,
  month VARCHAR(7) NOT NULL, -- YYYY-MM format
  total_hours INTEGER NOT NULL,
  hourly_rate DECIMAL(10,2) NOT NULL,
  total_paid DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  paid_at TIMESTAMP,
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(teacher_id, month)
);

-- Indexes for better performance
CREATE INDEX idx_users_email_type ON users(email, user_type);
CREATE INDEX idx_courses_teacher ON courses(teacher_id);
CREATE INDEX idx_courses_level ON courses(level);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_sessions_teacher_date ON sessions(teacher_id, date_time);
CREATE INDEX idx_projects_student ON projects(student_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_messages_users ON messages(from_user_id, to_user_id);
CREATE INDEX idx_payroll_teacher_month ON payroll(teacher_id, month);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE payroll ENABLE ROW LEVEL SECURITY;

-- RLS Policies (basic examples)
CREATE POLICY "Users can read own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Students can read own enrollments" ON enrollments
  FOR SELECT USING (student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));

CREATE POLICY "Students can read own projects" ON projects
  FOR SELECT USING (student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));

CREATE POLICY "Teachers can read assigned projects" ON projects
  FOR SELECT USING (course_id IN (SELECT id FROM courses WHERE teacher_id IN (SELECT id FROM teachers WHERE user_id = auth.uid())));
`;