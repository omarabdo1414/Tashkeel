import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('course cards use real covers with a branded icon fallback', () => {
  const source = fs.readFileSync('components/shared/CourseCover.tsx', 'utf8');

  assert.match(source, /coverUrl/);
  assert.match(source, /BookOpen/);
  assert.match(source, /object-cover/);
});

test('stat cards use soft tinted icon surfaces and hide decorative icons from assistive tech', () => {
  const source = fs.readFileSync('components/shared/StatCard.tsx', 'utf8');

  assert.match(source, /bg-primary\/10/);
  assert.match(source, /aria-hidden="true"/);
  assert.match(source, /min-w-0/);
});

test('student progress fallback does not expose SQL installation instructions', () => {
  const source = fs.readFileSync('components/student/StudentDashboardCourses.tsx', 'utf8');

  assert.doesNotMatch(source, /SQL|metadata SQL/i);
});

test('teacher and catalog recovery copy does not expose SQL installation instructions', () => {
  const teacherStudents = fs.readFileSync('app/teacher/(workspace)/students/page.tsx', 'utf8');
  const catalogCourse = fs.readFileSync('app/courses/[courseId]/page.tsx', 'utf8');

  assert.doesNotMatch(teacherStudents, /SQL|SQL Editor/i);
  assert.doesNotMatch(catalogCourse, /SQL|SQL Editor/i);
});

test('student shell receives the authenticated role label instead of hardcoding an inspected role', () => {
  const shell = fs.readFileSync('components/student/StudentShell.tsx', 'utf8');
  const dashboard = fs.readFileSync('app/student/dashboard/page.tsx', 'utf8');

  assert.match(dashboard, /<StudentShell[^>]*roleLabel=\{translate\(locale, profile\?\.role === 'admin' \? 'dashboard\.admin' : 'dashboard\.studentRole'\)\}/);
  assert.match(shell, /roleLabel \|\| translate\(locale, 'dashboard\.studentRole'\)/);
  assert.match(shell, /const profile = <DashboardProfile[^>]*roleLabel=\{resolvedRoleLabel\}/);
  assert.match(shell, /identity=\{<DashboardAccountMenu[^>]*roleLabel=\{resolvedRoleLabel\}/);
});
