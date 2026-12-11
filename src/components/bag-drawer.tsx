import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useBag } from "@/lib/bag";
import { formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BagDrawer() {
  const { lines, count, subtotal, isOpen, closeBag, removeLine, setQty } = useBag();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 140);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, closeBag]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Bag">
          <motion.button
            type="button"
            aria-label="Close bag"
            onClick={closeBag}
            className="absolute inset-0 h-full w-full cursor-default bg-background/75 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-border/70 bg-card shadow-[-40px_0_90px_-50px_rgba(0,0,0,0.95)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 250, damping: 31, mass: 0.9 }}
          >
            <div className="h-[3px] w-full shrink-0 bg-accent" />

            <div className="flex items-start justify-between gap-4 border-b border-border/60 px-6 py-6">
              <div>
                <p className="label-xs text-accent">Bag</p>
                <h2 className="mt-3 font-serif text-3xl leading-none text-foreground">
                  {count === 0 ? "Empty" : `${count} piece${count === 1 ? "" : "s"}`}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeBag}
                aria-label="Close bag"
                className="cursor-pointer rounded-full border border-border/70 p-2.5 text-muted-foreground transition-colors hover:border-foreground/60 hover:text-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center">
                  <p className="font-serif text-2xl leading-tight text-foreground/85">
                    Nothing on the rail yet.
                  </p>
                  <p className="max-w-[17rem] text-sm leading-relaxed text-muted-foreground">
                    Pick a size on any piece and it lands here. Runs are fixed — once it is gone it
                    is gone.
                  </p>
                  <Link
                    to="/drop"
                    onClick={closeBag}
                    className="label-xs rounded-full border border-foreground/50 px-5 py-3 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    Browse the drop
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-border/60">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0, x: 26 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 26 }}
                        transition={{ duration: 0.34, ease: EASE }}
                        className="flex gap-4 py-5"
                      >
                        <Link
                          to="/shop/$slug"
                          params={{ slug: line.slug }}
                          onClick={closeBag}
                          className="relative h-24 w-20 shrink-0 overflow-hidden border border-border/50 bg-linear-to-b from-secondary/35 to-background"
                        >
                          <img
                            src={line.image}
                            alt={line.name}
                            loading="lazy"
                            draggable={false}
                            className="garment h-full w-full object-contain"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col gap-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate font-serif text-lg leading-tight text-foreground">
                                {line.name}
                              </p>
                              <p className="label-xs mt-2 text-muted-foreground/70">
                                {line.colorway} · {line.size}
                              </p>
                            </div>
                            <span className="label-xs shrink-0 pt-1 text-foreground/80">
                              {formatPrice(line.price * line.qty)}
                            </span>
                          </div>

                          <div className="mt-auto flex items-center justify-between gap-3">
                            <div className="flex items-center border border-border/70">
                              <button
                                type="button"
                                onClick={() => setQty(line.key, line.qty - 1)}
                                aria-label={`Decrease quantity of ${line.name}`}
                                className="h-8 w-8 cursor-pointer text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                              >
                                −
                              </button>
                              <span className="label-xs w-8 text-center text-foreground">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(line.key, line.qty + 1)}
                                aria-label={`Increase quantity of ${line.name}`}
                                className="h-8 w-8 cursor-pointer text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeLine(line.key)}
                              className="label-xs cursor-pointer text-muted-foreground/60 transition-colors hover:text-accent"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <div className="shrink-0 border-t border-border/60 px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="label-xs text-muted-foreground/70">Subtotal</span>
                <span className="font-mono text-lg text-foreground">{formatPrice(subtotal)}</span>
              </div>
              <p className="label-xs mt-3 text-muted-foreground/50">
                Shipping calculated at checkout · EU only
              </p>
              <button
                type="button"
                disabled={lines.length === 0}
                onClick={() => toast.success("Bag held — demo store, checkout is not wired yet.")}
                className={cn(
                  "label-xs mt-5 w-full rounded-full border px-7 py-4 transition-all duration-300",
                  lines.length === 0
                    ? "cursor-not-allowed border-border/50 text-muted-foreground/40"
                    : "cursor-pointer border-foreground/60 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
                )}
              >
                Checkout
              </button>
              <button
                type="button"
                onClick={closeBag}
                className="label-xs mt-4 w-full cursor-pointer text-center text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                Keep browsing
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
