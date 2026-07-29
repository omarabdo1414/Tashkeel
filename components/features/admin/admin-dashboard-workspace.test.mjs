import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('./AdminWorkspace.tsx', import.meta.url), 'utf8');

test('applies the Tashkeel reference workspace only to the dashboard route', () => {
  assert.match(source, /pathname === '\/admin\/dashboard'/);
  assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
  assert.match(source, />TASHKEEL<\/span>/);
  assert.match(source, /Welcome back/);
  assert.match(source, /what(?:&apos;|')s happening in your platform today/);
  assert.match(source, /Search anything/);
  assert.match(source, /Super Admin/);
  assert.match(source, /isReferenceDashboard \?/);
  assert.match(source, /: <SidebarNav/);
  assert.match(source, /: <PageHeader/);
});

test('dashboard reference navigation includes the supplied destinations', () => {
  for (const label of ['Dashboard', 'Courses', 'Teachers', 'Users', 'Payroll', 'Reports', 'Settings', 'Logout']) {
    assert.match(source, new RegExp(label));
  }

  assert.match(source, /aria-label=\{'Admin dashboard navigation'\}/);
  assert.match(source, /aria-current=\{isActive \? 'page'/);
});
