import { NextResponse, type NextRequest } from "next/server";
import {
  addCode,
  checkAdminKey,
  listCodes,
  parseNewCode,
  removeCode,
  setCodeActive,
} from "@/lib/access-admin";

/**
 * Security codes over HTTP, for Postman and similar tools. Every request needs the header
 * `Authorization: Bearer <ADMIN_API_KEY>`. See README, "Manage codes with Postman".
 *
 *   GET    /api/access-codes                 list the codes (never the codes themselves)
 *   POST   /api/access-codes                 { "label": "Main", "code": "...", "days": 30 }  days is optional
 *   PATCH  /api/access-codes?label=Main      { "active": false }  switch off (signs its guests out) or on
 *   DELETE /api/access-codes?label=Main      delete the code and sign out its guests
 */

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** null when the key is right; otherwise the error response to send. */
async function refuse(request: NextRequest): Promise<NextResponse | null> {
  const auth = checkAdminKey(request.headers.get("authorization"));
  if (auth === "ok") return null;
  if (auth === "not-configured") {
    return json({ error: "The codes API is switched off. Set ADMIN_API_KEY (at least 24 characters) and restart." }, 503);
  }
  // A short pause makes guessing the key slower.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return json({ error: 'Missing or wrong API key. Send the header "Authorization: Bearer <ADMIN_API_KEY>".' }, 401);
}

function labelFrom(request: NextRequest): string | null {
  return request.nextUrl.searchParams.get("label")?.trim() || null;
}

/** Runs a database step; a connection problem becomes a 503 instead of a crash. */
async function withDatabase(step: () => Promise<NextResponse>): Promise<NextResponse> {
  try {
    return await step();
  } catch (error) {
    console.error("[codes API]", error instanceof Error ? error.message : error);
    return json({ error: "Couldn't reach the database. Check MONGODB_URI and try again." }, 503);
  }
}

export async function GET(request: NextRequest) {
  const refused = await refuse(request);
  if (refused) return refused;
  return withDatabase(async () => json({ codes: await listCodes() }));
}

export async function POST(request: NextRequest) {
  const refused = await refuse(request);
  if (refused) return refused;

  const body: unknown = await request.json().catch(() => null);
  const input = parseNewCode(body);
  if (typeof input === "string") return json({ error: input }, 400);

  return withDatabase(async () => {
    const result = await addCode(input);
    if (result === "label-taken") return json({ error: `A code labelled "${input.label}" already exists.` }, 409);
    if (result === "code-taken") return json({ error: "That code is already in use. Choose another." }, 409);
    return json({ saved: result }, 201);
  });
}

export async function PATCH(request: NextRequest) {
  const refused = await refuse(request);
  if (refused) return refused;

  const label = labelFrom(request);
  if (!label) return json({ error: "Add ?label=<label> to the address." }, 400);
  const body = (await request.json().catch(() => null)) as { active?: unknown } | null;
  if (typeof body?.active !== "boolean") return json({ error: 'Send JSON like { "active": false }.' }, 400);
  const active = body.active;

  return withDatabase(async () => {
    const result = await setCodeActive(label, active);
    if (!result) return json({ error: `No code labelled "${label}".` }, 404);
    return json({ label, active, ...result });
  });
}

export async function DELETE(request: NextRequest) {
  const refused = await refuse(request);
  if (refused) return refused;

  const label = labelFrom(request);
  if (!label) return json({ error: "Add ?label=<label> to the address." }, 400);

  return withDatabase(async () => {
    const result = await removeCode(label);
    if (!result) return json({ error: `No code labelled "${label}".` }, 404);
    return json({ removed: label, ...result });
  });
}
