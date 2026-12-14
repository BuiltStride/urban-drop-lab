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
        "fixed inset-x-0 top-0 z-50 pt-[var(--safe-top)] transition-[background-color,border-color] duration-500",
        solid
          ? "border-b border-border bg-ground/92 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-10">
        <Link to="/" aria-label={`${drop.brand.name} home`} className="justify-self-start text-ink">
          <Wordmark />
        </Link>

        {/* Hidden under 640px on purpose: three items do not fit beside the wordmark
            with 44px targets, and the hero's ticker already carries the drop name. */}
        <Link
          to="/"
          hash="collection"
          className="label-xs hidden items-center gap-3 text-ink/80 transition-colors hover:text-ink sm:flex"
        >
          <span>{drop.name}</span>
          <span aria-hidden className="h-px w-6 bg-ink/40" />
          <span className={cn(state === "live" ? "text-trim" : "text-ink/80")}>
            {STATE_LABEL[state]}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center justify-self-end gap-6 md:gap-9">
          <button
            type="button"
            onClick={() => setMenu(true)}
            className="label-xs -m-3 cursor-pointer p-3 text-ink/80 transition-colors hover:text-ink"
            aria-haspopup="dialog"
          >
            Menu
          </button>
          <BagButton />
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
                className="fixed inset-0 z-[80] flex flex-col bg-field text-ink"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.75, ease: BEZIER.travel }}
                data-lenis-prevent
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="grid h-16 grid-cols-[1fr_auto] items-center px-5 pt-[var(--safe-top)] md:h-20 md:px-10">
                  <Wordmark />
                  <Dialog.Close className="label-xs -m-3 cursor-pointer p-3 text-ink/80 transition-colors hover:text-ink">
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
