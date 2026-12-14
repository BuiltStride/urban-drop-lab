---
name: Global Intentions — Drop Storefront
description: One drop at a time, presented as a campaign; the colourway owns the screen.
colors:
  ground: "#0c0c0d"
  ink: "#f2f0ea"
  ink-muted: "#a7a49c"
  destructive: "#ff4d3d"
  field-charcoal: "#141416"
  field-forest: "#0b2317"
  field-royal: "#0a1650"
  field-signal: "#3d0809"
  field-black: "#2c2c2f"
  field-graphite: "#1d1714"
  trim-ember: "#ff5b1f"
  trim-ember-forest: "#ff6a22"
  trim-bone: "#f2f0ea"
  on-trim-ember: "#140803"
  on-trim-royal: "#0a1a5c"
  on-trim-signal: "#4a0809"
  on-trim-black: "#0b0b0b"
typography:
  wall:
    fontFamily: "Big Shoulders Display, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(6rem, min(20vw, 40svh), 32rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.015em"
  display:
    fontFamily: "Big Shoulders Display, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(3.5rem, 11vw, 10rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Big Shoulders Display, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.12em"
  label-xs:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  base: "2px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  section-mobile: "96px"
  section-desktop: "144px"
components:
  button-trim:
    backgroundColor: "{colors.trim-ember}"
    textColor: "{colors.on-trim-ember}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "52px"
  button-trim-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "48px"
  size-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    height: "48px"
  size-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  ticker:
    backgroundColor: "{colors.trim-ember}"
    textColor: "{colors.on-trim-ember}"
    typography: "{typography.label-sm}"
    padding: "12px 0"
---

# Design System: Global Intentions — Drop Storefront

## Overview

**Creative North Star: "The Colourway Owns the Screen"**

A drop is a campaign, not a catalogue. Each look repaints the whole page: the field takes the garment's base colour, a wall-scale word names the colourway behind the garment, and the look's trim colour becomes the only accent. Everything else is graphite ground, bone ink, hairlines and square corners. The garment leads; interface exists to inspect or buy it.

Density is low and scale is extreme: one 900-weight word fills most of the viewport, while every other piece of text is a small, widely tracked Archivo label. Depth comes from the garment cut-outs and a soft floor shadow, never from cards or chrome. Motion reads as film cuts (see Components → Look switch).

**Key Characteristics:**
- Graphite ground, one look-driven field, one trim accent per look.
- Wall type (Big Shoulders Display 900, uppercase) behind the product.
- Archivo for everything else; labels uppercase and tracked wide.
- Square corners, 1px hairlines, no cards, no decorative shadows.
- Transparent garment cut-outs, campaign plates and detail crops from the owner's renders.

## Colors

A near-black monochrome base that is re-tinted by the active look; colour arrives only through the field and the trim.

### Primary (per look, runtime)
The active look writes `--field`, `--trim`, `--on-trim` on `<html>` (registered with `@property`, so the whole page crossfades over 0.9s on the cinema ease). Components never hard-code a colourway; they use `bg-field`, `text-trim`, `bg-trim text-on-trim`.

| Look (wall word) | Field | Trim | On-trim |
|---|---|---|---|
| Charcoal / Ember (CHARCOAL) | field-charcoal | trim-ember | on-trim-ember |
| Forest / Ember (FOREST) | field-forest | trim-ember-forest | on-trim-ember |
| Royal / Bone (ROYAL) | field-royal | trim-bone | on-trim-royal |
| Red / Bone (SIGNAL) | field-signal | trim-bone | on-trim-signal |
| Black / Bone (BLACK) | field-black | trim-bone | on-trim-black |
| Graphite / Ember (GRAPHITE) | field-graphite | trim-ember | on-trim-ember |

- **Field:** full-bleed hero, menu overlay, availability panel. A darkened version of the garment's base colour.
- **Trim:** wall word, primary CTA fill, ticker, active look tick, "Live" state, focus ring, selection, caret, link hover, the next-drop section background.
- **On-trim:** text on any trim fill. A deep shade of the field hue, not pure black.

### Neutral
- **Graphite Ground:** page background for every scroll section, header when solid, bag drawer.
- **Bone Ink:** all text and lines. Hierarchy comes from ink opacity (100 / 85 / 70 / 55%), not new greys.
- **Warm Stone (ink-muted):** muted foreground token (8.2:1 on ground).
- **Hairlines:** ink at 14% (`--border`), 15–20% for panel rules, 30–40% for control outlines.
- **Destructive:** error-only red; not part of any look.

### Named Rules
**The One Accent Rule.** Each look has exactly one accent, its trim. No second hue appears in UI chrome.

