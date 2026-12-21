import { buildIcs } from "@/templates/template_7/lib/calendar";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="paula-and-carlos.ics"',
    },
  });
}
