# Balance Point – Next.js 16 Frontend Instructions

This document describes how to build the Balance Point frontend with **Next.js 16**, using **Supabase Auth** for sign-up/sign-in and the **Next.js 16 proxy** (replacing the former middleware) to validate the session token between page navigations. All app data (dashboard, accounts, bills, etc.) is fetched from the **Balance Point REST API** using the Supabase access token as a Bearer token.

For the full API reference (endpoints, request/response shapes, types), see [FRONTEND_INSTRUCTIONS.md](../FRONTEND_INSTRUCTIONS.md) in this repo.

---

## 1. Stack and responsibilities

| Layer | Role |
|-------|------|
| **Supabase Auth** | Sign up, sign in, sign out, session, refresh. Runs in the browser (and optionally in proxy if you read cookies). |
| **Balance Point API** | All data: profile, dashboard, accounts, investments, incomes, bills, transactions. Accepts `Authorization: Bearer <access_token>`. Does **not** expose signup/signin. |
| **Next.js 16 proxy** | Runs on every navigation; validates that the user has a valid session (e.g. by checking a session cookie or cookie-store token) and redirects to login when missing on protected routes. |

---

## 2. Environment variables (frontend)

In `.env.local` (and in Vercel → Settings → Environment Variables for production):

```env
# Supabase (same project as the Balance Point backend)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6...

# Balance Point API (Render or local)
NEXT_PUBLIC_API_URL=https://balance-point-api.onrender.com
# Local: http://localhost:3002
```

Get the Supabase URL and anon key from the Supabase project used by the backend (Dashboard → Settings → API). The anon key is safe to expose in the browser.

---

## 3. Supabase client (browser)

Create a single Supabase client used for auth only (no direct table access; data goes through the Balance Point API).

**Example: `lib/supabase/client.ts` (or `src/lib/supabase/client.ts`)**

```ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

Use this client for `supabase.auth.signUp`, `supabase.auth.signInWithPassword`, `supabase.auth.getSession`, `supabase.auth.onAuthStateChange`, and `supabase.auth.signOut`. Do **not** use it to read/write `public.*` tables; use the Balance Point API instead.

---

## 4. Authentication flow (Supabase)

- **Sign up:**  
  `supabase.auth.signUp({ email, password, options: { data: { name } } })`  
  - On success, `data.session` and `data.user` are set. If “Confirm email” is enabled in Supabase, show “Check your email”; otherwise the session is active.
- **Sign in:**  
  `supabase.auth.signInWithPassword({ email, password })`  
  - On success, use `data.session` (and `data.user`).
- **Session storage:**  
  Persist the session so the proxy and API can use it. Recommended: use Supabase’s built-in cookie persistence so the proxy can read it without running Supabase in the proxy.
  - **Option A (recommended):** Use `@supabase/ssr` and the Next.js Auth Helpers so the session is stored in cookies and available in the proxy. Then in the proxy you can read the cookie and validate (or simply check presence) before allowing access to protected routes.
  - **Option B:** Store `session.access_token` in a cookie yourself (e.g. `balance-point-token` httpOnly or same-site) after sign in, and in the proxy read that cookie to decide whether to allow the request or redirect to `/login`.
- **API requests:**  
  For every request to the Balance Point API, send `Authorization: Bearer <session.access_token>`. Get the latest session with `supabase.auth.getSession()` (or from your cookie/store) and use `session.access_token`. When Supabase refreshes the session, use the new token.
- **Sign out:**  
  `supabase.auth.signOut()`, then clear any local state and redirect to `/login`.
- **Optional:** OAuth (Google, GitHub, Apple) via `supabase.auth.signInWithOAuth({ provider: 'google' })`; after redirect, get the session and use the same Bearer token for the API.

Do **not** call `POST /api/auth/signup` or `POST /api/auth/signin` on the Balance Point API; auth is handled entirely by Supabase on the client.

---

## 5. Validating the token between pages (Next.js 16 proxy)

In Next.js 16, the file that runs on each request/navigation is **`proxy.ts`** (replacing the previous `middleware.ts`). You export a function named **`proxy`** (replacing `middleware`). Use it to protect routes by checking for a valid session and redirecting to login when missing.

- **Location:** `proxy.ts` at the **project root** (same place as `package.json` or next.config).
- **Export:** `export function proxy(request: NextRequest): NextResponse | Promise<NextResponse>` (or equivalent per Next.js 16 docs).
- **Runtime:** Next.js 16 runs the proxy in Node.js by default (no Edge requirement). Keep the logic light: read cookies and perform redirects; avoid heavy work or API calls here so navigations stay fast.

**Suggested logic:**

1. Let **public** routes pass through (e.g. `/login`, `/signup`, `/`, static assets). Use the request URL to decide.
2. For **protected** routes (e.g. `/dashboard`, `/accounts`, `/profile`, or everything under `/app`), check that a session exists:
   - If using **Supabase cookie-based session** (e.g. with `@supabase/ssr`): check for the presence of the Supabase auth cookie(s) and optionally verify they are non-empty. If missing or invalid, redirect to `/login` (or `redirect(new URL('/login', request.url)`).
   - If you store the token in a **custom cookie** (e.g. `balance-point-token`): read that cookie; if missing or empty, redirect to `/login`.
3. Optionally redirect **authenticated** users away from `/login` and `/signup` (e.g. to `/dashboard`).
4. Return `NextResponse.next()` when the request is allowed.

**Example shape (adapt to your cookie/session strategy):**

```ts
// proxy.ts (Next.js 16)
import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/login', '/signup', '/'];
const PROTECTED_PREFIX = '/dashboard'; // or use a list, or protect all except PUBLIC_PATHS

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'));
  if (isPublic) {
    // Optional: if user has session, redirect to app
    // const token = request.cookies.get('sb-...-auth-token')?.value;
    // if (token) return NextResponse.redirect(new URL('/dashboard', request.url));
    return NextResponse.next();
  }

  // Protected route: require session
  const sessionCookie = request.cookies.get('sb-<project-ref>-auth-token')?.value;
  // Or your custom cookie: request.cookies.get('balance-point-token')?.value;
  if (!sessionCookie?.length) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}
