import { createHash, timingSafeEqual } from "node:crypto";
import { MongoServerError } from "mongodb";
import { accessCollections, hashSecret } from "./access";

/**
 * Managing security codes over HTTP (app/api/access-codes/route.ts), for tools like Postman.
 * Every call needs `Authorization: Bearer <ADMIN_API_KEY>`.
 */

const MIN_KEY_LENGTH = 24;
const MIN_CODE_LENGTH = 6;
const MAX_DAYS = 3650;

export type AdminAuth = "ok" | "not-configured" | "wrong";

/** Checks the Authorization header against ADMIN_API_KEY in constant time. */
export function checkAdminKey(authorization: string | null): AdminAuth {
  const key = process.env.ADMIN_API_KEY ?? "";
  // Fail closed: no key (or a short, guessable one) switches the API off.
  if (key.length < MIN_KEY_LENGTH) return "not-configured";
  const given = authorization?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? "";
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(given), digest(key)) ? "ok" : "wrong";
}

export type NewCode = { label: string; code: string; days: number | null };

/** Reads `{ "label": "...", "code": "...", "days": 30 }`. Returns an error message if something is off. */
export function parseNewCode(body: unknown): NewCode | string {
  if (!body || typeof body !== "object") return 'Send JSON like { "label": "Main", "code": "your-code" }.';
  const { label, code, days } = body as Record<string, unknown>;
  if (typeof label !== "string" || !label.trim() || label.trim().length > 60) {
    return '"label" is required: a name for the code, up to 60 characters.';
  }
  if (typeof code !== "string" || code.trim().length < MIN_CODE_LENGTH || code.trim().length > 200) {
    return `"code" is required: at least ${MIN_CODE_LENGTH} characters.`;
  }
  if (days !== undefined && days !== null && !(typeof days === "number" && days > 0 && days <= MAX_DAYS)) {
    return `"days" is optional: a number from 1 to ${MAX_DAYS}. Leave it out for a code that never expires.`;
  }
  return { label: label.trim(), code: code.trim(), days: typeof days === "number" ? days : null };
}

export type PublicCode = {
  label: string;
  active: boolean;
  createdAt: Date;
  expiresAt: Date | null;
  uses: number;
  lastUsedAt: Date | null;
};

/** Saves a new code. Only its hash goes into the database. */
export async function addCode(input: NewCode): Promise<PublicCode | "label-taken" | "code-taken"> {
  const { codes } = await accessCollections();
  if (await codes.findOne({ label: input.label })) return "label-taken";
  const codeHash = hashSecret(input.code);
  if (await codes.findOne({ codeHash })) return "code-taken";

  const now = new Date();
  const doc = {
    label: input.label,
    codeHash,
    active: true,
    createdAt: now,
    expiresAt: input.days ? new Date(now.getTime() + input.days * 86_400_000) : null,
    uses: 0,
  };
  try {
    await codes.insertOne(doc);
  } catch (error) {
    // Two requests at once can both pass the checks above; the unique indexes catch it.
    if (error instanceof MongoServerError && error.code === 11000) {
      return "label" in (error.keyPattern ?? {}) ? "label-taken" : "code-taken";
    }
    throw error;
  }
  return { label: doc.label, active: true, createdAt: now, expiresAt: doc.expiresAt, uses: 0, lastUsedAt: null };
}

/** Every code without its hash, plus how many browsers it currently has unlocked. */
export async function listCodes(): Promise<(PublicCode & { unlockedBrowsers: number })[]> {
  const { codes, sessions } = await accessCollections();
  const now = new Date();
  const all = await codes.find({}, { projection: { codeHash: 0 } }).sort({ createdAt: 1 }).toArray();
  return Promise.all(
    all.map(async (item) => ({
      label: item.label,
      active: item.active,
      createdAt: item.createdAt,
      expiresAt: item.expiresAt ?? null,
      uses: item.uses ?? 0,
      lastUsedAt: item.lastUsedAt ?? null,
      unlockedBrowsers: await sessions.countDocuments({ codeId: item._id, expiresAt: { $gt: now } }),
    })),
  );
}

/** Switches a code on or off. Switching it off signs out everyone who used it. */
export async function setCodeActive(label: string, active: boolean): Promise<{ signedOut: number } | null> {
  const { codes, sessions } = await accessCollections();
  const item = await codes.findOneAndUpdate({ label }, { $set: { active } }, { projection: { _id: 1 } });
  if (!item) return null;
  if (active) return { signedOut: 0 };
  const { deletedCount } = await sessions.deleteMany({ codeId: item._id });
  return { signedOut: deletedCount };
}

/** Deletes a code and signs out everyone who used it. */
export async function removeCode(label: string): Promise<{ signedOut: number } | null> {
  const { codes, sessions } = await accessCollections();
  const item = await codes.findOneAndDelete({ label }, { projection: { _id: 1 } });
  if (!item) return null;
  const { deletedCount } = await sessions.deleteMany({ codeId: item._id });
  return { signedOut: deletedCount };
}
