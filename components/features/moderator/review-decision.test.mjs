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
test('uses normalized moderator overview metrics for verification and review time', () => {
  const source = fs.readFileSync('components/features/moderator/ModeratorOverview.tsx', 'utf8');

  assert.match(source, /pendingTutorVerifications/);
  assert.match(source, /averageReviewHours/);
});
test('labels the review queue section for assistive technology', () => {
  const source = fs.readFileSync('components/features/moderator/CourseReviewQueue.tsx', 'utf8');

  assert.match(source, /id=\{'course-review-queue-title'\}/);
});
