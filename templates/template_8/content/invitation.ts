import type { InvitationCore } from "@/templates/types/invitation";

export const invitation = {
  site: {
    title: "Laura & David · Wedding Invitation",
    description: "Laura and David invite you to celebrate their wedding.",
  },
  couple: {
    bride: "Laura",
    groom: "David",
  },
  event: {
    date: "Saturday, 26 August 2026",
    shortDate: "26.08.2026",
    start: "2026-08-26T14:00:00+01:00",
    end: "2026-08-26T23:30:00+01:00",
  },
  venue: {
    name: "The Willow House",
    address: "The Estate, Oxfordshire",
    mapQuery: "The Willow House Oxfordshire",
  },
  note: {
    heading: "We are getting married",
    body: "We would be delighted to have you with us on our wedding day.",
  },
  schedule: [
    { time: "2:00 PM", title: "Ceremony", note: "Please arrive by 1:45 PM" },
    { time: "3:00 PM", title: "Photos", note: "Drinks and canapés on the lawn" },
    { time: "4:00 PM", title: "Cocktail Hour", note: "A quiet moment before dinner" },
    { time: "5:00 PM", title: "Dinner", note: "Dinner and speeches in the orangery" },
    { time: "7:00 PM", title: "Dancing", note: "The party continues into the evening" },
  ],
  story: {
    heading: "Our story",
    body:
      "Our story began with a chance meeting and became a life filled with shared adventures, small joys, and a love that feels entirely at home.",
  },
  dressCode: {
    title: "Garden formal",
    note: "Please wear elegant occasion attire in soft, natural tones.",
    swatches: ["#d8c5b5", "#b8ad9d", "#8f826f", "#4b493e", "#24241f"],
  },
  details: [
    {
      title: "The ceremony",
      body: "Please arrive by 1:45 PM. The ceremony will begin promptly at 2:00 PM.",
    },
    {
      title: "Travel",
      body: "Shuttle buses will depart from The Oxford Hotel at 12:30 PM.",
    },
    {
      title: "Children",
      body: "We love your little ones, but have chosen an adults-only celebration.",
    },
  ],
  rsvp: {
    deadline: "1 July 2026",
    maxGuests: 4,
  },
} as const satisfies InvitationCore;

export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

