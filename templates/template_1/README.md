# Template 1: Hydrangea Lace

URL: `/templates/template_1`

A one-page wedding invitation in dusty blue and cream lace: hydrangea ornaments, falling petals, a live countdown,
the day's schedule, add-to-calendar, a photo gallery, venue maps and an RSVP form that saves replies to a Google
Sheet. English only. Only the countdown, gallery, RSVP form and music button run in the browser.

## Make it yours

| To change | Edit |
|---|---|
| Names, parents, date and time, story, schedule, venues, RSVP deadline, contacts | `templates/template_1/content/invitation.ts` |
| Template wording (headings, button labels, messages) | `templates/template_1/content/copy.ts` |
| Photos | Put your files in `public/images/` (JPG or WebP, portrait 3:4 works best), then update `story.photo` and `gallery` in `content/invitation.ts` |
| Background music | Put an MP3 you have the right to use in `public/audio/`, then set `audio.music` in `content/invitation.ts`. While it is `null` the music button is hidden. |
| Colours and fonts | The `@theme` block at the top of `app/templates/template_1/globals.css`; fonts are loaded in `app/templates/template_1/layout.tsx` |
| Hydrangea and lace artwork | `templates/template_1/components/ornaments/` (all SVG, drawn from fixed numbers in `geometry.ts`) |
| Link-preview image | `app/templates/template_1/opengraph-image.tsx` |
| RSVP storage | [docs/template_1-rsvp-google-sheet.md](../../docs/template_1-rsvp-google-sheet.md) |

Keep `event.start` / `event.end` in ISO format with the time-zone offset (`2027-03-20T16:00:00+05:30`); the
countdown, calendar links and `.ics` file (`/templates/template_1/wedding.ics`) all use them. The first entry in
`venues` is the ceremony and is used for the calendar location.

## Personal links

Add `?to=` to the link you send each guest, and the invitation greets them by name:

```
https://your-site.example/templates/template_1?to=Mr%20%26%20Mrs%20Silva
```

The name is also saved with their RSVP as **Invited as**, so you know which invitation a reply came from.

## Credits

The lace, hydrangea and petal artwork is original SVG in `templates/template_1/components/ornaments/`.
Fonts: [Allura](https://fonts.google.com/specimen/Allura) and
[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), both under the SIL Open Font License
(the preview-image copies are in `assets/fonts/`).
