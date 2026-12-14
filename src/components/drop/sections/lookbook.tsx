import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { resolveLook } from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { gsap, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion } from "@/motion/hooks";

/**
 * SECTION 4 — INTERACTIVE LOOKBOOK. Desktop: the section pins and vertical
 * scroll drives a horizontal strip of looks, each plate drifting inside its
 * frame. Touch / small screens: a native swipe strip with snap points.
 * Every frame can open its look's availability.
 */
export function Lookbook() {
  const { drop, openPanel } = useDrop();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const frames = drop.lookbook
    .map((f, i) => ({ ...f, resolved: resolveLook(drop, f.look, i) }))
    .filter((f) => f.resolved);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el || prefersReducedMotion()) return;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-frame-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="lookbook"
      aria-labelledby="lookbook-title"
      className="relative overflow-hidden bg-field py-20 text-ink md:flex md:h-[100svh] md:flex-col md:justify-center md:py-0"
    >
      <div className="flex items-end justify-between gap-6 px-5 md:px-10">
        <h2 id="lookbook-title" className="font-wall text-[clamp(3.5rem,9vw,8rem)]">
          Lookbook
        </h2>
        <p className="label-xs pb-2 text-ink/70">
          <span className="md:hidden">Swipe</span>
          <span className="hidden md:inline">Scroll</span> · {frames.length} looks
        </p>
      </div>

      <ul
        ref={track}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mt-8 md:snap-none md:gap-6 md:overflow-visible md:px-10 md:pb-0"
        aria-label="Lookbook"
      >
        {frames.map(({ resolved, caption }, i) => {
          if (!resolved) return null;
          const plate = resolved.colorway.media.plate;
          return (
            <li key={i} className="w-[82vw] shrink-0 snap-center md:w-auto">
              <figure className="flex flex-col">
                <div className="relative aspect-[2/3] overflow-hidden bg-[#0a0a0a] md:aspect-auto md:h-[64svh] md:w-[calc(64svh*0.68)]">
                  <img
                    data-frame-img
                    src={plate.src}
                    alt={plate.alt}
                    width={plate.width}
                    height={plate.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full scale-[1.18] object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-4">
                  <span className="font-head text-2xl">{caption}</span>
                  <button
                    type="button"
                    onClick={(e) =>
                      openPanel({
                        product: resolved.product,
                        colorway: resolved.colorway,
                        origin: e.currentTarget.getBoundingClientRect(),
                      })
                    }
                    className="label-xs flex shrink-0 cursor-pointer items-center gap-2 border border-ink/35 px-4 py-3 transition-colors hover:border-ink hover:bg-ink hover:text-ground"
                  >
                    Shop this look <ArrowRight aria-hidden className="size-3.5" />
                  </button>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
