import mongoose from "mongoose";
import { NextResponse, type NextRequest } from "next/server";

import { getAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import {
  invitationSlug,
  isInvitationCore,
  serializeInvitation,
  slugify,
} from "@/lib/invitations";
import type { InvitationCore } from "@/templates/types/invitation";
import InvitationModel, {
  type InvitationStatus,
} from "@/models/invitation.model";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function uniqueSlug(
  preferred: string,
  excludeId: mongoose.Types.ObjectId
): Promise<string> {
  const base = slugify(preferred);
  if (!base) throw new Error("Invalid invitation slug.");

  let candidate = base;
  let suffix = 2;

  while (
    await InvitationModel.exists({
      slug: candidate,
      _id: { $ne: excludeId },
    })
  ) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const userId = getAuthenticatedUserId(request);
  if (userId === null) return json({ error: "Unauthorized." }, 401);

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return json({ error: "Invalid invitation ID." }, 400);
  }

  try {
    await connectMongoose();
    const invitation = await InvitationModel.findOne({ _id: id, userId });
    if (!invitation) return json({ error: "Invitation not found." }, 404);

    return json({ invitation: serializeInvitation(invitation) });
  } catch (error) {
    console.error("[invitations/[id] GET]", error);
    return json({ error: "Couldn't load the invitation." }, 503);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const userId = getAuthenticatedUserId(request);
  if (userId === null) return json({ error: "Unauthorized." }, 401);

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return json({ error: "Invalid invitation ID." }, 400);
  }

  const body = (await request.json().catch(() => null)) as unknown;
  if (!isRecord(body)) return json({ error: "Invalid JSON body." }, 400);

  const hasContent = Object.hasOwn(body, "content");
  const hasStatus = Object.hasOwn(body, "status");
  const hasSlug = Object.hasOwn(body, "slug");

  if (!hasContent && !hasStatus && !hasSlug) {
    return json({ error: "Send content, status, or slug to update." }, 400);
  }

  let contentInput: InvitationCore | undefined;
  if (hasContent) {
    if (!isInvitationCore(body.content)) {
      return json({ error: "Invitation content is invalid." }, 400);
    }
    contentInput = body.content;
  }

  let status: InvitationStatus | undefined;
  if (hasStatus) {
    if (body.status !== "draft" && body.status !== "published") {
      return json({ error: "Status must be draft or published." }, 400);
    }
    status = body.status;
  }

  let requestedSlug: string | undefined;
  if (hasSlug) {
    if (typeof body.slug !== "string" || !slugify(body.slug)) {
      return json({ error: "Slug is invalid." }, 400);
    }
    requestedSlug = slugify(body.slug);
  }

  try {
    await connectMongoose();
    const existing = await InvitationModel.findOne({ _id: id, userId });
    if (!existing) return json({ error: "Invitation not found." }, 404);

    const content = contentInput ?? existing.content;
    const nextStatus = status ?? existing.status;

    const update: {
      content?: typeof existing.content;
      status?: InvitationStatus;
      slug?: string;
      publishedAt?: Date;
    } = {};

    if (hasContent) update.content = content;
    if (status) update.status = status;

    if (requestedSlug || nextStatus === "published") {
      const preferred = requestedSlug || existing.slug || invitationSlug(content);
      update.slug = await uniqueSlug(preferred, existing._id);
    }

    if (nextStatus === "published") {
      update.publishedAt = new Date();
    } else if (status === "draft") {
      update.publishedAt = undefined;
    }

    const updated = await InvitationModel.findOneAndUpdate(
      { _id: id, userId },
      update,
      { new: true, runValidators: true }
    );

    if (!updated) return json({ error: "Invitation not found." }, 404);
    return json({ invitation: serializeInvitation(updated) });
  } catch (error) {
    console.error("[invitations/[id] PATCH]", error);
    return json({ error: "Couldn't update the invitation." }, 503);
  }
}
