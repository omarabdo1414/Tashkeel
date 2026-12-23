import 'server-only';

import type {
  AccountStatus,
  AdminOverview,
  ApplicationRole,
  CourseReviewDecisionInput,
  CourseReviewDecisionResult,
  DashboardUser,
  ListReviewQueueQuery,
  ListUsersQuery,
  ModeratorOverview,
  PaginatedResult,
  ReviewQueueItem,
} from '../../types/dashboard';
export type { DashboardUser, ListReviewQueueQuery, ListUsersQuery, ReviewQueueItem } from '../../types/dashboard';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { isUuid } from '@/lib/learning/recording';

export interface DashboardService {
  getAdminOverview(): Promise<AdminOverview>;
  getModeratorOverview(): Promise<ModeratorOverview>;
  getTeacherCourses(): Promise<TeacherCourseSummary[]>;
  getTeacherStudents(studentId?: string): Promise<TeacherStudentProgress[]>;
  getTeacherStudentDetails(studentId: string): Promise<TeacherStudentDetails[]>;
  getStudentCourses(): Promise<StudentCourseSummary[]>;
  listEnrollments(): Promise<EnrollmentRow[]>;
  listPayments(): Promise<PaymentRow[]>;
  listAdminCourses(): Promise<AdminCourseRow[]>;
  listUsers(query?: ListUsersQuery): Promise<PaginatedResult<DashboardUser>>;
  listReviewQueue(query?: ListReviewQueueQuery): Promise<PaginatedResult<ReviewQueueItem>>;
  changeUserRole(id: string, role: ApplicationRole): Promise<DashboardUser>;
  changeAccountStatus(id: string, status: AccountStatus, reason: string): Promise<DashboardUser>;
  decideCourseReview(input: CourseReviewDecisionInput): Promise<CourseReviewDecisionResult>;
}

export interface TeacherCourseSummary {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  coverImageUrl: string | null;
  status: string;
  lessonCount: number;
  activeStudentCount: number;
}

export interface TeacherStudentProgress {
  id: string;
  studentId: string;
  courseId: string;
  courseTitle: string;
  displayName: string;
  email: string;
  completedLessons: number;
  totalLessons: number;
}

export interface TeacherStudentDetails extends TeacherStudentProgress {
  completed: Array<{ id: string; title: string }> | null;
}

export interface StudentCourseSummary {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string | null;
  coverImageUrl: string | null;
  status: string;
  completedLessons: number;
  totalLessons: number | null;
  nextLesson: { id: string; title: string } | null;
}

export interface EnrollmentRow {
  id: string;
  studentId: string;
  courseId: string;
  studentName: string | null;
  studentEmail: string | null;
  courseTitle: string | null;
  status: string;
  createdAt: string;
}

export interface PaymentRow {
  id: string;
  method: string;
  amountEgp: number;
  status: string;
  createdAt: string;
}

export interface AdminCourseRow {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  status: string;
  priceEgp: number | null;
  updatedAt: string;
}

const MUTATION_UNAVAILABLE = 'Dashboard mutations are unavailable until their Supabase workflow is implemented.';
const DATA_UNAVAILABLE = 'Dashboard data is unavailable. Check the Supabase connection and permissions.';

function pageResult<T>(items: T[], query: { page?: number; pageSize?: number }): PaginatedResult<T> {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.max(1, query.pageSize ?? 20);
  const total = items.length;
  return {
    data: items.slice((page - 1) * pageSize, page * pageSize),
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

async function exactCount(
  table: 'users' | 'courses' | 'tracks' | 'enrollments' | 'payments' | 'lessons',
  column?: string,
  value?: string,
) {
  const supabase = await getSupabaseServerClient();
  if (!supabase) throw new Error(DATA_UNAVAILABLE);

  let query = supabase.from(table).select('*', { count: 'exact', head: true });
  if (column && value) query = query.eq(column, value);
  const { count, error } = await query;
  if (error || count === null) throw new Error(DATA_UNAVAILABLE);
  return count;
}

async function requireSupabase() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) throw new Error(DATA_UNAVAILABLE);
  return supabase;
}

