# Hydrangea Lace: wedding invitation

A one-page wedding invitation in dusty blue and cream lace: hydrangea ornaments, falling petals,
a live countdown, the day's schedule, add-to-calendar, a photo gallery, venue maps and an RSVP form
that saves replies to a Google Sheet.

Built with Next.js 16 (App Router, Cache Components) and Tailwind CSS 4. The page is prerendered
as static HTML; only the countdown, gallery, RSVP form and music button run in the browser.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Make it yours

| To change | Edit |
|---|---|
| Names, parents, date and time, story, schedule, venues, RSVP deadline, contacts | `content/invitation.ts` |
| Template wording (headings, button labels, messages) | `content/copy.ts` |
| Photos | Put your files in `public/images/` (JPG or WebP, portrait 3:4 works best), then update `story.photo` and `gallery` in `content/invitation.ts` |
| Background music | Put an MP3 you have the right to use in `public/audio/` (e.g. `music.mp3`, ideally under 3 MB), then set `audio.music: "/audio/music.mp3"`. While it is `null` the music button is hidden. |
| Colours and fonts | The `@theme` block at the top of `app/globals.css`; fonts are loaded in `app/layout.tsx` |
| Hydrangea and lace artwork | `components/ornaments/` (all SVG, drawn from fixed numbers in `geometry.ts`) |
| Link-preview image | `app/opengraph-image.tsx` (reads names, date and venue from the content file) |
| RSVP storage | `docs/rsvp-google-sheet.md`, then copy `.env.example` to `.env.local` |

Keep `event.start` / `event.end` in ISO format with the time-zone offset
(`2027-03-20T16:00:00+05:30`); the countdown, calendar links and `.ics` file all use them. The
first entry in `venues` is the ceremony and is used for the calendar location.

## Personal links

Add `?to=` to the link you send each guest, and the invitation greets them by name:

```
https://your-site.example/?to=Mr%20%26%20Mrs%20Silva
```

The name is also saved with their RSVP as **Invited as**, so you know which invitation a reply
came from.

## Deploy

Any Next.js host works; on Vercel, import the repository and set the variables from
`.env.example` (`RSVP_WEBHOOK_URL`, `RSVP_WEBHOOK_SECRET`, `SITE_URL`) under
Project → Settings → Environment Variables. The page sets `noindex`, so it stays out of search
engines.

## Credits

The template's lace, hydrangea and petal artwork is original SVG in `components/ornaments/`.
Fonts: [Allura](https://fonts.google.com/specimen/Allura) and
[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), both under the SIL
Open Font License (the preview-image copies are in `assets/fonts/`).