**The Field Follows the Look Rule.** Colourway colour is data in the drop config, applied through the three runtime properties. A component that names a hex for a look is a bug.

## Typography

**Display Font:** Big Shoulders Display (self-hosted, 100–900 variable), fallback Archivo.
**Body / Label Font:** Archivo (self-hosted, 100–900 variable).

**Character:** a condensed, poster-scale grotesk shouting one word, against a plain, precise sans whispering everything else.

### Hierarchy
- **Wall** (900, hero `clamp(6rem, min(20vw, 40svh), 32rem)`, uppercase, -0.015em): the colourway word behind the garment. Desktop: centred across the middle. Under 768px: rotated -90° up the left edge so it keeps its scale. Also the oversized "DROP 01" and footer watermark (ink at 7%).
- **Display** (900, `clamp(3.5rem, 11vw, 10rem)`, line-height 0.8): section titles (The drop, Lookbook, Craft, Next drop).
- **Headline** (800, `font-head`, line-height 0.86, uppercase): product names; `clamp(2rem, 4.2vw, 3.6rem)` in the hero console, `clamp(2.6rem, 5vw, 4.8rem)` in the panel; fixed 2xl–5xl in tiles, bag and section subheads. Prices in the panel and bag are set in this face with tabular figures.
- **Body** (Archivo 400, 1rem / 1.625; 0.875rem for secondary): descriptions, capped at 60ch.
- **Label-sm** (Archivo 600, 0.8125rem, 0.12em, uppercase): counters, prices, colourway names, buttons, ticker, size chips.
- **Label-xs** (Archivo 600, 0.6875rem, 0.16em, uppercase): nav, captions, legends, "Preview price", tile state ("03 · Front").

### Named Rules
**The Two Voices Rule.** Big Shoulders is only ever uppercase and at headline size or larger; Archivo carries every label, button and line of body copy.

**The Tabular Rule.** Counters, prices, quantities and countdowns use tabular figures so rolling digits never jitter.

## Layout

- **Grid:** 12-column editorial grid from `md` (768px) with 24px column gap; single column on mobile. Tiles are placed asymmetrically on the 12 columns with large vertical offsets (gap-y 64px mobile / 96px desktop).
- **Gutters:** 20px mobile, 40px from `md` (`px-5` / `md:px-10`) on header, hero console, sections and footer.
- **Section rhythm:** 96px vertical padding on mobile, 144px from `md`.
- **Hero:** `100svh` (min 600px), full-bleed field. Header 64px (80px desktop). Bottom console in a 3-column grid (look info · primary action · prev/next); on mobile the CTA spans full width on its own row. Ticker pinned to the very bottom. Safe-area insets respected on top and bottom.
- **Breakpoints:** `sm` 640px (drop name appears in header), `md` 768px (grid, gutters, horizontal wall word), `lg` 1024px (side rail label).
- **Mobile first:** phones are the primary shopping device; the lookbook becomes native scroll-snap, the panel gallery a horizontal snap strip at 52svh.

## Elevation & Depth

Flat. No card surfaces, no box-shadows on UI. Depth comes from the garment itself:
- **Floor shadow** (`radial-gradient(50% 50% at 50% 50%, rgb(0 0 0 / 0.55), transparent 70%)`, blurred 6px): an ellipse under every cut-out, grounding renders lit on black against any field.
- **Grain:** 6% fractal-noise overlay on the hero field.
- **Lift light:** a faint white radial (7%) behind the garment in the hero, as studio lighting.
- **Header:** turns solid after 85% of the hero (ground at 92% + backdrop blur + hairline). This is the only blur in the system.

### Named Rules
**The Floor-Only Shadow Rule.** The only shadow is the floor shadow under a garment. Buttons, panels and tiles stay flat.

## Shapes

Square. `--radius` is 2px for third-party primitives, but every custom control, button, tile, chip, panel and focus outline renders at 0. Borders are 1px hairlines in ink opacity; the email field uses a 2px underline only. Small glyphs (ticker separators, look ticks) are squares or 3px bars, never dots.

## Components

### Buttons
- **Trim (primary):** trim fill, on-trim text, label-sm weight 700, 52px min height (56px in the panel and hero desktop), 28px side padding, trailing arrow. Hover: ink fill, ground text (0.25s). Disabled: ink 12% fill, ink 55% text. Used once per view: "See availability", "Add to bag".
- **Line (secondary):** 1px ink 40% outline, ink text. Hover fills ink with ground text. Disabled at 40% opacity.
- **Icon square:** 48px (56px desktop) square, 1px ink 35% outline; hover fills ink. Prev/next, quantity steppers (44px).
- **Text link:** label-xs, underline offset 4px, hover to trim.
- **Focus:** 2px trim outline, 3px offset, square; on trim surfaces the outline switches to on-trim.

