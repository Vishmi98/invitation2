import { buildIcs } from "@/templates/template_1/lib/calendar";
import { invitation } from "@/templates/template_1/content/invitation";

/** Calendar file for Apple Calendar / Outlook. Static: prerendered at build time. */
export function GET() {
  return new Response(buildIcs(invitation), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="wedding-invitation.ics"',
    },
  });
}
