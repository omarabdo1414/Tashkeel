import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const source = fs.readFileSync('lib/admin/fixtures.ts', 'utf8');

test('provides varied deterministic preview collections', () => {
  for (const key of [
    'courses',
    'teachers',
    'payroll',
    'reportSummaries',
    'reportTrend',
    'auditLogs',
    'settings',
  ]) {
    assert.match(source, new RegExp(`${key}:`));
  }
  for (const status of [
    'PUBLISHED',
    'IN_REVIEW',
    'DRAFT',
    'VERIFIED',
    'PENDING',
    'SUSPENDED',
    'PAID',
    'FAILED',
  ]) {
    assert.match(source, new RegExp(status));
  }
  assert.doesNotMatch(source, /fetch\(|axios|dashboardService/);

  const dates = [
    ...source.matchAll(/(?:updatedAt|lastActiveAt|occurredAt|payoutAt):\s*'([^']+)'/g),
  ].map((match) => match[1]);
  const ratings = [...source.matchAll(/rating:\s*(\d+(?:\.\d+)?)/g)].map((match) =>
    Number(match[1]),
  );
  const amounts = [...source.matchAll(/grossAmount:\s*(\d+(?:\.\d+)?)/g)].map((match) =>
    Number(match[1]),
  );

  assert.ok(dates.length >= 18);
  assert.ok(dates.every((value) => !Number.isNaN(Date.parse(value))));
  assert.ok(ratings.every((value) => value >= 0 && value <= 5));
  assert.ok(amounts.every((value) => value >= 0));
});
