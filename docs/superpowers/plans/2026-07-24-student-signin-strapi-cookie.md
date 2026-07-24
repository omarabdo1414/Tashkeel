# Student Sign-in with Strapi Cookie Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Authenticate students against local Strapi, keep the JWT in a server-set HttpOnly cookie, and provide reusable logout behavior wired to both student logout controls.

**Architecture:** A same-origin Next.js route proxies credentials to Strapi and owns the authentication cookie. Focused auth modules centralize cookie settings, upstream response handling, and reusable client logout behavior so teacher UI can adopt the same logout path later.

**Tech Stack:** Next.js 16 App Router, React 18, TypeScript, Axios, Formik, Yup, Vitest

## Global Constraints

- Preserve the existing student sign-in layout and its password visibility, social/school, and forgot-password controls.
- Strapi login consumes `identifier` and `password` at `http://localhost:1337/api/auth/local`.
- The JWT must never be returned to or stored by client-side JavaScript.
- The auth cookie is `HttpOnly`, `SameSite=Lax`, path `/`, and `Secure` outside development.
- “Keep me signed in” persists authentication for seven days; otherwise use a session cookie.
- Logout is role-neutral, with the current student redirect set to `/student/signin`.
- Teacher UI integration, route protection, token refresh, and role authorization remain out of scope.

---

### Task 1: Server-owned sign-in and cookie

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`
- Create: `lib/auth/session.ts`
- Create: `app/api/auth/signin/route.ts`
- Test: `lib/auth/session.test.ts`
- Test: `app/api/auth/signin/route.test.ts`

**Interfaces:**
- Produces: `AUTH_COOKIE_NAME: "tashkeel_auth"`.
- Produces: `getAuthCookieOptions(rememberMe: boolean): CookieOptions`.
- Produces: `POST(request: Request): Promise<Response>` for `/api/auth/signin`.
- Sign-in body: `{ identifier: string; password: string; rememberMe: boolean }`.
- Success body: `{ user: StrapiUser }`; failure body: `{ message: string }`.

- [ ] **Step 1: Install and configure Vitest**

Run:

```powershell
npm install --save-dev vitest
```

Add to `package.json` scripts:

```json
"test": "vitest run"
```

Create `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    clearMocks: true,
  },
  resolve: {
    alias: {
      '@': new URL('./', import.meta.url).pathname,
    },
  },
});
```

- [ ] **Step 2: Write failing cookie-option tests**

Create `lib/auth/session.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { AUTH_COOKIE_NAME, getAuthCookieOptions } from './session';

describe('auth cookie options', () => {
  it('uses a session-only HttpOnly cookie by default', () => {
    expect(AUTH_COOKIE_NAME).toBe('tashkeel_auth');
    expect(getAuthCookieOptions(false)).toEqual({
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });
  });

  it('persists remembered sessions for seven days', () => {
    expect(getAuthCookieOptions(true)).toMatchObject({
      maxAge: 60 * 60 * 24 * 7,
    });
  });
});
```

- [ ] **Step 3: Run the cookie tests and verify RED**

Run:

```powershell
npm test -- lib/auth/session.test.ts
```

Expected: FAIL because `lib/auth/session.ts` does not exist.

- [ ] **Step 4: Implement cookie settings**

Create `lib/auth/session.ts`:

```ts
import type { ResponseCookie } from 'next/dist/compiled/@edge-runtime/cookies';

export const AUTH_COOKIE_NAME = 'tashkeel_auth';

export function getAuthCookieOptions(rememberMe: boolean): Partial<ResponseCookie> {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    ...(rememberMe ? { maxAge: 60 * 60 * 24 * 7 } : {}),
  };
}
```

- [ ] **Step 5: Run the cookie tests and verify GREEN**

Run:

```powershell
npm test -- lib/auth/session.test.ts
```

Expected: 2 tests pass.

- [ ] **Step 6: Write failing sign-in route tests**

Create `app/api/auth/signin/route.test.ts`:

```ts
import axios from 'axios';
import { cookies } from 'next/headers';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

vi.mock('axios');
vi.mock('next/headers', () => ({
  cookies: vi.fn(),
}));

const set = vi.fn();

