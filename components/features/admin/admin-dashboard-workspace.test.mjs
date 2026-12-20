import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('./AdminWorkspace.tsx', import.meta.url), 'utf8');

test('localizes admin navigation and the administrator role label', () => {
  for (const key of ['dashboard', 'users', 'courses', 'tracks', 'enrollments', 'payments']) {
    assert.ok(source.includes(`label: translate(locale, 'dashboard.${key}')`), `Missing navigation label ${key}`);
  }
  assert.match(source, /roleLabel=\{translate\(locale, 'dashboard\.admin'\)\}/);

  for (const locale of ['en', 'ar']) {
    const messages = JSON.parse(readFileSync(new URL(`../../../locales/${locale}.json`, import.meta.url), 'utf8'));
    for (const key of ['dashboard', 'users', 'courses', 'tracks', 'enrollments', 'payments', 'admin']) {
      assert.ok(messages.dashboard[key]?.trim(), `Missing ${locale} translation for dashboard.${key}`);
    }
  }
});
