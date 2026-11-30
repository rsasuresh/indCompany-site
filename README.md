# Northlane: software agency website

Next.js (App Router) + React + Tailwind CSS v4 + Lucide icons + Motion, with Lenis smooth scrolling.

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
| Job openings (each gets its own page and application form), perks, company values | `src/content/careers.ts` |
| Colors and fonts | `src/app/globals.css` (`@theme` block) |
| Logo | `src/components/ui/Logo.tsx` and `src/app/icon.svg` |

## How the animated parts work

| Effect | File |
| --- | --- |
| Hero artwork with cards that drift on scroll | `src/components/sections/Hero.tsx`, `HeroVisual.tsx` |
| Sideways-scrolling services reel | `src/components/sections/ServicesRail.tsx` |
| Service pop-up window | `src/components/ui/Modal.tsx` (text comes from `src/content/services.ts`) |
| Stacking service cards (Services page) | `src/components/sections/ServiceStack.tsx` |
| Bento grid with animated tiles | `src/components/sections/WhyBento.tsx` |
| Process line that draws on scroll | `src/components/sections/Process.tsx` |
| Smooth scrolling | `src/components/ui/Providers.tsx` |
| Page-change fade | `src/app/template.tsx` |
| Heading fades, word reveals, count-up | `src/components/ui/` |

All entrances share one easing curve and tempo, defined as `ease` in `src/components/ui/Reveal.tsx` and `--ease-out-soft` in `globals.css`.

The site is white with dark navy text and blue/violet accents. Every section uses the same vertical spacing, set once as `--spacing-section` in `src/app/globals.css`.

Current CSS features in use: `color-mix()` for derived tints, a registered `@property` for the animated gradient border, scroll-driven animation (`animation-timeline`) for the reading progress bar, container query units for the hero and project artwork, `:has()` for form label highlighting, and native nesting. The progress bar simply does not appear in browsers that lack scroll-driven animation.

All motion is switched off for visitors whose device is set to reduce motion.

## Before you launch

Everything below is placeholder content and must be replaced:

- **Brand and contact details** in `src/config/site.ts`, including `url` (used for SEO, sitemap and social previews).
- **Client names** in the "Trusted by" strip. Drop real logo SVGs into `public/clients/` and render them in `src/components/sections/TrustedBy.tsx`.
- **Job openings and the hiring steps** on the Careers page are examples. Edit them to match your real roles and process (including the "paid task" step).
- **Testimonials, stats and projects.** These are invented examples. Use only real, approved quotes and figures.
- **Project screenshots.** Cards draw an abstract cover by default. Add `image: "/projects/name.jpg"` to a project to show a real screenshot (served through `next/image`).
- **About image.** `OrbitVisual.tsx` is an animated emblem. A comment in the file shows how to swap in a photo.
- **Tool names and the "+8" team chip** in `WhyBento.tsx` are examples; list the tools you really use.
- **Contact form email.** Add your mail settings as described under "Contact form" below. Until you do, the live site shows visitors an error rather than pretending to send.
- **Map.** The contact page shows a map placeholder. Replace it with an embed of your office location.

## Contact form

The form emails each enquiry to your inbox over SMTP, so it works with Gmail / Google Workspace, Zoho, Microsoft 365 or any mailbox your host provides.

**Set-up**

1. Copy `.env.example` to `.env.local`.
2. Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `CONTACT_TO`. For Gmail, create an App password (Google Account → Security → 2-Step Verification → App passwords) and use that as `SMTP_PASS`.
3. Restart `npm run dev` and send a test message.
4. When you deploy, add the same variables in your host's environment settings. `.env.local` is never committed.

**What happens when someone presses "Send message"**

1. The browser checks every field (`src/lib/contact.ts`) and shows any problems next to the field.
2. It posts the data to `/api/contact` (`src/app/api/contact/route.ts`).
3. The server discards bot submissions (a hidden field only bots fill in), allows at most 5 messages per 10 minutes from one address, and re-checks every field.
4. It emails the enquiry to `CONTACT_TO` (`src/lib/mailer.ts`). The email's reply-to is the visitor, so pressing Reply answers them.
5. It emails the visitor a short confirmation (turn off with `CONTACT_AUTOREPLY=false`).
6. The page shows "Message sent", or a clear error if sending failed.

Without mail settings: in development the enquiry is printed in the terminal and the form shows success, so you can try the form; on a live site the form shows an error.

## Job applications

Each role in `src/content/careers.ts` gets its own page at `/careers/<slug>` with the role details and an application form. There is also an open "General application" page. To add a role, add an entry to `openings` with a unique `slug`; to close one, delete its entry.

Applications use the same email settings as the contact form. When someone applies:

1. The browser checks the fields and the CV (PDF or Word, up to 4 MB) using `src/lib/application.ts`.
2. The form and file are posted to `/api/careers` (`src/app/api/careers/route.ts`).
3. The server drops bot submissions, limits repeats (5 per 10 minutes per address) and re-checks everything, including the file.
4. It emails the application to `CAREERS_TO` (or `CONTACT_TO` if that is not set) with the CV attached and the applicant as reply-to.
5. It emails the applicant a confirmation, then the page shows "Application sent".

Applications and CVs are not stored on the server; they exist only in your inbox. The 4 MB limit keeps uploads within the request limits of common hosts such as Vercel.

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
  lib/application.ts    job application rules shared by browser and server
  lib/mailer.ts         sends enquiry, application and confirmation emails
  lib/rate-limit.ts     limits repeated submissions
```

To add a page, create `src/app/<name>/page.tsx`, use `PageHeader` for the top, and add it to `navLinks`.
