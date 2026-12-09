# Template 3: Timeless Romance

URL: `/templates/template_3`

A mobile-first wedding invitation in midnight navy, silver and pearl. English only. Sections, top to bottom:

- **Cover:** a sealed envelope on a midnight-blue background. Tapping the silver wax seal starts the music, lifts the
  seal, opens the flap and slides the letter out.
- **Invitation:** a framed card with diamond corners. The couple's photo sits in an oval with a small seal, then the
  names, and the date as `SATURDAY | 12 | JUNE 2027`.
- **Countdown:** "until we say I Do", with days / hours / minutes / seconds as ring gauges.
- **Our journey:** one framed card per moment (photo in a circle, year, title, text). Guests swipe through them.
- **The celebration:** the ceremony and reception as tickets (a navy time stub and a dashed tear line), the
  calendar buttons (Google Calendar, or the `.ics` file at `/templates/template_3/wedding.ics`), and the dress
  code with diamond colour swatches.
- **Captured moments:** tilted polaroid prints with tape and a swipeable lightbox.
- **The venue:** the map, with the venue card and "Get directions" resting over its lower edge.
- **Kindly R.S.V.P.:** a reply card with a scalloped top. It asks for the name, "Gladly attending" or "Sadly
  unable", and the number of guests as round buttons. Replies go to a Google Sheet.
- **Footer:** the seal, "With love," the names and date, and call buttons.

A frosted header shows the monogram, the music button and a menu that opens a full-screen list of the sections.
Silver line-art eucalyptus sits in two corners of the screen, and small stars twinkle in the background.

## Make it yours

| What | Where |
|---|---|
| Names, monogram letters, date, story, events, dress code, venue, RSVP deadline, phones, photos, music | `templates/template_3/content/invitation.ts` |
| Template wording (headings, button labels, menu, messages) | `templates/template_3/content/copy.ts` |
| Photos | Put your files in `public/images/`, then update `heroPhoto`, each `story.moments[].photo` and `gallery` in `content/invitation.ts`. A portrait photo suits the oval; an even number of gallery photos fills the rows evenly. |
| Background music | Put an MP3 you have the right to use in `public/audio/` and set `audio.music`. Set it to `null` to hide the music button. |
| Colours and fonts | The `@theme` blocks at the top of `app/templates/template_3/globals.css`; fonts are loaded in `app/templates/template_3/layout.tsx` |
| Seal, garland, frame, stars, icons | `templates/template_3/components/ornaments/` (all SVG or CSS, drawn from fixed numbers in `geometry.ts`) |
| Link-preview image | `app/templates/template_3/opengraph-image.tsx` |
| RSVP storage | [docs/template_3-rsvp-google-sheet.md](../../docs/template_3-rsvp-google-sheet.md), then set `TEMPLATE_3_RSVP_WEBHOOK_URL` and `TEMPLATE_3_RSVP_WEBHOOK_SECRET` |

Keep `event.start` / `event.end` in ISO format with the time-zone offset (`2027-06-12T16:30:00+05:30`); the
countdown, calendar link and `.ics` file all use them. If you change the date, also update `weekday`, `day`,
`monthYear`, `timeLabel`, `dateLabel` and `shortDate` next to them.

## Personal links

Add `?to=` to the link you send each guest, and the envelope and the invitation card greet them by name:

```
https://your-site.example/templates/template_3?to=Mr%20%26%20Mrs%20Silva
```

The name is also saved with their RSVP as **Invited as**.

## Credits

All artwork here (seal, envelope, garland, frames, icons) is original SVG and CSS. Fonts, all under the SIL Open
Font License: Italiana, Pinyon Script, Jost and EB Garamond. The preview image uses copies of Cormorant Garamond,
Montserrat and Great Vibes from `assets/fonts/`.
