"use server";

import { cookies } from "next/headers";
import { hasAccess } from "@/lib/access";
import { SESSION_COOKIE } from "@/lib/access-cookies";
import { invitation } from "@/templates/template_7/content/invitation";
import type { RsvpState } from "@/templates/template_7/lib/rsvp";

function clean(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

export async function submitRsvp(_previous: RsvpState, formData: FormData): Promise<RsvpState> {
  if (!(await hasAccess((await cookies()).get(SESSION_COOKIE)?.value, "template_7"))) {
    return { status: "error", errors: { form: true } };
  }
  if (clean(formData.get("website"), 200)) return { status: "success", attending: "yes" };

  const name = clean(formData.get("name"), 80);
  const attendingRaw = formData.get("attending");
  const errors: { name?: boolean; attending?: boolean } = {};
  if (name.length < 2) errors.name = true;
  if (attendingRaw !== "yes" && attendingRaw !== "no") errors.attending = true;
  if (errors.name || errors.attending) return { status: "error", errors };

  const attending = attendingRaw as "yes" | "no";
  const guests =
    attending === "yes"
      ? Math.min(invitation.rsvp.maxGuests, Math.max(1, Math.trunc(Number(formData.get("guests"))) || 1))
      : 0;
  const url = process.env.TEMPLATE_7_RSVP_WEBHOOK_URL;
  const secret = process.env.TEMPLATE_7_RSVP_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("[rsvp] TEMPLATE_7_RSVP_WEBHOOK_URL or TEMPLATE_7_RSVP_WEBHOOK_SECRET is not set");
    return { status: "error", errors: { form: true } };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        attending,
        guests,
        invitedAs: clean(formData.get("invitedAs"), 80),
        submittedAt: new Date().toISOString(),
        secret,
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    const data = (await response.json()) as { ok?: boolean };
    if (!response.ok || data.ok !== true) {
      console.error("[rsvp] Google sheet rejected the RSVP", response.status);
      return { status: "error", errors: { form: true } };
    }
    return { status: "success", attending };
  } catch (error) {
    console.error("[rsvp] Could not submit RSVP", error);
    return { status: "error", errors: { form: true } };
  }
}
