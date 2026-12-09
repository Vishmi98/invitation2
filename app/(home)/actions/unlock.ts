"use server";

import { cookies, headers } from "next/headers";
import { templateHref, templates } from "@/templates";
import { endSession, unlockWithCode } from "@/lib/access";
import { SESSION_COOKIE } from "@/lib/access-cookies";

export type UnlockState =
  | { status: "idle" }
  | { status: "error"; error: "wrong" | "busy" | "unavailable" }
  | { status: "ok"; href: string };

/** Only a path inside the chosen template; anything else goes to the template's own page. */
function safeNext(next: string, slug: string): string {
  const home = templateHref(slug);
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return home;
  const url = new URL(next, "http://local");
  if (url.origin !== "http://local") return home;
  if (url.pathname !== home && !url.pathname.startsWith(`${home}/`)) return home;
  return url.pathname + url.search;
}

/**
 * Checks the security code from the home-page popup and unlocks that one template in this browser,
 * until the browser closes. Unlocking another template replaces it.
 */
export async function unlockTemplate(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const slug = String(formData.get("slug") ?? "");
  if (!templates.some((template) => template.slug === slug)) return { status: "error", error: "wrong" };

  const code = String(formData.get("code") ?? "")
    .trim()
    .slice(0, 200);
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";

  const result = await unlockWithCode(code, ip, slug);
  if (!result.ok) {
    // A short pause on a wrong code makes guessing slower still.
    if (result.reason === "wrong") await new Promise((resolve) => setTimeout(resolve, 600));
    return { status: "error", error: result.reason };
  }

  const jar = await cookies();
  await endSession(jar.get(SESSION_COOKIE)?.value);
  // No maxAge: the cookie ends when the browser closes.
  jar.set(SESSION_COOKIE, result.token, {
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
  });

  return { status: "ok", href: safeNext(String(formData.get("next") ?? ""), slug) };
}
