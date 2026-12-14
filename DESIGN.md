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
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.2
  label-xs:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  base: "14px"
  field: "20px"
  tile: "24px"
  sheet: "32px"
  pill: "99px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  section-mobile: "96px"
  section-desktop: "144px"
components:
  button-trim:
    backgroundColor: "{colors.trim-ember}"
    textColor: "{colors.on-trim-ember}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "52px"
  button-line:
    backgroundColor: "rgb(242 240 234 / 0.11)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "52px"
  glass-pill:
    backgroundColor: "rgb(242 240 234 / 0.11)"
    textColor: "{colors.ink}"
    typography: "{typography.label-xs}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  size-chip:
    backgroundColor: "rgb(242 240 234 / 0.08)"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.pill}"
    height: "48px"
  size-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  ticker:
    backgroundColor: "rgb(242 240 234 / 0.11)"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    padding: "12px 0"
---

# Design System: Global Intentions — Drop Storefront

## Overview

**Creative North Star: "The Colourway Owns the Screen"**

A drop is a campaign, not a catalogue. Each look repaints the whole page: the field takes the garment's base colour, a wall-scale word names the colourway behind the garment, and the look's trim colour becomes the only accent. Everything you touch is frosted glass: pills, capsules and floating sheets that take their colour from whatever is behind them. The garment leads; interface exists to inspect or buy it.

Density is low and scale is extreme: one 900-weight word fills most of the viewport, while every other piece of text is small, calm, sentence-case Archivo. Depth comes from the garment cut-outs standing on their floor shadow and from glass floating above them. Motion reads as film cuts (see Components → Look switch).

**Key Characteristics:**
- Graphite ground, one look-driven field, one trim accent per look.
- Wall type (Big Shoulders Display 900, uppercase) behind the product.
- Archivo for everything else, in sentence case.
- Frosted glass controls and sheets; full pills for anything you press, 24–32px corners for tiles and sheets.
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

- **Field:** full-bleed hero, and the tint of the menu, availability and bag sheets. A darkened version of the garment's base colour.
- **Trim:** wall word, primary CTA tint, ticker dots, active look tick, the dot beside "Live", the light behind the hero console, focus ring, selection, caret, link hover, the next-drop section background.
- **On-trim:** text on any trim fill. A deep shade of the field hue, not pure black.

### Neutral
- **Graphite Ground:** page background for every scroll section, and the tint of the header bar and phone action bar.
- **Bone Ink:** all text and lines. Hierarchy comes from ink opacity (100 / 85 / 70 / 55%), not new greys.
- **Warm Stone (ink-muted):** muted foreground token (8.2:1 on ground).
- **Hairlines:** ink at 14% (`--border`), 15–20% for panel rules, 18% for form field outlines. Glass edges are white light, not ink lines.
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
- **Button** (Archivo 600–650, 1rem, sentence case): primary and secondary actions.
- **Label-sm** (Archivo 600, 0.9375rem, sentence case): counters, prices, colourway names, ticker, size chips.
- **Label-xs** (Archivo 500, 0.8125rem, sentence case): nav, captions, legends, tile state ("03 · Front").

### Named Rules
**The Two Voices Rule.** Big Shoulders is only ever uppercase and at headline size or larger; Archivo carries every label, button and line of body copy, never in tracked capitals (the printed wordmark is the one exception).

**The Tabular Rule.** Counters, prices, quantities and countdowns use tabular figures so rolling digits never jitter.

## Layout

- **Grid:** 12-column editorial grid from `md` (768px) with 24px column gap; single column on mobile. Tiles are placed asymmetrically on the 12 columns with large vertical offsets (gap-y 64px mobile / 96px desktop).
- **Gutters:** 20px mobile, 40px from `md` (`px-5` / `md:px-10`) on header, hero console, sections and footer.
- **Section rhythm:** 96px vertical padding on mobile, 144px from `md`.
- **Hero:** `100svh` (min 600px), full-bleed field. Floating header bar: 56px tall inset 8px (64px inset 12px on desktop). Bottom console in a 3-column grid (look info · primary action · prev/next); on mobile the CTA spans full width on its own row. Ticker pinned to the very bottom. Safe-area insets respected on top and bottom.
- **Breakpoints:** `sm` 640px (drop name appears in header), `md` 768px (grid, gutters, horizontal wall word), `lg` 1024px (side rail label).
- **Mobile first:** phones are the primary shopping device; the lookbook becomes native scroll-snap, the panel gallery a horizontal snap strip at 52svh.

## Elevation & Depth

Two layers: the stage (field, word, garment) and the glass floating over it.

**The glass materials** (`src/styles.css`):

| Utility | Fill | Blur | Use |
|---|---|---|---|
| `glass` | ink 11% | 22px, saturate 180% | hero and tile controls, header pills over the hero, ticker |
| `glass-bar` | ground 68% | 28px, saturate 180% | header once content scrolls under it; pinned phone action bar |
| `glass-sheet` | field 76% | 44px, saturate 170% | availability, bag, menu |
| `glass-inset` | ink 8% | none | controls and cards already sitting on glass or plain ground |

