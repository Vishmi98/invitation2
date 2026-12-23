/**
 * Everything about this wedding lives here. Edit this file to make the invitation yours;
 * the page, the calendar file, the RSVP limits and the link-preview image all read from it.
 * Headings and button labels that belong to the template itself are in content/copy.ts.
 */

import type { InvitationCore } from "@/templates/types/invitation";

export type Photo = { readonly src: string; readonly alt: string };
export type EventIcon = "church" | "pen" | "glass";

export const invitation = {
  site: {
    title: "Hiruni & Nathan · Wedding Invitation",
    description:
      "Together with their families, Hiruni & Nathan invite you to witness their marriage at St. Lucia's Cathedral, Kotahena, on Saturday, 14 August 2027.",
  },

  couple: {
    bride: "Hiruni",
    groom: "Nathan",
    /** One line under the names for each family. */
    brideParents: "Daughter of Mr. & Mrs. Anthony Rodrigo",
    groomParents: "Son of Mr. & Mrs. Joseph de Silva",
  },

  event: {
    /** ISO 8601 with the Sri Lanka offset. Drives the countdown and the calendar entries. */
    start: "2027-08-14T10:00:00+05:30",
    end: "2027-08-14T23:00:00+05:30",
    dateLabel: "Saturday, 14 August 2027",
    /** The parts of the date block in the opening card. */
    weekday: "Saturday",
    day: "14",
    month: "August",
    year: "2027",
    time: "10:00 AM",
    /** Shown on the cover and the closing card. */
    shortDate: "14 · 08 · 2027",
    calendarTitle: "Hiruni & Nathan's Wedding",
    calendarDetails:
      "Nuptial Mass at 10:00 AM, St. Lucia's Cathedral, Kotahena. Reception from 7:00 PM at The Kingsbury, Colombo.",
  },

  /** A short reading under the date. Set to null to leave it out. */
  verse: {
    text: "Love bears all things, believes all things, hopes all things, endures all things. Love never fails.",
    reference: "1 Corinthians 13:7–8",
  } as { text: string; reference: string } | null,

  /** The opening card shows this photo in a tall chapel window. */
  heroPhoto: { src: "/images/placeholders/vvv.png", alt: "Hiruni and Nathan" } as Photo | null,

  story: {
    /** One or two short paragraphs. */
    text: [
      "We met in the back row of the parish choir, both pretending we knew the harmony. Years of Sunday rehearsals, long talks after Mass and a few wrong notes later, we knew we had found our person.",
      "Now we would love you beside us as we make our promises before God and the people we love most.",
    ],
    /** Two photos shown side by side as a pair of tall windows. */
    photos: [
      { src: "/images/placeholders/xxx.png", alt: "Hiruni and Nathan walking together" },
      { src: "/images/placeholders/yyy.png", alt: "Hiruni and Nathan smiling" },
    ] satisfies Photo[],
    /** The timeline, oldest first. The last one gets a filled marker. */
    moments: [
      {
        year: "2018",
        title: "The choir loft",
        text: "Two new voices in the parish choir, and one shared hymn book.",
      },
      {
        year: "2020",
        title: "Letters and long calls",
        text: "Miles apart for a year, we learned how much a phone call at midnight can hold.",
      },
      {
        year: "2023",
        title: "A home of our own making",
        text: "Weekend markets, a rescued kitten called Pepper and plans scribbled on napkins.",
      },
      {
        year: "2025",
        title: "The question",
        text: "At the Galle lighthouse, just after sunset, Nathan knelt. Hiruni said yes before he finished.",
      },
      {
        year: "2027",
        title: "Before God and family",
        text: "Two hearts, one faith, and a promise made for a lifetime.",
      },
    ] satisfies { year: string; title: string; text: string }[],
  },

  /** The order of the day. `time` is "h:mm AM" or "h:mm PM". */
  events: [
    {
      icon: "church",
      time: "10:00 AM",
      title: "Nuptial Mass",
      place: "St. Lucia's Cathedral, Kotahena",
      note: "Kindly be seated by 9:45 AM",
    },
    {
      icon: "pen",
      time: "11:30 AM",
      title: "Signing of the Register",
      place: "St. Lucia's Cathedral, Kotahena",
      note: "Followed by photographs on the cathedral steps",
    },
    {
      icon: "glass",
      time: "7:00 PM",
      title: "Wedding Reception",
      place: "The Kingsbury, Colombo",
      note: "Dinner, toasts and dancing",
    },
  ] satisfies { icon: EventIcon; time: string; title: string; place: string; note: string }[],

  /** The first venue is the one on the map and in the calendar entry. */
  venues: [
    {
      icon: "church",
      label: "The ceremony",
      name: "St. Lucia's Cathedral",
      address: "St. Lucia's Street, Kotahena, Colombo 13",
      mapQuery: "St. Lucia's Cathedral, Kotahena, Colombo",
    },
    {
      icon: "glass",
      label: "The reception",
      name: "The Kingsbury",
      address: "48 Janadhipathi Mawatha, Colombo 01",
      mapQuery: "The Kingsbury Hotel, Colombo",
    },
  ] satisfies { icon: EventIcon; label: string; name: string; address: string; mapQuery: string }[],

  rsvp: {
    /** Keep this before the wedding date. */
    deadline: "15 July 2027",
    maxGuests: 6,
  },

  contacts: {
    bride: "+94 70 000 0001",
    groom: "+94 70 000 0002",
  },

  /** Arched photos, two to a row; tapping one opens it larger. An even number fills the rows. */
  gallery: [
    { src: "/images/placeholders/uuu.png", alt: "Hiruni and Nathan, photo 1" },
    { src: "/images/placeholders/xxx.png", alt: "Hiruni and Nathan, photo 2" },
    { src: "/images/placeholders/yyy.png", alt: "Hiruni and Nathan, photo 3" },
    { src: "/images/placeholders/zzz.png", alt: "Hiruni and Nathan, photo 4" },
    { src: "/images/placeholders/vvv.png", alt: "Hiruni and Nathan, photo 5" },
    { src: "/images/placeholders/www.png", alt: "Hiruni and Nathan, photo 6" },
  ] satisfies Photo[],

  audio: {
    /** Starts when the guest lights the candle on the cover. null hides the music button. */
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

