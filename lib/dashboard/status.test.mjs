import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outputDirectory = mkdtempSync(join(tmpdir(), 'dashboard-status-'));

try {
  execFileSync(
    process.execPath,
    [
      join(repositoryRoot, 'node_modules/typescript/bin/tsc'),
      '--target',
      'es2022',
      '--module',
      'commonjs',
      '--moduleResolution',
      'node',
      '--skipLibCheck',
      '--outDir',
      outputDirectory,
      '--rootDir',
      repositoryRoot,
      join(repositoryRoot, 'lib/dashboard/status.ts'),
      join(repositoryRoot, 'types/dashboard.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const { getStatusPresentation } = await import(
    pathToFileURL(join(outputDirectory, 'lib/dashboard/status.js')).href
  );

  test('maps escalation and suspended statuses to visible text styles', () => {
    assert.deepEqual(getStatusPresentation('ESCALATED'), {
      label: 'Escalated',
      tone: 'warning',
    });
    assert.deepEqual(getStatusPresentation('SUSPENDED'), {
      label: 'Suspended',
      tone: 'destructive',
    });
  });

  test('rejects statuses without an explicit dashboard presentation', () => {
    assert.throws(
      () => getStatusPresentation('ARCHIVED'),
      /Unknown dashboard status: ARCHIVED/
    );
  });
} finally {
  rmSync(outputDirectory, { recursive: true, force: true });
}