describe('POST /api/auth/signin', () => {
  beforeEach(() => {
    vi.mocked(cookies).mockResolvedValue({ set } as never);
  });

  it('sends Strapi identifier/password and stores the JWT server-side', async () => {
    vi.mocked(axios.post).mockResolvedValue({
      data: { jwt: 'secret-jwt', user: { id: 1, username: 'student' } },
    });

    const response = await POST(new Request('http://localhost/api/auth/signin', {
      method: 'POST',
      body: JSON.stringify({
        identifier: 'student@example.com',
        password: 'Password123!',
        rememberMe: true,
      }),
    }));

    expect(axios.post).toHaveBeenCalledWith(
      'http://localhost:1337/api/auth/local',
      { identifier: 'student@example.com', password: 'Password123!' },
    );
    expect(set).toHaveBeenCalledWith(
      'tashkeel_auth',
      'secret-jwt',
      expect.objectContaining({ httpOnly: true, maxAge: 604800 }),
    );
    await expect(response.json()).resolves.toEqual({
      user: { id: 1, username: 'student' },
    });
  });

  it('does not set a cookie when Strapi rejects credentials', async () => {
    vi.mocked(axios.post).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 400,
        data: { error: { message: 'Invalid identifier or password' } },
      },
    });

    const response = await POST(new Request('http://localhost/api/auth/signin', {
      method: 'POST',
      body: JSON.stringify({
        identifier: 'wrong',
        password: 'wrong',
        rememberMe: false,
      }),
    }));

    expect(response.status).toBe(400);
    expect(set).not.toHaveBeenCalled();
    await expect(response.json()).resolves.toEqual({
      message: 'Invalid identifier or password',
    });
  });
});
```

- [ ] **Step 7: Run the route tests and verify RED**

Run:

```powershell
npm test -- app/api/auth/signin/route.test.ts
```

Expected: FAIL because the sign-in route does not exist.

- [ ] **Step 8: Implement the sign-in route**

Create `app/api/auth/signin/route.ts`:

```ts
import axios from 'axios';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getAuthCookieOptions } from '@/lib/auth/session';

type SignInBody = {
  identifier?: unknown;
  password?: unknown;
  rememberMe?: unknown;
};

export async function POST(request: Request) {
  const body = await request.json() as SignInBody;
  if (typeof body.identifier !== 'string' || !body.identifier.trim() ||
      typeof body.password !== 'string' || !body.password) {
    return NextResponse.json({ message: 'Identifier and password are required.' }, { status: 400 });
  }

  try {
    const { data } = await axios.post('http://localhost:1337/api/auth/local', {
      identifier: body.identifier.trim(),
      password: body.password,
    });
    const cookieStore = await cookies();
    cookieStore.set(
      AUTH_COOKIE_NAME,
      data.jwt,
      getAuthCookieOptions(body.rememberMe === true),
    );
    return NextResponse.json({ user: data.user });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        { message: error.response.data?.error?.message ?? 'Invalid identifier or password.' },
        { status: error.response.status >= 400 && error.response.status < 500 ? error.response.status : 502 },
      );
    }
    return NextResponse.json({ message: 'Authentication service is unavailable.' }, { status: 502 });
  }
}
```

- [ ] **Step 9: Run server auth tests and commit**

Run:

```powershell
npm test -- lib/auth/session.test.ts app/api/auth/signin/route.test.ts
```

Expected: 4 tests pass.

Commit:

```powershell
git add package.json package-lock.json vitest.config.ts lib/auth/session.ts lib/auth/session.test.ts app/api/auth/signin/route.ts app/api/auth/signin/route.test.ts
git commit -m "feat: add secure Strapi signin route"
```

### Task 2: Formik/Yup student sign-in

**Files:**
- Modify: `app/student/signin/page.tsx`
- Create: `lib/auth/student-signin.ts`
- Test: `lib/auth/student-signin.test.ts`

**Interfaces:**
- Consumes: `POST /api/auth/signin` from Task 1.
- Produces: `studentSignInSchema`.
- Form values: `{ identifier: string; password: string; rememberMe: boolean }`.

- [ ] **Step 1: Write failing validation tests**

Create `lib/auth/student-signin.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { studentSignInSchema } from './student-signin';

