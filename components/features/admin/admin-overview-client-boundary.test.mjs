import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(path, 'utf8');

test('keeps Recharts behind the AdminOverview client-component boundary', () => {
  const overview = read('components/features/admin/AdminOverview.tsx');

  assert.doesNotMatch(overview, /from ['\"]recharts['\"]/);
  assert.match(overview, /from ['\"]\.\/AdminActivityCharts['\"]/);
  assert.match(
    overview,
    /<AdminActivityCharts\s+signupActivity=\{overview\.signupActivity\}\s+enrollmentActivity=\{overview\.enrollmentActivity\}\s*\/>/
  );

  const charts = read('components/features/admin/AdminActivityCharts.tsx');

  assert.match(charts, /^'use client';/);
  assert.match(charts, /from ['\"]recharts['\"]/);
});
