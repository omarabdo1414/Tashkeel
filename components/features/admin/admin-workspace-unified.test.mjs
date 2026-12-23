import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const workspace = fs.readFileSync('components/features/admin/AdminWorkspace.tsx', 'utf8');
const home = fs.readFileSync('app/admin/page.tsx', 'utf8');

test('uses one Tashkeel shell for every admin route', () => {
  assert.match(workspace, /export function isAdminRouteActive/);
  assert.match(workspace, /DashboardShell/);
  assert.match(workspace, /SidebarNav/);
  assert.doesNotMatch(workspace, /EDS|isReferenceDashboard/);
  for (const href of [
    '/admin/dashboard',
    '/admin/users',
    '/admin/courses',
    '/admin/tracks',
    '/admin/enrollments',
    '/admin/payments',
  ]) {
    assert.match(workspace, new RegExp(href.replaceAll('/', '\\/')));
  }
  assert.match(workspace, /settingsHref=\{localizedHref\(locale, '\/admin\/settings'\)\}/);
  assert.match(workspace, /DashboardAccountMenu/);
});

test('redirects the duplicate admin home to the dashboard', () => {
  assert.match(home, /redirect\([']\/admin\/dashboard[']\)/);
  assert.doesNotMatch(home, /RoutePlaceholder/);
});
