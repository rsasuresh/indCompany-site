# Northlane: software agency website

Next.js (App Router) + React + Tailwind CSS v4 + Lucide icons + Motion, with a three.js particle scene in the hero and Lenis smooth scrolling.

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

## How the animated parts work

| Effect | File |
| --- | --- |
| 3D particle scene (cloud → sphere → layers) | `src/components/sections/HeroScene.tsx` |
| Pinned hero, captions tied to scroll | `src/components/sections/Hero.tsx` (edit `beats` for the caption text) |
| Sideways-scrolling services reel | `src/components/sections/ServicesRail.tsx` |
| Stacking service cards (Services page) | `src/components/sections/ServiceStack.tsx` |
| Bento grid with animated tiles | `src/components/sections/WhyBento.tsx` |
| Process line that draws on scroll | `src/components/sections/Process.tsx` |
| Smooth scrolling | `src/components/ui/Providers.tsx` |
| Page-change curtain | `src/app/template.tsx` |
| Heading and word reveals, tilt, magnetic buttons, count-up | `src/components/ui/` |

The site is white with dark navy text and blue/violet accents. Every section uses the same vertical spacing, set once as `--spacing-section` in `src/app/globals.css`.

Current CSS features in use: `color-mix()` for derived tints, a registered `@property` for the animated gradient border, scroll-driven animation (`animation-timeline`) for the reading progress bar, container queries for the project mock-ups, `:has()` for form label highlighting, and native nesting. The progress bar simply does not appear in browsers that lack scroll-driven animation.

All motion is switched off for visitors whose device is set to reduce motion. If WebGL is unavailable, the hero falls back to its gradient background.

## Before you launch

Everything below is placeholder content and must be replaced:

- **Brand and contact details** in `src/config/site.ts`, including `url` (used for SEO, sitemap and social previews).
- **Client names** in the "Trusted by" strip. Drop real logo SVGs into `public/clients/` and render them in `src/components/sections/TrustedBy.tsx`.
- **Testimonials, stats and projects.** These are invented examples. Use only real, approved quotes and figures.
- **Project screenshots.** Cards draw an illustration by default. Add `image: "/projects/name.jpg"` to a project to show a real screenshot (served through `next/image`).
- **About image.** `OrbitVisual.tsx` is an animated emblem. A comment in the file shows how to swap in a photo.
- **Tool names and the "+8" team chip** in `WhyBento.tsx` are examples; list the tools you really use.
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
