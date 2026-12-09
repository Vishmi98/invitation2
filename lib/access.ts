import { createHash, randomBytes } from "node:crypto";
import type { ObjectId } from "mongodb";
import { getDb } from "./mongodb";

/**
 * Security codes that unlock the templates, stored in MongoDB.
 *
 * access_codes     one document per code. Only a SHA-256 hash of the code is stored, never the code itself.
 *                  Add and manage codes with `npm run codes` (scripts/access-codes.mjs).
 * access_sessions  one document per unlock: one browser, one template. Found by a hash of its cookie token.
 * access_failures  wrong tries, used to slow down guessing. MongoDB deletes them after the lockout.
 */

/**
 * An unlock opens one template until the browser closes, but never longer than this. Opening a
 * template from the home page, or opening another template, always asks for the code again.
 */
const SESSION_HOURS = 24;
/** Wrong tries allowed from one address before it has to wait. */
const MAX_WRONG_TRIES = 5;
const LOCKOUT_MINUTES = 10;

/** Results from find() come with `_id` added by the driver. */
export type AccessCode = {
  label: string;
  codeHash: string;
  active: boolean;
  createdAt: Date;
  /** null: never expires. */
  expiresAt: Date | null;
  lastUsedAt?: Date;
  uses?: number;
};
type AccessSession = { tokenHash: string; codeId: ObjectId; slug: string; createdAt: Date; expiresAt: Date };
type FailedTry = { key: string; at: Date };

/** Must match `hash()` in scripts/access-codes.mjs, which can also store codes. */
export function hashSecret(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** Codes that are switched on and not past their expiry date. */
function usable(now: Date) {
  return { active: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] };
}

let indexesReady: Promise<unknown> | undefined;

/** The three collections, with their indexes in place. Throws if MongoDB can't be reached. */
export async function accessCollections() {
  const db = await getDb();
  const codes = db.collection<AccessCode>("access_codes");
  const sessions = db.collection<AccessSession>("access_sessions");
  const failures = db.collection<FailedTry>("access_failures");

  // Same index definitions as scripts/access-codes.mjs; creating an existing index does nothing.
  indexesReady ??= Promise.all([
    codes.createIndex({ codeHash: 1 }, { unique: true }),
    codes.createIndex({ label: 1 }, { unique: true }),
    sessions.createIndex({ tokenHash: 1 }, { unique: true }),
    sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    failures.createIndex({ key: 1, at: 1 }),
    failures.createIndex({ at: 1 }, { expireAfterSeconds: LOCKOUT_MINUTES * 60 }),
  ]).catch((error: unknown) => {
    indexesReady = undefined;
    throw error;
  });
  await indexesReady;
  return { codes, sessions, failures };
}

let warned = false;
function logDatabaseError(error: unknown) {
  // A missing MONGODB_URI would otherwise print on every request.
  if (!process.env.MONGODB_URI) {
    if (warned) return;
    warned = true;
  }
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[template access] Can't check access, so every template stays locked: ${message}`);
}

export type UnlockResult = { ok: true; token: string } | { ok: false; reason: "wrong" | "busy" | "unavailable" };

/**
 * Checks a code. On success, starts a session for that one template and returns its token for the
 * cookie. `clientKey` identifies who is trying (their IP address) for the wrong-try limit.
 */
export async function unlockWithCode(code: string, clientKey: string, slug: string): Promise<UnlockResult> {
  try {
    const { codes, sessions, failures } = await accessCollections();
    const now = new Date();

    const since = new Date(now.getTime() - LOCKOUT_MINUTES * 60_000);
    if ((await failures.countDocuments({ key: clientKey, at: { $gt: since } })) >= MAX_WRONG_TRIES) {
      return { ok: false, reason: "busy" };
    }

    const match = code
      ? await codes.findOneAndUpdate(
          { codeHash: hashSecret(code), ...usable(now) },
          { $set: { lastUsedAt: now }, $inc: { uses: 1 } },
          { projection: { _id: 1 } },
        )
      : null;
    if (!match) {
      await failures.insertOne({ key: clientKey, at: now });
      return { ok: false, reason: "wrong" };
    }

    const token = randomBytes(32).toString("base64url");
    await sessions.insertOne({
      tokenHash: hashSecret(token),
      codeId: match._id,
      slug,
      createdAt: now,
      expiresAt: new Date(now.getTime() + SESSION_HOURS * 3_600_000),
    });
    await failures.deleteMany({ key: clientKey });
    return { ok: true, token };
  } catch (error) {
    logDatabaseError(error);
    return { ok: false, reason: "unavailable" };
  }
}

/** True when the cookie token belongs to a live session for this template whose code is still switched on. */
export async function hasAccess(token: string | undefined, slug: string): Promise<boolean> {
  if (!token || token.length > 100) return false;
  try {
    const { codes, sessions } = await accessCollections();
    const now = new Date();
    const session = await sessions.findOne(
      { tokenHash: hashSecret(token), slug, expiresAt: { $gt: now } },
      { projection: { codeId: 1 } },
    );
    if (!session) return false;
    // Switching a code off signs out everyone who used it, straight away.
    return (await codes.countDocuments({ _id: session.codeId, ...usable(now) }, { limit: 1 })) > 0;
  } catch (error) {
    logDatabaseError(error);
    return false;
  }
}

/** Ends a session, e.g. the previous template's when the browser unlocks another one. */
export async function endSession(token: string | undefined): Promise<void> {
  if (!token || token.length > 100) return;
  try {
    const { sessions } = await accessCollections();
    await sessions.deleteOne({ tokenHash: hashSecret(token) });
  } catch (error) {
    logDatabaseError(error);
  }
}
