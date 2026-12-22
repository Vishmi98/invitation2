import { NextResponse, type NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { protectedTargets } from "@/templates";
import { hasAccess } from "@/lib/access";
import { SESSION_COOKIE } from "@/lib/access-cookies";
import { LOCAL_STORE } from "@/constants/key";

function protectedTarget(pathname: string) {
  return protectedTargets.find(
    (target) => pathname === target.href || pathname.startsWith(`${target.href}/`),
  );
}

/**
 * Every request under /templates/<slug> (the page, its calendar file, link-preview image and RSVP
 * form posts) needs a session unlocked for that template. Without one the guest goes to the home
 * page, where the security-code popup opens for that template.
 */
export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    const token = request.cookies.get(LOCAL_STORE.LOCAL_TOKEN)?.value;
    const secret = process.env.JWT_SECRET;

    if (!token || !secret) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      jwt.verify(token, secret);
      const response = NextResponse.next();
      response.headers.set("Cache-Control", "no-store, max-age=0");
      return response;
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  const target = protectedTarget(request.nextUrl.pathname);
  // Unknown protected routes fall through to the 404 page.
  if (!target) return NextResponse.next();

  if (await hasAccess(request.cookies.get(SESSION_COOKIE)?.value, target.slug)) {
    return NextResponse.next();
  }

  const home = new URL("/", request.url);
  home.searchParams.set("unlock", target.slug);
  // Remember the exact link (e.g. a guest's ?to= link) so the popup can return to it.
  const wanted = request.nextUrl.pathname + request.nextUrl.search;
  if (wanted !== target.href) home.searchParams.set("next", wanted);

  // The session cookie stays: it may still open the template it was unlocked for.
  return NextResponse.redirect(home);
}

export const config = {
  matcher: ["/dashboard/:path*", "/templates/:path+", "/planner/:path*"],
};
