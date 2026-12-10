# Université Horizon – university website

A French-language marketing site for a university: a home page, a searchable
catalogue of programmes (`/formations`), a contact form, a sitemap and a
`robots.txt`. Server-side rendered.

**Stack:** React 19 · React Router 8 (framework mode, SSR) · Vite · Tailwind CSS ·
Radix Dialog · PocketBase (stores contact-form messages)

## Quick start

Requires Node.js 22.22 or newer.

```sh
npm install
cp .env.example .env
npm run dev          # http://localhost:5173
```

The site renders without a backend, but the **contact form needs PocketBase**
(see below).

## Contact form backend (PocketBase)

Messages from the contact form are saved to a PocketBase collection called
`horizon_contacts`. Anyone can submit; only PocketBase superusers can read them.

1. Download PocketBase from https://pocketbase.io/docs/ and put the `pocketbase`
   binary on your `PATH`. (Tested with 0.36; the original project used 0.42.)
2. Create an admin account:
   `pocketbase superuser upsert you@example.com 'a-strong-password' --dir=./pocketbase/pb_data --migrationsDir=./pocketbase/pb_migrations`
3. Start it: `npm run pocketbase` (serves on http://localhost:8090). The migration
   in `pocketbase/pb_migrations/` creates the collection on first start.
4. Read submissions at http://localhost:8090/_/ → Collections → `horizon_contacts`.

Set `VITE_POCKETBASE_URL` in `.env` to wherever PocketBase runs. It is read at
**build time**, so set it before `npm run build` for production.

> PocketBase does not send email. If you want an email notification for each
> submission, add a PocketBase hook or a webhook of your own.

## Production

```sh
npm run build
npm start            # http://localhost:3000
```

Run behind HTTPS. The sitemap and canonical URLs assume `https://` for any host
other than localhost.

## Project layout

```
src/
  routes/        pages: home, formations, sitemap.xml, robots.txt
  components/    page sections (home/, formations/), header, footer, UI
  data/          programmes, news and partners content (edit text here)
  hooks/         form submission, list filtering, menu toggle
  lib/           PocketBase client, SEO helpers, site origin
  index.css      all site styles
pocketbase/      database migration for the contact form
```

## Things to complete before launching

- **Images.** The four photos (`campus`, `students`, `lab`, `library`) are loaded
  from `images.hostinger.com`, listed in `src/data/university.ts`. They are not
  stored in this repository. Download them, place them in `public/images/`,
  and point `photos` at the local files, or replace them with your own. Check
  that you hold the rights to whatever you publish.
- **Placeholder contact details.** The address, the email
  `contact@universite-horizon.example` and the LinkedIn / Instagram / Facebook
  links are placeholders (`src/components/home/contact.tsx`).
- **Legal pages and cookie consent.** There is no cookie banner. Add one if you
  introduce analytics or other cookies, and review the legal notices in the
  footer for your jurisdiction.
- **Branding.** "Université Horizon" is a fictional name used for this template.

## Scripts

| Command              | What it does                                   |
| -------------------- | ---------------------------------------------- |
| `npm run dev`        | Development server with hot reload             |
| `npm run build`      | Production build into `build/`                 |
| `npm start`          | Serve the production build                     |
| `npm run typecheck`  | Generate route types and run TypeScript        |
| `npm run format`     | Format all files with Prettier                 |
| `npm run pocketbase` | Start PocketBase with this project's migration |
