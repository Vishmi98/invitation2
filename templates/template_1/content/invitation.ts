/**
 * Everything about this wedding lives here. Edit this file to make the invitation yours;
 * the page, the calendar file, the RSVP limits and the link-preview image all read from it.
 * Headings and button labels that belong to the template itself are in content/copy.ts.
 */

import type { InvitationCore } from "@/templates/types/invitation";

export type ScheduleIcon = "arrival" | "rings" | "glass" | "dinner" | "music" | "moon";

export type Photo = { readonly src: string; readonly alt: string };

export const invitation = {
  site: {
    title: "Amelia & Julian · Wedding Invitation",
    description:
      "Together with their families, Amelia & Julian invite you to celebrate their wedding on Saturday, March 20, 2027 in Colombo.",
  },

  couple: {
    bride: "Amelia",
    groom: "Julian",
  },

  /** Shown under each name, bride's family first, as in a traditional invitation. */
  families: {
    bride: "daughter of Mr. & Mrs. Ravindra Fernando",
    groom: "son of Mr. & Mrs. Anton Perera",
  },

  event: {
    /** ISO 8601 with the Sri Lanka offset. Drives the countdown and the calendar entries. */
    start: "2027-03-20T16:00:00+05:30",
    end: "2027-03-20T23:00:00+05:30",
    dateLabel: "Saturday, March 20, 2027",
    timeLabel: "at four o'clock in the afternoon",
    calendarTitle: "Amelia & Julian's Wedding",
    calendarDetails:
      "Ceremony at 4:00 PM, St. Lucia's Cathedral, Kotahena. Reception from 7:00 PM at The Kingsbury, Colombo.",
  },

  story: {
    paragraphs: [
      "Amelia and Julian met on a rainy afternoon in a small bookshop in Kandy, when they both reached for the last copy of the same poetry collection. Julian let her have it, on one condition: that she tell him over tea whether it was any good.",
      "That cup of tea became a thousand more, long walks around the lake, and a quiet proposal beneath the blue hydrangeas in Nuwara Eliya. Now they would love you beside them as their story turns its most beautiful page.",
    ],
    photo: { src: "/images/placeholders/vvv.png", alt: "Amelia and Julian" } as Photo | null,
  },

  schedule: [
    { time: "3:30 PM", label: "Guest Arrival", icon: "arrival" },
    { time: "4:00 PM", label: "The Ceremony", icon: "rings" },
    { time: "5:30 PM", label: "Cocktails & Photographs", icon: "glass" },
    { time: "7:00 PM", label: "Reception Dinner", icon: "dinner" },
    { time: "8:30 PM", label: "First Dance & Celebration", icon: "music" },
    { time: "11:00 PM", label: "Farewell", icon: "moon" },
  ] satisfies { time: string; label: string; icon: ScheduleIcon }[],

  /** The first venue is the ceremony; it is used for the calendar entry. */
  venues: [
    {
      label: "The Ceremony",
      name: "St. Lucia's Cathedral",
      address: "St. Lucia's Street, Kotahena, Colombo 13",
      time: "Ceremony begins at 4:00 PM",
      mapQuery: "St. Lucia's Cathedral, Kotahena, Colombo",
    },
    {
      label: "The Reception",
      name: "The Kingsbury",
      address: "48 Janadhipathi Mawatha, Colombo 01",
      time: "Dinner & dancing from 7:00 PM",
      mapQuery: "The Kingsbury Hotel, Colombo",
    },
  ],

  rsvp: {
    /** Keep this before the wedding date. */
    deadline: "February 20, 2027",
    maxGuests: 6,
  },

  contacts: [
    { name: "Bride's family", phone: "+94 70 000 0001" },
    { name: "Groom's family", phone: "+94 70 000 0002" },
  ],

  /** Shown in black & white; the lightbox shows them in colour. Five or six photos work best. */
  gallery: [
    { src: "/images/placeholders/uuu.png", alt: "Amelia and Julian, photo 1" },
    { src: "/images/placeholders/vvv.png", alt: "Amelia and Julian, photo 2" },
    { src: "/images/placeholders/www.png", alt: "Amelia and Julian, photo 3" },
    { src: "/images/placeholders/xxx.png", alt: "Amelia and Julian, photo 4" },
    { src: "/images/placeholders/yyy.png", alt: "Amelia and Julian, photo 5" },
  ] satisfies Photo[],

  audio: {
    /** e.g. "/audio/music.mp3" (put the file in public/audio). null hides the music button. */
    music: "/audio/atlasaudio-beautiful-wedding-645075.mp3",
  },
} as const satisfies InvitationCore;

/** Opens the place in Google Maps (app on phones, website elsewhere). */
export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Embeddable Google Maps view; needs no API key. */
export function mapsEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&hl=en&output=embed`;
}

/** "+94 70 000 0001" → "tel:+94700000001" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

