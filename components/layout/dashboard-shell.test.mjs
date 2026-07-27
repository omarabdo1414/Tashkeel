import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('sidebar uses route links and current-page semantics', () => {
  const source = fs.readFileSync('components/layout/SidebarNav.tsx', 'utf8');

  assert.match(source, /aria-current={isActive \? 'page' : undefined}/);
  assert.match(source, /href={item.href}/);
});