describe('studentSignInSchema', () => {
  it('requires an identifier and password', async () => {
    await expect(studentSignInSchema.validate({
      identifier: '',
      password: '',
      rememberMe: false,
    })).rejects.toThrow();
  });

  it('accepts either a username or email as the identifier', async () => {
    await expect(studentSignInSchema.validate({
      identifier: 'student-name',
      password: 'Password123!',
      rememberMe: false,
    })).resolves.toMatchObject({ identifier: 'student-name' });
  });
});
```

- [ ] **Step 2: Run validation tests and verify RED**

Run:

```powershell
npm test -- lib/auth/student-signin.test.ts
```

Expected: FAIL because `lib/auth/student-signin.ts` does not exist.

- [ ] **Step 3: Implement the schema**

Create `lib/auth/student-signin.ts`:

```ts
import * as Yup from 'yup';

export const studentSignInSchema = Yup.object({
  identifier: Yup.string().trim().required('Username or email is required'),
  password: Yup.string().required('Password is required'),
  rememberMe: Yup.boolean().required(),
});

export type StudentSignInValues = Yup.InferType<typeof studentSignInSchema>;
```

- [ ] **Step 4: Run validation tests and verify GREEN**

Run:

```powershell
npm test -- lib/auth/student-signin.test.ts
```

Expected: 2 tests pass.

- [ ] **Step 5: Replace manual form state with Formik, Yup, Axios, and router navigation**

In `app/student/signin/page.tsx`:

- Keep `showPassword` in React state.
- Remove `formData`, `isLoading`, `errors`, `handleChange`, `validateForm`, and the fetch-based `handleSubmit`.
- Import `axios`, `Formik`, `Form`, `Field`, `ErrorMessage`, `FormikHelpers`, `useRouter`, and the schema/type.
- Use these values and handler:

```tsx
const initialValues: StudentSignInValues = {
  identifier: '',
  password: '',
  rememberMe: false,
};

const handleSubmit = async (
  values: StudentSignInValues,
  { setStatus }: FormikHelpers<StudentSignInValues>,
) => {
  setStatus(undefined);
  try {
    await axios.post('/api/auth/signin', values);
    router.push('/student/dashboard');
  } catch (error) {
    setStatus(
      axios.isAxiosError(error)
        ? error.response?.data?.message ?? 'Unable to sign in.'
        : 'Unable to sign in.',
    );
  }
};
```

Wrap the existing fields in:

```tsx
<Formik
  initialValues={initialValues}
  validationSchema={studentSignInSchema}
  onSubmit={handleSubmit}
>
  {({ isSubmitting, status }) => (
    <Form className="mt-6 space-y-4">
      {status && <div role="alert" className="alert alert-error text-sm">{status}</div>}
      {/* Existing identifier, password, remember-me, and submit controls */}
    </Form>
  )}
</Formik>
```

Use `Field name="identifier"`, `Field name="password"`, `Field name="rememberMe" type="checkbox"`, `ErrorMessage`, and `isSubmitting`. Preserve the existing visual classes and password visibility toggle.

- [ ] **Step 6: Verify schema tests and TypeScript/lint**

Run:

```powershell
npm test -- lib/auth/student-signin.test.ts
npm run lint
```

Expected: 2 tests pass and lint exits 0.

- [ ] **Step 7: Commit**

```powershell
git add app/student/signin/page.tsx lib/auth/student-signin.ts lib/auth/student-signin.test.ts
git commit -m "feat: connect student signin to Strapi auth"
```

### Task 3: Reusable logout and student controls

**Files:**
- Modify: `lib/auth/session.ts`
- Create: `app/api/auth/logout/route.ts`
- Create: `lib/auth/logout.ts`
- Modify: `components/student/StudentShell.tsx`
- Test: `app/api/auth/logout/route.test.ts`
- Test: `lib/auth/logout.test.ts`

**Interfaces:**
- Consumes: `AUTH_COOKIE_NAME` and cookie options from Task 1.
- Produces: `POST(): Promise<Response>` for `/api/auth/logout`.
- Produces: `logout(redirectTo: string): Promise<void>`.

- [ ] **Step 1: Write failing logout route test**

Create `app/api/auth/logout/route.test.ts`:

```ts
import { cookies } from 'next/headers';
import { describe, expect, it, vi } from 'vitest';
import { POST } from './route';

