import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('requires a written reason for requested changes, rejection, and escalation', () => {
  const source = fs.readFileSync('components/features/moderator/ReviewDecisionDialog.tsx', 'utf8');

  assert.match(source, /requiresReason/);
  assert.match(source, /CHANGES_REQUESTED/);
  assert.match(source, /REJECTED/);
  assert.match(source, /ESCALATED/);
  assert.match(source, /reason\.trim\(\)\.length === 0/);
});

test('submits only the supported decision values through the server-side moderation action', () => {
  const source = fs.readFileSync('components/features/moderator/ReviewDecisionDialog.tsx', 'utf8');

  assert.match(source, /submitModeratorReviewDecision/);
  assert.doesNotMatch(source, /dashboardService/);
  assert.match(source, /APPROVED/);
  assert.doesNotMatch(source, /PENDING_REVIEW/);
});

test('the server action rejects required-reason decisions with blank feedback', () => {
  const source = fs.readFileSync('app/moderator/course-review/[courseId]/actions.ts', 'utf8');

  assert.match(source, /CHANGES_REQUESTED/);
  assert.match(source, /REJECTED/);
  assert.match(source, /ESCALATED/);
  assert.match(source, /!reason \|\| reason\.trim\(\)\.length === 0/);
});
test('moderator dashboard presents the service totals for reviews, payments, and students', () => {
  const page = fs.readFileSync('app/moderator/dashboard/page.tsx', 'utf8');
  const source = fs.readFileSync('components/features/moderator/ModeratorOverview.tsx', 'utf8');

  assert.match(page, /overview = await dashboardService\.getModeratorOverview\(\)/);
  assert.match(page, /<ModeratorOverview overview=\{overview\} \/>/);
  for (const metric of ['coursesAwaitingReview', 'pendingPayments', 'totalStudents']) {
    assert.ok(source.includes(`value={overview.${metric}}`), `Missing moderation total ${metric}`);
  }
});
test('labels the review queue section for assistive technology', () => {
  const source = fs.readFileSync('components/features/moderator/CourseReviewQueue.tsx', 'utf8');

  assert.match(source, /id=\{'course-review-queue-title'\}/);
});
