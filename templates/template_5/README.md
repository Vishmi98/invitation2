# Template 5: Autumn Vow

URL: `/templates/template_5`

A responsive wedding invitation in warm ivory, terracotta, olive and paper-brown. Its sealed-envelope opening and
pressed-leaf details take inspiration from autumn stationery while using original CSS and SVG artwork.

The page includes the invitation, live countdown, story timeline, event schedule with calendar links, photo gallery,
venue map, RSVP form and closing contact links. The envelope opens and starts the optional music on a guest's tap.

## Make it yours

| What | Where |
|---|---|
| Names, families, date, story, schedule, venue, RSVP deadline, phones, photos and music | `templates/template_5/content/invitation.ts` |
| Headings and interface labels | `templates/template_5/content/copy.ts` |
| Photos | Put files in `public/images/` and update `photos` in `content/invitation.ts`. |
| Colours and fonts | `app/templates/template_5/globals.css` and `app/templates/template_5/layout.tsx` |
| Cover background | `public/images/template_5/bg.jpg`, referenced by `app/templates/template_5/globals.css` |
| Envelope and page sections | `templates/template_5/components/` |
| RSVP storage | [docs/template_5-rsvp-google-sheet.md](../../docs/template_5-rsvp-google-sheet.md), then set `TEMPLATE_5_RSVP_WEBHOOK_URL` and `TEMPLATE_5_RSVP_WEBHOOK_SECRET` |

Keep `event.start` and `event.end` in ISO 8601 format with the Sri Lanka offset. The countdown, Google Calendar link
and `.ics` file use these values.
