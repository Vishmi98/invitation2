import { buildIcs } from "@/templates/template_5/lib/calendar";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="autumn-vow.ics"',
    },
  });
}
