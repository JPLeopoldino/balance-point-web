import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getBackendOrigin, getSupabaseAuthCookieName } from "@/config/server";

const PUBLIC_PATHS = ["/", "/login", "/register", "/forgot-password"];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // API: rewrite to backend (no session check; API returns 401 if token invalid)
  if (pathname.startsWith("/api")) {
    const backend = getBackendOrigin();
    const path = request.nextUrl.pathname + request.nextUrl.search;
    const rewriteUrl = new URL(path, backend);
    return NextResponse.rewrite(rewriteUrl);
  }

  // Public paths: allow through; optionally redirect authenticated users to dashboard
  if (isPublicPath(pathname)) {
    const cookieName = getSupabaseAuthCookieName();
    const sessionCookie = request.cookies.get(cookieName)?.value;
    if (sessionCookie?.length && (pathname === "/login" || pathname === "/register")) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  // Protected routes: require session cookie
  const cookieName = getSupabaseAuthCookieName();
  const sessionCookie = request.cookies.get(cookieName)?.value;
  if (!sessionCookie?.length) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
