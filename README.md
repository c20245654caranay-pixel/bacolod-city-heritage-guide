# Bacolod — City of Smiles Culture Guide

A multi-page cultural heritage and visitor guide to Bacolod City and Negros Occidental, Philippines. Explore local landmarks, festival traditions and practical trip information through an editorial-inspired, responsive design.

## Pages

- `/` — destination introduction and featured highlights
- `/landmarks` — six heritage sites and local attractions
- `/festivals` — four annual celebrations and visitor etiquette
- `/visit` — practical visitor information and an accessible inquiry form

## Built with

- Astro 7 with file-based static routes
- Tailwind CSS 4 and project-specific design tokens
- GSAP with ScrollTrigger and a reduced-motion preference guard
- Persistent light/dark theme preference using `localStorage`

The inquiry form is a front-end demonstration. It does not send or store messages.

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Build and preview the static site:

```sh
npm run build
npm run preview
```

Vercel can deploy the repository as a static Astro site using `npm run build` and the generated `dist/` directory.

## Project structure

```text
src/
  components/  Reusable page and content components
  data/        Landmark and festival content
  layouts/     Shared site layout, header and footer
  pages/       Astro routes
  scripts/     GSAP animations and ScrollTrigger setup
  styles/      Tailwind import, theme tokens and responsive styles
```

Festival dates, opening hours and travel conditions can change. Visitors should confirm current details with the relevant local office or event organizer before traveling.
