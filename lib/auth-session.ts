import jwt, { type JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { connection, type NextRequest } from "next/server";

import { LOCAL_STORE } from "@/constants/key";

type JwtUserPayload = JwtPayload & {
  user?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function authenticatedUserId(token: string | undefined): number | null {
  const secret = process.env.JWT_SECRET;

  if (!token || !secret) return null;

  try {
    const payload = jwt.verify(token, secret) as JwtUserPayload;
    if (!isRecord(payload.user) || typeof payload.user.id !== "number") {
      return null;
    }

    return payload.user.id;
  } catch {
    return null;
  }
}

export function getAuthenticatedUserId(request: NextRequest): number | null {
  return authenticatedUserId(
    request.cookies.get(LOCAL_STORE.LOCAL_TOKEN)?.value
  );
}

export async function getServerAuthenticatedUserId(): Promise<number | null> {
  await connection();
  const cookieStore = await cookies();
  return authenticatedUserId(cookieStore.get(LOCAL_STORE.LOCAL_TOKEN)?.value);
}
