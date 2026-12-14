import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand";
import { Countdown } from "@/components/drop/countdown";
import { WallWord } from "@/components/drop/wall-word";
import { formatMoney, isProductSoldOut, pad2, type Look } from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { gsap, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/motion/hooks";
import { Magnetic, Marquee, RollText } from "@/motion/primitives";
import { INTRO, RETURN_SCALE, VISITED_KEY } from "@/motion/tokens";
import { cn } from "@/lib/utils";

type View = { index: number; prev: number | null; dir: 1 | -1; seq: number };

/** The page-load intro plays once per document; client-side returns get the short cut. */
let introPlayed = false;

export function Hero() {
  const { drop, looks, state, setActiveLook, openPanel } = useDrop();
  const count = looks.length;
  const [view, setView] = useState<View>({ index: 0, prev: null, dir: 1, seq: 0 });
  const look = looks[view.index] as Look;

  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const depth = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const switchTl = useRef<gsap.core.Timeline | null>(null);
  const [introDone, setIntroDone] = useState(false);

  /* ------------------------------ navigation ------------------------------ */

  const go = useCallback(
    (dir: 1 | -1) =>
      setView((v) => ({
        index: (v.index + dir + count) % count,
        prev: v.index,
        dir,
        seq: v.seq + 1,
      })),
    [count],
  );
  const goTo = useCallback(
    (i: number) =>
      setView((v) =>
        i === v.index ? v : { index: i, prev: v.index, dir: i > v.index ? 1 : -1, seq: v.seq + 1 },
      ),
    [],
  );

  useEffect(() => setActiveLook(view.index), [view.index, setActiveLook]);

  // Preload the neighbours so a switch never waits on the network.
  useEffect(() => {
    for (const d of [1, -1, 2]) {
      const l = looks[(view.index + d + count) % count];
      if (l) new Image().src = l.colorway.media.front.src;
    }
  }, [view.index, looks, count]);

  // Arrow keys while the hero is on screen and no dialog or field has focus.
  useEffect(() => {
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = (e?.intersectionRatio ?? 0) > 0.4), {
      threshold: [0, 0.4, 1],
    });
    if (root.current) io.observe(root.current);
    const onKey = (e: KeyboardEvent) => {
      if (!visible || e.altKey || e.metaKey || e.ctrlKey) return;
      if (document.querySelector("[role=dialog]")) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [go]);

  /* ------------------------------ swipe / drag ---------------------------- */

  useEffect(() => {
    const el = stage.current;
    const layer = depth.current;
    if (!el || !layer) return;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let tracking = false;
    let horizontal: boolean | null = null;
    const xTo = gsap.quickTo(layer, "x", { duration: 0.5, ease: "power3.out" });

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as HTMLElement).closest("button, a")) return;
      tracking = true;
      horizontal = null;
      startX = e.clientX;
      startY = e.clientY;
      startT = performance.now();
    };
    const move = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (horizontal === null && Math.hypot(dx, dy) > 8) horizontal = Math.abs(dx) > Math.abs(dy);
      if (horizontal) xTo(dx * 0.35);
    };
    const up = (e: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - startX;
      const v = Math.abs(dx) / Math.max(1, performance.now() - startT);
      xTo(0);
      if (horizontal && (Math.abs(dx) > 60 || v > 0.5)) go(dx < 0 ? 1 : -1);
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [go]);

  /* --------------------------- pointer parallax --------------------------- */

  useEffect(() => {
    const el = root.current;
    if (
      !el ||
      prefersReducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    )
      return;
    const garment = stage.current?.querySelector<HTMLElement>("[data-parallax=garment]");
    const word = wall.current;
    if (!garment || !word) return;
    const gx = gsap.quickTo(garment, "x", { duration: 1.1, ease: "power3.out" });
    const gy = gsap.quickTo(garment, "y", { duration: 1.1, ease: "power3.out" });
    const gr = gsap.quickTo(garment, "rotationY", { duration: 1.1, ease: "power3.out" });
    const wx = gsap.quickTo(word, "x", { duration: 1.4, ease: "power3.out" });
    const wy = gsap.quickTo(word, "y", { duration: 1.4, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gx(nx * 22);
      gy(ny * 12);
      gr(nx * 5);
      wx(nx * -34);
      wy(ny * -14);
    };
    const onLeave = () => {
      gx(0);
      gy(0);
      gr(0);
      wx(0);
      wy(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* ----------------------------- look switch ------------------------------ */

  useIsoLayoutEffect(() => {
    if (view.seq === 0 || !stage.current) return;
    const incoming = stage.current.querySelector<HTMLElement>(`[data-look="${view.index}"]`);
    const outgoing =
      view.prev === null
        ? null
        : stage.current.querySelector<HTMLElement>(`[data-look="${view.prev}"]`);
    if (!incoming) return;
    // Interrupt, don't complete: the outgoing look leaves from wherever it is now.
    switchTl.current?.kill();
    const d = view.dir;
    const seq = view.seq;
    const done = () => setView((v) => (v.seq === seq ? { ...v, prev: null } : v));

    if (prefersReducedMotion()) {
      gsap.set(incoming, { clearProps: "all" });
      if (outgoing) gsap.set(outgoing, { autoAlpha: 0 });
      gsap.fromTo(incoming, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, onComplete: done });
      return;
    }

    gsap.set(incoming, {
      clipPath: d === 1 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
      xPercent: 16 * d,
      scale: 1.06,
      rotation: 2.5 * d,
      autoAlpha: 1,
      filter: "blur(0px)",
    });

    const img = incoming.querySelector("img");
    const tl = gsap.timeline({ paused: true, onComplete: done });
    if (outgoing) {
      tl.to(
        outgoing,
        {
          xPercent: -26 * d,
          skewX: -7 * d,
          rotation: -3 * d,
          filter: "blur(10px)",
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.in",
        },
        0,
      );
    }
    tl.to(
      incoming,
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "cinema" },
      outgoing ? 0.16 : 0,
    ).to(
      incoming,
      { xPercent: 0, scale: 1, rotation: 0, duration: 1.15, ease: "settle" },
      outgoing ? 0.2 : 0,
    );
    switchTl.current = tl;
    // Start once the image is decoded so the reveal never uncovers a blank box.
    const play = () => {
      if (switchTl.current === tl) tl.play();
    };
    if (img && !img.complete) img.decode().then(play, play);
    else play();
  }, [view.seq]);

  /* -------------------------------- intro --------------------------------- */

  useGSAP(
    () => {
      const html = document.documentElement;
      const q = gsap.utils.selector(root);
      const pre = document.querySelector<HTMLElement>("[data-preloader]");
      const reduced = prefersReducedMotion();
      const finish = () => {
        html.classList.remove("js-intro");
        setIntroDone(true);
        try {
          localStorage.setItem(VISITED_KEY, "1");
        } catch {
          /* private mode */
        }
      };

      if (reduced) {
        if (pre)
          gsap.to(pre, {
            autoAlpha: 0,
            duration: 0.3,
            onComplete: () => void gsap.set(pre, { display: "none" }),
          });
        finish();
        return;
      }

      let returning = introPlayed;
      try {
        returning ||= localStorage.getItem(VISITED_KEY) === "1";
      } catch {
        /* ignore */
      }
      const k = returning ? RETURN_SCALE : 1;
      const at = (t: number) => t * k;
      introPlayed = true;

      const tl = gsap.timeline({ defaults: { ease: "settle" }, onComplete: finish });

      // Branded preloader: wordmark settles, then the curtain lifts (0.00s).
      if (pre && getComputedStyle(pre).display !== "none") {
        const mark = pre.querySelector("[data-preloader-mark]");
        if (!returning && mark) {
          tl.fromTo(
            mark,
            { yPercent: 40, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.55 },
          );
          tl.to(mark, { scale: 0.92, duration: 0.35, ease: "power2.in" }, ">-0.05");
        }
        tl.addLabel("t0");
        tl.to(
          pre,
          {
            yPercent: -100,
            duration: 0.9 * Math.max(k, 0.6),
            ease: "cinema",
            onComplete: () => void gsap.set(pre, { display: "none" }),
          },
          "t0",
        );
      } else {
        tl.addLabel("t0");
      }

      // Hide everything the intro owns at once, then release the CSS guard.
      gsap.set(q("[data-intro]"), { autoAlpha: 0 });
      html.classList.remove("js-intro");

      tl.fromTo(
        q("[data-intro=field]"),
        { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "cinema" },
        `t0+=${at(INTRO.field)}`,
      )
        .fromTo(
          q("[data-intro=wall] .wall-col"),
          { yPercent: 105 },
          { yPercent: 0, duration: 1.1, stagger: 0.045 * k },
          `t0+=${at(INTRO.wall)}`,
        )
        .set(q("[data-intro=wall]"), { autoAlpha: 1 }, `t0+=${at(INTRO.wall)}`)
        .fromTo(
          q("[data-intro=garment]"),
          {
            autoAlpha: 1,
            clipPath: "inset(100% 0% 0% 0%)",
            yPercent: 10,
            scale: 1.12,
            rotation: -4,
          },
          { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, scale: 1, rotation: 0, duration: 1.3 },
          `t0+=${at(INTRO.garment)}`,
        )
        .fromTo(
          [...q("[data-intro=chrome]"), document.querySelector("header[data-intro=chrome]")].filter(
            Boolean,
          ),
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          `t0+=${at(INTRO.chrome)}`,
        )
        .fromTo(
          q("[data-intro=info]"),
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 * k },
          `t0+=${at(INTRO.info)}`,
        )
        .fromTo(
          q("[data-intro=ticker]"),
          { autoAlpha: 1, yPercent: 100 },
          { yPercent: 0, duration: 0.7, ease: "cinema" },
          `t0+=${at(INTRO.ticker)}`,
        );
    },
    { scope: root },
  );

  /* -------------------------------- render -------------------------------- */

  const soldOut = state === "sold_out" || isProductSoldOut(look.product, look.colorway);
  const cta =
    state === "archived"
      ? "View piece"
      : state === "upcoming"
        ? "Preview the look"
        : soldOut
          ? "Sold out — view"
          : "See availability";

  const renderGarment = (i: number) => {
    const l = looks[i];
    if (!l) return null;
    const { front } = l.colorway.media;
    return (
      <div
        key={i}
        data-look={i}
        aria-hidden={i !== view.index}
        className="absolute inset-0 flex items-end justify-center will-change-transform"
      >
        <img
          src={front.src}
          alt={i === view.index ? front.alt : ""}
          width={front.width}
          height={front.height}
          fetchPriority={i === 0 ? "high" : "auto"}
          decoding="async"
          draggable={false}
          className="garment-img h-full w-auto max-w-none select-none object-contain"
        />
      </div>
    );
  };

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={`${drop.name} looks`}
      className="relative isolate h-[100svh] min-h-[600px] w-full overflow-hidden bg-ground text-ink"
    >
      {/* Field: the look's colour, entering through a directional mask. */}
      <div data-intro="field" className="grain absolute inset-0 bg-field" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgb(255_255_255/0.07),transparent_70%)]"
      />
      <div aria-hidden className="hero-light pointer-events-none absolute inset-0" />

      {/* Wall of type. Desktop: across the middle. Mobile: up the left edge. */}
      <div data-intro="wall" className="pointer-events-none absolute inset-0 select-none">
        <div className="hero-wall absolute text-trim">
          <div ref={wall}>
            <WallWord word={look.colorway.word} direction={view.dir} />
          </div>
        </div>
      </div>

      {/* Garment stage. */}
      <div
        ref={stage}
        className="absolute inset-x-0 top-[calc(4rem+var(--safe-top))] bottom-[calc(13.5rem+var(--safe-bottom))] touch-pan-y md:top-[6.5rem] md:bottom-[10.5rem]"
      >
        <div
          className="absolute inset-x-[-10%] bottom-[-1.5%] mx-auto h-[6%] w-[46%] floor-shadow md:w-[30%]"
          aria-hidden
        />
        <div ref={depth} className="absolute inset-0 [perspective:1200px]">
          <div
            data-intro="garment"
            data-parallax="garment"
            className="absolute inset-0 [transform-style:preserve-3d]"
          >
            {view.prev !== null && view.prev !== view.index ? renderGarment(view.prev) : null}
            {renderGarment(view.index)}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Look {view.index + 1} of {count}: {look.product.name}, {look.colorway.name}
        </p>
      </div>

      {/* Side rail labels (desktop). */}
      <div
        data-intro="chrome"
        className="pointer-events-none absolute top-1/2 left-6 hidden -translate-y-1/2 lg:block"
        aria-hidden
      >
        <span className="label-xs block origin-left -rotate-90 translate-y-24 whitespace-nowrap text-ink/70">
          {drop.brand.name} — {drop.name}
        </span>
      </div>

      {/* Bottom console. */}
      <div className="absolute inset-x-0 bottom-[calc(2.75rem+var(--safe-bottom))] z-10 px-5 pb-4 md:bottom-11 md:px-10 md:pb-7">
        <div className="grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-4 md:grid-cols-[1fr_auto_1fr]">
          {/* Look info */}
          <div className="min-w-0 md:col-start-1 md:row-start-1" data-intro="info">
            <div className="flex items-center gap-4">
              <span className="label-sm tabular text-ink">
                <RollText value={pad2(view.index + 1)} direction={view.dir} />
                <span className="text-ink/70"> / {pad2(count)}</span>
              </span>
              <div className="flex items-center gap-1" role="group" aria-label="Choose a look">
                {looks.map((l, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Look ${i + 1}: ${l.product.name}, ${l.colorway.name}`}
                    aria-current={i === view.index ? "true" : undefined}
                    className="group -my-3 cursor-pointer py-3"
                  >
                    <span
                      className={cn(
                        "block h-1 rounded-full transition-all duration-500",
                        i === view.index ? "w-7 bg-trim" : "w-3 bg-ink/35 group-hover:bg-ink/70",
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
            <h1 className="mt-3 font-head text-[clamp(2rem,4.2vw,3.6rem)] text-ink">
              <RollText value={look.product.name} direction={view.dir} stagger={0.012} />
            </h1>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="label-sm text-ink/80">
                <RollText value={look.colorway.name} direction={view.dir} />
              </span>
              <span className="label-sm tabular text-ink">
                <RollText value={formatMoney(look.product.price)} direction={view.dir} />
              </span>
              {drop.placeholders.prices ? (
                <span className="label-xs text-ink/75">Preview price</span>
              ) : null}
            </p>
          </div>

          {/* Primary action */}
          <div
            data-intro="info"
            className="col-span-2 row-start-2 flex flex-col items-stretch gap-3 md:col-span-1 md:col-start-2 md:row-start-1 md:items-center"
          >
            {state === "upcoming" ? (
              <Countdown launchAt={drop.launchAt} className="md:text-center" />
            ) : null}
            <Magnetic>
              <button
                type="button"
                className="btn-trim w-full md:min-h-14 md:w-auto md:px-10"
                onClick={(e) =>
                  openPanel({
                    product: look.product,
                    colorway: look.colorway,
                    origin: e.currentTarget.getBoundingClientRect(),
                  })
                }
              >
                {cta}
                <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
              </button>
            </Magnetic>
          </div>

          {/* Prev / next */}
          <div
            data-intro="info"
            className="glass col-start-2 row-start-1 flex items-center justify-self-end rounded-full p-1 md:col-start-3"
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous look"
              className="glass-press flex size-11 items-center justify-center rounded-full text-ink md:size-13"
            >
              <ArrowLeft aria-hidden className="size-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next look"
              className="glass-press flex size-11 items-center justify-center rounded-full text-ink md:size-13"
            >
              <ArrowRight aria-hidden className="size-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {/* Campaign ticker. */}
      <div
        data-intro="ticker"
        className="glass absolute inset-x-0 bottom-0 z-10 pb-[var(--safe-bottom)] text-ink/85 [box-shadow:inset_0_1px_0_rgb(255_255_255/0.28)]"
      >
        <Marquee speed={46} paused={!introDone} className="py-3">
          {drop.ticker.concat(drop.ticker).map((t, i) => (
            <span key={i} className="label-sm flex items-center gap-6 pr-6 whitespace-nowrap">
              {t}
              <span aria-hidden className="inline-block size-1.5 rounded-full bg-trim" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/**
 * Branded preloader. Server-rendered so the first paint is the brand, not a
 * half-built page; the hero intro lifts it. `preloader-failsafe` lifts it on
 * its own if scripts never run.
 */
export function Preloader() {
  return (
    <div
      data-preloader
      aria-hidden
      className="preloader-failsafe fixed inset-0 z-[95] flex items-center justify-center bg-ground text-ink"
    >
      <div data-preloader-mark>
        <Wordmark size="lg" />
      </div>
    </div>
  );
}
