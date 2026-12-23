import { redirect } from "next/navigation";

import { getServerAuthenticatedUserId } from "@/lib/auth-session";
import { connectMongoose } from "@/lib/mongodb";
import { serializeInvitation } from "@/lib/invitations";
import DashboardPage from "@/modules/dashboard/ui/DashboardPage";
import InvitationModel from "@/models/invitation.model";

export const instant = false;

export default async function DashboardRoute() {
  const userId = await getServerAuthenticatedUserId();
  if (userId === null) redirect("/login");

  await connectMongoose();
  const invitations = await InvitationModel.find({ userId }).sort({
    updatedAt: -1,
  });

  return (
    <DashboardPage
      invitations={invitations.map(serializeInvitation)}
    />
  );
}