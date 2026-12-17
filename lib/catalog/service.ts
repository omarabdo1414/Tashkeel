import 'server-only';

import { getSupabaseServerClient } from '@/lib/auth/server';

export interface PublicCourse {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string | null;
  coverImageUrl: string | null;
  status: 'published' | 'coming_soon';
  priceEgp: number | null;
  estimatedWeeks: number | null;
  lessonCount: number | null;
}

export interface PublicLesson {
  id: string;
  courseId: string;
  title: string;
  position: number;
  isPreview: boolean;
  durationSeconds: number | null;
}

export interface PublicTrackCourse extends PublicCourse {
  lessonCount: number | null;
}

export interface PublicTrack {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  coverImageUrl: string | null;
  status: 'published' | 'coming_soon';
  priceEgp: number | null;
  estimatedWeeks: number | null;
  courses: PublicTrackCourse[];
  lessonCount: number | null;
}

const LESSON_RPC = 'public_lesson_metadata';

async function requireSupabase() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  return supabase;
}

export async function getPublicCourses(): Promise<PublicCourse[]> {
  const supabase = await requireSupabase();
  type CourseRow = {
    id: string;
    slug: string;
    title: string;
    description: string | null;
    category: string | null;
    cover_image_url: string | null;
    status: 'published' | 'coming_soon';
    price_egp: number | null;
    estimated_weeks: number | null;
  };
  const query = await supabase
    .from('courses')
    .select('id,slug,title,description,category,cover_image_url,status,price_egp,estimated_weeks')
    .in('status', ['published', 'coming_soon'])
    .order('title');
  let data: CourseRow[];
  if (query.error) {
    const fallback = await supabase
      .from('courses')
      .select('id,slug,title,description,category,cover_image_url,status,price_egp')
      .in('status', ['published', 'coming_soon'])
      .order('title');
    if (fallback.error) throw new Error('Could not load public courses from Supabase.');
    data = (fallback.data ?? []).map((course) => ({ ...course, estimated_weeks: null }));
  } else {
    data = query.data ?? [];
  }
  const lessons = await getPublicLessons();
  return data.map((course) => ({
    id: course.id,
    slug: course.slug,
    title: course.title,
    description: course.description,
    category: course.category,
    coverImageUrl: course.cover_image_url,
    status: course.status,
    priceEgp: course.price_egp,
    estimatedWeeks: course.estimated_weeks,
    lessonCount: lessons === null
      ? null
      : lessons.filter((lesson) => lesson.courseId === course.id).length,
  }));
}

export async function getPublicLessons(): Promise<PublicLesson[] | null> {
  const supabase = await requireSupabase();
  const { data, error } = await supabase.rpc(LESSON_RPC);
  if (error) return null;
  return ((data ?? []) as Array<{
    id: string;
    course_id: string;
    title: string;
    position: number;
    is_preview: boolean;
    duration_seconds: number | null;
  }>).map((lesson) => ({
    id: lesson.id,
    courseId: lesson.course_id,
    title: lesson.title,
    position: lesson.position,
    isPreview: lesson.is_preview,
    durationSeconds: lesson.duration_seconds,
  }));
}

export async function getPublicTracks(): Promise<PublicTrack[]> {
  const supabase = await requireSupabase();
  const [{ data: initialTracks, error: initialTracksError }, { data: links, error: linksError }, courses] = await Promise.all([
    supabase.from('tracks').select('id,slug,title,description,status,price_egp,estimated_weeks,cover_image_url').in('status', ['published', 'coming_soon']).order('title'),
    supabase.from('track_courses').select('track_id,course_id,position').order('position'),
    getPublicCourses(),
  ]);
  let tracks = initialTracks;
  if (initialTracksError) {
    const fallback = await supabase
      .from('tracks')
      .select('id,slug,title,description,status,price_egp,cover_image_url')
      .in('status', ['published', 'coming_soon'])
      .order('title');
    if (fallback.error) throw new Error('Could not load public tracks from Supabase.');
    tracks = (fallback.data ?? []).map((track) => ({ ...track, estimated_weeks: null }));
  }
  if (linksError) throw new Error('Could not load public tracks from Supabase.');
  return (tracks ?? []).map((track) => {
    const orderedCourseIds = (links ?? [])
      .filter((link) => link.track_id === track.id)
      .sort((a, b) => a.position - b.position)
      .map((link) => link.course_id);
    const orderedCourses = orderedCourseIds
      .map((id) => courses.find((course) => course.id === id))
      .filter((course): course is PublicCourse => course !== undefined)
      .map((course) => course);
    const lessonCount = orderedCourses.some((course) => course.lessonCount === null)
      ? null
      : orderedCourses.reduce((total, course) => total + (course.lessonCount ?? 0), 0);
    return {
      id: track.id,
      slug: track.slug,
      title: track.title,
      description: track.description,
      coverImageUrl: track.cover_image_url,
      status: track.status,
      priceEgp: track.price_egp,
      estimatedWeeks: 'estimated_weeks' in track ? track.estimated_weeks : null,
      courses: orderedCourses,
      lessonCount,
    };
  });
}

export async function getPublicCourseDetails(slug: string) {
  const [courses, lessons, tracks] = await Promise.all([
    getPublicCourses(),
    getPublicLessons(),
    getPublicTracks(),
  ]);
  const course = courses.find((item) => item.slug === slug);
  if (!course) return null;
  return {
    ...course,
    lessons: lessons?.filter((lesson) => lesson.courseId === course.id).sort((a, b) => a.position - b.position) ?? null,
    tracks: tracks.filter((track) => track.courses.some(({ id }) => id === course.id)),
  };
}
