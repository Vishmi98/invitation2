import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPublishedInvitationBySlug } from "@/lib/published-invitations";
import { Invitation } from "@/templates/template_1/components/invitation/Invitation";
import {
  isTemplate1Invitation,
  type Template1Invitation,
} from "@/templates/template_1/content/types";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

async function publishedTemplate1(slug: string) {
  const invitation = await getPublishedInvitationBySlug(slug);
  if (
    !invitation ||
    invitation.templateSlug !== "template_1" ||
    !isTemplate1Invitation(invitation.content)
  ) {
    return null;
  }

  return {
    id: String(invitation._id),
    content: invitation.content as Template1Invitation,
  };
}

export async function generateMetadata({
  params,
}: RouteContext): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await publishedTemplate1(slug);
  if (!invitation) return {};

  return {
    title: invitation.content.site.title,
    description: invitation.content.site.description,
    robots: { index: false, follow: false },
  };
}

export default async function PublicInvitationRoute({
  params,
}: RouteContext) {
  const { slug } = await params;
  const invitation = await publishedTemplate1(slug);
  if (!invitation) notFound();

  return (
    <Invitation
      invitation={invitation.content}
      invitationId={invitation.id}
    />
  );
}
