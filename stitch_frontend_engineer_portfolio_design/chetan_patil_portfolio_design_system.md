---
name: "Fresh Mint Atelier"
description: "A crisp white-ground and deep emerald-teal design system built for a modern Frontend Engineer portfolio, pairing airy whitespace with technical precision."
---

## Overview

Fresh Mint Atelier is designed for **Chetan Patil's Frontend Engineer Portfolio**. It pairs pure white and cool alabaster-mint surfaces with deep emerald-teal (`#005C55`) and soft seafoam containers (`#C5E6E1`) to feel fresh, trustworthy, and engineered. The aesthetic blends **Minimalism** (generous breathing room, crisp typographic hierarchy, restraint) with **Corporate / Modern** clarity—making complex enterprise SaaS architecture, security, and accessibility metrics effortless to scan.

## Colors

The palette anchors on pure white (`#FFFFFF`) and whisper-light mint-tinted off-whites (`#F7FAF8`, `#F1F4F3`) so content feels open and energetic. Deep emerald-teal serves as the primary interactive and brand color, while a muted sage-slate secondary and warm terracotta tertiary provide balanced accents without visual noise.

- **Primary (`#005C55`)**: Used for primary CTAs, active states, key metrics, and focal interactive accents.
- **Primary Container (`#0F766E`) & Secondary Container (`#C5E6E1`)**: Used for fresh pill tags, highlighted metric cards, and soft surface callouts.
- **Surface Hierarchy (`#FFFFFF` → `#F7FAF8` → `#F1F4F3`)**: Pure white cards sit cleanly over subtle alabaster-mint grounds, separated by low-contrast outlines (`#BDC9C6`) rather than heavy drop shadows.

```yaml
colors:
  primary: "#005C55"
  on-primary: "#FFFFFF"
  primary-container: "#0F766E"
  on-primary-container: "#A3FAEF"
  secondary: "#466460"
  on-secondary: "#FFFFFF"
  secondary-container: "#C5E6E1"
  on-secondary-container: "#4A6864"
  tertiary: "#7F4025"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#9C573A"
  on-tertiary-container: "#FFE5DB"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FFFFFF"
  on-background: "#181C1C"
  surface: "#F7FAF8"
  surface-dim: "#D7DBD9"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F4F3"
  surface-container: "#EBEFED"
  surface-container-high: "#E5E9E7"
  surface-container-highest: "#E0E3E1"
  on-surface: "#181C1C"
  surface-variant: "#D9E5E2"
  on-surface-variant: "#3E4947"
  outline: "#6E7977"
  outline-variant: "#BDC9C6"
  inverse-surface: "#2D3130"
  inverse-on-surface: "#EEF1F0"
  inverse-primary: "#80D5CB"
```

## Typography

A technical-editorial three-font system: **Space Grotesk** brings geometric character to display and section headings; **Geist** delivers crisp legibility for long-form case studies and UI copy; and **Geist Mono** grounds project indices, tech stack labels, and engineering metrics with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl` / `1200px` centered) on desktop with generous vertical section rhythm (`64px`–`96px` between major sections) and fluid single-column stacking on mobile. A strict `4px`/`8px` spacing grid keeps internal card padding distinct from outer section gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering and Crisp Hairline Outlines** (`1px solid #BDC9C6` / `border-outline-variant`) rather than heavy drop shadows. Primary white cards (`surface-container-lowest`) rest on soft alabaster-mint bands (`surface`) or subtle `surface-container-low` blocks, with a whisper-soft ambient shadow reserved only for interactive hover states and sticky navigation.

## Shapes

Clean, approachable geometric corners: `8px` default for buttons and inputs, `16px` for project and experience cards, and `9999px` pill radii for technology badges and status indicators.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and understated. Interactive buttons and links respond within `150ms` using `ease-out` on color, border, and subtle `translateY` shifts, while modals or tab panels enter smoothly over `250ms`. Always respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Clear, confident, outcome-driven, and engineering-first. Avoid marketing buzzwords; let concrete numbers (`96% test coverage`, `80–90% faster risk assessment`, `30+ WCAG 2.1 AA components`) speak.
- **Capitalisation**: Sentence case for body copy and project descriptions; Title Case for section headings, project titles, and primary CTA labels (`Explore My Work`, `Let's Connect`).
- **Numbers & Metrics**: Always render percentages, counts, and date ranges with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