export const dashboardService: DashboardService = {
  async getAdminOverview() {
    const [
      totalUsers,
      totalStudents,
      totalInstructors,
      totalModerators,
      draftCourses,
      publishedCourses,
      comingSoonCourses,
      totalTracks,
      totalEnrollments,
      pendingPayments,
    ] = await Promise.all([
      exactCount('users'),
      exactCount('users', 'role', 'student'),
      exactCount('users', 'role', 'instructor'),
      exactCount('users', 'role', 'moderator'),
      exactCount('courses', 'status', 'draft'),
      exactCount('courses', 'status', 'published'),
      exactCount('courses', 'status', 'coming_soon'),
      exactCount('tracks'),
      exactCount('enrollments'),
      exactCount('payments', 'status', 'pending'),
    ]);

    return {
      totalUsers,
      totalStudents,
      totalInstructors,
      totalModerators,
      draftCourses,
      publishedCourses,
      comingSoonCourses,
      totalTracks,
      totalEnrollments,
      pendingPayments,
    };
  },
  async getModeratorOverview() {
    const [draftCourses, comingSoonCourses, pendingPayments, totalStudents] = await Promise.all([
      exactCount('courses', 'status', 'draft'),
      exactCount('courses', 'status', 'coming_soon'),
      exactCount('payments', 'status', 'pending'),
      exactCount('users', 'role', 'student'),
    ]);
    return { coursesAwaitingReview: draftCourses + comingSoonCourses, pendingPayments, totalStudents };
  },
  async getTeacherCourses() {
    const profile = await getSupabaseProfile();
    if (!profile) throw new Error('Your profile is unavailable. Sign in again and retry.');
    const supabase = await requireSupabase();
    const { data: assignments, error: assignmentError } = await supabase
      .from('course_instructors')
      .select('course_id')
      .eq('instructor_id', profile.id);
    if (assignmentError) throw new Error(DATA_UNAVAILABLE);
    const courseIds = [...new Set((assignments ?? []).map(({ course_id }) => course_id))];
    if (courseIds.length === 0) return [];

    const { data: courses, error: coursesError } = await supabase
      .from('courses')
      .select('id,title,description,category,cover_image_url,status')
      .in('id', courseIds)
      .order('title');
    if (coursesError) throw new Error(DATA_UNAVAILABLE);

    const summaries = await Promise.all((courses ?? []).map(async (course) => {
      const [lessonCount, activeStudentCount] = await Promise.all([
        exactCount('lessons', 'course_id', course.id),
        (async () => {
          const { count, error } = await supabase
            .from('enrollments')
            .select('*', { count: 'exact', head: true })
            .eq('course_id', course.id)
            .eq('status', 'active');
          if (error || count === null) throw new Error(DATA_UNAVAILABLE);
          return count;
        })(),
      ]);
      return {
        id: course.id,
        title: course.title,
        description: course.description,
        category: course.category,
        coverImageUrl: course.cover_image_url,
        status: course.status,
        lessonCount,
        activeStudentCount,
      };
    }));
    return summaries;
  },
  async getTeacherStudents(studentId) {
    if (studentId !== undefined && !isUuid(studentId)) return [];
    const profile = await getSupabaseProfile();
    if (!profile || (profile.role !== 'instructor' && profile.role !== 'admin')) return [];
    const supabase = await requireSupabase();
    // This RPC restricts active enrollments to courses assigned to auth.uid().
    const query = supabase.rpc('instructor_students_summary');
    if (studentId) query.eq('student_id', studentId);
    const { data, error } = await query;
    if (error) throw new Error(DATA_UNAVAILABLE);
    return ((data ?? []) as Array<{
      course_id: string;
      course_title: string;
      student_id: string;
      student_name: string;
      student_email: string;
      completed_lessons: number;
      total_lessons: number;
    }>).map((row) => ({
      id: `${row.course_id}:${row.student_id}`,
      studentId: row.student_id,
      courseId: row.course_id,
      courseTitle: row.course_title,
      displayName: row.student_name,
      email: row.student_email,
      completedLessons: Number(row.completed_lessons),
      totalLessons: Number(row.total_lessons),
    }));
  },
  async getTeacherStudentDetails(studentId) {
    if (!isUuid(studentId)) return [];
    const rows = await dashboardService.getTeacherStudents(studentId);
    if (!rows.some((row) => row.completedLessons > 0)) {
      return rows.map((row) => ({ ...row, completed: [] }));
    }

    const supabase = await requireSupabase();
    const { data, error } = await supabase
      .from('lessons')
      .select('id,title,course_id,progress!inner(student_id)')
      .in('course_id', rows.map((row) => row.courseId))
      .eq('progress.student_id', studentId)
      .order('position');
    return rows.map((row) => {
      const completed = (data ?? [])
        .filter((lesson) => lesson.course_id === row.courseId)
        .map(({ id, title }) => ({ id, title }));
      return {
        ...row,
        completed: !error && completed.length === row.completedLessons ? completed : null,
      };
    });
  },
  async getStudentCourses() {
    const profile = await getSupabaseProfile();
    if (!profile) throw new Error('Your profile is unavailable. Sign in again and retry.');
    const supabase = await requireSupabase();
    const { data: enrollments, error: enrollmentError } = await supabase
      .from('enrollments')
      .select('course_id')
      .eq('student_id', profile.id)
      .eq('status', 'active');
    if (enrollmentError) throw new Error(DATA_UNAVAILABLE);
    const courseIds = [...new Set((enrollments ?? []).map(({ course_id }) => course_id))];
    if (courseIds.length === 0) return [];

    const [{ data: courses, error: coursesError }, lessonMetadataResult, { data: progressRows, error: progressError }] = await Promise.all([
      supabase.from('courses').select('id,slug,title,description,category,cover_image_url,status').in('id', courseIds),
      supabase.rpc('public_lesson_metadata'),
      supabase.from('progress').select('lesson_id').eq('student_id', profile.id),
    ]);
    if (coursesError || progressError) throw new Error(DATA_UNAVAILABLE);

    let lessonRows = lessonMetadataResult.data;
    let lessonTotalsAvailable = !lessonMetadataResult.error;
    if (lessonMetadataResult.error) {
      const fallback = await supabase
        .from('lessons')
        .select('id,course_id,title,position,is_preview')
        .in('course_id', courseIds)
        .order('position');
      if (fallback.error) throw new Error(DATA_UNAVAILABLE);
      lessonRows = fallback.data;
      lessonTotalsAvailable = false;
    }

    const lessonMetadata = (lessonRows ?? []) as Array<{
      id: string;
      course_id: string;
      title: string;
      position: number;
      is_preview: boolean;
        duration_seconds?: number | null;
    }>;
    const completeIds = new Set((progressRows ?? []).map(({ lesson_id }) => lesson_id));
    return (courses ?? []).map((course) => {
      const lessons = lessonMetadata
        .filter((lesson) => lesson.course_id === course.id)
        .sort((a, b) => a.position - b.position);
      const completedLessons = lessons.filter(({ id }) => completeIds.has(id)).length;
      const nextLesson = lessons.find((lesson, index) =>
        !completeIds.has(lesson.id) &&
        lessons.slice(0, index).every(({ id }) => completeIds.has(id)),
      );
      return {
        id: course.id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        category: course.category,
        coverImageUrl: course.cover_image_url,
        status: course.status,
        completedLessons,
        totalLessons: lessonTotalsAvailable ? lessons.length : null,
        nextLesson: nextLesson ? { id: nextLesson.id, title: nextLesson.title } : null,
      };
    });
  },
  async listEnrollments() {
    const supabase = await requireSupabase();
    const { data, error } = await supabase
      .from('enrollments')
      .select('id,student_id,course_id,status,created_at,users(display_name,email),courses(title)')
      .order('created_at', { ascending: false });
    if (error) throw new Error(DATA_UNAVAILABLE);
    return (data ?? []).map((row) => {
      const student = Array.isArray(row.users) ? row.users[0] : row.users;
      const course = Array.isArray(row.courses) ? row.courses[0] : row.courses;
      return {
      id: row.id,
      studentId: row.student_id,
      courseId: row.course_id,
      studentName: student?.display_name ?? null,
      studentEmail: student?.email ?? null,
      courseTitle: course?.title ?? null,
      status: row.status,
      createdAt: row.created_at,
      };
    });
  },
  async listPayments() {
    const supabase = await requireSupabase();
    const { data, error } = await supabase
      .from('payments')
      .select('id,method,amount_egp,status,created_at')
      .order('created_at', { ascending: false });
    if (error) throw new Error(DATA_UNAVAILABLE);
    return (data ?? []).map((row) => ({
      id: row.id,
      method: row.method,
      amountEgp: row.amount_egp,
      status: row.status,
      createdAt: row.created_at,
    }));
  },
  async listAdminCourses() {
    const supabase = await requireSupabase();
    const { data, error } = await supabase
      .from('courses')
      .select('id,title,slug,category,status,price_egp,updated_at')
      .order('updated_at', { ascending: false });
    if (error) throw new Error(DATA_UNAVAILABLE);
    return (data ?? []).map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      category: course.category,
      status: course.status,
      priceEgp: course.price_egp,
      updatedAt: course.updated_at,
    }));
  },
  async listUsers(query = {}) {
    const supabase = await requireSupabase();
    let request = supabase.from('users').select('id,email,display_name,role,created_at');
    if (query.role) {
      const role = { STUDENT: 'student', TUTOR: 'instructor', MODERATOR: 'moderator', ADMIN: 'admin' }[query.role];
      request = request.eq('role', role);
    }
    const { data, error } = await request.order('created_at', { ascending: false });
    if (error) throw new Error(DATA_UNAVAILABLE);
    const search = query.search?.trim().toLowerCase();
    const users: DashboardUser[] = (data ?? [])
      .filter((user) => !search || `${user.display_name ?? ''} ${user.email}`.toLowerCase().includes(search))
      .map((user) => ({
        id: user.id,
        displayName: user.display_name || user.email,
        email: user.email,
        role: ({ student: 'STUDENT', instructor: 'TUTOR', moderator: 'MODERATOR', admin: 'ADMIN' } as const)[user.role as 'student' | 'instructor' | 'moderator' | 'admin'],
        createdAt: user.created_at,
      }));
    return pageResult(users, query);
  },
  async listReviewQueue(query = {}) {
    const supabase = await requireSupabase();
    const request = supabase.from('courses').select('id,title,status,category,created_at').in('status', ['draft', 'coming_soon']);
    const { data, error } = await request.order('created_at', { ascending: true });
    if (error) throw new Error(DATA_UNAVAILABLE);
    const search = query.search?.trim().toLowerCase();
    const items = (data ?? [])
      .filter((course) => !search || course.title.toLowerCase().includes(search))
      .map((course) => ({
        id: course.id,
        title: course.title,
        createdAt: course.created_at,
        category: course.category,
        status: course.status,
      }));
    return pageResult(items, query);
  },
  async changeUserRole(id, role) {
    const profile = await getSupabaseProfile();
    if (profile?.role !== 'admin') throw new Error('Only an admin can change user roles.');
    const supabase = await requireSupabase();
    const nextRole = { STUDENT: 'student', TUTOR: 'instructor', MODERATOR: 'moderator', ADMIN: 'admin' }[role];
    const { data, error } = await supabase
      .from('users')
      .update({ role: nextRole })
      .eq('id', id)
      .select('id,email,display_name,role,created_at')
      .single();
    if (error || !data) throw new Error('The user role could not be updated.');
    return {
      id: data.id,
      displayName: data.display_name || data.email,
      email: data.email,
      role,
      status: null,
      createdAt: data.created_at,
    };
  },
  async changeAccountStatus() {
    throw new Error(MUTATION_UNAVAILABLE);
  },
  async decideCourseReview() {
    throw new Error(MUTATION_UNAVAILABLE);
  },
};
