'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { isUuid } from '@/lib/learning/recording';

export async function requestEnrollment(courseId: string) {
  if (!isUuid(courseId)) return 'unavailable';
  const [profile, supabase] = await Promise.all([getSupabaseProfile(), getSupabaseServerClient()]);
  if (!supabase) return 'setup';
  if (profile?.role !== 'student') return 'student';
  const { data: course, error: courseError } = await supabase.from('courses')
    .select('slug').eq('id', courseId).in('status', ['published', 'coming_soon']).maybeSingle();
  if (courseError) return 'failed';
  if (!course) return 'unavailable';
  const { error } = await supabase.from('enrollments').insert({
    student_id: profile.id, course_id: courseId, status: 'pending_review',
  });
  // The existing unique index prevents duplicate live requests, including concurrent clicks.
  if (error) {
    if (error.code === '23514' || error.code === '42501') {
      console.warn('Enrollment request rejected by database', { code: error.code, message: error.message });
      return 'setup';
    }
    if (error.code !== '23505') return 'failed';
    const { data: existing } = await supabase.from('enrollments').select('status')
      .eq('student_id', profile.id).eq('course_id', courseId).neq('status', 'rejected').maybeSingle();
    if (!existing) return 'failed';
    if (existing.status === 'revoked') return 'revoked';
  }
  revalidatePath(`/courses/${course.slug}`);
  revalidatePath('/student/requests');
  return 'sent';
}

export async function reviewEnrollmentRequest(formData: FormData) {
  const id = formData.get('id');
  const decision = formData.get('decision');
  const [profile, supabase] = await Promise.all([getSupabaseProfile(), getSupabaseServerClient()]);
  if (!supabase || profile?.role !== 'admin' || !isUuid(id) || (decision !== 'active' && decision !== 'rejected')) return;
  const { data, error } = await supabase.from('enrollments')
    .update({ status: decision, activated_at: decision === 'active' ? new Date().toISOString() : null })
    .eq('id', id).eq('status', 'pending_review').select('id').maybeSingle();
  if (error || !data) redirect('/admin/enrollments?review=failed');
  revalidatePath('/admin/enrollments');
  revalidatePath('/student/requests');
  revalidatePath('/student/dashboard');
  revalidatePath('/student/learning');
  redirect('/admin/enrollments?review=saved');
}
