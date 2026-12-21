import { buildIcs } from "@/templates/template_6/lib/calendar";

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="emily-and-james.ics"',
    },
  });
}
