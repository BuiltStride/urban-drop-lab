# CLAUDE.md

Read `AGENTS.md` first. This repo syncs with HighLevel AI Studio: never force-push or rewrite pushed history, and keep the connected branch (`main`) working.

## What this is

The Global Intentions drop site: an immersive single-drop storefront. Built on TanStack Start (React 19, file routes), Vite, Tailwind 4, GSAP, Motion and Lenis. Package manager: **bun** (`bun.lock`).

```
bun install
bun run dev          # vite dev
bun run build        # production build (client + SSR)
bun run typecheck    # tsc --noEmit
bun run lint
bun run test:e2e     # Playwright, 5 viewports (starts dev server on :5199)
```

First Playwright run: `bunx playwright install chromium`.

## Where things live

- `src/drops/`: **all drop content** (products, colourways, copy, states). Components read it; never hard-code product data in components. See `docs/DROP-SYSTEM.md`.
- `src/components/drop/`: hero, wall word, countdown, availability panel / `ProductDetail`, and `sections/` (drop, collection, campaign, lookbook, craft, next-drop).
- `src/motion/`: GSAP registration (`gsap.ts`, import GSAP from here), tokens, hooks, primitives, smooth scroll. See `docs/MOTION.md`.
- `src/commerce/`: commerce adapter contract. Only the honest `previewAdapter` exists. See `docs/INTEGRATIONS.md`.
- `src/lib/leads.ts`: HighLevel lead capture server function. **Must stay outside `src/server/`**: TanStack's import protection blocks client imports from that folder.
- `src/lib/bag.tsx`: bag state, persisted per drop in localStorage.
- `public/drops/<drop>/`: looks (transparent cut-outs), campaign plates, detail crops. See the README there for provenance.
- `PRODUCT.md`, `.impeccable/`: design context for the Impeccable skill.

## Rules

- **Product truth.** No invented stock counts, scarcity, customer activity, specs or reviews. Prices stay labelled "Preview price" while `drop.placeholders.prices` is true. Checkout and signup must never fake success.
- **Secrets.** Server-only env (`HIGHLEVEL_LEAD_WEBHOOK_URL`, any commerce keys) is read inside `createServerFn` handlers and never prefixed `VITE_`. Don't print or commit `.env` values.
- **Motion.** Use `useGSAP` with a scope for cleanup, animate only transforms, opacity and clip-path, and give every animation a reduced-motion path. Overlays use Radix Dialog plus Motion with `forceMount` inside `AnimatePresence`. Overlays opened from code must call `panelFocus` / `bagFocus` (`src/lib/focus-return.ts`) so focus returns on close.
- **Hero DOM.** `WallWord` owns its DOM imperatively after the first render; don't add React children inside it.
- **Images.** Always pass `width` and `height` from the drop config; lazy-load below the fold.
- **Design.** Frosted glass interface (owner's direction, 2026-12-14): pills for anything pressable, floating rounded sheets, sentence-case Archivo; Big Shoulders Display for display and wall type; one accent per look. Use the `glass`, `glass-bar`, `glass-sheet` and `glass-inset` utilities, and never nest one blur inside another. No kicker/eyebrow labels over headings, no gradients as decoration. See `DESIGN.md`.
- Before finishing: `bun run typecheck && bun run build && bun run test:e2e`.
