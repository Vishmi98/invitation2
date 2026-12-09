# Template 2: Golden Heritage

URL: `/templates/template_2`

A single-page, mobile-first wedding invitation in ivory and gold. It is in Sinhala by default, with an English
switch. Sections, top to bottom:

- **Cover:** opening card with a blooming mandala, intro drums and background music.
- **Invitation letter:** parents' names, couple photo, date and venue.
- **Countdown**
- **Event details:** programme, plus "Save the date" (Google Calendar and `/templates/template_2/wedding.ics`).
- **Gallery:** photos with a lightbox.
- **Venue:** photo, embedded map and directions.
- **RSVP:** replies are saved to a Google Sheet.
- **Save the date:** sign-off with call buttons.

## Make it yours

| What | Where |
|---|---|
| Names, parents, date and time, venue, phones, RSVP deadline, photo and music paths | `templates/template_2/content/invitation.ts` |
| Button and heading text (both languages) | `templates/template_2/content/ui.ts` |
| Couple and venue photos, mandala | `public/images/template_2/` (keep the names, or update the paths in `content/invitation.ts`) |
| Gallery photos | Shared placeholders in `public/images/placeholders/`; point `images.gallery` in `content/invitation.ts` at your own |
| Intro drums and background music | Put MP3s in `public/audio/` and set `audio.intro` / `audio.music` in `content/invitation.ts`. Set a path to `null` to turn it off. |
| Colours, fonts, ornaments | `app/templates/template_2/globals.css` (tokens at the top), `app/templates/template_2/layout.tsx`, `templates/template_2/components/ornaments/` |
| Link-preview image | `app/templates/template_2/opengraph-image.tsx` |

Use music you are licensed to share, for example a royalty-free track.

## Sharing links

- `https://your-site.example/templates/template_2?to=Mr%20%26%20Mrs%20Silva` greets the guest by name on the cover
  and in the letter. Without `to`, the page greets a generic guest.
- Add `&lang=en` to open a link in English. Each guest's choice is remembered on their device.

## RSVP → Google Sheet

Follow [docs/template_2-rsvp-google-sheet.md](../../docs/template_2-rsvp-google-sheet.md), then set
`TEMPLATE_2_RSVP_WEBHOOK_URL` and `TEMPLATE_2_RSVP_WEBHOOK_SECRET`. Its sheet has an extra **Language** column,
which is why it uses its own variables rather than template 1's.

## Notes

- The page is statically prerendered. Only the guest name from `?to=` is filled in on the client.
- The page asks search engines not to index it (`robots: noindex`).
- Fonts are Abhaya Libre, Noto Serif Sinhala, Maname, Cormorant Garamond, Great Vibes and Montserrat, all under the
  SIL Open Font License. The share image uses copies of three of them, kept in `assets/fonts/`.
