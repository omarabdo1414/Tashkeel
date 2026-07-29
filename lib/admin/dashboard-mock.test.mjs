import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const fixtureUrl = new URL('./dashboard-mock.ts', import.meta.url);

test('dashboard fixture contains complete deterministic reference data', () => {
  assert.equal(existsSync(fixtureUrl), true, 'dashboard mock fixture should exist');

  const fixtureSource = readFileSync(fixtureUrl, 'utf8');

  for (const label of ['Total Courses', 'Total Users', 'Total Teachers', 'Total Revenue']) {
    assert.match(fixtureSource, new RegExp(label));
  }

  for (const record of ['JavaScript for Beginners', 'React Basics', 'John Doe', 'Sarah Johnson']) {
    assert.match(fixtureSource, new RegExp(record));
  }

  assert.match(fixtureSource, /adminDashboardMock/);
  assert.match(fixtureSource, /activities:/);
  assert.doesNotMatch(fixtureSource, /fetch\(|axios|dashboardService/);
});

test('dashboard role distribution totals 100 percent and 1,248 users', () => {
  assert.equal(existsSync(fixtureUrl), true, 'dashboard mock fixture should exist');

  const fixtureSource = readFileSync(fixtureUrl, 'utf8');
  const percentages = [...fixtureSource.matchAll(/percentage:\s*(\d+)/g)].map((match) => Number(match[1]));
  const counts = [...fixtureSource.matchAll(/count:\s*(\d+)/g)].map((match) => Number(match[1]));

  assert.deepEqual(percentages, [72, 20, 5, 3]);
  assert.equal(percentages.reduce((total, value) => total + value, 0), 100);
  assert.equal(counts.slice(0, 4).reduce((total, value) => total + value, 0), 1248);
});
