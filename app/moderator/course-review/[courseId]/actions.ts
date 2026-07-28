'use server';

import { revalidatePath } from 'next/cache';
import { dashboardService } from '@/lib/dashboard/service';
import { requireDashboardRole } from '@/lib/session/guards';

export type ModeratorReviewDecision = 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED' | 'ESCALATED';

export interface SubmitModeratorReviewDecisionInput {
  courseId: string;
  decision: ModeratorReviewDecision;
  reason?: string;
}

const validDecisions = new Set<ModeratorReviewDecision>([
  'APPROVED',
  'REJECTED',
  'CHANGES_REQUESTED',
  'ESCALATED',
]);

function requiresReason(decision: ModeratorReviewDecision) {
  return decision === 'CHANGES_REQUESTED' || decision === 'REJECTED' || decision === 'ESCALATED';
}

export async function submitModeratorReviewDecision({
  courseId,
  decision,
  reason,
}: SubmitModeratorReviewDecisionInput): Promise<{ error?: string }> {
  if (!courseId.trim()) {
    return { error: 'A course is required to record a review decision.' };
  }

  if (!validDecisions.has(decision)) {
    return { error: 'Select a valid review decision.' };
  }

  if (requiresReason(decision) && (!reason || reason.trim().length === 0)) {
    return { error: 'Provide written feedback before submitting this decision.' };
  }

  try {
    await requireDashboardRole(['MODERATOR']);
    await dashboardService.decideCourseReview({
      courseId: courseId.trim(),
      decision,
      reason: reason?.trim() || undefined,
    });
    revalidatePath('/moderator/dashboard');
    revalidatePath('/moderator/course-review');
    revalidatePath(`/moderator/course-review/${courseId}`);
    return {};
  } catch (caughtError) {
    return { error: caughtError instanceof Error ? caughtError.message : 'Unable to save this review decision.' };
  }
}
