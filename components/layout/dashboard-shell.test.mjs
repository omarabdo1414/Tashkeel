import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('sidebar uses route links and current-page semantics', () => {
  const source = fs.readFileSync('components/layout/SidebarNav.tsx', 'utf8');

  assert.match(source, /aria-current={isActive \? 'page' : undefined}/);
  assert.match(source, /href={item.href}/);
});

test('dashboard shell reserves a fixed sidebar beside a sticky, overflow-safe workspace', () => {
  const source = fs.readFileSync('components/layout/DashboardShell.tsx', 'utf8');

  assert.match(source, /fixed inset-y-0 left-0/);
  assert.match(source, /w-64/);
  assert.match(source, /lg:ml-64/);
  assert.match(source, /sticky top-0/);
  assert.match(source, /min-w-0/);
  assert.match(source, /max-w-\[1460px\]/);
});

test('dashboard shell exposes drawer navigation and keeps account actions in the sidebar', () => {
  const shell = fs.readFileSync('components/layout/DashboardShell.tsx', 'utf8');
  const sidebar = fs.readFileSync('components/layout/SidebarNav.tsx', 'utf8');

  assert.match(shell, /SheetTrigger/);
  assert.match(shell, /Open dashboard navigation/);
  assert.match(sidebar, /aria-label=\{['"]Account actions['"]\}/);
  assert.match(sidebar, /Settings/);
  assert.match(sidebar, /Sign Out/);
  assert.match(sidebar, /mt-auto|shrink-0/);
});
