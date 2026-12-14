import * as Dialog from "@radix-ui/react-dialog";
import { bagFocus } from "@/lib/focus-return";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { useState } from "react";
import { commerce } from "@/commerce";
import { formatMoney } from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { MAX_QTY, useBag } from "@/lib/bag";
import { useReducedMotion } from "@/motion/hooks";
import { useScrollLock } from "@/motion/smooth-scroll";
import { BEZIER } from "@/motion/tokens";
import { cn } from "@/lib/utils";

export function BagDrawer() {
  const { lines, count, subtotal, isOpen, closeBag, removeLine, setQty } = useBag();
  const { drop } = useDrop();
  const reduced = useReducedMotion();
  const [checkout, setCheckout] = useState<{ busy: boolean; message: string | null }>({
    busy: false,
    message: null,
  });
  useScrollLock(isOpen);

  const startCheckout = async () => {
    setCheckout({ busy: true, message: null });
    const result = await commerce.createCheckout(
      lines.map((l) => ({
        productId: l.productId,
        colorwayId: l.colorwayId,
        size: l.size,
        quantity: l.qty,
      })),
    );
    if (result.ok) {
      window.location.assign(result.redirectUrl);
      return;
    }
    setCheckout({ busy: false, message: result.message });
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(v) => !v && closeBag()}>
      <AnimatePresence onExitComplete={() => setCheckout({ busy: false, message: null })}>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[75] bg-ground/70 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={bagFocus.restore}
            >
              <motion.aside
                className="fixed inset-y-0 right-0 z-[76] flex w-full max-w-[30rem] flex-col bg-ground text-ink shadow-[-30px_0_80px_-20px_rgb(0_0_0/0.8)]"
                initial={reduced ? { opacity: 0 } : { x: "100%" }}
                animate={reduced ? { opacity: 1 } : { x: 0 }}
                exit={reduced ? { opacity: 0 } : { x: "100%" }}
                transition={{ duration: reduced ? 0.2 : 0.6, ease: BEZIER.travel }}
              >
                <div className="flex items-end justify-between gap-4 border-b border-ink/15 px-6 pt-[calc(1.5rem+var(--safe-top))] pb-5">
                  <Dialog.Title className="font-head text-5xl">
                    Bag <span className="tabular text-trim">{count}</span>
                  </Dialog.Title>
                  <Dialog.Close className="-m-2 flex cursor-pointer items-center gap-2 p-2 label-xs text-ink/85 hover:text-ink">
                    Close <X aria-hidden className="size-4" strokeWidth={1.75} />
                  </Dialog.Close>
                </div>

                <div
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6"
                  data-lenis-prevent
                >
                  {lines.length === 0 ? (
                    <div className="flex h-full flex-col items-start justify-center gap-6 py-16">
                      <p className="font-head text-4xl text-ink/90">Nothing in here yet.</p>
                      <p className="max-w-[22rem] text-base leading-relaxed text-ink/75">
                        Open any look, choose a size, and it lands here. Your bag is kept on this
                        device.
                      </p>
                      <Link to="/" hash="collection" onClick={closeBag} className="btn-line">
                        Shop {drop.name}
                      </Link>
                    </div>
                  ) : (
                    <ul className="flex flex-col">
                      <AnimatePresence initial={false}>
                        {lines.map((line) => (
                          <motion.li
                            key={line.key}
                            layout
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 24, height: 0 }}
                            transition={{ duration: 0.35, ease: BEZIER.enter }}
                            className="flex gap-4 border-b border-ink/10 py-5"
                          >
                            <div className="flex h-28 w-20 shrink-0 items-center justify-center bg-ink/5">
                              <img
                                src={line.image.src}
                                alt={line.image.alt}
                                width={line.image.width}
                                height={line.image.height}
                                loading="lazy"
                                className="h-full w-auto object-contain py-1"
                              />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-start justify-between gap-3">
                                <p className="font-head text-2xl leading-none">{line.name}</p>
                                <span className="tabular shrink-0 font-semibold">
                                  {formatMoney({
                                    ...line.unit,
                                    amount: line.unit.amount * line.qty,
                                  })}
                                </span>
                              </div>
                              <p className="mt-2 text-sm text-ink/75">
                                {line.colorway} · Size {line.size}
                              </p>
                              <div className="mt-auto flex items-center justify-between pt-3">
                                <div className="flex items-center border border-ink/25">
                                  <button
                                    type="button"
                                    onClick={() => setQty(line.key, line.qty - 1)}
                                    aria-label={`Decrease quantity of ${line.name}, ${line.colorway}, size ${line.size}`}
                                    className="flex size-9 cursor-pointer items-center justify-center hover:bg-ink hover:text-ground"
                                  >
                                    <Minus aria-hidden className="size-3.5" />
                                  </button>
                                  <span
                                    className="tabular w-8 text-center text-sm font-semibold"
                                    aria-live="polite"
                                  >
                                    {line.qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setQty(line.key, line.qty + 1)}
                                    disabled={line.qty >= MAX_QTY}
                                    aria-label={`Increase quantity of ${line.name}, ${line.colorway}, size ${line.size}`}
                                    className="flex size-9 cursor-pointer items-center justify-center hover:bg-ink hover:text-ground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
                                  >
                                    <Plus aria-hidden className="size-3.5" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeLine(line.key)}
                                  className="label-xs cursor-pointer text-ink/70 underline-offset-4 hover:text-ink hover:underline"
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

                <div className="border-t border-ink/15 px-6 pt-5 pb-[calc(1.5rem+var(--safe-bottom))]">
                  <div className="flex items-baseline justify-between">
                    <span className="label-sm text-ink/80">Subtotal</span>
                    <span className="font-head tabular text-3xl">
                      {subtotal ? formatMoney(subtotal) : "—"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink/65">
                    {drop.placeholders.prices ? "Preview prices. " : ""}Shipping and taxes are
                    calculated at checkout.
                  </p>
                  <button
                    type="button"
                    disabled={lines.length === 0 || checkout.busy}
                    onClick={startCheckout}
                    className={cn("btn-trim mt-5 w-full min-h-14 cursor-pointer")}
                  >
                    {checkout.busy ? "Checking…" : "Checkout"}
                  </button>
                  {checkout.message ? (
                    <p className="mt-3 text-sm text-ink/85" role="status">
                      {checkout.message}
                    </p>
                  ) : null}
                </div>
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
