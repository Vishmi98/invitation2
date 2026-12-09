# Wedding invitation templates

A Next.js 16 site with a home page that shows each wedding invitation template. Click a template to open it.

| URL | What it is |
|---|---|
| `/` | Home page: one card per template |
| `/templates/template_1` | **Hydrangea Lace**: dusty blue and cream lace, English ([README](templates/template_1/README.md)) |
| `/templates/template_2` | **Mandala Lotus**: ivory and gold, Sinhala with an English switch ([README](templates/template_2/README.md)) |
| `/templates/template_3` | **Midnight Seal**: midnight navy and silver, a sealed envelope that opens, English ([README](templates/template_3/README.md)) |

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
app/global-not-found.tsx    404 page for unknown URLs
app/templates/<slug>/       each template's routes: layout, page, globals.css, link-preview image, icon, .ics file
templates/index.ts          the list of templates shown on the home page
templates/<slug>/           each template's components, content, lib and RSVP server action
```

The home page and each template have **their own root layout and stylesheet**, so one template's colours and fonts
never affect another. Moving between them is a full page load. The home page is styled with Tailwind classes only;
`app/(home)/home.css` just loads Tailwind and names the two fonts.

Each home-page card shows a phone screenshot of the template (`public/images/1.png`, `2.png`, `3.png`) and its
name. Retake the screenshot when a template's design changes.

## Add a template

1. Put its code in `templates/template_4/` and its routes in `app/templates/template_4/` (copy an existing
   template as a starting point; its `layout.tsx` must render `<html>` and `<body>`).
2. Import from `@/templates/template_4/...` and link to its files under `/templates/template_4/...`.
3. Save a phone screenshot (about 390×780) as `public/images/4.png` and add an entry to `templates/index.ts`
   (slug, name, image).

## Environment variables

Set these in `.env.local` locally and in your host's settings for the live site.

| Variable | Used by |
|---|---|
| `SITE_URL` | All pages: makes link-preview image URLs absolute, e.g. `https://your-site.example` |
| `RSVP_WEBHOOK_URL`, `RSVP_WEBHOOK_SECRET` | Template 1 RSVPs ([setup](docs/template_1-rsvp-google-sheet.md)) |
| `TEMPLATE_2_RSVP_WEBHOOK_URL`, `TEMPLATE_2_RSVP_WEBHOOK_SECRET` | Template 2 RSVPs ([setup](docs/template_2-rsvp-google-sheet.md)) |
| `TEMPLATE_3_RSVP_WEBHOOK_URL`, `TEMPLATE_3_RSVP_WEBHOOK_SECRET` | Template 3 RSVPs ([setup](docs/template_3-rsvp-google-sheet.md)) |

## Deploy

Any Next.js host works. On Vercel, import the repository and add the variables above under
Project → Settings → Environment Variables. The template pages set `noindex`, so invitations stay out of search
engines; the home page can be indexed.
