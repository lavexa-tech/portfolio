# Architecture

## Overview

This is a static single-page portfolio. There is no backend. Content is stored in typed TypeScript modules and rendered by React section components.

```text
index.html
  -> src/main.tsx
    -> src/App.tsx
      -> Header, Hero, About, Expertise, AiStrategy, Projects, Experience, Achievements, Connect, Footer
      -> src/data/* for copy and lists
      -> public/Chetan_Patil_Resume_ReactJS_Developer_.pdf for resume download
```

## Stack

- Vite for local development and production bundling
- React 19 for UI
- TypeScript for typed content and components
- Tailwind CSS v4 for design tokens and responsive layout
- lucide-react for icons

## Folder layout

```text
docs/                     Project details, architecture, implementation log
public/                   Static assets including the resume PDF
src/components/layout/    Header, Footer, Container
src/components/ui/        Button, Card, Chip, SectionHeading
src/components/sections/  Page sections
src/data/                 Profile, skills, projects, experience, achievements
src/hooks/                Mobile nav, project filter, copy email
src/App.tsx               Page composition
src/index.css             Tailwind theme and global styles
```

## Design tokens

Fresh Mint Atelier tokens from the Stitch design system are mapped into Tailwind `@theme`:

- Primary: `#005C55`
- Secondary container: `#C5E6E1`
- Surfaces: `#FFFFFF`, `#F7FAF8`, `#F1F4F3`
- Outline: `#BDC9C6`
- Fonts: Space Grotesk (display/headings), Geist (body), Geist Mono (labels)
- Max content width: 1200px (`max-w-7xl`)
- Section spacing: tighter on mobile, 64–96px from `md` up
- Radii: 8px controls, 16px cards, pill chips

## Runtime behaviors

- Hash navigation for in-page sections
- Desktop nav visible from `lg`; hamburger drawer below `lg`
- Project filter state: `all | enterprise | platform`
- Resume links use `href="/Chetan_Patil_Resume_ReactJS_Developer_.pdf"` and the `download` attribute
- Copy email uses `navigator.clipboard` and resets the label after 2 seconds
- Social links open LinkedIn, GitHub, and LeetCode in a new tab

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`
- Skip link to main content
- Visible focus rings on interactive elements
- `aria-expanded` / `aria-controls` on the mobile menu
- `aria-pressed` on project filters
- `prefers-reduced-motion` disables non-essential transitions

## Responsive layout

The latest Stitch HTML is implemented as one responsive page:

- Mobile: stacked sections, 1-column cards, hamburger nav, 2-column hero secondary CTAs
- AI Workflow: phones below `md` show the short lifecycle pipeline only; from `md` up the section shows the full strategy heading, philosophy quote, six workflow cards, and the lifecycle pipeline
- Tablet: 2-column skill and achievement grids, 2-column AI workflow cards, 3-column AI lifecycle
- Desktop: 12-column about/experience/connect layouts, 2-column projects, 3-column AI workflow cards, 6-column AI lifecycle

## Build and deploy

```bash
npm run build
```

Output is written to `dist/` and can be hosted on any static host.
