import type {
  InvitationCore,
  InvitationText,
} from "@/templates/types/invitation";
import type { InvitationDocument } from "@/models/invitation.model";

export type InvitationApiRecord = {
  id: string;
  userId: number;
  templateSlug: string;
  slug?: string;
  status: "draft" | "published";
  content: InvitationCore;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isInvitationText(value: unknown): value is InvitationText {
  if (typeof value === "string") return true;
  return (
    isRecord(value) &&
    typeof value.si === "string" &&
    typeof value.en === "string"
  );
}

export function isInvitationCore(value: unknown): value is InvitationCore {
  if (!isRecord(value)) return false;

  const site = value.site;
  const couple = value.couple;
  const event = value.event;
  const rsvp = value.rsvp;
  const audio = value.audio;

  if (
    !isRecord(site) ||
    typeof site.title !== "string" ||
    typeof site.description !== "string"
  ) {
    return false;
  }

  if (
    !isRecord(couple) ||
    !isInvitationText(couple.bride) ||
    !isInvitationText(couple.groom)
  ) {
    return false;
  }

  if (
    !isRecord(event) ||
    typeof event.start !== "string" ||
    typeof event.end !== "string"
  ) {
    return false;
  }

  if (
    !isRecord(rsvp) ||
    !isInvitationText(rsvp.deadline) ||
    typeof rsvp.maxGuests !== "number" ||
    !Number.isFinite(rsvp.maxGuests)
  ) {
    return false;
  }

  if (
    audio !== undefined &&
    (!isRecord(audio) ||
      (audio.music !== null && typeof audio.music !== "string"))
  ) {
    return false;
  }

  return true;
}

export function invitationTextValue(value: InvitationText): string {
  return typeof value === "string" ? value : value.en;
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function invitationSlug(content: InvitationCore): string {
  const bride = invitationTextValue(content.couple.bride);
  const groom = invitationTextValue(content.couple.groom);
  return slugify(`${bride}-${groom}`) || "wedding-invitation";
}

export function serializeInvitation(
  invitation: InvitationDocument
): InvitationApiRecord {
  return {
    id: String(invitation._id),
    userId: invitation.userId,
    templateSlug: invitation.templateSlug,
    slug: invitation.slug,
    status: invitation.status,
    content: invitation.content,
    publishedAt: invitation.publishedAt,
    createdAt: invitation.createdAt,
    updatedAt: invitation.updatedAt,
  };
}
