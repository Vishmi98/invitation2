import type { InvitationCore } from "@/templates/types/invitation";

export type Photo = { readonly src: string; readonly alt: string };

export const invitation = {
  site: {
    title: "Anjali & Ravin · Autumn Vow",
    description:
      "Anjali and Ravin invite you to celebrate their wedding in Colombo on Saturday, 20 November 2027.",
  },

  couple: {
    bride: "Anjali",
    groom: "Ravin",
    brideParents: "Daughter of Mr. & Mrs. Perera",
    groomParents: "Son of Mr. & Mrs. Jayasinghe",
    initials: "A & R",
  },

  event: {
    start: "2027-11-20T16:00:00+05:30",
    end: "2027-11-20T23:00:00+05:30",
    dateLabel: "Saturday, 20 November 2027",
    weekday: "Saturday",
    day: "20",
    month: "November",
    year: "2027",
    time: "4:00 PM",
    shortDate: "20 · 11 · 2027",
    calendarTitle: "Anjali & Ravin's Wedding",
    calendarDetails:
      "Ceremony at 4:00 PM followed by dinner and dancing at Cinnamon Lakeside, Colombo.",
  },

  story: {
    intro:
      "A chance meeting grew into a thousand little traditions: evening walks, shared playlists, and always saving the last piece for each other.",
    moments: [
      { year: "2021", title: "A first hello", text: "One rainy afternoon, a borrowed umbrella started a very good conversation." },
      { year: "2023", title: "A favourite place", text: "We found our way to the coast, and made every sunset feel like a promise." },
      { year: "2026", title: "The question", text: "Among the trees we love, one question turned our next chapter into a yes." },
    ],
  },

  schedule: [
    { time: "4:00 PM", title: "The ceremony", place: "Cinnamon Lakeside, Colombo", note: "Please be seated by 3:45 PM" },
    { time: "5:30 PM", title: "Garden hour", place: "The Courtyard", note: "A little time for photographs and conversation" },
    { time: "7:00 PM", title: "Dinner & dancing", place: "The Grand Ballroom", note: "Join us for an evening of good food and music" },
  ],

  photos: [
    { src: "/images/placeholders/vvv.png", alt: "Anjali and Ravin together" },
    { src: "/images/placeholders/xxx.png", alt: "A quiet moment from the couple's story" },
    { src: "/images/placeholders/yyy.png", alt: "Anjali and Ravin smiling" },
    { src: "/images/placeholders/zzz.png", alt: "A favourite photograph of the couple" },
    { src: "/images/placeholders/uuu.png", alt: "A day together outdoors" },
    { src: "/images/placeholders/www.png", alt: "A celebration with family" },
  ] satisfies Photo[],

  venue: {
    name: "Cinnamon Lakeside Colombo",
    address: "115, Sir Chittampalam A. Gardiner Mawatha, Colombo 02",
    mapQuery: "Cinnamon Lakeside Colombo",
  },

  rsvp: {
    deadline: "30 October 2027",
    maxGuests: 4,
  },

  contacts: {
    bride: "+94 70 000 0001",
    groom: "+94 70 000 0002",
  },

  audio: {
    music: "/audio/atlasaudio-beautiful-wedding-645075.mp3" as string | null,
  },
} as const satisfies InvitationCore;

export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&hl=en&output=embed`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

