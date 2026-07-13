# Dhinaka R — Portfolio

A cinematic single-page portfolio for Dhinaka R, a fresher Full Stack
Developer, built with Next.js 14 (App Router), TypeScript, Tailwind CSS,
Framer Motion, and a 3D "layered stack" hero built with React Three Fiber.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build (static export)

```bash
npm install
npm run build
```

Static output is emitted to `out/` (`output: "export"` in `next.config.mjs`).

## Design concept

The visual identity is a "developer blueprint": a dark navy canvas with a
faint grid, monospace annotations (`// 01 — About`), and an indigo → teal →
amber accent trio. The signature element is the hero's 3D object — three
translucent, auto-rotating plates labeled Frontend / Backend / Database that
literally represent the "full stack," and respond gently to mouse movement.

## Structure

```
app/                 Root layout (fonts), global styles, single page
components/
  Navbar.tsx          Fixed nav with blur-on-scroll
  Hero.tsx             3D scene, cycling role title, bio, floating tech badges
  StackScene.tsx        React Three Fiber layered-stack 3D object
  About.tsx              Bio + animated stats + traits (exports SectionEyebrow)
  Skills.tsx               Categorized skill grid
  Journey.tsx                Fresher experience/responsibilities block
  Projects.tsx                 4-project grid with abstract accent thumbnails
  Services.tsx                   Services grid
  Contact.tsx                      Contact CTA
  Footer.tsx                        Socials + copyright
data/portfolio.ts    All copy: profile, nav, hero stats, skills, projects,
                      services — edit this file to update site content
```

## Personalizing content

- Update `data/portfolio.ts` for all text (name, bio, skills, projects,
  stats, contact links).
- Update the `mailto:` and social links in `components/Contact.tsx` and
  `components/Footer.tsx`.
- Swap the abstract project thumbnails in `components/Projects.tsx` for real
  screenshots by replacing `<ProjectThumb />` with an `<img>`/`next/image`
  pointing at files you add under `public/images/`.
- To add a profile photo, drop it in `public/images/` and reference it from
  `components/Hero.tsx`.

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load via
  `next/font/google` and require network access at build time.
- The 3D scene is loaded client-only (`dynamic(..., { ssr: false })`) so it
  never runs during the static export step.
