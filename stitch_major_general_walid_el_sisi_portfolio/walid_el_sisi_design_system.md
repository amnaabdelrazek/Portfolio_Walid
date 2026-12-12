---
name: "Walid El-Sisi — Documentary & Editorial Design System"
description: "Authoritative, cinematic documentary, bilingual (AR/EN) dual-theme design system for Major General Walid El-Sisi and the Waqad Kan series."
---

## Overview

This design system embodies authority, dignity, and cinematic documentary storytelling for **Major General Walid El-Sisi (اللواء وليد السيسي)** — former anti-narcotics police officer, public awareness lecturer, and host of **"وقد كان" (Waqad Kan)**.

The aesthetic is **Editorial Documentary**: restrained, high-contrast, respectful, and calm. It avoids flashy commercial patterns, neon glows, or marketing-agency hype. Dark Mode is the default experience, evoking a warm, prestigious study atmosphere with deep smoked espresso (`#14100D`), dark walnut-slate surfaces (`#1D1713`), warm champagne-sand accents (`#DEC1AD`), and royal claret (`#6E353F`). Light Mode offers a soft warm travertine (`#FFF8F5`) alternative with crisp white cards (`#FFFFFF`), deep royal claret (`#6E353F`), and smoked bronze (`#715B4A`).

The system supports seamless **bilingual switching** between Arabic (`dir="rtl"`, `lang="ar"`, `Cairo`) and English (`dir="ltr"`, `lang="en"`, `Plus Jakarta Sans`).

## Colors

The palette completely avoids blues and greens, pairing warm mineral neutrals with royal claret-burgundy and champagne-sand. Muted burgundy (`#871F21`) is reserved strictly for video duration badges and featured documentary tags.

- **Primary (Royal Claret & Champagne-Sand):** Deep Royal Claret (`#6E353F`) in light mode and calm Champagne-Sand (`#DEC1AD`) in dark mode for primary actions, active indicators, and dignified accents.
- **Secondary (Smoked Bronze & Claret):** Warm Smoked Bronze (`#715B4A` in light mode) and Royal Claret (`#6E353F` in dark mode) for institutional authority and secondary badges.
- **Background & Surface:** Deep Smoked Espresso (`#14100D`) and Dark Walnut (`#1D1713`) in dark mode; Warm Travertine (`#FFF8F5`) and Crisp White (`#FFFFFF`) in light mode.
- **Crimson:** Muted Burgundy (`#871F21`) used sparingly for video duration and featured indicators.

```yaml
colors:
  crimson: "#871F21"
  on-crimson: "#FFEDEB"
  teal-ambient: "#2B221D"
  light:
    background: "#FFF8F5"
    on-background: "#3A312B"
    surface: "#FFFFFF"
    on-surface: "#3A312B"
    surface-variant: "#F4E5DD"
    on-surface-variant: "#685D56"
    outline: "#E2D4CC"
    primary: "#6E353F"
    on-primary: "#FFF7F7"
    primary-ink: "#6E353F"
    secondary: "#715B4A"
    on-secondary: "#FFF7F4"
  dark:
    background: "#14100D"
    on-background: "#F2E2D9"
    surface: "#1D1713"
    on-surface: "#F2E2D9"
    surface-variant: "#2B221D"
    on-surface-variant: "#B7A8A0"
    outline: "#3B2F28"
    primary: "#DEC1AD"
    on-primary: "#28180B"
    primary-ink: "#DEC1AD"
    secondary: "#6E353F"
    on-secondary: "#FFF7F7"
```

## Typography

A bilingual typographic system pairing **Cairo** (weights 400, 600, 700, 800) for Arabic (`dir="rtl"`) with **Plus Jakarta Sans** (weights 400, 500, 600, 700) for English (`dir="ltr"`). Both fonts share balanced geometric proportions and generous x-heights, ensuring seamless visual parity when toggling languages.

```yaml
typography:
  display-lg:
    fontFamily: "Cairo"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cairo"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cairo"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cairo"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cairo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cairo"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Cairo"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Cairo"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Cairo"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Cairo"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Cairo"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Cairo"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width Editorial Grid** (`max-w-7xl` / `1280px`) on desktop with generous section rhythm and a **Fluid Single-Column Grid** on mobile (`390px`). All spacing adheres to a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Tonal Layering and Crisp Hairline Borders** rather than heavy drop shadows. In Dark Mode, cards sit on Dark Slate (`#121923`) over Obsidian (`#0B0F14`) with `1px` borders (`#1E293B`) and subtle gold border highlights on hover. In Light Mode, Crisp White (`#FFFFFF`) cards rest on Alabaster (`#F8F9FA`) with Stone borders (`#E2E8F0`).

## Shapes

Restrained, architectural corner radii reinforce dignity and editorial clarity. Cards use `12px` (`md`), buttons and inputs use `8px` (`DEFAULT`), and status/category pills use `9999px` (`full`).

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

Motion is dignified, calm, and understated. Hover states transition border color and subtle card lift (`-translate-y-0.5`) smoothly. Theme and language switches transition colors cleanly without jarring layout shifts.

```yaml
motion:
  state-change:
    duration: 150ms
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

- **Tone of Voice:** Respectful, authoritative, documentary, and grounded. Zero hype, zero salesy urgency, and zero pop-up clutter.
- **Bilingual Parity:** Every UI label, milestone, video summary, seminar detail, and footer note is authored naturally in both Arabic (default RTL) and English (LTR) without literal machine-translated awkwardness.
- **Numbers:** Follower counts and view metrics use `tabular-nums` with clean abbreviations (`+3.3M`, `1.8M`) and clear platform attribution.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
