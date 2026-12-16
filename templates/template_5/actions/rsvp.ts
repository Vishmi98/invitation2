"use server";

import { cookies } from "next/headers";
import { hasAccess } from "@/lib/access";
import { SESSION_COOKIE } from "@/lib/access-cookies";
import { invitation } from "@/templates/template_5/content/invitation";
import type { RsvpState } from "@/templates/template_5/lib/rsvp";

const WEBHOOK_TIMEOUT_MS = 20_000;

function safeCell(value: string): string {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function clean(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  if (!(await hasAccess((await cookies()).get(SESSION_COOKIE)?.value, "template_5"))) {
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
  const guestsRaw = Math.trunc(Number(formData.get("guests")));
  const guests =
    attending === "yes" ? Math.min(invitation.rsvp.maxGuests, Math.max(1, Number.isFinite(guestsRaw) ? guestsRaw : 1)) : 0;
  const payload = {
    name: safeCell(name),
    attending,
    guests,
    invitedAs: safeCell(clean(formData.get("invitedAs"), 80)),
    submittedAt: new Date().toISOString(),
  };

  const url = process.env.TEMPLATE_5_RSVP_WEBHOOK_URL;
  const secret = process.env.TEMPLATE_5_RSVP_WEBHOOK_SECRET;
  const problem = !url
    ? "TEMPLATE_5_RSVP_WEBHOOK_URL is not set (see docs/template_5-rsvp-google-sheet.md)"
    : !secret
      ? "TEMPLATE_5_RSVP_WEBHOOK_SECRET is not set (see docs/template_5-rsvp-google-sheet.md)"
      : await postToSheet(url, { ...payload, secret });

  if (problem) {
    console.error(`[rsvp] reply NOT saved: ${problem}`, payload);
    return { status: "error", errors: { form: true } };
  }
  return { status: "success", attending };
}

async function postToSheet(url: string, body: Record<string, unknown>): Promise<string | null> {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
  } catch (error) {
    return error instanceof Error && error.name === "TimeoutError"
      ? `the Google script did not answer within ${WEBHOOK_TIMEOUT_MS / 1000}s`
      : `could not reach the Google script (${error instanceof Error ? error.message : String(error)})`;
  }

  let text: string;
  try {
    text = await response.text();
  } catch (error) {
    return `could not read the Google script response (${error instanceof Error ? error.message : String(error)})`;
  }

  let data: { ok?: unknown; error?: unknown } | null = null;
  try {
    data = JSON.parse(text);
  } catch {
    // A non-JSON response usually means the script URL or deployment settings are wrong.
  }

  if (response.ok && data?.ok === true) return null;
  if (data?.error === "unauthorized") return "the Google script rejected the configured secret";
  if (data) return `the Google script answered HTTP ${response.status} with error "${String(data.error ?? "unknown")}"`;
  return `the Google script answered HTTP ${response.status} with a non-JSON response`;
}
