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
  for (const id of ['user-search', 'role-filter']) {
    assert.ok(source.includes(`<label htmlFor={'${id}'}`), `Missing label for ${id}`);
    assert.ok(source.includes(`id={'${id}'}`), `Missing control for ${id}`);
  }
  assert.match(source, /<StaffRecords\b/);
  assert.match(source, /emptyDescription=\{t\('staff\.none'\)\}/);
  assert.match(source, /<SelectContent className="dashboard-workspace"/);
});

test('the detail drawer only renders safe account fields', () => {
  const source = read('components/features/admin/UserDetailDrawer.tsx');

  assert.match(source, /SheetContent/);
  assert.match(source, /t\('dashboard\.email'\)/);
  assert.match(source, /t\('staff\.role'\)/);
  assert.match(source, /t\('staff\.joined'\)/);
  assert.doesNotMatch(source, /password|jwt|token|resetToken/i);
});

test('the admin layout checks the signed-in role before rendering the workspace', () => {
  const layout = read('app/admin/layout.tsx');

  assert.match(layout, /profile = await getSupabaseProfile\(\)/);
  assert.match(layout, /if \(!profile\)\s*\{\s*redirect\('\/admin\/signin'\)/);
  assert.match(layout, /if \(profile\.role !== 'admin'\) redirect\(/);
  assert.match(layout, /return <AdminWorkspace displayName=\{profile\.displayName\}>\{children\}<\/AdminWorkspace>/);
});
