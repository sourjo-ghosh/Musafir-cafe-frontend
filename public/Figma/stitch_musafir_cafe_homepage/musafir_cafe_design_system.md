---
name: "Musafir Cafe Design System"
description: "Warm, editorial cafe design system blending espresso brown, burnt terracotta, muted olive, and soft sand with refined serif headlines and personal handwritten notes."
---

## Overview

Musafir Cafe is a modern, welcoming specialty cafe and online ordering destination built for travelers and people on the move. The visual language feels calm, quietly confident, and human—like stumbling upon a sunlit corner cafe in a new city.

The aesthetic pairs editorial minimalism with tactile warmth: generous breathing room, soft rounded cards on warm cream and sand surfaces, natural candid photography, and subtle traveler details (a small compass mark, luggage-tag labels, faint dotted route lines, and handwritten guest notes) that reveal themselves slowly without ever feeling like a costume.

## Colors

The palette draws from sunlit terracotta, deep espresso, muted olive, and warm cream paper. Warm cream (`surface`) anchors the canvas, deep espresso (`on-surface`) provides crisp editorial contrast, burnt terracotta (`primary`) leads key actions, and muted olive (`tertiary`) plus soft sand (`surface-container-high`) ground secondary details.

```yaml
colors:
  light:
    primary: "#994525"
    on-primary: "#FFFFFF"
    primary-container: "#B85D3B"
    on-primary-container: "#100200"
    secondary: "#745948"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDD8C3"
    on-secondary-container: "#785D4C"
    tertiary: "#5B604D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#747965"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F5"
    on-background: "#24190F"
    surface: "#FFF8F5"
    surface-dim: "#EBD6C5"
    surface-bright: "#FFF8F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1E7"
    surface-container: "#FFEADA"
    surface-container-high: "#FAE4D3"
    surface-container-highest: "#F4DFCD"
    on-surface: "#24190F"
    surface-variant: "#F8DDD4"
    on-surface-variant: "#55433C"
    outline: "#88726B"
    outline-variant: "#DBC1B9"
    inverse-surface: "#3A2E23"
    inverse-on-surface: "#FFEEE0"
    inverse-primary: "#FFB59B"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB59B"
    on-primary: "#5C1A00"
    primary-container: "#B85D3B"
    on-primary-container: "#100200"
    secondary: "#E3C0AB"
    on-secondary: "#412C1D"
    secondary-container: "#5A4132"
    on-secondary-container: "#D0AE9A"
    tertiary: "#C4C9B1"
    on-tertiary: "#2E3222"
    tertiary-container: "#747965"
    on-tertiary-container: "#FFFFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1B1108"
    on-background: "#F4DFCD"
    surface: "#1B1108"
    surface-dim: "#1B1108"
    surface-bright: "#44372B"
    surface-container-lowest: "#160C04"
    surface-container-low: "#24190F"
    surface-container: "#281D13"
    surface-container-high: "#34281C"
    surface-container-highest: "#3F3227"
    on-surface: "#F4DFCD"
    surface-variant: "#55433C"
    on-surface-variant: "#DBC1B9"
    outline: "#A38C84"
    outline-variant: "#55433C"
    inverse-surface: "#F4DFCD"
    inverse-on-surface: "#3A2E23"
    inverse-primary: "#994626"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Three Google Font families carry the voice: **Lora** (a refined editorial serif) for headlines and story quotes, **Epilogue** (a clean modern sans) for body copy, navigation, and UI controls, and **Caveat** (a warm handwritten script) used sparingly for personal notes, guest wall cards, and the footer sign-off.

```yaml
typography:
  display-lg:
    fontFamily: "Lora"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Lora"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Lora"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 52px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lora"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Lora"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Lora"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Epilogue"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Epilogue"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Epilogue"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Epilogue"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-sm:
    fontFamily: "Epilogue"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.25px
  label-lg:
    fontFamily: "Epilogue"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Epilogue"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Epilogue"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  script-lg:
    fontFamily: "Caveat"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  script-md:
    fontFamily: "Caveat"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop layout uses a spacious **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px` centered with generous side margins) on a strict 8px spacing scale. Sections breathe with ample vertical rhythm (`64px`–`96px` between major sections), avoiding cramped grids.

On smaller viewports, multi-column product and story grids collapse cleanly to single-column or 2-column stacks, and display/headline tokens step down to their `-mobile` variants.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and subtle warm hairline borders (`outline-variant`) rather than heavy drop shadows. Cards sit on `surface-container-lowest` or `surface-container-low` against the `surface` cream ground, with extra-soft, warm-tinted ambient shadows reserved only for floating interactive elements or hovered product cards.

## Shapes

Corners are soft and approachable, echoing ceramic mugs and rounded luggage tags. Cards use `lg` (`16px`), buttons and tags use `full` (`9999px`) or `md` (`12px`), and ticket-stub accents use `sm` (`6px`) or `md` (`12px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and tactile. Hover states on coffee cards and buttons respond smoothly within `180ms`, while subtle image zooms and drawer/card transitions decelerate gently. Nothing loops or distracts.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

The voice is warm, unhurried, and human—like a welcoming host rather than an advertisement. Copy uses sensory, personal language ("bright and floral, like the first morning in a new city") instead of technical tasting specs or generic superlatives ("best coffee in town"). Headings use sentence case, prices use tabular numerals, and handwritten notes stay brief and authentic.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
