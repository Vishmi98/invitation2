import { connectMongoose } from "@/lib/mongodb";
import InvitationModel, {
  type InvitationDocument,
} from "@/models/invitation.model";

export async function getPublishedInvitationBySlug(
  slug: string
): Promise<InvitationDocument | null> {
  await connectMongoose();
  return InvitationModel.findOne({
    slug,
    status: "published",
  });
}
