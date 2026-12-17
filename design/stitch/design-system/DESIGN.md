---
name: "Schwarzwaldpflege Offenburg — Modern Botanical"
description: "A warm, senior-friendly, contemporary botanical design system for Schwarzwaldpflege Offenburg, pairing editorial serif warmth with hyper-legible typography and fresh spring tones."
---

## Overview

**Modern Botanical — A New Spring** reimagines Schwarzwaldpflege Offenburg's traditional floral symbolism into a calm, bespoke, contemporary studio aesthetic. Designed for elderly care seekers and their families in the Offenburg region, the interface prioritizes effortless readability, generous breathing room, and immediate human warmth without ever feeling clinical or old-fashioned.

- **Brand Personality:** Warm, trustworthy, attentive, and rooted in over three decades of care experience (since 1991).
- **Design Style:** Editorial Minimalism softened by organic botanical accents, asymmetric compositions, and gentle spring-inspired surface tints.
- **Accessibility First:** Large, high-contrast Atkinson Hyperlegible body copy, generous touch targets, clear visual hierarchy, and prominent telephone contact options.

## Colors

The palette preserves the exact botanical spring colors specified for the brand—anchored by **Warm White** (`#F9FAF6`) as the primary canvas, **Dark Readable Text** (`#253A42`) for maximum legibility, and **Deep Leaf Green** (`#386A55`) for primary actions and trust anchors. **Soft Spring Green** (`#E1EDD9`), **Powder Blue** (`#DFEDF5`), and **Pale Blossom Pink** (`#F3E5EB`) act as gentle tonal washes for sections, service groupings, and subtle botanical accents.

- **Warm White (`#F9FAF6`):** Primary page background, creating a soft, glare-free reading surface.
- **Deep Leaf Green (`#386A55`):** Primary brand color for buttons, active states, telephone callouts, and the header brand container that preserves the white logo.
- **Soft Spring Green (`#E1EDD9`):** Secondary botanical tint for gentle section differentiation and care highlights.
- **Powder Blue (`#DFEDF5`):** Calm atmospheric tint for the Tagespflege-Erzählcafé and consultation accents.
- **Pale Blossom Pink (`#F3E5EB`):** Delicate floral accent for warmth, empathy, and subtle editorial highlights.
- **Dark Readable Text (`#253A42`):** Primary ink color across all light surfaces, exceeding WCAG AAA contrast on warm white.

```yaml
colors:
  warm-white: "#F9FAF6"
  soft-spring-green: "#E1EDD9"
  powder-blue: "#DFEDF5"
  pale-blossom-pink: "#F3E5EB"
  deep-leaf-green: "#386A55"
  dark-readable-text: "#253A42"
  deep-leaf-hover: "#1C4F3C"
  deep-leaf-dark: "#003827"
  muted-slate: "#4C626A"
  botanical-border: "#C0C9C2"
  botanical-hairline: "#DCE5DE"
  surface-pure: "#FFFFFF"
  surface-mist: "#F0F1ED"
  focus-ring: "#1C4F3C"
  link-default: "#386A55"
  link-hover: "#1C4F3C"
  success: "#2E6B4F"
  on-success: "#FFFFFF"
  success-bg: "#E1EDD9"
  warning: "#8A5A10"
  on-warning: "#FFFFFF"
  warning-bg: "#F8F0DC"
  error: "#A62B2B"
  on-error: "#FFFFFF"
  error-bg: "#FCEAEA"
  light:
    primary: "#386A55"
    on-primary: "#FFFFFF"
    secondary: "#E1EDD9"
    on-secondary: "#253A42"
    tertiary: "#DFEDF5"
    on-tertiary: "#253A42"
    surface: "#F9FAF6"
    on-surface: "#253A42"
    surface-variant: "#F0F1ED"
    on-surface-variant: "#4C626A"
    outline: "#C0C9C2"
  dark:
    primary: "#9DD2B8"
    on-primary: "#002115"
    secondary: "#3F4A3B"
    on-secondary: "#E8F4E0"
    tertiary: "#3C494F"
    on-tertiary: "#E5F3FB"
    surface: "#151D19"
    on-surface: "#F0F1ED"
    surface-variant: "#2A322E"
    on-surface-variant: "#C0C9C2"
    outline: "#58605B"
```

## Typography

