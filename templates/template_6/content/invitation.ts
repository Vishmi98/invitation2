import type { InvitationCore } from "@/templates/types/invitation";

export const invitation = {
  site: {
    title: "Emily & James · Wedding Invitation",
    description:
      "Emily and James invite you to celebrate their wedding in the gardens of Willowmere.",
  },
  couple: {
    bride: "Emily",
    groom: "James",
    initials: "E · J",
  },
  event: {
    date: "Saturday, 18 October 2027",
    shortDate: "18 · 10 · 2027",
    time: "4:00 PM",
    start: "2027-10-18T16:00:00+05:30",
    end: "2027-10-18T23:00:00+05:30",
  },
  venue: {
    name: "Willowmere Gardens",
    address: "The Old Orchard, 48 Lake Road, Colombo",
    mapQuery: "Colombo Sri Lanka",
  },
  story:
    "Somewhere between a chance meeting and a thousand ordinary mornings, we found a love that feels like home.",
  schedule: [
    { time: "4:00 PM", title: "Ceremony", note: "The Garden Pavilion" },
    { time: "5:30 PM", title: "Cocktails", note: "The Olive Courtyard" },
    { time: "7:00 PM", title: "Dinner & Dancing", note: "The Glasshouse" },
  ],
  gallery: [
    { src: "/images/placeholders/aaa.png", alt: "Emily and James together" },
    { src: "/images/placeholders/bbb.png", alt: "A joyful walk together" },
    { src: "/images/placeholders/ccc.png", alt: "A quiet moment together" },
    { src: "/images/placeholders/ddd.png", alt: "Emily and James smiling" },
    { src: "/images/placeholders/eee.png", alt: "A romantic embrace" },
    { src: "/images/placeholders/fff.png", alt: "A happy portrait" },
  ],
  rsvp: {
    deadline: "30 September 2027",
    maxGuests: 4,
  },
  audio: {
    music: "/audio/atlasaudio-beautiful-wedding-645075.mp3" as string | null,
  },
} as const satisfies InvitationCore;

export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

