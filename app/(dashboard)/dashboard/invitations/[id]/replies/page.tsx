import mongoose from "mongoose";
import { notFound, redirect } from "next/navigation";

import { getServerAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import InvitationModel from "@/models/invitation.model";
import RsvpReplyModel from "@/models/rsvp-reply.model";
import RsvpReplies from "@/modules/dashboard/ui/RsvpReplies";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function InvitationRepliesRoute({
  params,
}: RouteContext) {
  const userId = await getServerAuthenticatedUserId();
  if (userId === null) redirect("/login");

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();

  await connectMongoose();
  const invitation = await InvitationModel.findOne({ _id: id, userId });
  if (!invitation) notFound();

  const replies = await RsvpReplyModel.find({
    invitationId: invitation._id,
  }).sort({ createdAt: -1 });

  return (
    <RsvpReplies
      replies={replies.map((reply) => ({
        id: String(reply._id),
        name: reply.name,
        attending: reply.attending,
        guestCount: reply.guestCount,
        invitedAs: reply.invitedAs,
        createdAt: reply.createdAt,
      }))}
    />
  );
}
