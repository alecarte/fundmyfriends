import { NextRequest, NextResponse } from "next/server";
import { isPlausibleInviteToken } from "@/lib/invite-token";

/**
 * Guardrail middleware — deny by default.
 *
 * Conventions (see CLAUDE.md, DECISIONS.md):
 *  - /app/*  — authenticated founder/owner surfaces. Requires a session.
 *  - /r/*    — invite-tokenized round surfaces: /r/<token>/... Requires a token
 *              path segment here; the page itself must validate the token
 *              server-side before rendering any round data.
 *
 * Every matched path is noindexed. Round data must never be served from any
 * path outside these prefixes (enforced by packages/guardrails).
 */

const SESSION_COOKIE = "better-auth.session_token";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/app")) {
    const hasSession = Boolean(req.cookies.get(SESSION_COOKIE)?.value);
    if (!hasSession) {
      const url = req.nextUrl.clone();
      url.pathname = "/sign-in";
      url.search = "";
      return noindex(NextResponse.redirect(url));
    }
  }

  if (pathname.startsWith("/r")) {
    // /r/<token>/... — a structurally plausible token segment is required to
    // proceed; real validation happens server-side in the route.
    const token = pathname.split("/")[2] ?? "";
    if (!isPlausibleInviteToken(token)) {
      const url = req.nextUrl.clone();
      url.pathname = "/not-found";
      return noindex(NextResponse.rewrite(url, { status: 404 }));
    }
  }

  return noindex(NextResponse.next());
}

function noindex<T extends NextResponse>(res: T): T {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/app/:path*", "/r/:path*", "/sign-in", "/sign-up"],
};