### Look ticks and counter
Row of 3px bars: inactive 12px wide at ink 35% (hover 70%), active 28px in trim. Counter "01 / 06" in label-sm tabular, total at ink 55%. Values roll through a character mask on change.

### Size and colour pickers (availability panel)
- **Size chip:** 48px tall square cell in a 5-column grid, 1px ink 30% border, hover full ink border; selected fills ink with ground text; unavailable at ink 40% with strike-through and an sr-only "sold out" (shown only when real stock data says so).
- **Colour swatch:** 48px square outline holding a 32px swatch with the trim as a vertical third; checked raises the border to full ink.

### Availability panel
Full-screen field-coloured dialog: media left, details right behind a 1px ink 15% rule on desktop; gallery strip on mobile. Product name as headline, price in headline face, "Preview price — final price confirmed at launch" beneath, then colour, size, quantity, actions and accordion rows (label-sm, plus icon rotating 45°).

### Navigation
Header grid of three: wordmark left, "Drop 01 —— Live" centre (state in trim when live, hidden under 640px), Menu and Bag right as label-xs. Bag count sits in a small square outline. Transparent over the hero, solid after it. Menu opens as a field-coloured full-screen overlay wiping down (0.75s, cinema).

### Ticker
Trim band, on-trim label-sm text, 6px square separators, GSAP marquee that waits for the intro and speeds up with scroll velocity.

### Wall word (signature)
Split-flap word: each letter slot rolls to the next look's letter while slot widths tween. Imperative DOM owned by GSAP; never add React children.

### Look switch (signature motion)
Outgoing garment leaves along the travel direction with skew and blur (0.55s, power3.in); incoming garment wipes in by clip-path from the opposite side while settling from scale 1.06 (0.95s, cinema); wall word, counter and name roll; field/trim crossfade (0.9s). A new input kills the running timeline; the final look always wins.

### Motion grammar
| Token | Value | Use |
|---|---|---|
| settle (enter) | cubic-bezier(0.16, 1, 0.3, 1) | things arriving |
| power3.in (exit) | cubic-bezier(0.55, 0, 0.75, 0.2) | things leaving |
| cinema (travel) | cubic-bezier(0.77, 0, 0.18, 1) | changes of place or colour |
| Durations | tap 0.15 · state 0.3 · panel 0.55 · focal 0.9 · intro 1.1 s | |
| Intro cues | field 0.15 · wall 0.3 · garment 0.45 · chrome 0.65 · info 0.85 · ticker 1.1 s | returning visitors × 0.45 |

Animate only transform, opacity and clip-path. **Reduced motion** removes the intro, pins, scrubs, parallax, smooth scroll and the colour-property transition; look switches become a short crossfade and panels fade. No content is ever hidden behind motion; intro and preloader have CSS failsafes (4s / 3.5s).

### Imagery
- **Cut-outs:** transparent garment renders, front and back, always with the floor shadow; hero garment ~78svh tall in front of the wall word.
- **Plates:** front-and-back campaign plates on a field-tinted tile.
- **Detail crops:** chest wordmark, back print, flame panel, hardware; opened from a sliver in Craft.
- Source is the owner's six product mockups (renders, not photography) and is placeholder quality; label it as such in provenance and replace with final assets. Always pass width and height from the drop config.

## Do's and Don'ts

### Do:
- **Do** route every colourway colour through `--field` / `--trim` / `--on-trim` from the drop config.
- **Do** keep one trim-filled primary action per view and one accent per look.
- **Do** set titles in Big Shoulders uppercase and everything else in Archivo; labels 600, uppercase, tracked 0.12–0.16em.
- **Do** keep corners square and lines 1px in ink opacity.
- **Do** label placeholder prices "Preview price" wherever a price appears while prices are placeholders.
- **Do** give every animation a reduced-motion path that keeps all content.
- **Do** keep copy minimal and marked as placeholder until the owner supplies it.

### Don't:
- **Don't** put kicker or eyebrow labels above headings.
- **Don't** show stock counts, scarcity, sell-out, customer activity, reviews or product specs (fabric, weight, construction) without real data; countdowns only from a configured launch time.
- **Don't** simulate checkout or signup success.
- **Don't** use cards, drop shadows (other than the garment floor shadow), glassmorphism or rounded corners.
- **Don't** use gradients as decoration; gradients exist only as floor shadow, garment lighting or image scrims for legibility.
- **Don't** introduce a second accent hue or hard-code a look's hex in a component.
- **Don't** build a rail-of-thumbnails or centred-product-on-grey storefront.
- **Don't** set Big Shoulders in lowercase or at body size, or use Archivo for wall type.
