import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const guardedFiles = [
  'app/admin/layout.tsx',
  'app/moderator/layout.tsx',
  'app/moderator/course-review/[courseId]/actions.ts',
];

test('admin and moderator entry points do not use dashboard role guards', async () => {
  for (const file of guardedFiles) {
    const source = await readFile(file, 'utf8');
    assert.doesNotMatch(source, /requireDashboardRole/, file);
  }
});
const dashboardLayouts = [
  'app/admin/layout.tsx',
  'app/moderator/layout.tsx',
];

test('admin and moderator dashboards render at request time', async () => {
  for (const file of dashboardLayouts) {
    const source = await readFile(file, 'utf8');
    assert.match(source, /export const dynamic = ['"]force-dynamic['"]/, file);
  }
});
