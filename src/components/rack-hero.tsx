import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { products, formatPrice } from "@/lib/products";
import { Ticker } from "@/components/ticker";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const COUNT = products.length;

function Hanger({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" aria-hidden="true">
      <path
        d="M20 44V23c0-9 4-15 10-15 5 0 8 4 7 8"
        stroke="var(--wood)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20 23 8 33h24L20 23Z"
        stroke="var(--wood)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RackHero() {
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(128);
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      setVw(w);
      setStep(w < 640 ? 96 : Math.min(128, (w - 56) / COUNT));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const itemW = step * 0.8;
  const gap = step * 0.2;
  const total = COUNT * itemW + (COUNT - 1) * gap;
  const railW = Math.max(total + 88, Math.min(vw + 120, 2600));
  const offset = active === null ? 0 : -(active - (COUNT - 1) / 2) * step;

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setActive((a) => (a === null ? a : (a + 1) % COUNT));
      if (e.key === "ArrowLeft") setActive((a) => (a === null ? a : (a - 1 + COUNT) % COUNT));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  const current = active === null ? null : products[active];

  return (
    <section className="hero-glow grain relative h-[100svh] min-h-[620px] w-full overflow-hidden">
      <div className="spotlight pointer-events-none absolute inset-0" />

      {/* ---------------- rack ---------------- */}
      <motion.div
        className="absolute top-[23%] left-1/2 z-10 md:top-[24%]"
        animate={{
          x: offset,
          opacity: active === null ? 1 : 0.08,
          filter: active === null ? "blur(0px)" : "blur(4px)",
        }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 20,
          mass: 0.9,
          opacity: { duration: 0.45 },
          filter: { duration: 0.45 },
        }}
      >
        <div className="relative -translate-x-1/2">
          {/* rail */}
          <motion.div
            className="absolute top-0 left-1/2"
            style={{ width: railW, x: "-50%" }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
          >
            <div className="relative h-[9px] w-full rounded-full bg-linear-to-b from-steel-light via-steel-mid to-steel-dark shadow-[0_14px_28px_-10px_rgba(0,0,0,0.95)]">
              <div className="absolute inset-x-0 top-0 h-px rounded-full bg-foreground/40" />
              <div className="absolute -top-1 -left-1.5 h-[17px] w-3 rounded-full bg-linear-to-b from-steel-light to-steel-dark shadow-[0_6px_14px_-4px_rgba(0,0,0,0.9)]" />
              <div className="absolute -top-1 -right-1.5 h-[17px] w-3 rounded-full bg-linear-to-b from-steel-light to-steel-dark shadow-[0_6px_14px_-4px_rgba(0,0,0,0.9)]" />
            </div>
          </motion.div>

          {/* garments */}
          <div className="relative flex items-start" style={{ gap }}>
            {products.map((product, i) => {
              const isActive = active === i;
              return (
                <motion.button
                  key={product.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={product.name}
                  className="group relative shrink-0 cursor-pointer focus:outline-hidden"
                  style={{ width: itemW }}
                  initial={{ opacity: 0, y: -26 }}
                  animate={{
                    opacity: active === null || isActive ? 1 : 0.35,
                    y: 0,
                  }}
                  transition={{
                    opacity: { duration: 0.5 },
                    y: {
                      duration: 1.1,
                      ease: EASE,
                      delay: 0.45 + i * 0.07,
                    },
                  }}
                >
                  <motion.div
                    animate={{ rotate: [-0.85, 0.85, -0.85] }}
                    transition={{
                      duration: 7.5 + i * 0.62,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.28,
                    }}
                    style={{ transformOrigin: "50% -22px" }}
                  >
                    <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.045]">
                      <Hanger className="absolute -top-[26px] left-1/2 h-[44px] w-[40px] -translate-x-1/2" />
                      <img
                        src={product.image}
                        alt={product.name}
                        loading={i < 4 ? "eager" : "lazy"}
                        draggable={false}
                        className="garment mt-[9px] w-full select-none"
                      />
                      <span
                        className={cn(
                          "label-xs pointer-events-none absolute -bottom-9 left-1/2 w-max -translate-x-1/2 text-center text-foreground/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                          active !== null && "hidden",
                        )}
                      >
                        {product.name}
                      </span>
                    </div>
                  </motion.div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* ---------------- closed state CTA ---------------- */}
      <AnimatePresence>
        {active === null && (
          <motion.div
            className="absolute inset-x-0 bottom-[15%] z-20 flex flex-col items-center gap-5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.9 }}
          >
            <p className="label-xs text-muted-foreground">Drop 01 · {COUNT} pieces · no restocks</p>
            <button
              type="button"
              onClick={() => setActive(0)}
              className="label-xs cursor-pointer rounded-full border border-foreground/55 px-6 py-3 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              See availability
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- detail ---------------- */}
      <AnimatePresence>
        {current && active !== null && (
          <motion.div
            className="absolute inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-5 px-6 pb-28">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  draggable={false}
                  className="garment h-[44vh] w-auto max-w-[86vw] object-contain md:h-[48vh]"
                  initial={{ opacity: 0, scale: 0.88, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -12 }}
                  transition={{ type: "spring", stiffness: 110, damping: 18 }}
                />
              </AnimatePresence>

              <motion.div
                key={`info-${current.id}`}
                className="flex flex-col items-center gap-2.5 text-center"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
              >
                <div className="label-xs text-muted-foreground">
                  {String(active + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
                </div>
                <h2 className="font-serif text-3xl leading-none text-foreground md:text-[2.75rem]">
                  {current.name}
                </h2>
                <div className="label-xs text-foreground/60">
                  {formatPrice(current.price)} · {current.colorway}
                </div>
                <Link
                  to="/shop/$slug"
                  params={{ slug: current.slug }}
                  className="label-xs mt-3 rounded-full border border-foreground/55 px-6 py-3 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  {current.soldOut ? "Sold out — view piece" : "See availability"}
                </Link>
              </motion.div>
            </div>

            {/* arrows */}
            <button
              type="button"
              onClick={() => setActive((a) => (a === null ? a : (a - 1 + COUNT) % COUNT))}
              aria-label="Previous piece"
              className="absolute top-1/2 left-3 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-border p-3 text-foreground/70 transition-colors hover:border-foreground/60 hover:text-foreground md:left-8"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M15 5 8 12l7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setActive((a) => (a === null ? a : (a + 1) % COUNT))}
              aria-label="Next piece"
              className="absolute top-1/2 right-3 z-10 -translate-y-1/2 cursor-pointer rounded-full border border-border p-3 text-foreground/70 transition-colors hover:border-foreground/60 hover:text-foreground md:right-8"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="absolute inset-x-0 bottom-[9%] flex items-center justify-between px-5 md:px-10">
              <span className="label-xs hidden text-muted-foreground sm:block">
                ← → browse · Esc close
              </span>
              <button
                type="button"
                onClick={close}
                className="label-xs ml-auto cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Ticker className="absolute inset-x-0 bottom-0 z-40" />
    </section>
  );
}