vi.mock('next/headers', () => ({ cookies: vi.fn() }));

it('expires the HttpOnly authentication cookie', async () => {
  const set = vi.fn();
  vi.mocked(cookies).mockResolvedValue({ set } as never);

  const response = await POST();

  expect(set).toHaveBeenCalledWith(
    'tashkeel_auth',
    '',
    expect.objectContaining({
      httpOnly: true,
      path: '/',
      maxAge: 0,
    }),
  );
  expect(response.status).toBe(200);
});
```

- [ ] **Step 2: Run logout route test and verify RED**

Run:

```powershell
npm test -- app/api/auth/logout/route.test.ts
```

Expected: FAIL because the logout route does not exist.

- [ ] **Step 3: Implement role-neutral logout route**

Create `app/api/auth/logout/route.ts`:

```ts
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_COOKIE_NAME, getAuthCookieOptions } from '@/lib/auth/session';

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, '', {
    ...getAuthCookieOptions(false),
    maxAge: 0,
  });
  return NextResponse.json({ success: true });
}
```

- [ ] **Step 4: Run logout route test and verify GREEN**

Run:

```powershell
npm test -- app/api/auth/logout/route.test.ts
```

Expected: 1 test passes.

- [ ] **Step 5: Write failing reusable client logout test**

Create `lib/auth/logout.test.ts`:

```ts
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { logout } from './logout';

vi.mock('axios');

it('calls the shared endpoint before navigating to the role sign-in page', async () => {
  const navigate = vi.fn();
  vi.mocked(axios.post).mockResolvedValue({ data: { success: true } });

  await logout('/student/signin', navigate);

  expect(axios.post).toHaveBeenCalledWith('/api/auth/logout');
  expect(navigate).toHaveBeenCalledWith('/student/signin');
});
```

- [ ] **Step 6: Run reusable logout test and verify RED**

Run:

```powershell
npm test -- lib/auth/logout.test.ts
```

Expected: FAIL because `lib/auth/logout.ts` does not exist.

- [ ] **Step 7: Implement reusable client logout**

Create `lib/auth/logout.ts`:

```ts
import axios from 'axios';

export async function logout(
  redirectTo: string,
  navigate: (path: string) => void = (path) => window.location.assign(path),
) {
  await axios.post('/api/auth/logout');
  navigate(redirectTo);
}
```

- [ ] **Step 8: Run reusable logout test and verify GREEN**

Run:

```powershell
npm test -- lib/auth/logout.test.ts
```

Expected: 1 test passes.

- [ ] **Step 9: Connect both student logout controls**

In `components/student/StudentShell.tsx`:

- Import `logout` and use `useRouter`.
- Replace the direct `document.cookie` mutation with one async handler in `StudentShell`.
- Track `isSigningOut` and `signOutError`.
- Pass the same handler and pending state to `SidebarContent` and `TopNavbar`.
- Disable both buttons while pending.
- Render one `role="alert"` error message when logout fails.

Core handler:

```tsx
const router = useRouter();
const [isSigningOut, setIsSigningOut] = useState(false);
const [signOutError, setSignOutError] = useState<string>();

const handleSignOut = async () => {
  if (isSigningOut) return;
  setIsSigningOut(true);
  setSignOutError(undefined);
  try {
    await logout('/student/signin', router.push);
  } catch {
    setSignOutError('Unable to log out. Please try again.');
    setIsSigningOut(false);
  }
};
```

Both logout buttons use:

```tsx
disabled={isSigningOut}
onClick={onSignOut}
```

Their text becomes `Logging out...` while pending.

- [ ] **Step 10: Run all tests, lint, and production build**

Run:

```powershell
npm test
npm run lint
npm run build
```

Expected: all Vitest tests pass; lint and build exit 0.

- [ ] **Step 11: Commit**

```powershell
git add lib/auth/session.ts app/api/auth/logout/route.ts app/api/auth/logout/route.test.ts lib/auth/logout.ts lib/auth/logout.test.ts components/student/StudentShell.tsx
git commit -m "feat: add reusable secure logout"
```
