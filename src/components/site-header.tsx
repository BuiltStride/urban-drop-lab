import * as Dialog from "@radix-ui/react-dialog";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand";
import { BagButton } from "@/components/bag-button";
import { STATE_LABEL, useDrop } from "@/drops/drop-context";
import { BEZIER } from "@/motion/tokens";
import { useScrollLock } from "@/motion/smooth-scroll";
import { cn } from "@/lib/utils";

const MENU_LINKS = [
  { label: "The drop", hash: "collection" },
  { label: "Lookbook", hash: "lookbook" },
  { label: "Craft", hash: "craft" },
  { label: "Next drop", hash: "next-drop" },
] as const;

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { drop, state } = useDrop();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenu(false), [location.pathname, location.hash]);

  const solid = !overlay || scrolled;

  return (
    <header
      data-intro={overlay ? "chrome" : undefined}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 px-2 pt-[calc(0.5rem+var(--safe-top))] md:px-5 md:pt-3",
      )}
    >
      {/* A floating bar: clear over the hero, frosted once content slides under it. */}
      <div
        className={cn(
          "pointer-events-auto grid h-14 grid-cols-[1fr_auto_1fr] items-center rounded-full pr-1.5 pl-5 transition-[background-color,box-shadow] duration-500 md:h-16 md:pr-2.5 md:pl-5",
          solid && "glass-bar",
        )}
      >
        <Link to="/" aria-label={`${drop.brand.name} home`} className="justify-self-start text-ink">
          <Wordmark />
        </Link>

        {/* Hidden under 640px on purpose: three items do not fit beside the wordmark
            with 44px targets, and the hero's ticker already carries the drop name. */}
        <Link
          to="/"
          hash="collection"
          className={cn(
            "label-xs glass-press hidden h-11 items-center gap-2 rounded-full px-5 text-ink sm:flex",
            solid ? "" : "glass",
          )}
        >
          <span>{drop.name}</span>
          {state === "live" ? (
            <span aria-hidden className="size-1.5 rounded-full bg-trim" />
          ) : (
            <span aria-hidden className="text-ink/50">
              ·
            </span>
          )}
          <span>{STATE_LABEL[state]}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="col-start-3 flex items-center justify-self-end gap-1.5 md:gap-2"
        >
          <button
            type="button"
            onClick={() => setMenu(true)}
            className={cn(
              "label-xs glass-press h-11 rounded-full px-5 text-ink",
              solid ? "glass-inset" : "glass",
            )}
            aria-haspopup="dialog"
          >
            Menu
          </button>
          <BagButton className={solid ? "glass-inset" : "glass"} />
        </nav>
      </div>

      <MenuOverlay open={menu} onOpenChange={setMenu} />
    </header>
  );
}

function MenuOverlay({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { drop } = useDrop();
  useScrollLock(open);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className="glass-sheet fixed inset-0 z-[80] flex flex-col text-ink"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.75, ease: BEZIER.travel }}
                data-lenis-prevent
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="mt-[calc(0.5rem+var(--safe-top))] grid h-14 grid-cols-[1fr_auto] items-center pr-3.5 pl-7 md:mt-3 md:h-16 md:pr-7.5 md:pl-10">
                  <Wordmark className="justify-self-start" />
                  <Dialog.Close className="label-xs glass-inset glass-press h-11 rounded-full px-5 text-ink">
                    Close
                  </Dialog.Close>
                </div>

                <nav
                  aria-label="Site"
                  className="flex flex-1 flex-col justify-center px-5 md:px-10"
                >
                  <ul className="flex flex-col">
                    {MENU_LINKS.map((item, i) => (
                      <li
                        key={item.hash}
                        className="overflow-hidden border-b border-ink/15 first:border-t"
                      >
                        <motion.div
                          initial={{ y: "105%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "-105%" }}
                          transition={{ duration: 0.8, ease: BEZIER.enter, delay: 0.18 + i * 0.06 }}
                        >
                          <Link
                            to="/"
                            hash={item.hash}
                            onClick={() => onOpenChange(false)}
                            className="group flex items-baseline justify-between py-3 font-wall text-[clamp(3.2rem,11vw,9rem)] transition-colors hover:text-trim focus-visible:text-trim"
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              aria-hidden
                              strokeWidth={1.5}
                              className="size-[clamp(1.5rem,4vw,3rem)] -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                            />
                          </Link>
                        </motion.div>
                      </li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  className="flex flex-wrap items-center justify-between gap-4 px-5 pb-[calc(1.5rem+var(--safe-bottom))] md:px-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.5 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <Link to="/contact" className="label-xs text-ink/75 hover:text-ink">
                      Contact
                    </Link>
                    {(["shipping", "returns"] as const).map((slug) => (
                      <Link
                        key={slug}
                        to="/info/$slug"
                        params={{ slug }}
                        className="label-xs text-ink/75 hover:text-ink"
                      >
                        {drop.site.policies[slug].title}
                      </Link>
                    ))}
                  </div>
                  <span className="label-xs text-ink/60">
                    {drop.brand.name} — {drop.name}
                  </span>
                </motion.div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
