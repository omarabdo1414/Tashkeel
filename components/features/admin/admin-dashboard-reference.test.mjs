import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const overview = readFileSync(new URL('./AdminOverview.tsx', import.meta.url), 'utf8');
const route = readFileSync(
  new URL('../../../app/admin/dashboard/page.tsx', import.meta.url),
  'utf8',
);

test('dashboard renders localized platform totals from the dashboard service', () => {
  assert.match(route, /overview = await dashboardService\.getAdminOverview\(\)/);
  assert.match(route, /<AdminOverview overview=\{overview\} \/>/);
  assert.match(overview, /<PageHeader title=\{t\('adminDashboard'\)\}/);
  assert.match(overview, /aria-label=\{t\('platformTotals'\)\}/);
  for (const metric of [
    'totalUsers', 'totalStudents', 'totalInstructors', 'totalModerators',
    'draftCourses', 'publishedCourses', 'comingSoonCourses', 'totalTracks',
    'totalEnrollments', 'pendingPayments',
  ]) {
    assert.ok(overview.includes(`value={overview.${metric}}`), `Missing platform total ${metric}`);
  }
  assert.doesNotMatch(overview, /adminDashboardMock|adminPreviewFixtures/);
});

test('dashboard shows an error when platform totals are unavailable', () => {
  assert.match(route, /if \(unavailable \|\| !overview\)\s*\{\s*return <OperationalState kind="error"/);
  assert.doesNotMatch(route, /adminDashboardMock|adminPreviewFixtures/);
});
