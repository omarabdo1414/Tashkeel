import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('./AdminWorkspace.tsx', import.meta.url), 'utf8');

test('uses the Tashkeel workspace on every admin route', () => {
  assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
  assert.match(source, />TASHKEEL<\/span>/);
  assert.doesNotMatch(source, /isReferenceDashboard/);
  for (const label of ['Dashboard', 'Users', 'Courses', 'Teachers', 'Payroll', 'Reports', 'Audit Activity', 'Settings']) {
    assert.match(source, new RegExp(label));
  }
});
