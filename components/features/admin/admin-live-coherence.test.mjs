import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('users remains live while dashboard and users share admin hierarchy', () => {
  const route = fs.readFileSync('app/admin/users/page.tsx', 'utf8');
  const table = fs.readFileSync('components/features/admin/UserManagementTable.tsx', 'utf8');
  const dashboard = fs.readFileSync('components/features/admin/AdminOverview.tsx', 'utf8');

  assert.match(route, /dashboardService\.listUsers/);
  assert.match(route, /dashboardService\.changeUserRole/);
  assert.match(route, /dashboardService\.changeAccountStatus/);
  assert.doesNotMatch(route, /adminPreviewFixtures/);
  assert.match(table, /AdminPageHeading/);
  assert.match(dashboard, /AdminPageHeading/);
});
