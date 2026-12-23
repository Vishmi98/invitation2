import mongoose from "mongoose";
import { NextResponse, type NextRequest } from "next/server";

import { getAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import InvitationModel from "@/models/invitation.model";
import RsvpReplyModel from "@/models/rsvp-reply.model";

type RouteContext = {
  params: Promise<{ id: string }>;
};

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

    const replies = await RsvpReplyModel.find({
      invitationId: invitation._id,
    }).sort({ createdAt: -1 });

    return json({
      replies: replies.map((reply) => ({
        id: String(reply._id),
        name: reply.name,
        attending: reply.attending,
        guestCount: reply.guestCount,
        invitedAs: reply.invitedAs,
        createdAt: reply.createdAt,
      })),
    });
  } catch (error) {
    console.error("[invitations/[id]/rsvp GET]", error);
    return json({ error: "Couldn't load RSVP replies." }, 503);
  }
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return json({ error: "Invalid invitation ID." }, 400);
  }

  const body = (await request.json().catch(() => null)) as unknown;
  if (!isRecord(body)) return json({ error: "Invalid JSON body." }, 400);

  const name = clean(body.name, 80);
  const attending = body.attending;
  const guestCount = Math.trunc(Number(body.guestCount));

  if (name.length < 2) {
    return json({ error: "Please enter your name." }, 400);
  }
  if (attending !== "yes" && attending !== "no") {
    return json({ error: "Please choose whether you can attend." }, 400);
  }

  try {
    await connectMongoose();
    const invitation = await InvitationModel.findOne({
      _id: id,
      status: "published",
    });
    if (!invitation) {
      return json({ error: "Published invitation not found." }, 404);
    }

    const maxGuests =
      typeof invitation.content.rsvp.maxGuests === "number"
        ? invitation.content.rsvp.maxGuests
        : 1;
    const guestCountForReply =
      attending === "yes"
        ? Math.min(
            maxGuests,
            Math.max(1, Number.isFinite(guestCount) ? guestCount : 1)
          )
        : 0;

    await RsvpReplyModel.create({
      invitationId: invitation._id,
      name,
      attending,
      guestCount: guestCountForReply,
      invitedAs: clean(body.invitedAs, 80),
    });

    return json({ saved: true }, 201);
  } catch (error) {
    console.error("[invitations/[id]/rsvp POST]", error);
    return json({ error: "Couldn't save the RSVP reply." }, 503);
  }
}
