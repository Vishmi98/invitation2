import { NextResponse, type NextRequest } from "next/server";

import { getAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import {
  isInvitationCore,
  serializeInvitation,
} from "@/lib/invitations";
import InvitationModel from "@/models/invitation.model";
import { templates } from "@/templates";
import { isTemplate1Invitation } from "@/templates/template_1/content/types";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function GET(request: NextRequest) {
  const userId = getAuthenticatedUserId(request);
  if (userId === null) return json({ error: "Unauthorized." }, 401);

  try {
    await connectMongoose();
    const invitations = await InvitationModel.find({ userId }).sort({
      updatedAt: -1,
    });

    return json({
      invitations: invitations.map(serializeInvitation),
    });
  } catch (error) {
    console.error("[invitations GET]", error);
    return json({ error: "Couldn't load invitations." }, 503);
  }
}

export async function POST(request: NextRequest) {
  const userId = getAuthenticatedUserId(request);
  if (userId === null) return json({ error: "Unauthorized." }, 401);

  const body = (await request.json().catch(() => null)) as unknown;
  if (!isRecord(body)) return json({ error: "Invalid JSON body." }, 400);

  const templateSlug = body.templateSlug;
  const content = body.content;

  if (
    typeof templateSlug !== "string" ||
    !templates.some((template) => template.slug === templateSlug)
  ) {
    return json({ error: "Choose a valid invitation template." }, 400);
  }

  if (
    !isInvitationCore(content) ||
    (templateSlug === "template_1" && !isTemplate1Invitation(content))
  ) {
    return json({ error: "Invitation content is invalid." }, 400);
  }

  try {
    await connectMongoose();
    const invitation = await InvitationModel.create({
      userId,
      templateSlug,
      status: "draft",
      content,
    });

    return json({ invitation: serializeInvitation(invitation) }, 201);
  } catch (error) {
    console.error("[invitations POST]", error);
    return json({ error: "Couldn't create the invitation." }, 503);
  }
}