```

Replace `sb-<project-ref>-auth-token` with the actual cookie name your Supabase client or `@supabase/ssr` uses (check the browser Application → Cookies after sign-in). If you use a custom cookie, read that instead.

**Migration from middleware (v15):** If you had `middleware.ts` with `export function middleware(...)`, rename the file to `proxy.ts` and the export to `proxy`. Run `npx @next/codemod@canary middleware-to-proxy .` if you prefer to automate.

---

## 6. Calling the Balance Point API with the token

After the user is signed in, get the current access token and attach it to every request to the Balance Point API:

```ts
const { data: { session } } = await supabase.auth.getSession();
const token = session?.access_token;
if (!token) {
  // redirect to login or handle
  return;
}

const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

If the API returns **401**, clear the session (e.g. sign out) and redirect to `/login`. Subscribe to `onAuthStateChange` to refresh the token used for API calls when Supabase updates the session.

---

## 7. Suggested app structure (Next.js 16)

- **Routes:**  
  - Public: `/`, `/login`, `/signup`.  
  - Protected (behind proxy check): `/dashboard`, `/accounts`, `/bills`, `/incomes`, `/transactions`, `/profile`, etc.
- **Proxy:** `proxy.ts` at root; allow public paths; for protected paths, require a valid session cookie (or custom token cookie) and redirect to `/login` otherwise.
- **Auth context/provider:** Optional; hold `session` and `user` from Supabase and expose `signIn`, `signOut`, and `accessToken` for API calls. Initialize from `getSession()` and subscribe to `onAuthStateChange`.
- **API layer:** A small client that uses `NEXT_PUBLIC_API_URL` and the current `access_token` (from context or `getSession()`) and sets `Authorization: Bearer <token>` on every request. Use it for dashboard, profile, accounts, bills, incomes, transactions (see [FRONTEND_INSTRUCTIONS.md](../FRONTEND_INSTRUCTIONS.md)).

---

## 8. Checklist

- [ ] Install `@supabase/supabase-js` (and optionally `@supabase/ssr` for cookie-based session in Next.js).
- [ ] Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_API_URL`.
- [ ] Create Supabase client; implement sign up, sign in, sign out using Supabase Auth only (no Balance Point auth endpoints).
- [ ] Persist session in cookies (Supabase SSR or custom) so the proxy can read it.
- [ ] Add `proxy.ts` at project root with `export function proxy(...)`; protect private routes and redirect to `/login` when session is missing.
- [ ] Use `session.access_token` as `Authorization: Bearer` for all Balance Point API calls; on 401, sign out and redirect to login.
- [ ] Keep full API reference and types in [FRONTEND_INSTRUCTIONS.md](../FRONTEND_INSTRUCTIONS.md); use this doc for Next.js 16 and auth/proxy setup.
