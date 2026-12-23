/**
 * Everything about this wedding lives here. Edit this file to make the invitation yours;
 * the page, the calendar file, the RSVP limits and the link-preview image all read from it.
 * Headings and button labels that belong to the template itself are in content/copy.ts.
 */

import type { InvitationCore } from "@/templates/types/invitation";

export type Photo = { readonly src: string; readonly alt: string };
export type EventIcon = "rings" | "glass";

export const invitation = {
  site: {
    title: "Amaya & Ravindu · Wedding Invitation",
    description:
      "Together with their families, Amaya & Ravindu request the honour of your presence at their wedding on Saturday, 12 June 2027 in Mount Lavinia.",
  },

  couple: {
    bride: "Amaya",
    groom: "Ravindu",
    /** Two letters for the seal and the header. */
    monogram: ["A", "R"],
  },

  event: {
    /** ISO 8601 with the Sri Lanka offset. Drives the countdown and the calendar entries. */
    start: "2027-06-12T16:30:00+05:30",
    end: "2027-06-12T23:00:00+05:30",
    dateLabel: "Saturday, 12 June 2027",
    /** The three parts of the date block in the opening card. */
    weekday: "Saturday",
    day: "12",
    monthYear: "June 2027",
    /** Written-out time under the date block. */
    timeLabel: "at half past four in the afternoon",
    /** Shown on the envelope and in the footer. */
    shortDate: "12 . 06 . 2027",
    calendarTitle: "Amaya & Ravindu's Wedding",
    calendarDetails: "Ceremony at 4:30 PM on the garden terrace, reception from 7:00 PM in the ballroom. Mount Lavinia Hotel.",
  },

  /** The opening card shows this photo in an oval frame. */
  heroPhoto: { src: "/images/placeholders/vvv.png", alt: "Amaya and Ravindu" } as Photo | null,

  /** Swipeable cards, one per moment. Each photo shows in a small circle. */
  story: {
    moments: [
      {
        photo: { src: "/images/placeholders/uuu.png", alt: "Amaya and Ravindu, 2019" },
        year: "2019",
        title: "First Hello",
        text: "A borrowed umbrella outside a Kandy bookshop, and a promise to return it over coffee.",
      },
      {
        photo: { src: "/images/placeholders/xxx.png", alt: "Amaya and Ravindu at Ella Rock" },
        year: "2022",
        title: "Our First Journey",
        text: "Sunrise at Ella Rock, tired legs and the moment we both knew this was something rare.",
      },
      {
        photo: { src: "/images/placeholders/yyy.png", alt: "Amaya and Ravindu in Galle" },
        year: "2025",
        title: "The Question",
        text: "A quiet evening by the sea in Galle, a small silver box, and the easiest yes.",
      },
      {
        photo: { src: "/images/placeholders/zzz.png", alt: "Amaya and Ravindu" },
        year: "2027",
        title: "Forever Begins",
        text: "Now, with the people we love most around us, we begin our greatest adventure.",
      },
    ] satisfies { photo: Photo; year: string; title: string; text: string }[],
  },

  events: [
    {
      icon: "rings",
      title: "Wedding Ceremony",
      time: "4:30 PM",
      place: "Mount Lavinia Hotel",
      note: "Ceremony on the garden terrace",
    },
    {
      icon: "glass",
      title: "Reception",
      time: "7:00 PM",
      place: "Mount Lavinia Hotel",
      note: "Dinner and dancing in the ballroom",
    },
  ] satisfies { icon: EventIcon; title: string; time: string; place: string; note: string }[],

  dressCode: {
    title: "Formal Attire",
    note: "We would love to see you in midnight blue, silver and soft pearl.",
    /** Colour swatches shown under the note. */
    colors: [
      { name: "Midnight", hex: "#25334b" },
      { name: "Dusk", hex: "#56657e" },
      { name: "Silver", hex: "#b4bcc6" },
      { name: "Dove", hex: "#d9dde2" },
      { name: "Pearl", hex: "#f3f1ec" },
    ],
  },

  venue: {
    name: "Mount Lavinia Hotel",
    address: "100 Hotel Road, Mount Lavinia, Sri Lanka",
    mapQuery: "Mount Lavinia Hotel, Sri Lanka",
  },

  rsvp: {
    /** Keep this before the wedding date. */
    deadline: "15 May 2027",
    maxGuests: 6,
  },

  contacts: {
    bride: "+94 70 000 0001",
    groom: "+94 70 000 0002",
  },

  /** Polaroid prints, two to a row; tapping one opens it larger. */
  gallery: [
    { src: "/images/placeholders/uuu.png", alt: "Amaya and Ravindu, photo 1" },
    { src: "/images/placeholders/xxx.png", alt: "Amaya and Ravindu, photo 2" },
    { src: "/images/placeholders/yyy.png", alt: "Amaya and Ravindu, photo 3" },
    { src: "/images/placeholders/zzz.png", alt: "Amaya and Ravindu, photo 4" },
    { src: "/images/placeholders/vvv.png", alt: "Amaya and Ravindu, photo 5" },
    { src: "/images/placeholders/www.png", alt: "Amaya and Ravindu, photo 6" },
  ] satisfies Photo[],

  audio: {
    /** Starts when the guest opens the invitation. null hides the music button. */
    music: "/audio/atlasaudio-beautiful-wedding-645075.mp3" as string | null,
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

