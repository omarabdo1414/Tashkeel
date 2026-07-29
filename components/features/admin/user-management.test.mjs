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

test('admin routes remain unguarded and compose the approved mock overview behind the chart boundary', () => {
  const layout = read('app/admin/layout.tsx');
  const overview = read('components/features/admin/AdminOverview.tsx');
  const charts = read('components/features/admin/AdminActivityCharts.tsx');

  assert.doesNotMatch(layout, /requireDashboardRole/);
  assert.match(overview, /from ['"]@\/lib\/admin\/dashboard-mock['"]/);
  assert.match(overview, /adminDashboardMock/);
  assert.doesNotMatch(overview, /getAdminOverview|dashboardService/);
  assert.match(charts, /<h2[^>]*>Overview<\/h2>/);
  assert.match(charts, /User Roles Distribution/);
});
