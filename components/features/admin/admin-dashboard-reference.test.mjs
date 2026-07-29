import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const overview = readFileSync(new URL('./AdminOverview.tsx', import.meta.url), 'utf8');
const route = readFileSync(
  new URL('../../../app/admin/dashboard/page.tsx', import.meta.url),
  'utf8',
);

test('dashboard matches the approved reference hierarchy', () => {
  for (const label of ['Recent Courses', 'Top Teachers', 'Recent Activities']) {
    assert.match(overview, new RegExp(label));
  }

  assert.match(overview, /adminDashboardMock/);
  assert.match(overview, /grid-cols-1/);
  assert.match(overview, /xl:grid-cols-4/);
  assert.doesNotMatch(overview, /getAdminOverview|dashboardService/);
  assert.match(route, /AdminOverview/);
});

test('dashboard includes accessible preview controls and defensive empty states', () => {
  assert.match(overview, /View all courses/);
  assert.match(overview, /View all teachers/);
  assert.match(overview, /View all activities/);
  assert.match(overview, /No recent courses/);
  assert.match(overview, /No teachers to show/);
  assert.match(overview, /No recent activities/);
  assert.match(overview, /aria-label/);
});
