import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outputDirectory = mkdtempSync(join(tmpdir(), 'dashboard-guards-'));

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
      join(repositoryRoot, 'lib/session/guards.ts'),
      join(repositoryRoot, 'types/dashboard.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const modulesDirectory = join(outputDirectory, 'node_modules');
  mkdirSync(join(modulesDirectory, 'server-only'), { recursive: true });
  mkdirSync(join(modulesDirectory, 'next'), { recursive: true });
  writeFileSync(join(modulesDirectory, 'server-only', 'index.js'), '');
  writeFileSync(
    join(modulesDirectory, 'next', 'headers.js'),
    'exports.cookies = async () => ({ get: () => global.__dashboardSessionToken ? { value: global.__dashboardSessionToken } : undefined });'
  );
  writeFileSync(
    join(modulesDirectory, 'next', 'navigation.js'),
    "exports.redirect = (path) => { throw new Error(`REDIRECT:${path}`); };"
  );

  const { ForbiddenDashboardError, getDashboardSession, requireDashboardRole } = await import(
    pathToFileURL(join(outputDirectory, 'lib/session/guards.js')).href
  );

  test('rejects a tutor from the admin area', async () => {
    await assert.rejects(
      () => requireDashboardRole(['ADMIN'], { role: 'TUTOR', status: 'ACTIVE' }),
      (error) => error instanceof ForbiddenDashboardError && error.code === 'FORBIDDEN'
    );
  });

  test('rejects a suspended administrator from dashboard areas', async () => {
    await assert.rejects(
      () => requireDashboardRole(['ADMIN'], { role: 'ADMIN', status: 'SUSPENDED' }),
      /FORBIDDEN/
    );
  });

  test('returns only safe session fields for an active authorized session', async () => {
    const session = await requireDashboardRole(['ADMIN'], {
      id: 'admin-1',
      displayName: 'Dashboard Admin',
      role: 'ADMIN',
      status: 'ACTIVE',
    });

    assert.deepEqual(session, {
      id: 'admin-1',
      displayName: 'Dashboard Admin',
      role: 'ADMIN',
      status: 'ACTIVE',
    });
  });

  test('rejects an active session that does not identify the current user', async () => {
    await assert.rejects(
      () => requireDashboardRole(['ADMIN'], { role: 'ADMIN', status: 'ACTIVE' }),
      /invalid user identity/
    );
  });

  test('uses Strapi users-me by default and normalizes an active App Admin session', async () => {
    const originalFetch = globalThis.fetch;
    const originalStrapiUrl = process.env.STRAPI_URL;
    global.__dashboardSessionToken = 'cookie-token';
    process.env.STRAPI_URL = 'https://strapi.example.test';
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://strapi.example.test/api/users/me');
      assert.equal(init.headers.Authorization, 'Bearer cookie-token');
      return Response.json({
        id: 'admin-1',
        username: 'Admin Amina',
        system_role: 'App Admin',
        blocked: false,
      });
    };

    try {
      assert.deepEqual(await getDashboardSession('/admin/signin'), {
        id: 'admin-1',
        displayName: 'Admin Amina',
        role: 'ADMIN',
        status: 'ACTIVE',
      });
    } finally {
      globalThis.fetch = originalFetch;
      delete global.__dashboardSessionToken;
      if (originalStrapiUrl === undefined) delete process.env.STRAPI_URL;
      else process.env.STRAPI_URL = originalStrapiUrl;
    }
  });
  test('redirects an unauthenticated moderator to the moderator sign-in page', async () => {
    await assert.rejects(
      () => requireDashboardRole(['MODERATOR'], undefined, '/moderator/signin'),
      /REDIRECT:\/moderator\/signin/
    );
  });

  test('admin layout supplies the admin sign-in path to its guard', () => {
    const layoutSource = readFileSync(join(repositoryRoot, 'app/admin/layout.tsx'), 'utf8');
    assert.match(layoutSource, /requireDashboardRole\(\['ADMIN'\], undefined, '\/admin\/signin'\)/);
  });

  test('redirects an unauthenticated administrator to the admin sign-in page', async () => {
    await assert.rejects(
      () => requireDashboardRole(['ADMIN'], undefined, '/admin/signin'),
      /REDIRECT:\/admin\/signin/
    );
  });
} finally {
  rmSync(outputDirectory, { recursive: true, force: true });
}
