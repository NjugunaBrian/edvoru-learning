# Edvoru — Kenyan learning platform marketing site

A production-quality marketing website for a Kenyan online-learning platform:
learners take courses, get certified, and grow their careers. Built with
**Next.js (App Router) + TypeScript + Tailwind CSS**, no external UI or
animation libraries and no external images — everything is CSS, SVG and canvas.

The brand name is a placeholder stored in **one constant** (`BRAND` in
`lib/site.ts`) — change it there and the whole site updates.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

Production: `npm run build` then `npm start`.

> **Important:** don't run `npm run build` while `npm run dev` is running —
> both share the same `.next` directory and the production build clobbers the
> dev server's webpack chunks, which makes the running dev server throw
> `Cannot find module './XXX.js'`. Stop the dev server first, or fix it after:
>
> ```bash
> # stop the dev server (Ctrl+C), then:
> rm -rf .next && npm run dev
> ```


## Where to edit things

| What | Where |
| --- | --- |
| Brand name (used in navbar, copy, footer) | `BRAND` in `lib/site.ts` |
| WhatsApp number + link | `WHATSAPP_NUMBER` in `lib/site.ts` (international format, no `+`) |
| Email / phone / location / social URLs | `lib/site.ts` |
| Nav links | `NAV_LINKS` in `lib/site.ts` |
| Course cards (titles, categories, KES prices) | `COURSES` in `lib/data.ts` |
| Testimonials | `TESTIMONIALS` in `lib/data.ts` |
| Metrics numbers | `STATS` in `lib/data.ts` |
| How-it-works steps | `STEPS` in `components/HowItWorks.tsx` |
| Hero copy / buttons / trust line | `components/Hero.tsx` |
| Hero gradient stops + grid lines | the two `style={{ background... }}` blocks in `components/Hero.tsx` |
| Pixel gradient (block size, glitch strength, blob colours, speed) | top constants + default props in `components/PixelGradientBackground.tsx` (all commented) |
| Section look (rounded "tab" container) | `components/SectionCard.tsx` + each section's `className` |
| Global fonts / focus styles / page background | `app/globals.css` and `app/layout.tsx` |

## Project structure

```
app/
  layout.tsx    Inter Tight via next/font/google, metadata, skip link
  page.tsx      Section order + PixelGradientBackground usage example
  globals.css   Tailwind layers, smooth scroll, focus-visible styles
components/
  Hero.tsx                     Blue gradient hero, floating pill navbar,
                               inline SVG avatar cluster
  HowItWorks.tsx               4 steps
  Courses.tsx                  Course cards over the pixel gradient
  Metrics.tsx                  Count-up stats (rgb(238,249,255) tab)
  Testimonials.tsx             3 learner quotes
  CallToAction.tsx             #FCCB06 dot-pattern tab, WhatsApp button
  Contact.tsx                  Black tab: contact details, socials, footer
  SectionCard.tsx              Shared rounded/bordered "tab" container
  PixelGradientBackground.tsx  Animated pixelated canvas gradient with
                               RGB-split filter, noise and scanlines
  icons.tsx                    Inline SVG icon set (no icon library)
lib/
  site.ts   Brand, WhatsApp, contact details, nav links
  data.ts   Courses, testimonials, stats
```

## Accessibility & responsiveness notes

- Semantic landmarks (`nav`, `main`, `section` + `aria-labelledby`), a
  skip-to-content link, one visible keyboard focus style that adapts to
  light/dark sections.
- All course/testimonial imagery is inline SVG — no photos, no alt-text gaps.
- The WhatsApp button opens in a new tab with `rel="noopener noreferrer"` and
  a descriptive accessible label; social icons likewise.
- `prefers-reduced-motion`: the pixel gradient draws a single still frame and
  the metric counters jump straight to their final values.
- Verified no horizontal overflow at a 375 px viewport; grids collapse to one
  column on mobile and the pill navbar swaps to a menu button with a dropdown.
