import { invitation } from "@/templates/template_6/content/invitation";

function calendarDate(value: string): string {
  return new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${invitation.couple.bride} & ${invitation.couple.groom}'s Wedding`,
    dates: `${calendarDate(invitation.event.start)}/${calendarDate(invitation.event.end)}`,
    details: `Wedding celebration at ${invitation.venue.name}.`,
    location: invitation.venue.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcs(): string {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//Template 6//EN",
    "BEGIN:VEVENT",
    `UID:${invitation.event.start}-${invitation.event.end}@wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${calendarDate(invitation.event.start)}`,
    `DTEND:${calendarDate(invitation.event.end)}`,
    `SUMMARY:${invitation.couple.bride} & ${invitation.couple.groom}'s Wedding`,
    `LOCATION:${invitation.venue.name}, ${invitation.venue.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
