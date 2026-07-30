import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = mkdtempSync(join(tmpdir(), 'teacher-workspace-data-'));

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
      join(repositoryRoot, 'lib/teacherWorkspaceData.ts'),
      join(repositoryRoot, 'types/teacher.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const { getTeacherClassById, teacherWorkspaceFixture } = await import(
    pathToFileURL(join(outputDirectory, 'lib/teacherWorkspaceData.js')).href
  );

  test('provides a deterministic instructor identity and linked class lookup', () => {
    assert.equal(teacherWorkspaceFixture.identity.displayName, 'Dr. Sarah Johnson');
    assert.equal(teacherWorkspaceFixture.identity.initials, 'SJ');
    assert.equal(teacherWorkspaceFixture.classes.length >= 3, true);
    assert.equal(getTeacherClassById(teacherWorkspaceFixture.classes[0].id), teacherWorkspaceFixture.classes[0]);
    assert.equal(getTeacherClassById('missing-class'), undefined);
  });

  test('uses the five shared catalog courses shown on the teacher dashboard', () => {
    assert.deepEqual(
      teacherWorkspaceFixture.classes.map(({ title }) => title),
      [
        'JavaScript for Beginners',
        'React Basics',
        'Node.js for Backend Development',
        'C++ Programming Fundamentals',
        'Python Programming',
      ]
    );
  });

  test('uses July and August 2026 ISO dates with varied realistic statuses', () => {
    const dates = [
      ...teacherWorkspaceFixture.schedule.map(({ startsAt }) => startsAt),
      ...teacherWorkspaceFixture.payouts.map(({ paidAt }) => paidAt),
      ...teacherWorkspaceFixture.projects.map(({ submittedAt }) => submittedAt),
    ];

    assert.ok(dates.every((date) => /^2026-(07|08)-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(date)));
    assert.ok(teacherWorkspaceFixture.payouts.some(({ status }) => status === 'PENDING'));
    assert.ok(new Set(teacherWorkspaceFixture.payouts.map(({ status }) => status)).size > 1);
    assert.ok(new Set(teacherWorkspaceFixture.projects.map(({ status }) => status)).size > 1);
    assert.ok(new Set(teacherWorkspaceFixture.schedule.map(({ status }) => status)).size > 1);
  });

  test('keeps progress, ratings, and image data safe for deterministic rendering', () => {
    const percentages = [
      teacherWorkspaceFixture.dashboard.completionRate,
      ...teacherWorkspaceFixture.classes.map(({ progressPercentage }) => progressPercentage),
      ...teacherWorkspaceFixture.classes.flatMap(({ learners }) => learners.flatMap(({ progressPercentage, attendancePercentage }) => [progressPercentage, attendancePercentage])),
      ...teacherWorkspaceFixture.reports.flatMap(({ attendancePercentage, completionPercentage }) => [attendancePercentage, completionPercentage]),
    ];
    const ratings = [
      teacherWorkspaceFixture.dashboard.rating,
      ...teacherWorkspaceFixture.feedback.map(({ rating }) => rating),
      ...teacherWorkspaceFixture.reports.map(({ averageRating }) => averageRating),
    ];

    assert.ok(percentages.every((percentage) => percentage >= 0 && percentage <= 100));
    assert.ok(ratings.every((rating) => rating >= 0 && rating <= 5));
    assert.doesNotMatch(JSON.stringify(teacherWorkspaceFixture), /pexels\.com/i);
  });
} finally {
  rmSync(outputDirectory, { recursive: true, force: true });
}
