# Template 4: Candlelit Grace

URL: `/templates/template_4`

A mobile-first church-wedding invitation in ivory, sage and evergreen with candle gold. English only. Sections, top
to bottom:

- **Cover:** an unlit candle standing among white roses inside a gold chapel window with a rose window at its top
  (`public/images/template_4/Rosette.png`). Tapping the candle starts the music and lights it; the gold frame
  brightens, and the candlelight spreads until it fills the screen and the invitation appears.
- **Holy Matrimony:** the couple's photo in a tall pointed window with a rose window as its keystone, the names,
  each family's line ("Daughter of…", "Son of…"), the date as `SATURDAY | AUGUST 14 2027 | 10:00 AM`, the venue
  and a short reading.
- **Our story:** a few lines about the couple, two photos as a pair of lancet windows, then the timeline
  ("A journey together").
- **Countdown:** days / hours / minutes / seconds in small lancet windows on a dark vaulted panel.
- **Order of the day:** the events as a page from a service booklet (time, icon, title, place, note), and the
  calendar buttons (Google Calendar, or the `.ics` file at `/templates/template_4/wedding.ics`).
- **Gallery:** photos in arched windows, two to a row, with a swipeable lightbox.
- **Where we gather:** the ceremony venue on a map framed as a chapel window, then a card for each venue with a
  "View on map" button.
- **Kindly reply:** a reply card with an arched top. It asks for the name, "Accepts with joy" or "Declines with
  regret", and the number of guests with − and + buttons. Replies go to a Google Sheet.
- **Save the date:** a dark arched card with the rose window, the date, a thank-you line and the names, then call
  buttons.

A floating dock at the bottom links to Home, Story, Events, Venue and RSVP (the current section is highlighted)
and holds the music button. Line-art olive branches sit in two corners of the screen.

## Make it yours

| What | Where |
|---|---|
| Names, families, date, reading, story, timeline, events, venues, RSVP deadline, phones, photos, music | `templates/template_4/content/invitation.ts` |
| Template wording (headings, button labels, dock, messages) | `templates/template_4/content/copy.ts` |
| Photos | Put your files in `public/images/`, then update `heroPhoto`, `story.photos` and `gallery` in `content/invitation.ts`. Portrait photos suit the arched windows; an even number of gallery photos fills the rows. |
| Background music | Put an MP3 you have the right to use in `public/audio/` and set `audio.music`. Set it to `null` to hide the music button. |
| Colours and fonts | The `@theme` blocks at the top of `app/templates/template_4/globals.css`; fonts are loaded in `app/templates/template_4/layout.tsx` |
| Cover window art | `WINDOW_ART` in `templates/template_4/components/invitation/Cover.tsx` (a transparent PNG, 1122×1402). If you swap it for art of another shape, adjust the window's `aspect-[…]` there and the candle's `bottom` / `width` under `.candle-button` in `globals.css`. |
| Candle, rose windows, arches, olive branches, icons | `templates/template_4/components/` (`Rosette.tsx` uses `public/images/template_4/Rosette.png`; other ornaments are SVG or CSS, with geometry in `ornaments/geometry.ts`) |
| Link-preview image | `app/templates/template_4/opengraph-image.tsx` |
| RSVP storage | [docs/template_4-rsvp-google-sheet.md](../../docs/template_4-rsvp-google-sheet.md), then set `TEMPLATE_4_RSVP_WEBHOOK_URL` and `TEMPLATE_4_RSVP_WEBHOOK_SECRET` |

Keep `event.start` / `event.end` in ISO format with the time-zone offset (`2027-08-14T10:00:00+05:30`); the
countdown, calendar link and `.ics` file all use them. If you change the date, also update `dateLabel`, `weekday`,
`day`, `month`, `year`, `time` and `shortDate` next to them. The first entry in `venues` is the one on the map and
in the calendar entry. Set `verse` to `null` to leave the reading out.

## Personal links

Add `?to=` to the link you send each guest, and the cover and the opening card greet them by name:

```
https://your-site.example/templates/template_4?to=Mr%20%26%20Mrs%20Silva
```

The name is also saved with their RSVP as **Invited as**.

## Credits

The cover's window art and the rose-window ornaments use `public/images/template_4/Rosette.png`, supplied with the project.
Other artwork here (candle, arches, olive branches and icons) is original SVG and CSS. Fonts, all under
the SIL Open Font License: Cinzel, Alex Brush and Crimson Pro. The preview image uses copies of Cormorant Garamond,
Montserrat and Great Vibes from `assets/fonts/`.
