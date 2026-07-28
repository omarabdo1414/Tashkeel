import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(path, 'utf8');

test('suspension cannot submit without a written reason', () => {
  const source = read('components/shared/ReasonDialog.tsx');

  assert.match(source, /reason\.trim\(\)\.length === 0/);
  assert.match(source, /requiredReason/);
  assert.match(source, /disabled=\{isSubmitting \|\| !isReasonValid\}/);
});

test('the user table consumes the dashboard service and exposes labelled filters', () => {
  const source = read('components/features/admin/UserManagementTable.tsx');
  const page = read('app/admin/users/page.tsx');

  assert.match(page, /from ['"]@\/lib\/dashboard\/service['"]/);
  assert.match(page, /dashboardService\.listUsers\(query\)/);
  assert.match(source, /label htmlFor={'user-search'}/);
  assert.match(source, /aria-label={'Role filter'}/);
  assert.match(source, /aria-label={'Account status filter'}/);
  assert.match(source, /aria-label={'Confirmation filter'}/);
  assert.match(source, /aria-label={'Access filter'}/);
  assert.match(source, /<caption className={'sr-only'}>Application users<\/caption>/);
});

test('the detail drawer only renders safe account fields', () => {
  const source = read('components/features/admin/UserDetailDrawer.tsx');

  assert.match(source, /SheetContent/);
  assert.match(source, /Email/);
  assert.match(source, /Account status/);
  assert.doesNotMatch(source, /password|jwt|token|resetToken/i);
});

test('admin routes guard access and compose the overview through the service boundary', () => {
  const layout = read('app/admin/layout.tsx');
  const overview = read('components/features/admin/AdminOverview.tsx');

  assert.match(layout, /requireDashboardRole\(\['ADMIN'\]\)/);
  assert.match(overview, /from ['"]@\/lib\/dashboard\/service['"]/);
  assert.match(overview, /getAdminOverview/);
  assert.match(overview, /Signup activity/);
  assert.match(overview, /Enrollment activity/);
});
