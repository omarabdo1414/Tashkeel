import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = readFileSync(join(repositoryRoot, 'components/teacher/TeacherShell.tsx'), 'utf8');

test('keeps the instructor shell independent, accessible, and role branded', () => {
  assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
  assert.match(source, /Tashkeel/);
  assert.doesNotMatch(source, /\bEDS\b|StudentShell|DashboardShell|SidebarNav|auth-token/);
  assert.match(source, /bg-\[#fbfbf9\]/);
  assert.match(source, /w-\[260px\]/);
  assert.match(source, /max-w-\[1460px\]/);
  assert.match(source, /SheetTitle/);
  assert.match(source, /SheetDescription/);
  assert.match(source, /SheetClose/);
  assert.match(source, /aria-label=["']Open instructor navigation["']/);
  assert.match(source, /teacherPrimaryNavigation/);
  assert.match(source, /teacherSettingsNavigation/);
  assert.match(source, /identity\.initials/);
  assert.match(source, /fetch\(['"]\/api\/auth\/logout['"], \{ method: ['"]POST['"] \}\)/);
  assert.match(source, /router\.replace\(['"]\/teacher\/signin['"]\)/);
});
