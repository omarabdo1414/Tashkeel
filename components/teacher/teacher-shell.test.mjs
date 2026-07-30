import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = readFileSync(join(repositoryRoot, 'components/teacher/TeacherShell.tsx'), 'utf8');
const statesSource = readFileSync(join(repositoryRoot, 'components/teacher/TeacherWorkspaceStates.tsx'), 'utf8');

test('keeps the instructor shell independent, accessible, and role branded', () => {
  assert.match(source, /Tashkeel_Logo-removebg-preview\.png/);
  assert.match(source, /Tashkeel/);
  assert.doesNotMatch(source, /\bEDS\b|StudentShell|DashboardShell|SidebarNav|auth-token/);
  assert.match(source, /bg-\[#fbfbf9\]/);
  assert.doesNotMatch(source, /w-\[260px\]|TeacherSidebar|fixed inset-y-0 left-0/);
  assert.match(source, /max-w-\[1460px\]/);
  assert.match(source, /teacherTopNavigation/);
  assert.match(source, /teacherOverflowNavigation/);
  assert.match(source, /<header/);
  assert.match(source, /dropdown-content/);
  assert.match(source, /aria-label=["']Open instructor navigation["']/);
  assert.match(source, /teacherPrimaryNavigation/);
  assert.match(source, /teacherSettingsNavigation/);
  assert.match(source, /teacherProfileImage/);
  assert.match(source, /relative mx-auto flex h-\[72px\].*lg:h-\[92px\]/);
  assert.match(source, /hidden flex-1 items-center justify-center lg:flex/);
  assert.match(source, /flex h-\[68px\] shrink-0 items-stretch gap-10 whitespace-nowrap/);
  assert.doesNotMatch(source, /menu-horizontal/);
assert.match(source, /flex flex-1 items-center justify-end gap-1\.5/);
assert.match(source, /badge badge-sm absolute -right-1 -top-1 grid h-5 w-5 min-w-5 place-items-center rounded-full border-0 bg-orange-500 p-0 leading-none text-white/);
  assert.doesNotMatch(source, /navbar-start|navbar-center|navbar-end/);
  assert.doesNotMatch(source, /menu-horizontal.*bg-white/);
  assert.match(source, /fetch\(['"]\/api\/auth\/logout['"], \{ method: ['"]POST['"] \}\)/);
  assert.match(source, /router\.replace\(['"]\/teacher\/signin['"]\)/);
});

test('uses calm recovery styling for ordinary workspace failures', () => {
  assert.match(source, /role="alert" aria-live="assertive" className="rounded-xl border border-amber-200 bg-amber-50/);
  assert.doesNotMatch(source, /red-/);
  assert.match(source, /h-\[72px\]/);
  assert.match(source, /lg:h-\[92px\]/);
  assert.doesNotMatch(source, /\bh-18\b|\blg:h-22\b|ClipboardCheck/);
  assert.match(statesSource, /border-amber-200/);
  assert.match(statesSource, /bg-amber-50/);
  assert.doesNotMatch(statesSource, /red-/);
});

test('places protected teacher routes inside the workspace route group only', () => {
  const workspaceRoutes = ['classes', 'community', 'dashboard', 'payroll', 'profile', 'projects', 'reports', 'schedule', 'settings'];

  for (const route of workspaceRoutes) {
    assert.equal(existsSync(join(repositoryRoot, 'app/teacher/(workspace)', route, 'page.tsx')), true, `${route} is grouped`);
    assert.equal(existsSync(join(repositoryRoot, 'app/teacher', route, 'page.tsx')), false, `${route} is not a sibling route`);
  }

  assert.equal(existsSync(join(repositoryRoot, 'app/teacher/signin/page.tsx')), true);
  assert.equal(existsSync(join(repositoryRoot, 'app/teacher/forgot-password/page.tsx')), true);
});
