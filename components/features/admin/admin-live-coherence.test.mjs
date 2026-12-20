import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('admin users wires live data and role changes to the user table', () => {
  const route = fs.readFileSync('app/admin/users/page.tsx', 'utf8');

  assert.match(route, /dashboardService\.listUsers/);
  assert.match(route, /if \(!result\) \{\s*return <OperationalState kind=\{'error'\}/);
  assert.match(route, /<UserManagementTable\s+result=\{result\}\s+query=\{query\}/);
  assert.match(route, /onChangeUserRole=\{changeUserRole\}/);
  assert.match(route, /'use server';\s+await dashboardService\.changeUserRole\(id, role\)/);
  assert.doesNotMatch(route, /adminPreviewFixtures/);
});