A refined dual-font editorial pairing anchored by **Atkinson Hyperlegible**—specifically engineered by the Braille Institute for low-vision and senior readers—paired with **Crimson Pro** for expressive editorial display and section headings. Regular body text stays at `18px–20px` with comfortable line heights (`1.5–1.55`), navigation at `18px`, and zero thin weights or excessive uppercase lettering.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 66px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 19px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0.15px
  label-sm:
    fontFamily: "Atkinson Hyperlegible"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.4px
```

## Layout & Spacing

The desktop layout uses a generous **Fixed-Max-Width Grid** (`max-w-[1320px]`) centered on the canvas with `32px–48px` desktop page margins, `20px` mobile page margins, and a strict `4px`/`8px` spacing scale. Sections breathe with `80px–96px` vertical separation on desktop and `56px` on mobile, preserving editorial asymmetry over repetitive card grids. Image proportions follow `16:9` / `16:8.2` for hero photography and `4:3` for editorial content frames.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section-md: 80px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is achieved through **tonal surface shifts and delicate hairlines** rather than heavy drop shadows. Warm White (`#F9FAF6`), Soft Spring Green (`#E1EDD9`), Powder Blue (`#DFEDF5`), and Pale Blossom Pink (`#F3E5EB`) separate content zones organically. Interactive buttons and focused image frames may use a barely perceptible, warm-tinted ambient shadow or a crisp 1px `botanical-hairline` border (`#DCE5DE`). No gradients, no glassmorphism, and no heavy shadows.

## Shapes

Organic restraint guides the shape language:
- **Buttons & Contact Pills:** Pill-shaped (`9999px`) for approachable, tactile clarity.
- **Photography & Editorial Frames:** Softly rounded (`16px` or `24px`) or subtle botanical arch compositions without excessive nested boxes.
- **Service Rows & Dividers:** Clean flat surfaces separated by crisp 1px `botanical-hairline` rules rather than repetitive rounded card containers.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, gentle, and respectful of `prefers-reduced-motion`. Interactive controls respond smoothly in `150ms` with color and subtle transform feedback. Nothing bounces, pulses, or loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Warm, respectful, clear, and personal—never bureaucratic, clinical, or filled with marketing buzzwords. All visible copy is in natural, welcoming German.
- **Capitalisation:** Standard German noun capitalisation and sentence case for headings and buttons.
- **Terminology:** Consistent use of authentic Schwarzwaldpflege Offenburg terms: *Ambulante Pflege*, *Tagespflege-Erzählcafé*, *Langzeitbetreuung*, *Demenzbetreuung*, *Alltagsbegleitung*, *Hauswirtschaft*, *Beratung*, *Urlaubsbetreuung*.
- **Action Labels:** Clear, outcome-oriented German verbs and direct contact cues (e.g., *Jetzt anrufen*, *Mehr erfahren*, *Beratung vereinbaren*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** preserve the original white logo (`images/logo-schwarzwaldpflege-weiss.png`) on a `deep-leaf-green` (`#386A55`) background so it remains crisp and legible.
- **Do** keep body text at `18px` (`body-md`) or `20px` (`body-lg`) in `Atkinson Hyperlegible` with `dark-readable-text` (`#253A42`) for senior accessibility.
- **Don't** use repetitive 3-column card grids, heavy gradients, excessive rounded containers, or decorative numbered badges.
- **Don't** add unrequested sections, statistics dashboards, or extra pages—focus strictly on the requested page scope.

## Implementation & Developer Handoff

- **Breakpoints & Container:** Mobile baseline `390px` (`px-5`), tablet `md: 768px`, desktop `lg: 1024px` / `1440px` (`max-w-[1320px] mx-auto px-8`).
- **Image Aspect Ratios:** `4:3` for editorial content, service introductions, and hero compositions; `16:9` for regional landscapes, team banners, and location map previews.
- **Reusable Page Templates:**
  1. **Overview & Hub Template:** `Startseite`, `Leistungen`, `Karriere`
  2. **Service Detail Template:** `Ambulante Pflege`, `Pflegeberatung` (reusable for *Langzeitbetreuung*, *Alltagsbegleitung*, *Hauswirtschaft*)
  3. **Job Detail Template:** `Stellenangebot` (informal `"Du"` register)
  4. **Legal & Utility Template:** `Impressum`, `Datenschutz`, `404 – Seite nicht gefunden`, plus `CookieHinweis`
- **Accessibility Baseline (WCAG 2.2 AA):** `18–20px` Atkinson Hyperlegible body text, `48px–52px` minimum interactive targets, visible keyboard focus rings (`focus-visible:outline`), explicit `<label>` elements above every form field, and verified high-contrast ink pairings (`#253A42` / `#386A55` on pastel surfaces).

