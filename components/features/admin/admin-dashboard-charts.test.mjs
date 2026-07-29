import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('./AdminActivityCharts.tsx', import.meta.url), 'utf8');

test('renders overview and user-role charts from typed mock props', () => {
  assert.match(source, /Overview/);
  assert.match(source, /User Roles Distribution/);
  assert.match(source, /LineChart/);
  assert.match(source, /PieChart/);
  assert.match(source, /AdminDashboardTrendPoint/);
  assert.match(source, /AdminDashboardRole/);
  assert.doesNotMatch(source, /signupActivity|enrollmentActivity/);
});

test('keeps chart values understandable without relying on color', () => {
  assert.match(source, /Users/);
  assert.match(source, /Courses/);
  assert.match(source, /Revenue/);
  assert.match(source, /percentage/);
  assert.match(source, /count/);
  assert.match(source, /aria-label/);
  assert.match(source, /accessibilityLayer/);
});
