import type { Template1Invitation } from "@/templates/template_1/content/types";

/** "2026-12-31T09:30:00+05:30" → "20261231T040000Z" (pure; no current-time access). */
export function toUtcStamp(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?([+-])(\d{2}):(\d{2})$/);
  if (!m) throw new Error(`Unsupported date format: ${iso}`);
  const [, y, mo, d, h, mi, s = "00", sign, oh, om] = m;
  const offsetMin = (sign === "+" ? 1 : -1) * (Number(oh) * 60 + Number(om));
  const ms = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s) - offsetMin * 60_000;
  return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Local calendar date of an ISO string, as written (no time-zone conversion). */
export function localDateParts(iso: string): { year: number; month: number; day: number } {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) throw new Error(`Unsupported date format: ${iso}`);
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
}

/** Day of the week (0 = Sunday) by Sakamoto's method: arithmetic only, so it is safe while prerendering. */
export function weekday(year: number, month: number, day: number): number {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const y = month < 3 ? year - 1 : year;
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[month - 1] + day) % 7;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function googleCalendarUrl(invitation: Template1Invitation): string {
  const { event } = invitation;
  const ceremony = invitation.venues[0];
  const location = `${ceremony.name}, ${ceremony.address}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.calendarTitle,
    dates: `${toUtcStamp(event.start)}/${toUtcStamp(event.end)}`,
    details: event.calendarDetails,
    location,
    ctz: "Asia/Colombo",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcs(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 characters, as RFC 5545 requires. */
function fold(line: string): string {
  const parts: string[] = [];
  for (let i = 0; i < line.length; i += 74) parts.push(line.slice(i, i + 74));
  return parts.join("\r\n ");
}

export function buildIcs(invitation: Template1Invitation): string {
  const { event } = invitation;
  const ceremony = invitation.venues[0];
  const location = `${ceremony.name}, ${ceremony.address}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//Bluebell Lace//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:wedding-${toUtcStamp(event.start)}@wedding-invitation`,
    // Fixed stamp keeps the file static (Cache Components forbids reading the clock here).
    "DTSTAMP:20261201T000000Z",
    `DTSTART:${toUtcStamp(event.start)}`,
    `DTEND:${toUtcStamp(event.end)}`,
    `SUMMARY:${escapeIcs(event.calendarTitle)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs(event.calendarDetails)}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcs(event.calendarTitle)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
