import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(path, 'utf8');

test('keeps preview charts in a client component and off the live overview', () => {
  const overview = read('components/features/admin/AdminOverview.tsx');

  assert.doesNotMatch(overview, /^['"]use client['"]|recharts|AdminActivityCharts/);

  const charts = read('components/features/admin/AdminActivityCharts.tsx');

  assert.match(charts, /^'use client';/);
  assert.match(charts, /from ['\"]recharts['\"]/);
});
