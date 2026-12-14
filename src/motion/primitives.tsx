import {
  cloneElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/motion/gsap";
import { DUR, EASE } from "@/motion/tokens";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/motion/hooks";
import { useOverlayOpen } from "@/motion/smooth-scroll";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* RollText: a value that rolls through a mask when it changes.                */
/* Used for the hero counter, look name and price.                             */
/* -------------------------------------------------------------------------- */

export function RollText({
  value,
  direction = 1,
  className,
  stagger = 0,
  delay = 0,
}: {
  value: string;
  /** 1 rolls upward (next), -1 downward (previous). */
  direction?: 1 | -1;
  className?: string;
  /** Per-character stagger; 0 rolls the whole string as one. */
  stagger?: number;
  delay?: number;
}) {
  const [items, setItems] = useState<{ key: number; text: string }[]>([{ key: 0, text: value }]);
  const keyRef = useRef(0);
  const root = useRef<HTMLSpanElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const shown = items[items.length - 1]?.text;

  useIsoLayoutEffect(() => {
    if (value === shown) return;
    keyRef.current += 1;
    setItems((cur) => [...cur.slice(-1), { key: keyRef.current, text: value }]);
  }, [value]);

  useIsoLayoutEffect(() => {
    if (items.length < 2 || !root.current) return;
    const [outEl, inEl] = Array.from(root.current.children) as HTMLElement[];
    if (!outEl || !inEl) return;
    tl.current?.progress(1).kill();
    if (prefersReducedMotion()) {
      setItems((cur) => cur.slice(-1));
      return;
    }
    const outChars = stagger ? outEl.querySelectorAll("[data-ch]") : [outEl];
    const inChars = stagger ? inEl.querySelectorAll("[data-ch]") : [inEl];
    const d = direction;
    tl.current = gsap
      .timeline({ delay, onComplete: () => setItems((cur) => cur.slice(-1)) })
      .to(outChars, { yPercent: -110 * d, duration: DUR.state + 0.1, ease: EASE.exit, stagger })
      .fromTo(
        inChars,
        { yPercent: 110 * d },
        { yPercent: 0, duration: DUR.panel + 0.1, ease: EASE.enter, stagger },
        0.12,
      );
  }, [items]);

  useEffect(() => () => void tl.current?.kill(), []);

  const render = (text: string) =>
    stagger
      ? text.split("").map((ch, i) => (
          <span key={i} data-ch className="inline-block whitespace-pre">
            {ch}
          </span>
        ))
      : text;

  return (
    <span
      ref={root}
      className={cn("relative inline-grid overflow-hidden align-bottom", className)}
      aria-live="polite"
    >
      {items.map((item, i) => (
        <span
          key={item.key}
          className="col-start-1 row-start-1 inline-block whitespace-nowrap"
          aria-hidden={i < items.length - 1 ? true : undefined}
        >
          {render(item.text)}
        </span>
      ))}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* RevealLines: headline lines rise out of a mask when they enter the view.    */
/* Content is fully rendered server-side; JS only adds the reveal.             */
/* -------------------------------------------------------------------------- */

export function RevealLines({
  as: Tag = "div",
  children,
  className,
  start = "top 82%",
  stagger = 0.08,
  delay = 0,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  start?: string;
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "reveal-line",
      });
      gsap.from(split.lines, {
        yPercent: 130,
        duration: DUR.focal,
        ease: EASE.enter,
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
      return () => split.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* MaskImage: an image that opens through a clip and settles from a zoom.      */
/* `scrub` ties the opening to scroll position instead of a one-shot reveal.   */
/* -------------------------------------------------------------------------- */

export function MaskImage({
  src,
  alt,
  width,
  height,
  className,
  imgClassName,
  from = "bottom",
  scrub = false,
  sizes,
  priority = false,
  style,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  from?: "bottom" | "top" | "left" | "right" | "center";
  scrub?: boolean;
  sizes?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      const img = el?.querySelector("img");
      if (!el || !img || prefersReducedMotion()) return;
      const closed = {
        bottom: "inset(100% 0% 0% 0%)",
        top: "inset(0% 0% 100% 0%)",
        left: "inset(0% 100% 0% 0%)",
        right: "inset(0% 0% 0% 100%)",
        center: "inset(50% 50% 50% 50%)",
      }[from];
      const tl = gsap.timeline({
        scrollTrigger: scrub
          ? { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 }
          : { trigger: el, start: "top 88%", once: true },
      });
      tl.fromTo(
        el,
        { clipPath: closed },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: scrub ? 1 : 1.2,
          ease: scrub ? "none" : EASE.travel,
        },
      ).fromTo(
        img,
        { scale: 1.25 },
        { scale: 1, duration: scrub ? 1 : 1.6, ease: scrub ? "none" : EASE.enter },
        0,
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)} style={style}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={cn("h-full w-full object-cover will-change-transform", imgClassName)}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Marquee: an endless band. Scroll speed pushes it; reduced motion holds it.  */
/* -------------------------------------------------------------------------- */

export function Marquee({
  children,
  className,
  speed = 40,
  paused = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels per second. */
  speed?: number;
  paused?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = ref.current?.firstElementChild as HTMLElement | null;
      if (!track || prefersReducedMotion()) return;
      const half = track.scrollWidth / 2;
      tween.current = gsap.to(track, {
        x: -half,
        duration: half / speed,
        ease: "none",
        repeat: -1,
        delay,
      });
      // Scrolling nudges the band in the scroll direction, then it eases back.
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
          if (!tween.current) return;
          gsap.to(tween.current, { timeScale: 1 + Math.abs(v), duration: 0.2, overwrite: true });
          gsap.to(tween.current, { timeScale: 1, duration: 1.2, delay: 0.2, ease: "power2.out" });
        },
      });
      return () => st.kill();
    },
    { scope: ref, dependencies: [speed] },
  );

  // A sheet over the page blurs whatever moves beneath it on every frame, so hold still.
  const covered = useOverlayOpen();
  useEffect(() => {
    if (!tween.current) return;
    if (paused || covered) tween.current.pause();
    else tween.current.resume();
  }, [paused, covered]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Magnetic: the child leans toward a fine pointer, then springs home.         */
/* -------------------------------------------------------------------------- */

export function Magnetic({
  children,
  strength = 0.28,
}: {
  children: ReactElement<{ ref?: Ref<HTMLElement> }>;
  strength?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion())
      return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return cloneElement(children, { ref });
}

/* -------------------------------------------------------------------------- */
/* useScrollParallax: drift an element against the scroll.                     */
/* -------------------------------------------------------------------------- */

export function useScrollParallax<T extends HTMLElement>(amount = 12) {
  const ref = useRef<T>(null);
  useGSAP(() => {
    if (!ref.current || prefersReducedMotion()) return;
    gsap.fromTo(
      ref.current,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
  return ref;
}
