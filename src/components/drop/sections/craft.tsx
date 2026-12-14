import { useRef, useState } from "react";
import { resolveLook } from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { gsap, ScrollTrigger, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion } from "@/motion/hooks";
import { cn } from "@/lib/utils";

/**
 * SECTION 5 — CRAFT. Macro crops of the garments. Desktop: the notes stay
 * pinned on the left and follow whichever detail is in view; each crop opens
 * from a sliver and pushes in as it crosses the viewport. Mobile: each crop
 * sits with its own note.
 */
export function Craft() {
  const { drop } = useDrop();
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const items = drop.craft
    .map((c) => {
      const look = resolveLook(drop, c.look);
      const shot = look?.colorway.media.details[c.detail];
      return look && shot ? { ...c, shot, colorway: look.colorway } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  useGSAP(
    () => {
      const shots = gsap.utils.toArray<HTMLElement>("[data-shot]");
      shots.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
        if (prefersReducedMotion()) return;
        const img = el.querySelector("img");
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 95%", end: "bottom 20%", scrub: 0.6 },
          })
          .fromTo(
            el,
            { clipPath: "inset(12% 30% 12% 30%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.out" },
          )
          .fromTo(img, { scale: 1.35 }, { scale: 1.05, duration: 1, ease: "none" }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="craft"
      aria-labelledby="craft-title"
      className="relative bg-ground px-5 py-24 text-ink md:px-10 md:py-36"
    >
      <h2 id="craft-title" className="font-wall text-[clamp(3.5rem,11vw,10rem)]">
        Craft
      </h2>

      <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-6">
        {/* Pinned notes (desktop). */}
        <div className="hidden md:col-span-4 md:block">
          <ol className="sticky top-[22svh] flex flex-col">
            {items.map((item, i) => (
              <li
                key={item.title}
                className={cn(
                  "border-t border-ink/15 py-6 transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-45",
                )}
              >
                <h3
                  className={cn(
                    "font-head text-4xl transition-colors duration-500",
                    i === active && "text-trim",
                  )}
                >
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-ink/80">
                  {item.body}
                </p>
                <p className="label-xs mt-3 text-ink/60">{item.colorway.name}</p>
              </li>
            ))}
          </ol>
        </div>

        <ul className="flex flex-col gap-16 md:col-span-7 md:col-start-6 md:gap-[18svh]">
          {items.map((item) => (
            <li key={item.title}>
              <figure>
                <div
                  data-shot
                  className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#0a0a0a] md:aspect-[5/6]"
                >
                  <img
                    src={item.shot.src}
                    alt={item.shot.alt}
                    width={item.shot.width}
                    height={item.shot.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full scale-105 object-cover"
                  />
                </div>
                <figcaption className="mt-5 md:hidden">
                  <h3 className="font-head text-3xl">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink/80">{item.body}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
