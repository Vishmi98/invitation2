import mongoose from "mongoose";
import { notFound, redirect } from "next/navigation";

import { getServerAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import InvitationModel from "@/models/invitation.model";
import { Invitation } from "@/templates/template_1/components/invitation/Invitation";
import { isTemplate1Invitation } from "@/templates/template_1/content/types";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function PreviewInvitationRoute({
  params,
}: RouteContext) {
  const userId = await getServerAuthenticatedUserId();
  if (userId === null) redirect("/login");

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();

  await connectMongoose();
  const invitation = await InvitationModel.findOne({ _id: id, userId });
  if (!invitation || invitation.templateSlug !== "template_1") notFound();
  if (!isTemplate1Invitation(invitation.content)) notFound();

  return <Invitation invitation={invitation.content} />;
}
