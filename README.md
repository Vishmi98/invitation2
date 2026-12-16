# Wedding invitation templates

A Next.js 16 site with a home page that shows each wedding invitation template. The templates are private:
clicking one asks for a security code first (see [Private templates](#private-templates)).

| URL | What it is |
|---|---|
| `/` | Home page: one card per template |
| `/templates/template_1` | **Bluebell Lace**: dusty blue and cream lace, English ([README](templates/template_1/README.md)) |
| `/templates/template_2` | **Golden Heritage**: ivory and gold, Sinhala with an English switch ([README](templates/template_2/README.md)) |
| `/templates/template_3` | **Timeless Romance**: midnight navy and silver, a sealed envelope that opens, English ([README](templates/template_3/README.md)) |
| `/templates/template_4` | **Candlelit Grace**: ivory, sage and candle gold, a church wedding with a candle-lit cover, English ([README](templates/template_4/README.md)) |

Built with Next.js 16 (App Router, Cache Components) and Tailwind CSS 4. Every page is prerendered as static HTML.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## How it is organised

```
app/(home)/                 home page: layout, page, home.css (Tailwind only), icon
app/(home)/UnlockDialog.tsx the security-code popup; app/(home)/actions/unlock.ts checks the code
app/global-not-found.tsx    404 page for unknown URLs
proxy.ts                    locks every /templates/... address until the browser is unlocked
lib/                        MongoDB connection and the code/session checks (access.ts)
scripts/access-codes.mjs    `npm run codes`: add and manage security codes
app/api/access-codes/       the same over HTTP for Postman (needs ADMIN_API_KEY)
app/templates/<slug>/       each template's routes: layout, page, globals.css, link-preview image, icon, .ics file
templates/index.ts          the list of templates shown on the home page
templates/<slug>/           each template's components, content, lib and RSVP server action
```

The home page and each template have **their own root layout and stylesheet**, so one template's colours and fonts
never affect another. Moving between them is a full page load. The home page is styled with Tailwind classes only;
`app/(home)/home.css` just loads Tailwind and names the two fonts.

Each home-page card shows a phone screenshot of the template (`public/images/1.png` to `4.png`) and its
name. Retake the screenshot when a template's design changes.

## Add a template

1. Put its code in `templates/template_5/` and its routes in `app/templates/template_5/` (copy an existing
   template as a starting point; its `layout.tsx` must render `<html>` and `<body>`).
2. Import from `@/templates/template_5/...` and link to its files under `/templates/template_5/...`.
3. Save a phone screenshot (about 390×780) as `public/images/5.png` and add an entry to `templates/index.ts`
   (slug, name, image).

## Private templates

Every address under `/templates/...` is locked: the page, its calendar file, its link-preview image and its RSVP
form. Without access, the guest lands on the home page with a popup asking for the security code. The same code
works for every template, but it has to be entered **each time a template is opened**: every tap on a home-page
card asks for it, and so does opening another template. The right code opens the template the guest asked for,
including any personal `?to=` link, and keeps that one template open (reloads, the RSVP form, the calendar file)
until the browser is closed, at most 24 hours.

The codes live in MongoDB. Only a hash of each code is stored, so nobody can read the codes back from the database.

1. Create a MongoDB database, for example a free cluster on MongoDB Atlas. Copy its connection string and put it
   in `.env.local` as `MONGODB_URI` (and in your host's settings for the live site). On Atlas, allow access from
   your host under Network Access; for Vercel that means `0.0.0.0/0`, because Vercel's addresses change.
2. Add a code. The command asks for the code itself, so it doesn't end up in your shell history:

   ```bash
   npm run codes -- add "Main"              # a code that never expires
   npm run codes -- add "Client Nimal" --days 14
   ```

3. Manage them:

   | Command | What it does |
   |---|---|
   | `npm run codes -- list` | every code with its status, use count and unlocked browsers (never the code itself) |
   | `npm run codes -- disable "Client Nimal"` | switches the code off and signs out everyone who used it |
   | `npm run codes -- enable "Client Nimal"` | switches it back on |
   | `npm run codes -- remove "Client Nimal"` | deletes it and signs out everyone who used it |
   | `npm run codes -- signout` | signs out every unlocked browser; everyone needs a code again |

### Manage codes with Postman

The same can be done over HTTP at `/api/access-codes`. Every request needs the header
`Authorization: Bearer <ADMIN_API_KEY>`. `ADMIN_API_KEY` is a long random key in your `.env`; without it (or if it
is shorter than 24 characters) the API is switched off. Keep it private, and set the same value in your host's
settings to use the API on the live site.

The quickest start: in Postman, **Import** `docs/postman-access-codes.json`, then set the collection variables
`baseUrl` (`http://localhost:3000` or your live address) and `adminKey`.

| Request | Body | Result |
|---|---|---|
| `GET /api/access-codes` | | every code's label, status, expiry and use count (never the code) |
| `POST /api/access-codes` | `{ "label": "Main", "code": "your-code", "days": 30 }` (`days` optional) | `201` saved; `409` if the label or code is taken |
| `PATCH /api/access-codes?label=Main` | `{ "active": false }` or `{ "active": true }` | switches it off (signing out its guests) or on |
| `DELETE /api/access-codes?label=Main` | | deletes it and signs out its guests |

Five wrong codes from one address lock it out for 10 minutes. If MongoDB can't be reached, or `MONGODB_URI` is
missing, every template stays locked and the popup says it couldn't check the code.

Because the templates are locked, link previews in WhatsApp and similar apps show the home page, and guests who
open a personal link need the code too. The home-page screenshots in `public/images/` stay public.

## Environment variables

Set these in `.env.local` locally and in your host's settings for the live site.

| Variable | Used by |
|---|---|
| `MONGODB_URI` | Security codes for the templates ([Private templates](#private-templates)). Required: without it every template stays locked |
| `MONGODB_DB` | Optional database name, default `wedding_invitations` |
| `ADMIN_API_KEY` | The codes API for Postman ([Manage codes with Postman](#manage-codes-with-postman)). At least 24 characters; leave it out to switch the API off |
| `SITE_URL` | All pages: makes link-preview image URLs absolute, e.g. `https://your-site.example` |
| `RSVP_WEBHOOK_URL`, `RSVP_WEBHOOK_SECRET` | Template 1 RSVPs ([setup](docs/template_1-rsvp-google-sheet.md)) |
| `TEMPLATE_2_RSVP_WEBHOOK_URL`, `TEMPLATE_2_RSVP_WEBHOOK_SECRET` | Template 2 RSVPs ([setup](docs/template_2-rsvp-google-sheet.md)) |
| `TEMPLATE_3_RSVP_WEBHOOK_URL`, `TEMPLATE_3_RSVP_WEBHOOK_SECRET` | Template 3 RSVPs ([setup](docs/template_3-rsvp-google-sheet.md)) |
| `TEMPLATE_4_RSVP_WEBHOOK_URL`, `TEMPLATE_4_RSVP_WEBHOOK_SECRET` | Template 4 RSVPs ([setup](docs/template_4-rsvp-google-sheet.md)) |

## Deploy

Any Next.js host works. On Vercel, import the repository and add the variables above under
Project → Settings → Environment Variables. The template pages set `noindex`, so invitations stay out of search
engines; the home page can be indexed.
