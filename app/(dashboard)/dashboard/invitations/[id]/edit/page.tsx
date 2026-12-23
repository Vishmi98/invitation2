import mongoose from "mongoose";
import { notFound, redirect } from "next/navigation";

import { getServerAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import InvitationModel from "@/models/invitation.model";
import InvitationEditor from "@/modules/dashboard/ui/InvitationEditor";
import { templates } from "@/templates";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function EditInvitationRoute({
  params,
}: RouteContext) {
  const userId = await getServerAuthenticatedUserId();
  if (userId === null) redirect("/login");

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();

  await connectMongoose();
  const invitation = await InvitationModel.findOne({ _id: id, userId });
  if (!invitation) notFound();

  const template = templates.find(
    (item) => item.slug === invitation.templateSlug
  );
  if (!template) notFound();

  return (
    <InvitationEditor
      id={String(invitation._id)}
      content={invitation.content}
      status={invitation.status}
      slug={invitation.slug}
      templateName={template.name}
    />
  );
}
