import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

function readSource(path) {
  return readFileSync(join(repositoryRoot, path), 'utf8');
}

test('composes grouped instructor dashboard and classes routes from teacher workspace fixtures', () => {
  const dashboardRoute = 'app/teacher/(workspace)/dashboard/page.tsx';
  const classesRoute = 'app/teacher/(workspace)/classes/page.tsx';

  assert.equal(existsSync(join(repositoryRoot, dashboardRoute)), true);
  assert.equal(existsSync(join(repositoryRoot, classesRoute)), true);

  const dashboardSource = readSource(dashboardRoute);
  const classesSource = readSource(classesRoute);

  assert.match(dashboardSource, /teacherWorkspaceFixture/);
  assert.match(dashboardSource, /<TeacherOverview\s+data=\{teacherWorkspaceFixture\.dashboard\}\s+classes=\{teacherWorkspaceFixture\.classes\}/);
  assert.match(classesSource, /<TeacherClassesPanel\s+classes=\{teacherWorkspaceFixture\.classes\}/);

  for (const source of [dashboardSource, classesSource]) {
    assert.doesNotMatch(source, /DashboardShell|SidebarNav|StudentShell|RoutePlaceholder|\bEDS\b|pexels|auth-token|useState|useEffect|setTimeout/);
  }
});

test('resolves grouped class details through the fixture lookup and matching schedule sessions', () => {
  const detailRoute = 'app/teacher/(workspace)/classes/[classId]/page.tsx';
  const detailComponent = 'components/features/teacher/classes/TeacherClassDetail.tsx';

  assert.equal(existsSync(join(repositoryRoot, detailRoute)), true);
  assert.equal(existsSync(join(repositoryRoot, detailComponent)), true);

  const routeSource = readSource(detailRoute);
  const componentSource = readSource(detailComponent);

  assert.match(routeSource, /params:\s*Promise<\{\s*classId:\s*string\s*\}>/);
  assert.match(routeSource, /await\s+params/);
  assert.match(routeSource, /getTeacherClassById\(classId\)/);
  assert.match(routeSource, /if\s*\(!teacherClass\)\s*\{?\s*notFound\(\)/);
  assert.match(routeSource, /teacherWorkspaceFixture\.schedule\.filter/);
  assert.match(routeSource, /<TeacherClassDetail\s+teacherClass=\{teacherClass\}\s+sessions=\{/);
  assert.doesNotMatch(routeSource, /RoutePlaceholder|DashboardShell|SidebarNav|StudentShell|\bEDS\b|pexels|auth-token/);

  for (const heading of ['Learners', 'Schedule', 'Progress', 'Recent submissions']) {
    assert.match(componentSource, new RegExp(heading));
  }
});

test('keeps instructor-owned dashboard components fixture driven and links every class to its detail screen', () => {
  const overviewSource = readSource('components/features/teacher/dashboard/TeacherOverview.tsx');
  const classesSource = readSource('components/features/teacher/dashboard/TeacherClassesPanel.tsx');

  assert.match(overviewSource, /interface TeacherOverviewProps/);
  assert.match(overviewSource, /data:\s*TeacherDashboardData/);
  assert.match(overviewSource, /classes:\s*readonly TeacherClass\[\]/);
  for (const heading of ['Instructor dashboard', 'Rating', 'Upcoming classes', 'Teaching overview', 'Recent activity']) {
    assert.match(overviewSource, new RegExp(heading, 'i'));
  }
  assert.match(overviewSource, /data\.metrics\.map/);
  assert.match(overviewSource, /classes\.slice/);

  assert.match(classesSource, /interface TeacherClassesPanelProps/);
  assert.match(classesSource, /classes:\s*readonly TeacherClass\[\]/);
  assert.match(classesSource, /classes\.map/);
  assert.match(classesSource, /href=\{`\/teacher\/classes\/\$\{teacherClass\.id\}`\}/);
  assert.match(classesSource, /table/);
  assert.doesNotMatch(classesSource, /DataTable|classRows|RoutePlaceholder|DashboardShell|SidebarNav|StudentShell|\bEDS\b|pexels/);
});
