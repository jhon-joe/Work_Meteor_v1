import createIntlMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { getSession, applySessionCookies } from "./lib/supabase/middleware";

const intlMiddleware = createIntlMiddleware(routing);

const PROTECTED_PATHS = ["/canvas", "/dashboard"];
const AUTH_PATHS = ["/login", "/signup"];

/**
 * Strips the locale prefix from a pathname.
 *   "/en/canvas"  -> "/canvas"
 *   "/zh/login"   -> "/login"
 *   "/canvas"     -> "/canvas"   (no prefix)
 */
function stripLocale(pathname: string): string {
  for (const locale of routing.locales) {
    const prefix = `/${locale}`;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return pathname.slice(prefix.length) || "/";
    }
  }
  return pathname;
}

/**
 * Detects the locale from the URL so redirects land on the correct
 * locale-prefixed path (e.g. /zh/login instead of /en/login).
 */
function getLocaleFromPath(pathname: string): string {
  for (const locale of routing.locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return routing.defaultLocale;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Step 1: Refresh Supabase session ──────────────────────────────
  const { user, cookies } = await getSession(request);

  // ── Step 2: Route protection ──────────────────────────────────────
  const logicalPath = stripLocale(pathname);
  const locale = getLocaleFromPath(pathname);

  // Unauthenticated user hitting a protected route -> redirect to /login
  const isProtected = PROTECTED_PATHS.some(
    (p) => logicalPath === p || logicalPath.startsWith(`${p}/`)
  );
  if (!user && isProtected) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = `/${locale}/login`;
    const response = NextResponse.redirect(loginUrl);
    return applySessionCookies(response, cookies);
  }

  // Authenticated user hitting /login or /signup -> redirect to /canvas
  const isAuthPage = AUTH_PATHS.some(
    (p) => logicalPath === p || logicalPath.startsWith(`${p}/`)
  );
  if (user && isAuthPage) {
    const canvasUrl = request.nextUrl.clone();
    canvasUrl.pathname = `/${locale}/canvas`;
    const response = NextResponse.redirect(canvasUrl);
    return applySessionCookies(response, cookies);
  }

  // ── Step 3: next-intl locale routing ──────────────────────────────
  const response = intlMiddleware(request);

  // ── Step 4: Attach Supabase cookies to the intl response ──────────
  return applySessionCookies(response, cookies);
}

export const config = {
  matcher: ["/", "/(en|zh)/:path*"],
};