- **Rim:** one light from above. A bright 1px top edge, a faint full rim, a little bounce along the bottom (`--glass-rim`).
- **Lift:** `--glass-lift`, a soft offset shadow under floating glass.
- **Hero light:** a glow of the look's trim rising behind the console (`hero-light`). It is what the glass there picks up; without colour behind it, frost reads as flat grey.
- **Floor shadow** (`radial-gradient(50% 50% at 50% 50%, rgb(0 0 0 / 0.55), transparent 70%)`, blurred 6px): an ellipse under every cut-out, grounding renders lit on black against any field.
- **Grain** (6%) and **lift light** (7% white radial) on the hero field.

### Named Rules
**The Glass Floats Rule.** Blur is only for things that float over moving content. A control on a sheet uses `glass-inset`: a backdrop-filter inside another one has nothing to blur and only costs frames.

**The Readable Glass Rule.** Text on glass passes 4.5:1 over the brightest thing that can slide beneath it, including the bone next-drop section. That is why the bar is 68% ground and the primary action is 94% trim.

**The Still Behind Glass Rule.** Looping motion pauses while a sheet covers the page (`useOverlayOpen`). "Reduce transparency" gets solid surfaces in the same shapes.

## Shapes

Anything you press is a full pill or circle. Sheets are 32px, image tiles 24px, form fields and thumbnails 20px. Paired controls share one capsule (prev/next, quantity). Look ticks are rounded 4px bars; separators are 6px dots. Full-bleed campaign plates stay square because they meet the viewport edge.

## Components

### Buttons
- **Trim (primary, `btn-trim`):** trim-tinted glass, on-trim text, 1rem/650, 52px min height (56px in the panel and hero desktop), a soft sheen from the top. Hover brightens, press scales to 0.97. Disabled: ink 12% fill, ink 62% text. Used once per view: "See availability", "Add to bag".
- **Line (secondary, `btn-line`):** clear glass, ink text. Hover raises the fill to ink 24%.
- **Glass pill:** `glass` or `glass-inset` plus `glass-press`, 44px tall, label-xs. Menu, Bag, Close, "Shop this look", "Availability".
- **Capsule:** one glass pill holding round 44–52px segments. Prev/next, quantity.
- **Text link:** label-xs, underline offset 4px, hover to trim.
- **Focus:** 2px trim outline, 3px offset, following the control's own corners; on trim surfaces the outline switches to on-trim.

### Look ticks and counter
Row of 4px rounded bars: inactive 12px wide at ink 35% (hover 70%), active 28px in trim. Counter "01 / 06" in label-sm tabular, total at ink 70%. Values roll through a character mask on change.

### Size and colour pickers (availability panel)
- **Size chip:** 48px pill in a 5-column grid, `glass-inset`; selected fills ink with ground text; unavailable at 40% with strike-through and an sr-only "sold out" (shown only when real stock data says so).
- **Colour swatch:** 36px circle with the trim as a vertical third inside a 48px ring; checked thickens the ring to 2px ink.

### Availability panel
Frosted full-screen sheet that opens out of the button that asked for it; the page glows through. Media left, details in a floating 32px card right on desktop. On phones: gallery strip on top, Close floating over it in the corner, and the add-to-bag action in a floating glass bar. Product name as headline, price in headline face, then colour, size, quantity, actions and accordion rows (label-sm, plus icon rotating 45°).

### Bag
Floating 32px sheet inset from the right edge (inset on all sides on phones).

### Navigation
A floating pill bar. Over the hero the bar itself is clear and each control is its own glass pill; past 85% of the hero the whole bar frosts and the pills become insets. Wordmark left, "Drop 01 • Live" centre (trim dot when live, hidden under 640px), Menu and Bag right. Menu opens as a frosted full-screen sheet wiping down (0.75s, cinema).

### Form fields
20px corners, quiet fill, 1px outline that becomes 2px ink on focus (`glass-field`); on the next-drop section the same shape in on-trim.

### Ticker
Frosted strip along the hero's bottom edge, ink text with trim dots; GSAP marquee that waits for the intro, speeds up with scroll velocity and pauses under sheets.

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
- **Do** set titles in Big Shoulders uppercase and everything else in Archivo; sentence case, no tracking.
- **Do** pick a glass material from the table; put something with colour or movement behind it.
- **Do** keep anything pressable a full pill, with a 44px minimum target.
- **Do** label placeholder prices "Preview price" wherever a price appears while prices are placeholders.
- **Do** give every animation a reduced-motion path that keeps all content.
- **Do** keep copy minimal and marked as placeholder until the owner supplies it.

### Don't:
- **Don't** put kicker or eyebrow labels above headings.
- **Don't** show stock counts, scarcity, sell-out, customer activity, reviews or product specs (fabric, weight, construction) without real data; countdowns only from a configured launch time.
- **Don't** simulate checkout or signup success.
- **Don't** nest one blurred surface inside another, or frost something that has only flat ground behind it.
- **Don't** set labels or buttons in tracked capitals.
- **Don't** use gradients as decoration; gradients exist only as light (garment, hero console, the sheen on the primary action), floor shadow or image scrims for legibility.
- **Don't** introduce a second accent hue or hard-code a look's hex in a component.
- **Don't** build a rail-of-thumbnails or centred-product-on-grey storefront.
- **Don't** set Big Shoulders in lowercase or at body size, or use Archivo for wall type.
