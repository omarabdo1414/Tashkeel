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
      join(repositoryRoot, 'lib/session/strapi.ts'),
      join(repositoryRoot, 'types/dashboard.ts'),
    ],
    { cwd: repositoryRoot, stdio: 'pipe' }
  );

  const modulesDirectory = join(outputDirectory, 'node_modules');
  mkdirSync(join(modulesDirectory, 'server-only'), { recursive: true });
  writeFileSync(join(modulesDirectory, 'server-only', 'index.js'), '');
  const nextDirectory = join(modulesDirectory, 'next');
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
      if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = originalNodeEnv;
    }
  });

  test('uses the development localhost fallback for Strapi sign-in', async () => {
    const originalFetch = globalThis.fetch;
    const originalStrapiUrl = process.env.STRAPI_URL;
    const originalPublicStrapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const originalNodeEnv = process.env.NODE_ENV;
    delete process.env.STRAPI_URL;
    delete process.env.NEXT_PUBLIC_STRAPI_URL;
    process.env.NODE_ENV = 'development';
    globalThis.fetch = async (url) => {
      assert.equal(url, 'http://localhost:1337/api/auth/local');
      return Response.json({
        jwt: 'server-only-token',
        user: { id: 45, username: 'Admin Amina', system_role: 'App Admin' },
      });
    };

    try {
      const response = await signin.POST(
        new Request('http://localhost/api/auth/signin', {
          method: 'POST',
          body: JSON.stringify({ identifier: 'admin@example.test', password: 'secret' }),
        })
      );

      assert.equal(response.status, 200);
    } finally {
      globalThis.fetch = originalFetch;
      if (originalStrapiUrl === undefined) delete process.env.STRAPI_URL;
      else process.env.STRAPI_URL = originalStrapiUrl;
      if (originalPublicStrapiUrl === undefined) delete process.env.NEXT_PUBLIC_STRAPI_URL;
      else process.env.NEXT_PUBLIC_STRAPI_URL = originalPublicStrapiUrl;
      if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = originalNodeEnv;
    }
  });

  test('returns a generic 500 when production Strapi configuration is missing', async () => {
    const originalFetch = globalThis.fetch;
    const originalStrapiUrl = process.env.STRAPI_URL;
    const originalPublicStrapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const originalNodeEnv = process.env.NODE_ENV;
    delete process.env.STRAPI_URL;
    delete process.env.NEXT_PUBLIC_STRAPI_URL;
    process.env.NODE_ENV = 'production';
    globalThis.fetch = async () => { throw new Error('fetch must not be called without production configuration'); };

    try {
      const response = await signin.POST(
        new Request('http://localhost/api/auth/signin', {
          method: 'POST',
          body: JSON.stringify({ identifier: 'admin@example.test', password: 'secret' }),
        })
      );

      assert.equal(response.status, 500);
      assert.deepEqual(await response.json(), { message: 'Unable to sign in. Please try again.' });
    } finally {
      globalThis.fetch = originalFetch;
      if (originalStrapiUrl === undefined) delete process.env.STRAPI_URL;
      else process.env.STRAPI_URL = originalStrapiUrl;
      if (originalPublicStrapiUrl === undefined) delete process.env.NEXT_PUBLIC_STRAPI_URL;
      else process.env.NEXT_PUBLIC_STRAPI_URL = originalPublicStrapiUrl;
      if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = originalNodeEnv;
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
