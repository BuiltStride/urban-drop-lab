import { useRef } from "react";
import { useDrop } from "@/drops/drop-context";
import { gsap, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion } from "@/motion/hooks";
import { cn } from "@/lib/utils";

/**
 * SECTION 3 — THE CAMPAIGN. A pinned, scroll-driven sequence: the plates cut
 * from one look to the next while the campaign lines cross the frame in
 * alternating directions. With a campaign film in the config, the film plays
 * behind the lines instead of the plate sequence.
 */
export function Campaign() {
  const { drop, looks } = useDrop();
  const root = useRef<HTMLElement>(null);
  const plates = looks.map((l) => l.colorway.media.plate);
  const lines = drop.campaign.lines;

  useGSAP(
    () => {
      if (prefersReducedMotion() || !root.current) return;
      const frames = gsap.utils.toArray<HTMLElement>("[data-plate]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-line]");
      const mobile = window.matchMedia("(max-width: 767px)").matches;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (mobile ? 2.2 : 3)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      // Plate sequence: each holds, then the next cuts in through a vertical wipe.
      gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      const step = 1 / Math.max(1, frames.length - 1);
      frames.forEach((f, i) => {
        tl.fromTo(
          f.querySelector("img"),
          { scale: 1.12 },
          { scale: 1, duration: step * 1.4 },
          Math.max(0, (i - 0.2) * step),
        );
        if (i > 0)
          tl.to(
            f,
            { clipPath: "inset(0% 0% 0% 0%)", duration: step * 0.35, ease: "power2.inOut" },
            (i - 0.35) * step,
          );
      });

      // Lines cross the frame in alternating directions across the whole pin.
      rows.forEach((row, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        tl.fromTo(row, { xPercent: 45 * dir }, { xPercent: -45 * dir, duration: 1 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="campaign"
      aria-label="Campaign"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#0a0a0a] text-ink"
    >
      <div className="absolute inset-0">
        {drop.campaign.video ? (
          <video
            className="h-full w-full object-cover"
            src={drop.campaign.video.src}
            poster={drop.campaign.video.poster.src}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          plates.map((p, i) => (
            <figure
              key={p.src}
              data-plate
              className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]"
            >
              <img
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-auto max-w-none object-contain md:h-[112%]"
                style={{ zIndex: i }}
              />
            </figure>
          ))
        )}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_10_10/0.5),transparent_30%,transparent_70%,rgb(10_10_10/0.6))]"
      />

      <div className="relative z-10 flex h-full flex-col justify-center gap-[2vh] overflow-hidden">
        {lines.map((line, i) => (
          <p
            key={i}
            data-line
            className={cn(
              "font-wall text-[clamp(4rem,13vw,13rem)] whitespace-nowrap will-change-transform",
              i % 2 === 0 ? "self-start pl-[6vw] text-ink" : "self-end pr-[6vw] text-trim",
            )}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
