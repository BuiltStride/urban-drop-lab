# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Shoppers who follow Global Intentions and arrive for a specific release ("drop"), mostly on phones, often from social links. Their job: see what is in the drop, inspect each piece closely (front, back, details, colourways), pick a size and buy before it is gone, or sign up to hear about the next one.

## Product Purpose

A reusable drop storefront for the streetwear label Global Intentions. Each collection is configured once (name, number, launch time, products, colourways, sizes, media, status) and the site presents it as a fashion campaign with integrated commerce. Success: a visitor understands the drop within seconds of landing and can get from first viewport to a sized item in the bag without friction.

## Positioning

Not a catalogue template: one drop at a time, presented like a campaign. The drop lifecycle (Upcoming, Live, Sold out, Archived) is a first-class state of the whole site, so the same build serves preview, launch, sell-out and archive honestly.

## Operating Context

- Repository is synced with HighLevel AI Studio (TanStack Start, React 19, Tailwind 4, Vite 8, bun). Commits pushed to `main` sync back to AI Studio; feature work happens on branches.
- Supabase ("Cloud") is enabled but has no tables yet.
- No commerce or payment backend is connected yet. Checkout must not be simulated.

## Capabilities and Constraints

- Drop 01 runs in **Live (preview)** state: browsable, bag works, checkout clearly not connected. (Confirmed by the owner, 2026-12-11.)
- **Every product is $125** (USD, confirmed by the owner, 2026-12-14). Prices live in one config file; for a future drop with unconfirmed prices, set `placeholders.prices` to true and every price is labelled "Preview price".
- Inventory is unknown. Never show stock counts, scarcity, sell-out or customer-activity messages that are not backed by real data.
- Countdowns only ever use a configured real launch time.
- Product specifications (fabric, weights, construction) are not known and must not be invented.

## Brand Commitments

- Name: **Global Intentions**. Wordmark: "GLOBAL" set in a condensed grotesk with "INTENTIONS" small and widely tracked beneath (as printed on the garments).
- Garment language: windbreaker shells with flame-shaped side panels, contrast zips and drawcords, campaign colourways (charcoal/orange, forest/orange, royal/white, red/white, black/white).
- Campaign copy is **minimal placeholder copy**, marked for replacement. No invented history, origin or claims. (Confirmed.)

## Evidence on Hand

- Six owner-supplied product mockups (front and back renders on transparent backgrounds, replaced 2026-12-14): charcoal/orange tracksuit, forest/orange tracksuit, charcoal/orange jacket + skirt, royal/white, red/white and black/white jacket + shorts. Processed into `public/drops/drop-01/` (cut-outs, detail crops, plates). They are renders, not photographs, and are lower resolution than final assets should be.
- No real photography, video, inventory, reviews, press or customer data exist yet. Do not fabricate any of them.

## Product Principles

1. The garment leads; every interface element exists to help someone inspect it or buy it.
2. Honest commerce: real states only. Placeholders are labelled; unconnected systems say so.
3. One config drives a drop; swapping a collection never means editing components.
4. Mobile is the primary shopping device, not a shrunken desktop.

## Accessibility & Inclusion

Keyboard-complete shopping path, visible focus, reduced-motion alternatives that keep every piece of content, and no hover-only information.
