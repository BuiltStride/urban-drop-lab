import { Link } from "@tanstack/react-router";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { formatMoney, isProductSoldOut, pad2, type Look } from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { gsap, ScrollTrigger, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion } from "@/motion/hooks";
import { RevealLines } from "@/motion/primitives";
import { cn } from "@/lib/utils";

/** Editorial rhythm in pairs: wide/narrow, offset/offset, wide/narrow. Repeats for longer drops. */
const SPANS = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-5 md:col-start-2",
  "md:col-span-5 md:col-start-8 md:mt-32",
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
];

/**
 * SECTION 2 — THE COLLECTION. Each look stands on its own colourway field.
 * Pointer hover or keyboard focus turns it to the back; on touch the turn
 * button does the same, so nothing depends on hover.
 */
export function Collection({
  heading = "The collection",
  level = 2,
}: {
  heading?: string;
  level?: 1 | 2;
}) {
  const { looks, state } = useDrop();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
      gsap.set(tiles, { clipPath: "inset(18% 0% 0% 0%)", y: 60, opacity: 0 });
      ScrollTrigger.batch(tiles, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "settle",
            stagger: 0.12,
          }),
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="collection"
      aria-labelledby="collection-title"
      className="bg-ground px-5 py-24 text-ink md:px-10 md:py-36"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
        <RevealLines
          as={level === 1 ? "h1" : "h2"}
          className="font-wall text-[clamp(3.5rem,11vw,10rem)]"
        >
          <span id="collection-title">{heading}</span>
        </RevealLines>
        <p className="label-sm text-ink/70">
          {looks.length} looks{state !== "live" ? ` · ${state.replace("_", " ")}` : ""}
        </p>
      </div>
      <ul className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-24">
        {looks.map((look, i) => (
          <li key={`${look.product.id}-${look.colorway.id}`} className={SPANS[i % SPANS.length]}>
            <LookTile
              look={look}
              index={i}
              large={i % SPANS.length === 0 || i % SPANS.length === 4}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function LookTile({ look, index, large }: { look: Look; index: number; large: boolean }) {
  const { openPanel, state } = useDrop();
  const [back, setBack] = useState(false);
  const { product, colorway } = look;
  const soldOut = state === "sold_out" || isProductSoldOut(product, colorway);

  return (
    <article data-tile className="group">
      <div
        className={cn("relative overflow-hidden", large ? "aspect-[4/5]" : "aspect-[3/4]")}
        style={{ background: colorway.field }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setBack(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setBack(false)}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_40%,rgb(255_255_255/0.08),transparent_70%)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 font-wall text-[clamp(4rem,9vw,9rem)] whitespace-nowrap select-none"
          style={{ color: colorway.trim, opacity: 0.9 }}
        >
          {colorway.word}
        </span>
        {(["front", "back"] as const).map((side) => {
          const img = colorway.media[side];
          const shown = (side === "back") === back;
          return (
            <img
              key={side}
              src={img.src}
              alt={side === "front" ? img.alt : ""}
              aria-hidden={side === "back" ? true : undefined}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={cn(
                "absolute inset-x-0 top-[7%] bottom-[5%] m-auto h-[88%] w-auto object-contain drop-shadow-[0_24px_30px_rgb(0_0_0/0.45)] transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]",
                shown ? "scale-100 opacity-100" : "scale-[0.96] opacity-0",
              )}
            />
          );
        })}
        <button
          type="button"
          onClick={() => setBack((b) => !b)}
          aria-pressed={back}
          aria-label={
            back
              ? `Show front of ${product.name}, ${colorway.name}`
              : `Show back of ${product.name}, ${colorway.name}`
          }
          className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center bg-ground/40 text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-ground"
        >
          <RotateCcw
            aria-hidden
            className={cn("size-4 transition-transform duration-500", back && "-scale-x-100")}
          />
        </button>
        <span className="label-xs absolute top-5 left-5 text-ink/85">
          {pad2(index + 1)} · {back ? "Back" : "Front"}
        </span>
        {soldOut ? (
          <span className="label-xs absolute bottom-5 left-5 bg-ink px-2 py-1 text-ground">
            Sold out
          </span>
        ) : null}
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1">
        <h3 className="font-head text-[clamp(1.8rem,2.6vw,2.6rem)]">
          <Link
            to="/shop/$slug"
            params={{ slug: product.slug }}
            search={{ c: colorway.id }}
            className="hover:text-trim focus-visible:text-trim"
          >
            {product.name}
          </Link>
        </h3>
        <span className="tabular pt-1 text-lg font-semibold">{formatMoney(product.price)}</span>
        <p className="text-sm text-ink/75">
          {colorway.name} · {product.category}
        </p>
        <button
          type="button"
          onClick={(e) =>
            openPanel({ product, colorway, origin: e.currentTarget.getBoundingClientRect() })
          }
          className="label-xs row-span-1 flex cursor-pointer items-center gap-1 justify-self-end text-ink underline-offset-4 hover:text-trim hover:underline"
        >
          {soldOut ? "View" : "Availability"}
          <ArrowUpRight aria-hidden className="size-3.5" />
        </button>
      </div>
    </article>
  );
}
