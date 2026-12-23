import type { InvitationCore } from "@/templates/types/invitation";
import { isInvitationCore } from "@/lib/invitations";

export type ScheduleIcon =
  | "arrival"
  | "rings"
  | "glass"
  | "dinner"
  | "music"
  | "moon";

export type Photo = {
  readonly src: string;
  readonly alt: string;
};

export type Template1Invitation = InvitationCore & {
  readonly site: {
    readonly title: string;
    readonly description: string;
  };
  readonly couple: {
    readonly bride: string;
    readonly groom: string;
  };
  readonly families: {
    readonly bride: string;
    readonly groom: string;
  };
  readonly event: {
    readonly start: string;
    readonly end: string;
    readonly dateLabel: string;
    readonly timeLabel: string;
    readonly calendarTitle: string;
    readonly calendarDetails: string;
  };
  readonly story: {
    readonly paragraphs: readonly string[];
    readonly photo: Photo | null;
  };
  readonly schedule: readonly {
    readonly time: string;
    readonly label: string;
    readonly icon: ScheduleIcon;
  }[];
  readonly venues: readonly {
    readonly label: string;
    readonly name: string;
    readonly address: string;
    readonly time: string;
    readonly mapQuery: string;
  }[];
  readonly rsvp: {
    readonly deadline: string;
    readonly maxGuests: number;
  };
  readonly contacts: readonly {
    readonly name: string;
    readonly phone: string;
  }[];
  readonly gallery: readonly Photo[];
  readonly audio: {
    readonly music: string | null;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPhoto(value: unknown): value is Photo {
  return (
    isRecord(value) &&
    typeof value.src === "string" &&
    typeof value.alt === "string"
  );
}

function isScheduleIcon(value: unknown): value is ScheduleIcon {
  return (
    value === "arrival" ||
    value === "rings" ||
    value === "glass" ||
    value === "dinner" ||
    value === "music" ||
    value === "moon"
  );
}

export function isTemplate1Invitation(
  value: unknown
): value is Template1Invitation {
  if (!isInvitationCore(value) || !isRecord(value)) return false;

  const couple = value.couple;
  const families = value.families;
  const event = value.event;
  const story = value.story;
  const schedule = value.schedule;
  const venues = value.venues;
  const rsvp = value.rsvp;
  const contacts = value.contacts;
  const gallery = value.gallery;
  const audio = value.audio;

  if (
    !isRecord(couple) ||
    typeof couple.bride !== "string" ||
    typeof couple.groom !== "string" ||
    !isRecord(families) ||
    typeof families.bride !== "string" ||
    typeof families.groom !== "string"
  ) {
    return false;
  }

  if (
    !isRecord(event) ||
    typeof event.dateLabel !== "string" ||
    typeof event.timeLabel !== "string" ||
    typeof event.calendarTitle !== "string" ||
    typeof event.calendarDetails !== "string"
  ) {
    return false;
  }

  if (
    !isRecord(story) ||
    !Array.isArray(story.paragraphs) ||
    !story.paragraphs.every((paragraph) => typeof paragraph === "string") ||
    (story.photo !== null && !isPhoto(story.photo))
  ) {
    return false;
  }

  if (
    !Array.isArray(schedule) ||
    !schedule.every(
      (item) =>
        isRecord(item) &&
        typeof item.time === "string" &&
        typeof item.label === "string" &&
        isScheduleIcon(item.icon)
    )
  ) {
    return false;
  }

  if (
    !Array.isArray(venues) ||
    !venues.every(
      (venue) =>
        isRecord(venue) &&
        typeof venue.label === "string" &&
        typeof venue.name === "string" &&
        typeof venue.address === "string" &&
        typeof venue.time === "string" &&
        typeof venue.mapQuery === "string"
    )
  ) {
    return false;
  }

  if (
    !isRecord(rsvp) ||
    typeof rsvp.deadline !== "string" ||
    !Array.isArray(contacts) ||
    !contacts.every(
      (contact) =>
        isRecord(contact) &&
        typeof contact.name === "string" &&
        typeof contact.phone === "string"
    ) ||
    !Array.isArray(gallery) ||
    !gallery.every(isPhoto) ||
    !isRecord(audio) ||
    (audio.music !== null && typeof audio.music !== "string")
  ) {
    return false;
  }

  return true;
}
