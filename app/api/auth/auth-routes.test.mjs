import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const outputDirectory = mkdtempSync(join(tmpdir(), 'auth-routes-'));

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
      join(repositoryRoot, 'app/api/auth/signin/route.ts'),
      join(repositoryRoot, 'app/api/auth/logout/route.ts'),
      join(repositoryRoot, 'app/api/auth/session/route.ts'),
      join(repositoryRoot, 'lib/session/auth.ts'),
      join(repositoryRoot, 'lib/session/cookie.ts'),
      join(repositoryRoot, 'types/dashboard.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const nextDirectory = join(outputDirectory, 'node_modules', 'next');
  mkdirSync(nextDirectory, { recursive: true });
  writeFileSync(
    join(nextDirectory, 'server.js'),
    `class NextResponse extends Response {
      static json(body, init = {}) {
        const response = new NextResponse(JSON.stringify(body), {
          ...init,
          headers: { 'content-type': 'application/json', ...(init.headers ?? {}) },
        });
        response.cookies = {
          operations: [],
          set(name, value, options) { this.operations.push({ name, value, options }); },
        };
        return response;
      }
    }
    exports.NextResponse = NextResponse;`
  );

  const signin = await import(pathToFileURL(join(outputDirectory, 'app/api/auth/signin/route.js')).href);
  const logout = await import(pathToFileURL(join(outputDirectory, 'app/api/auth/logout/route.js')).href);
  const session = await import(pathToFileURL(join(outputDirectory, 'app/api/auth/session/route.js')).href);
  const auth = await import(pathToFileURL(join(outputDirectory, 'lib/session/auth.js')).href);

  test('maps every supported Strapi role to its dashboard path', () => {
    assert.equal(auth.dashboardPathForRole('Student'), '/student/dashboard');
    assert.equal(auth.dashboardPathForRole('Instructor'), '/teacher/dashboard');
    assert.equal(auth.dashboardPathForRole('Moderator'), '/moderator/dashboard');
    assert.equal(auth.dashboardPathForRole('App Admin'), '/admin/dashboard');
  });

  test('sets an HttpOnly cookie after Strapi sign-in and returns moderator navigation without the JWT', async () => {
    const originalFetch = globalThis.fetch;
    const originalStrapiUrl = process.env.STRAPI_URL;
    const originalNodeEnv = process.env.NODE_ENV;
    process.env.STRAPI_URL = 'https://strapi.example.test';
    process.env.NODE_ENV = 'test';
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://strapi.example.test/api/auth/local');
      assert.deepEqual(JSON.parse(init.body), { identifier: 'mod@example.test', password: 'secret' });
      return Response.json({
        jwt: 'server-only-token',
        user: { id: 44, username: 'Moderator Maya', system_role: 'Moderator' },
      });
    };

    try {
      const response = await signin.POST(
        new Request('http://localhost/api/auth/signin', {
          method: 'POST',
          body: JSON.stringify({ email: 'mod@example.test', password: 'secret' }),
        })
      );
      const body = await response.json();

      assert.equal(response.status, 200);
      assert.deepEqual(body, {
        user: { id: '44', displayName: 'Moderator Maya', role: 'MODERATOR' },
        redirectTo: '/moderator/dashboard',
      });
      assert.equal('jwt' in body, false);
      assert.deepEqual(response.cookies.operations, [{
        name: 'jwt',
        value: 'server-only-token',
        options: {
          httpOnly: true,
          sameSite: 'lax',
          secure: false,
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        },
      }]);
    } finally {
      globalThis.fetch = originalFetch;
      process.env.STRAPI_URL = originalStrapiUrl;
      process.env.NODE_ENV = originalNodeEnv;
    }
  });

  test('clears the same session cookie on logout', async () => {
    const response = await logout.POST();

    assert.equal(response.status, 200);
    assert.deepEqual(response.cookies.operations, [{
      name: 'jwt',
      value: '',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        path: '/',
        maxAge: 0,
      },
    }]);
  });

  test('returns a safe role-aware session from the HttpOnly cookie', async () => {
    const originalFetch = globalThis.fetch;
    const originalStrapiUrl = process.env.STRAPI_URL;
    process.env.STRAPI_URL = 'https://strapi.example.test';
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://strapi.example.test/api/auth/safe-current-user');
      assert.equal(init.headers.Authorization, 'Bearer cookie-token');
      return Response.json({ data: { id: 'admin-1', displayName: 'Admin Amina', system_role: 'App Admin' } });
    };

    try {
      const response = await session.GET({
        cookies: { get: (name) => name === 'jwt' ? { value: 'cookie-token' } : undefined },
      });

      assert.deepEqual(await response.json(), {
        user: { id: 'admin-1', displayName: 'Admin Amina', role: 'ADMIN' },
        redirectTo: '/admin/dashboard',
      });
    } finally {
      globalThis.fetch = originalFetch;
      process.env.STRAPI_URL = originalStrapiUrl;
    }
  });
} finally {
  rmSync(outputDirectory, { recursive: true, force: true });
}
