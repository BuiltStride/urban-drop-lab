import { useRef } from "react";
import { useDrop } from "@/drops/drop-context";
import { gsap, useGSAP } from "@/motion/gsap";
import { prefersReducedMotion } from "@/motion/hooks";
import { MaskImage, RevealLines } from "@/motion/primitives";

/**
 * SECTION 1 — THE DROP. The drop's number set at wall scale; the two halves
 * slide toward each other as the section passes, while two plates open
 * through masks on either side of the headline.
 */
export function DropIntro() {
  const { drop, looks } = useDrop();
  const root = useRef<HTMLElement>(null);
  const a = looks[1]?.colorway.media.plate;
  const b = looks[2]?.colorway.media.plate;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 };
      gsap.fromTo(
        "[data-word=left]",
        { xPercent: -18 },
        { xPercent: 8, ease: "none", scrollTrigger: st },
      );
      gsap.fromTo(
        "[data-word=right]",
        { xPercent: 18 },
        { xPercent: -8, ease: "none", scrollTrigger: st },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="drop"
      aria-labelledby="drop-title"
      className="relative overflow-hidden bg-ground py-24 text-ink md:py-40"
    >
      <h2 id="drop-title" className="sr-only">
        {drop.name}
      </h2>
      <div
        aria-hidden
        className="flex items-end justify-between px-3 font-wall text-[clamp(7rem,30vw,34rem)] leading-[0.76] select-none md:px-6"
      >
        <span data-word="left">DROP</span>
        <span data-word="right" className="text-trim">
          {drop.number}
        </span>
      </div>

      <div className="mt-14 grid gap-10 px-5 md:mt-24 md:grid-cols-12 md:gap-6 md:px-10">
        {a ? (
          <MaskImage
            {...a}
            from="bottom"
            scrub
            sizes="(min-width: 768px) 33vw, 90vw"
            className="aspect-[3/4] rounded-3xl bg-black md:col-span-4 md:col-start-1"
            imgClassName="object-cover object-[50%_30%]"
          />
        ) : null}

        <div className="flex flex-col justify-center md:col-span-4 md:col-start-6 md:pt-24">
          <RevealLines as="p" className="font-head text-[clamp(2.6rem,5.4vw,5.2rem)]">
            {drop.headline}
          </RevealLines>
          <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-ink/80">{drop.lede}</p>
          <p className="label-xs mt-8 text-ink/65">
            {looks.length} looks · {drop.products.length} sets
          </p>
        </div>

        {b ? (
          <MaskImage
            {...b}
            from="top"
            scrub
            sizes="(min-width: 768px) 25vw, 90vw"
            className="aspect-[3/4] rounded-3xl bg-black md:col-span-3 md:col-start-10 md:mt-56"
            imgClassName="object-cover object-[50%_30%]"
          />
        ) : null}
      </div>
    </section>
  );
}
