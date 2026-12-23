import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('audit and settings are complete safe preview destinations', () => {
  const audit = fs.readFileSync('components/features/admin/AdminAuditTimeline.tsx', 'utf8');
  const settings = fs.readFileSync('components/features/admin/AdminSettingsPanel.tsx', 'utf8');

  for (const label of ['Audit Activity', 'Actor', 'Action', 'Target', 'Risk']) {
    assert.match(audit, new RegExp(label));
  }

  for (const label of ['Platform settings', 'Enrollment', 'Moderation', 'Notifications', 'Payouts', 'Preview only']) {
    assert.match(settings, new RegExp(label));
  }

  assert.match(settings, /disabled/);
  assert.match(settings, /not connected to platform persistence/);
  assert.doesNotMatch(settings, /toast\.success|Saved successfully|Save changes/);
});

test('audit activity provides local filters, responsive records, risk text, and empty states', () => {
  const audit = fs.readFileSync('components/features/admin/AdminAuditTimeline.tsx', 'utf8');

  assert.match(audit, /^'use client';/);
  assert.match(audit, /useState/);
  assert.match(audit, /timeline/);
  assert.match(audit, /hidden lg:block/);
  assert.match(audit, /lg:hidden/);
  assert.match(audit, /These local filters change the preview events shown below only/);
  assert.match(audit, /No audit events to show/);
  assert.match(audit, /No audit events match these filters/);

  for (const risk of ['Routine', 'Sensitive', 'High risk']) {
    assert.match(audit, new RegExp(risk));
  }
});

test('settings controls reflect fixture values without persistence actions', () => {
  const settings = fs.readFileSync('components/features/admin/AdminSettingsPanel.tsx', 'utf8');

  assert.match(settings, /settings\.enrollmentMode/);
  assert.match(settings, /settings\.moderationEnabled/);
  assert.match(settings, /settings\.weeklyDigestEnabled/);
  assert.match(settings, /settings\.payoutDay/);
  assert.match(settings, /card card-border/g);
  assert.doesNotMatch(settings, /onChange|onSubmit|<button/);
});

test('admin settings shows the signed-in account and handles an unavailable profile', () => {
  const settingsRoute = fs.readFileSync('app/admin/settings/page.tsx', 'utf8');
  const settings = fs.readFileSync('components/features/moderator/StaffSettings.tsx', 'utf8');

  assert.match(settingsRoute, /<StaffSettings area="admin"/);
  assert.match(settings, /getSupabaseProfile\(\)/);
  assert.match(settings, /if \(!profile\) return <OperationalState/);
  assert.match(settings, /profile\.displayName/);
  assert.match(settings, /profile\.email/);
  assert.match(settings, /profile\.role/);
  assert.match(settings, /dashboard\.language/);
  assert.doesNotMatch(settingsRoute, /adminPreviewFixtures|AdminSettingsPanel/);
});
