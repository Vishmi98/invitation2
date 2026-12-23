import type { InvitationCore } from "@/templates/types/invitation";

export const invitation = {
  site: {
    title: "Paula & Carlos · Wedding Invitation",
    description:
      "Paula and Carlos joyfully invite you to celebrate their wedding at The Chalota Garden.",
  },
  couple: {
    bride: "Paula",
    groom: "Carlos",
    initials: "P & C",
  },
  event: {
    date: "Saturday, 23 October 2027",
    shortDate: "23 · 10 · 2027",
    monthLabel: "October",
    year: 2027,
    monthIndex: 9, // 0-indexed: October
    dayOfMonth: 23,
    time: "12:45 PM",
    start: "2027-10-23T12:45:00+02:00",
    end: "2027-10-23T23:30:00+02:00",
  },
  venue: {
    name: "The Chalota Garden",
    city: "Navalagamella · Madrid",
    address: "Camino de la Chalota, 28212 Navalagamella, Madrid",
    mapQuery: "Navalagamella Madrid Spain",
  },
  note: {
    eyebrow: "For you",
    heading: "Our dearest",
    body:
      "There are moments in life that are special in themselves, yet sharing them with the people we love turns them into memories we keep forever. Thank you for walking beside us and being part of the beginning of our forever.",
    signature: "Paula & Carlos",
  },
  story: {
    eyebrow: "Our story",
    heading: "Two hearts, one path",
    paragraphs: [
      "What began as an unhurried conversation over evening wine quietly grew into our favourite place in the world. Through seasons of laughter, quiet mornings, and countless small adventures, we discovered how effortless home feels when we are together.",
      "Now, surrounded by the warmth of candlelight and the faces we treasure most, we step into the next chapter of our lives—ready to promise each other a lifetime of devotion.",
    ],
    portrait: {
      src: "/images/placeholders/eee.png",
      alt: "Paula and Carlos smiling together",
    },
  },
  schedule: [
    {
      icon: "candelabra" as const,
      time: "12:45 PM",
      title: "Ceremony",
      note: "Please join us as we exchange our vows and begin our forever.",
    },
    {
      icon: "wine" as const,
      time: "3:00 PM",
      title: "Cocktail Hour",
      note: "Crisp vintages, delicate bites, and warm afternoon conversation.",
    },
    {
      icon: "cake" as const,
      time: "5:00 PM",
      title: "Banquet",
      note: "Take your seat at the table for dinner, toasts, and sweet celebration.",
    },
    {
      icon: "dance" as const,
      time: "7:00 PM",
      title: "First Dance & Party",
      note: "Raise a glass and dance beneath the lights with us.",
    },
    {
      icon: "ribbon" as const,
      time: "11:00 PM",
      title: "Farewell",
      note: "One final song together as our unforgettable evening draws to a close.",
    },
  ],
  dressCode: {
    title: "Evening Formal",
    note:
      "We kindly encourage formal evening attire in timeless tones. Deep burgundy, champagne, ivory, and classic black are warmly welcomed.",
    swatches: ["#5d060c", "#8b555d", "#c8a86b", "#dfd3c1", "#2f2422"],
  },
  rsvp: {
    deadline: "23 September 2027",
    maxGuests: 4,
  },
  audio: {
    music: "/audio/atlasaudio-beautiful-wedding-645075.mp3" as string | null,
  },
} as const satisfies InvitationCore;

export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

