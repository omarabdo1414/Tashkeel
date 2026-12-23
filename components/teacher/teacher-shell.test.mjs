import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = readFileSync(join(repositoryRoot, 'components/teacher/TeacherShell.tsx'), 'utf8');
const statesSource = readFileSync(join(repositoryRoot, 'components/teacher/TeacherWorkspaceStates.tsx'), 'utf8');

test('uses the shared dashboard shell and instructor-scoped navigation', () => {
  assert.match(source, /DashboardShell/);
  assert.match(source, /SidebarNav/);
  assert.match(source, /teacherNavItems/);
  assert.match(source, /\/teacher\/courses/);
  assert.match(source, /\/teacher\/students/);
  assert.match(source, /settingsHref=\{localizedHref\(locale, '\/teacher\/settings'\)\}/);
  assert.match(source, /signOutDashboard\(localizedHref\(locale, '\/teacher\/signin'\)\)/);
});

test('uses calm recovery styling for ordinary workspace failures', () => {
  assert.match(statesSource, /<OperationalState kind="error"/);
  assert.match(statesSource, /t\('common\.tryAgainLater'\)/);
  assert.match(statesSource, /<Button type="button" onClick=\{reset\}/);
  assert.doesNotMatch(statesSource, /red-/);
});

test('places protected teacher routes inside the workspace route group only', () => {
  const workspaceRoutes = ['courses', 'dashboard', 'settings', 'students'];

  for (const route of workspaceRoutes) {
    assert.equal(existsSync(join(repositoryRoot, 'app/teacher/(workspace)', route, 'page.tsx')), true, `${route} is grouped`);
    assert.equal(existsSync(join(repositoryRoot, 'app/teacher', route, 'page.tsx')), false, `${route} is not a sibling route`);
  }

  assert.equal(existsSync(join(repositoryRoot, 'app/teacher/signin/page.tsx')), true);
  assert.equal(existsSync(join(repositoryRoot, 'app/teacher/forgot-password/page.tsx')), true);
});
