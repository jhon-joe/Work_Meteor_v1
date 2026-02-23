import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";

interface SessionResult {
  user: User | null;
  /** Cookies that Supabase needs written to the final response. */
  cookies: Array<{ name: string; value: string; options: Record<string, unknown> }>;
}

/**
 * Refreshes the Supabase auth session and returns the user + any cookies
 * that must be forwarded to the response. This is decoupled from the
 * response object so the caller can decide *which* response to attach
 * the cookies to (e.g. a redirect vs. the next-intl rewrite).
 */
export async function getSession(request: NextRequest): Promise<SessionResult> {
  const collectedCookies: SessionResult["cookies"] = [];

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // Keep request cookies in sync so downstream reads are accurate.
            request.cookies.set(name, value);
            collectedCookies.push({ name, value, options: options as Record<string, unknown> });
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  return { user, cookies: collectedCookies };
}

/**
 * Writes the collected Supabase cookies onto a NextResponse.
 */
export function applySessionCookies(
  response: NextResponse,
  cookies: SessionResult["cookies"]
) {
  cookies.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options);
  });
  return response;
}
