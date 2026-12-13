# Very Rare Films — veryrare.ca

Marketing site for Very Rare Films, built with Next.js (App Router), React 19, Tailwind CSS v4, and Lenis smooth scrolling. Deployed on Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

| Script          | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Development server               |
| `npm run build` | Production build                 |
| `npm start`     | Serve the production build       |
| `npm run lint`  | ESLint                           |

## Environment variables

| Name                 | Required | Description                                                         |
| -------------------- | -------- | ------------------------------------------------------------------- |
| `RESEND_API_KEY`     | yes      | Resend API key (a send-only key is enough).                         |
| `CONTACT_FROM_EMAIL` | yes      | Sender, e.g. `Very Rare Films <website@veryrare.ca>`. Its domain must be verified in Resend. |
| `CONTACT_TO_EMAIL`   | no       | Inbox for contact form submissions. Defaults to `contact@veryrare.ca`. |

On Vercel, add these under **Project → Settings → Environment Variables**.

## Project structure

```
src/
  app/                      Routes only: compose sections and set metadata
    page.tsx                Home
    works/ about/ contact/  Inner pages
    api/contact/route.ts    POST endpoint for the contact form
    icon.png, sitemap.ts, robots.ts
  config/site.ts            Brand name, email, socials, nav links
  content/                  Editable site content (works, testimonials, about)
  types/content.ts          Content types
  assets/images/            Images imported statically (optimised by next/image)
  components/
    layout/                 Header, footer, studio clock, page backdrop
    providers/              Lenis smooth-scroll provider
    ui/                     Generic primitives: Container, Typography, Reveal
    video/                  Site-wide YouTube lightbox (context + modal)
    works/                  Featured panel, grid card, shared media layer
    home/                   Hero, pinned testimonials scroller
    about/ contact/         Page-specific pieces
  hooks/                    useInView, useHoverVideo, useVancouverClock
  lib/contact/              Contact validation (shared) and Resend sender (server-only)
public/videos/              Hover previews and the hero showreel
```

### Common edits

- **Add a project:** drop a 1920×1080 poster in `src/assets/images/works/` and a short muted loop in `public/videos/`, then add an entry to `src/content/works.ts`. Set `featured: true` to also show it full-width on the home page.
- **Change contact details or socials:** `src/config/site.ts`.
- **Edit testimonials:** `src/content/testimonials.ts`. Card placement and scroll timing live in the `SLOTS` array in `components/home/TestimonialsScroller.tsx`.
- **Design tokens** (colours, fonts, container width, easing) are in the `@theme` block of `src/app/globals.css`.
