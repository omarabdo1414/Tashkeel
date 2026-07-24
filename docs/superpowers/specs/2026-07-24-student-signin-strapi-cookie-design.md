# Student Sign-in with Strapi and an HttpOnly Cookie

## Goal

Update the existing student sign-in page to use the same Formik, Yup, and Axios conventions as the sign-up page while keeping the Strapi JWT out of browser-accessible storage.

## Architecture and data flow

1. The student enters an email or username, a password, and optionally selects “Keep me signed in.”
2. Formik manages form state, submission state, field errors, and the form-level server error.
3. Yup requires the identifier and password. The identifier is not restricted to email syntax because Strapi accepts either an email address or username.
4. Axios posts the credentials to a same-origin Next.js App Router route.
5. The route sends `{ identifier, password }` to Strapi at `http://localhost:1337/api/auth/local`.
6. On success, the route stores the returned JWT in an `HttpOnly`, `SameSite=Lax`, path-wide cookie and returns the safe user object without returning the JWT to client code.
7. The sign-in page redirects to `/student/dashboard`.

## Cookie behavior

The authentication cookie is inaccessible to client-side JavaScript. It uses `Secure` outside development so local HTTP development remains usable. If “Keep me signed in” is selected, the cookie has a seven-day lifetime; otherwise it is a browser-session cookie.

The cookie contains the Strapi JWT. Future authenticated server routes can read it and attach it as a Bearer token when communicating with Strapi.

## Reusable logout

A role-neutral `POST /api/auth/logout` route clears the authentication cookie using the same name, path, and security attributes used at sign-in. Logout is handled by this server route because an `HttpOnly` cookie cannot and should not be removed with client-side JavaScript.

A shared client logout function calls the route and redirects to a caller-provided destination. It does not contain student- or teacher-specific logic, so student and teacher shells can reuse it with their own sign-in destination.

The first integration is the student shell. Both its sidebar logout button and its top-bar logout button beside the profile area call the same shared logout handler. During the request, repeated logout submissions are prevented. On success, the student is redirected to `/student/signin`. If the request fails, the user remains on the current page and receives a visible error instead of being shown as signed out while the cookie still exists.

## Error handling

The Next.js route forwards a safe status and message for rejected Strapi credentials, blocked accounts, and unconfirmed accounts. Network or malformed upstream responses return a generic server error without exposing internal details.

The page displays the returned message in a form-level error alert. Field validation remains beside each relevant input, and the submit button is disabled while Formik is submitting.

## Scope

This change updates student sign-in, adds the role-neutral authentication routes and shared logout client behavior, and connects both existing student logout controls. It preserves the existing sign-in layout, password visibility control, social/school buttons, forgot-password link, and dashboard redirect. It does not yet connect teacher UI to logout, or add route protection, token refresh, role authorization, or a general-purpose Strapi API proxy.

## Verification

Verification covers:

- Validation rejects an empty identifier and password.
- The route sends Strapi the required `identifier` and `password` fields.
- Successful authentication sets an HttpOnly cookie with the agreed lifetime behavior.
- Failed authentication does not set a cookie and returns a safe error.
- Logout clears the authentication cookie with matching cookie attributes.
- Both student logout controls use the shared handler, prevent duplicate submissions, and redirect to student sign-in after success.
- A failed logout keeps the user on the current page and displays an error.
- Lint and production build complete successfully.
