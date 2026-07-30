import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outputDirectory = mkdtempSync(join(tmpdir(), 'teacher-navigation-'));

try {
  execFileSync(
    process.execPath,
    [
      join(repositoryRoot, 'node_modules/typescript/bin/tsc'),
      '--target',
      'es2022',
      '--module',
      'commonjs',
      '--moduleResolution',
      'node',
      '--skipLibCheck',
      '--outDir',
      outputDirectory,
      '--rootDir',
      repositoryRoot,
      join(repositoryRoot, 'components/teacher/teacherNavigation.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const {
    isTeacherRouteActive,
    teacherPrimaryNavigation,
    teacherSettingsNavigation,
  } = await import(
    pathToFileURL(join(outputDirectory, 'components/teacher/teacherNavigation.js')).href
  );

  test('exports nine unique instructor destinations with dashboard and settings available outside top tabs', () => {
    const navigation = [...teacherPrimaryNavigation, ...teacherSettingsNavigation];
    const hrefs = navigation.map(({ href }) => href);

    assert.equal(hrefs.length, 9);
    assert.equal(new Set(hrefs).size, 9);
    assert.deepEqual(teacherPrimaryNavigation.map(({ label }) => label), [
      'Dashboard',
      'My Classes',
      'Profile',
      'Schedule',
      'Reports',
      'Payroll',
      'Student Projects',
      'Community',
    ]);
    assert.deepEqual(teacherSettingsNavigation, [{ href: '/teacher/settings', label: 'Settings' }]);
  });

  test('treats nested class routes as active without matching adjacent prefixes', () => {
    assert.equal(isTeacherRouteActive('/teacher/classes/react-patterns', '/teacher/classes'), true);
    assert.equal(isTeacherRouteActive('/teacher/classes-archive', '/teacher/classes'), false);
    assert.equal(isTeacherRouteActive('/teacher/payroll', '/teacher/payroll'), true);
  });
} finally {
  rmSync(outputDirectory, { recursive: true, force: true });
}
