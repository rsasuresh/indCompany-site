# Northlane: software agency website

Next.js (App Router) + React + Tailwind CSS v4 + Lucide icons + Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20.9 or newer.

## Where to change things

| What | File |
| --- | --- |
| Company name, email, phone, address, social links, site URL | `src/config/site.ts` |
| Navigation links | `src/config/site.ts` (`navLinks`) |
| Services (titles, descriptions, icons) | `src/content/services.ts` |
| Client names, "Why choose us", process steps, testimonials, stats | `src/content/home.ts` |
| Portfolio projects and categories | `src/content/projects.ts` |
| Job openings, perks, company values | `src/content/careers.ts` |
| Colors and fonts | `src/app/globals.css` (`@theme` block) |
| Logo | `src/components/ui/Logo.tsx` and `src/app/icon.svg` |

## Before you launch

Everything below is placeholder content and must be replaced:

- **Brand and contact details** in `src/config/site.ts`, including `url` (used for SEO, sitemap and social previews).
- **Client names** in the "Trusted by" strip. Drop real logo SVGs into `public/clients/` and render them in `src/components/sections/TrustedBy.tsx`.
- **Testimonials, stats and projects.** These are invented examples. Use only real, approved quotes and figures.
- **Project screenshots.** Cards draw an illustration by default. Add `image: "/projects/name.jpg"` to a project to show a real screenshot (served through `next/image`).
- **About image.** `AboutVisual.tsx` is an abstract panel. A comment in the file shows how to swap in a photo.
- **Contact form delivery.** The form validates and posts to `src/app/api/contact/route.ts`, which currently only logs the enquiry. Connect your email provider or CRM at the `TODO` in that file.
- **Map.** The contact page shows a map placeholder. Replace it with an embed of your office location.

## Structure

```
src/
  app/                  pages (/, about, services, portfolio, careers, contact), API route, sitemap, robots
  components/
    layout/             Navbar, Footer
    sections/           page sections (Hero, Services, Portfolio, Process, ...)
    contact/            ContactForm
    ui/                 Button, Container, Reveal, SectionHeading, Logo, ...
  config/site.ts        brand and contact settings
  content/              all editable copy and data
  lib/contact.ts        form validation shared by browser and server
```

To add a page, create `src/app/<name>/page.tsx`, use `PageHeader` for the top, and add it to `navLinks`.
