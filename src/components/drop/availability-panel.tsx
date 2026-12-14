import * as Dialog from "@radix-ui/react-dialog";
import { panelFocus } from "@/lib/focus-return";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { commerce, type StockLevel } from "@/commerce";
import { Countdown } from "@/components/drop/countdown";
import {
  formatMoney,
  isProductSoldOut,
  isPurchasable,
  pad2,
  type Colorway,
  type DetailShot,
  type Img,
  type Product,
} from "@/drops";
import { useDrop } from "@/drops/drop-context";
import { MAX_QTY, useBag } from "@/lib/bag";
import { BEZIER } from "@/motion/tokens";
import { useScrollLock } from "@/motion/smooth-scroll";
import { useReducedMotion } from "@/motion/hooks";
import { cn } from "@/lib/utils";

/**
 * "See availability": the product opens out of the button that asked for it
 * into a full-screen view. Desktop: media left, buying column right. Mobile:
 * swipeable media on top, details below, add-to-bag pinned to the bottom.
 */
export function AvailabilityPanel() {
  const { panel, closePanel } = useDrop();
  const open = panel !== null;
  const reduced = useReducedMotion();
  useScrollLock(open);

  const from = useMemo(() => {
    const r = panel?.origin;
    if (!r || typeof window === "undefined") return "inset(50% 50% 50% 50%)";
    const w = window.innerWidth;
    const h = window.innerHeight;
    return `inset(${r.top}px ${w - r.right}px ${h - r.bottom}px ${r.left}px)`;
  }, [panel]);

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && closePanel()}>
      <AnimatePresence>
        {panel && (
          <Dialog.Portal forceMount>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={panelFocus.restore}
            >
              <motion.div
                className="fixed inset-0 z-[70] bg-field text-ink"
                initial={reduced ? { opacity: 0 } : { clipPath: from }}
                animate={reduced ? { opacity: 1 } : { clipPath: "inset(0px 0px 0px 0px)" }}
                exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: reduced ? 0.2 : 0.85, ease: BEZIER.travel }}
              >
                <ProductDetail
                  key={panel.product.id}
                  product={panel.product}
                  initialColorway={panel.colorway}
                  variant="panel"
                />
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

type Media = (Img | DetailShot) & { kind: "front" | "back" | "detail"; caption: string };

function mediaFor(c: Colorway): Media[] {
  return [
    { ...c.media.front, kind: "front", caption: "Front" },
    { ...c.media.back, kind: "back", caption: "Back" },
    ...c.media.details.map((d) => ({ ...d, kind: "detail" as const })),
  ];
}

/**
 * The buying view. `panel` fills the availability overlay; `page` is the same
 * view inside the /shop/$slug route, so shared links land on a real page.
 */
export function ProductDetail({
  product,
  initialColorway,
  variant,
}: {
  product: Product;
  initialColorway: Colorway;
  variant: "panel" | "page";
}) {
  const isPanel = variant === "panel";
  const { drop, state } = useDrop();
  const { addItem, openBag } = useBag();
  const { closePanel } = useDrop();
  const [colorway, setColorway] = useState(initialColorway);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [stock, setStock] = useState<Record<string, StockLevel> | null>(null);
  const [guide, setGuide] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [nudge, setNudge] = useState(false);
  const media = useMemo(() => mediaFor(colorway), [colorway]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let live = true;
    setStock(null);
    commerce.getStock(product.id, colorway.id, product.sizes).then((s) => live && setStock(s));
    return () => {
      live = false;
    };
  }, [product, colorway]);

  // Keep the field colour on the colourway being viewed.
  useEffect(() => {
    if (!isPanel) {
      const root = document.documentElement.style;
      root.setProperty("--field", colorway.field);
      root.setProperty("--trim", colorway.trim);
      root.setProperty("--on-trim", colorway.onTrim);
      return;
    }
    const root = document.documentElement.style;
    const prev = [
      root.getPropertyValue("--field"),
      root.getPropertyValue("--trim"),
      root.getPropertyValue("--on-trim"),
    ];
    root.setProperty("--field", colorway.field);
    root.setProperty("--trim", colorway.trim);
    root.setProperty("--on-trim", colorway.onTrim);
    return () => {
      root.setProperty("--field", prev[0] ?? "");
      root.setProperty("--trim", prev[1] ?? "");
      root.setProperty("--on-trim", prev[2] ?? "");
    };
  }, [colorway, isPanel]);

  const level = size ? stock?.[size] : undefined;
  const sizeSoldOut = (s: string) => stock?.[s]?.status === "sold_out";
  const colourSoldOut = isProductSoldOut(product, colorway);
  const purchasable = isPurchasable(state) && !colourSoldOut;
  const maxQty =
    level?.status === "in_stock" && level.quantity !== null
      ? Math.min(MAX_QTY, level.quantity)
      : MAX_QTY;

  const add = () => {
    if (!size) {
      setNudge(true);
      document.getElementById("size-group")?.focus();
      return;
    }
    addItem(product, colorway, size, qty);
    setAdded(`${product.name}, ${colorway.name}, size ${size}`);
  };

  // Only rendered when the adapter supports it: a single-line checkout, then a
  // redirect to the provider. Failures are reported, never faked.
  const [buyError, setBuyError] = useState<string | null>(null);
  const buyNow = async () => {
    if (!size) {
      setNudge(true);
      document.getElementById("size-group")?.focus();
      return;
    }
    setBuyError(null);
    const res = await commerce.createCheckout([
      { productId: product.id, colorwayId: colorway.id, size, quantity: qty },
    ]);
    if (res.ok) window.location.assign(res.redirectUrl);
    else setBuyError(res.message);
  };

  // Sold out / not yet on sale: point to the next-drop signup (the configured lead capture).
  const navigate = useNavigate();
  const notify =
    state === "sold_out" || state === "upcoming" || colourSoldOut
      ? () => {
          if (isPanel) closePanel();
          void navigate({ to: "/", hash: "next-drop" });
        }
      : undefined;

  const blocked =
    state === "upcoming"
      ? "Not on sale yet"
      : state === "archived"
        ? "Archived — no longer available"
        : state === "sold_out" || colourSoldOut
          ? "Sold out"
          : null;

  return (
    <div
      className={cn(
        "grid md:grid-cols-[minmax(0,1.25fr)_minmax(24rem,1fr)] md:grid-rows-1",
        isPanel ? "h-full grid-rows-[auto_1fr]" : "md:h-[calc(100svh-5rem)]",
      )}
    >
      {/* ------------------------------ media ------------------------------ */}
      <MediaViewer media={media} active={active} setActive={setActive} colorway={colorway} />

      {/* ------------------------------ buying ----------------------------- */}
      <div className="relative flex min-h-0 flex-col border-ink/15 md:border-l">
        <div className="flex items-center justify-end px-5 pt-[calc(1rem+var(--safe-top))] pb-2 md:px-10 md:pt-8">
          {isPanel ? (
            <Dialog.Close className="-m-2 flex cursor-pointer items-center gap-2 p-2 label-xs text-ink/85 transition-colors hover:text-ink">
              Close <X aria-hidden className="size-4" strokeWidth={1.75} />
            </Dialog.Close>
          ) : null}
        </div>

        <div
          className={cn(
            "min-h-0 flex-1 px-5 pb-36 md:px-10 md:pb-10",
            isPanel && "overflow-y-auto overscroll-contain",
          )}
          data-lenis-prevent={isPanel ? true : undefined}
        >
          {isPanel ? (
            <Dialog.Title className="mt-4 font-head text-[clamp(2.6rem,5vw,4.8rem)]">
              {product.name}
            </Dialog.Title>
          ) : (
            <h1 className="mt-4 font-head text-[clamp(2.6rem,5vw,4.8rem)]">{product.name}</h1>
          )}
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-head tabular text-3xl">{formatMoney(product.price)}</span>
            <span className="label-xs text-ink/75">{product.category}</span>
            {drop.placeholders.prices ? (
              <span className="label-xs text-ink/65">
                Preview price — final price confirmed at launch
              </span>
            ) : null}
          </div>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-ink/85">
            {product.description}
          </p>

          {state === "upcoming" ? (
            <div className="mt-6">
              <Countdown launchAt={drop.launchAt} />
            </div>
          ) : null}

          {/* Colour */}
          <fieldset className="mt-9">
            <legend className="label-xs flex w-full justify-between text-ink/75">
              <span>Colour</span>
              <span className="text-ink">{colorway.name}</span>
            </legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.colorways.map((c) => (
                <label key={c.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="colour"
                    value={c.id}
                    checked={c.id === colorway.id}
                    onChange={() => {
                      setColorway(c);
                      setActive(0);
                      setAdded(null);
                    }}
                    className="peer sr-only"
                  />
                  <span
                    className="flex size-12 items-center justify-center border border-ink/30 transition-colors peer-checked:border-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-trim"
                    title={c.name}
                  >
                    <span
                      className="relative size-8 overflow-hidden"
                      style={{ background: c.swatch }}
                    >
                      <span
                        className="absolute inset-y-0 right-0 w-1/3"
                        style={{ background: c.trim }}
                      />
                    </span>
                  </span>
                  <span className="sr-only">{c.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Size */}
          <fieldset className="mt-8">
            <legend className="label-xs flex w-full items-center justify-between text-ink/75">
              <span>Size</span>
              <button
                type="button"
                onClick={() => setGuide((g) => !g)}
                aria-expanded={guide}
                className="label-xs cursor-pointer text-ink underline underline-offset-4 hover:text-trim"
              >
                Size guide
              </button>
            </legend>
            <div
              id="size-group"
              tabIndex={-1}
              role="radiogroup"
              aria-label="Size"
              aria-invalid={nudge && !size ? true : undefined}
              className="mt-4 grid grid-cols-5 gap-2 outline-none"
            >
              {product.sizes.map((s) => {
                const out = sizeSoldOut(s);
                const selected = size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={out}
                    onClick={() => {
                      setSize(s);
                      setNudge(false);
                      setAdded(null);
                      setQty(1);
                    }}
                    className={cn(
                      "label-sm h-12 cursor-pointer border transition-colors",
                      selected
                        ? "border-ink bg-ink text-ground"
                        : "border-ink/30 text-ink hover:border-ink",
                      out &&
                        "cursor-not-allowed border-ink/15 text-ink/40 line-through hover:border-ink/15",
                    )}
                  >
                    {s}
                    {out ? <span className="sr-only"> — sold out</span> : null}
                  </button>
                );
              })}
            </div>
            {nudge && !size ? (
              <p className="mt-3 text-sm text-trim" role="alert">
                Choose a size to add this to your bag.
              </p>
            ) : null}
            <StockNote stock={stock} size={size} />
            <AnimatePresence initial={false}>
              {guide ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: BEZIER.enter }}
                  className="overflow-hidden"
                >
                  <SizeGuideTable product={product} />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </fieldset>

          {/* Quantity */}
          <div className="mt-8 flex items-center justify-between">
            <span className="label-xs text-ink/75">Quantity</span>
            <div className="flex items-center border border-ink/30">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
                className="flex size-11 cursor-pointer items-center justify-center transition-colors hover:bg-ink hover:text-ground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <Minus aria-hidden className="size-4" />
              </button>
              <output
                className="label-sm tabular w-10 text-center"
                aria-live="polite"
                aria-label="Quantity"
              >
                {qty}
              </output>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                disabled={qty >= maxQty}
                aria-label="Increase quantity"
                className="flex size-11 cursor-pointer items-center justify-center transition-colors hover:bg-ink hover:text-ground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                <Plus aria-hidden className="size-4" />
              </button>
            </div>
          </div>

          {/* Desktop actions (mobile has the pinned bar). */}
          <div className="mt-8 hidden md:block">
            <BuyActions
              blocked={blocked}
              purchasable={purchasable}
              added={added}
              onAdd={add}
              onBuyNow={buyNow}
              buyError={buyError}
              onNotify={notify}
              onViewBag={() => {
                if (isPanel) closePanel();
                openBag();
              }}
            />
          </div>

          <div className="mt-10 border-t border-ink/15">
            <Disclosure title="Details">
              {product.specs.length ? (
                <ul className="flex flex-col gap-2">
                  {product.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              ) : (
                <p>Composition and care details will be confirmed with final production.</p>
              )}
            </Disclosure>
            <Disclosure title={drop.site.policies.shipping.title}>
              <p>{drop.site.policies.shipping.summary}</p>
              <Link
                to="/info/$slug"
                params={{ slug: "shipping" }}
                className="mt-2 inline-block underline hover:text-trim"
              >
                Shipping information
              </Link>
            </Disclosure>
            <Disclosure title={drop.site.policies.returns.title}>
              <p>{drop.site.policies.returns.summary}</p>
              <Link
                to="/info/$slug"
                params={{ slug: "returns" }}
                className="mt-2 inline-block underline hover:text-trim"
              >
                Returns information
              </Link>
            </Disclosure>
          </div>
        </div>

        {/* Mobile pinned bar. */}
        <div
          className={cn(
            "inset-x-0 bottom-0 z-20 border-t border-ink/15 bg-field/95 px-5 pt-3 pb-[calc(0.75rem+var(--safe-bottom))] backdrop-blur-md md:hidden",
            isPanel ? "absolute" : "fixed",
          )}
        >
          <BuyActions
            compact
            blocked={blocked}
            purchasable={purchasable}
            added={added}
            onAdd={add}
            onBuyNow={buyNow}
            buyError={buyError}
            onNotify={notify}
            onViewBag={() => {
              if (isPanel) closePanel();
              openBag();
            }}
            summary={`${formatMoney({ ...product.price, amount: product.price.amount * qty })}${size ? ` · ${size}` : ""}`}
          />
        </div>
      </div>
    </div>
  );
}

function BuyActions({
  blocked,
  purchasable,
  added,
  onAdd,
  onBuyNow,
  buyError,
  onNotify,
  onViewBag,
  compact = false,
  summary,
}: {
  blocked: string | null;
  purchasable: boolean;
  added: string | null;
  onAdd: () => void;
  onBuyNow: () => void;
  buyError: string | null;
  onNotify: (() => void) | undefined;
  onViewBag: () => void;
  compact?: boolean;
  summary?: string;
}) {
  if (blocked || !purchasable) {
    return (
      <div className={cn("flex gap-2", compact ? "flex-row" : "flex-col")}>
        <button type="button" disabled className="btn-trim min-h-14 flex-1">
          {blocked ?? "Unavailable"}
        </button>
        {onNotify ? (
          <button
            type="button"
            onClick={onNotify}
            className="btn-line min-h-14 flex-1 cursor-pointer"
          >
            Get drop alerts
          </button>
        ) : null}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <div className={cn("flex gap-2", compact && "items-stretch")}>
        <button type="button" onClick={onAdd} className="btn-trim min-h-14 flex-1 cursor-pointer">
          Add to bag
          {compact && summary ? (
            <span className="font-medium tracking-normal normal-case opacity-80">{summary}</span>
          ) : null}
        </button>
        {commerce.capabilities.buyNow ? (
          <button type="button" onClick={onBuyNow} className="btn-line min-h-14 cursor-pointer">
            Buy now
          </button>
        ) : null}
      </div>
      {buyError ? (
        <p role="alert" className="text-sm text-ink">
          {buyError}
        </p>
      ) : null}
      <AnimatePresence>
        {added ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between gap-3 text-sm"
            role="status"
          >
            <span className="text-ink/85">Added: {added}</span>
            <button
              type="button"
              onClick={onViewBag}
              className="label-xs shrink-0 cursor-pointer text-ink underline underline-offset-4 hover:text-trim"
            >
              View bag
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function StockNote({
  stock,
  size,
}: {
  stock: Record<string, StockLevel> | null;
  size: string | null;
}) {
  if (!stock) return <p className="mt-3 text-sm text-ink/65">Checking availability…</p>;
  const level = size ? stock[size] : undefined;
  // Without a connected inventory system, say exactly that; never imply a check that doesn't happen.
  let text = commerce.capabilities.inventory
    ? "Stock is confirmed at checkout."
    : "Sizes are shown for preview. Checkout isn't connected yet.";
  if (level?.status === "sold_out") text = `Size ${size} is sold out.`;
  if (level?.status === "in_stock")
    text =
      level.quantity !== null
        ? `${level.quantity} in stock in size ${size}.`
        : `In stock in size ${size}.`;
  return <p className="mt-3 text-sm text-ink/70">{text}</p>;
}

function SizeGuideTable({ product }: { product: Product }) {
  const g = product.sizeGuide;
  if (!g) {
    return (
      <p className="mt-4 border border-ink/20 p-4 text-sm leading-relaxed text-ink/80">
        Measurements will be published with final production samples. Until then, the cut is a
        relaxed fit.
      </p>
    );
  }
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-left text-sm tabular">
        <thead>
          <tr className="border-b border-ink/20">
            <th className="label-xs py-2 pr-4">Size</th>
            {g.columns.map((c) => (
              <th key={c} className="label-xs py-2 pr-4">
                {c} ({g.unit})
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {g.rows.map((r) => (
            <tr key={r.size} className="border-b border-ink/10">
              <td className="py-2 pr-4 font-semibold">{r.size}</td>
              {r.values.map((v, i) => (
                <td key={i} className="py-2 pr-4">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {g.note ? <p className="mt-2 text-sm text-ink/70">{g.note}</p> : null}
    </div>
  );
}

function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/15">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between py-4 label-sm text-ink hover:text-trim"
      >
        {title}
        <Plus
          aria-hidden
          className={cn("size-4 transition-transform duration-300", open && "rotate-45")}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: BEZIER.enter }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm leading-relaxed text-ink/80">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------- media viewer ------------------------------ */

function MediaViewer({
  media,
  active,
  setActive,
  colorway,
}: {
  media: Media[];
  active: number;
  setActive: (i: number) => void;
  colorway: Colorway;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const current = media[active] ?? media[0];

  // Mobile: keep the snap scroller and the active index in step.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      if (i !== active) setActive(i);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [active, setActive]);

  useEffect(() => {
    scroller.current?.scrollTo({ left: 0 });
  }, [colorway]);

  return (
    <div className="relative min-h-0 md:h-full">
      {/* Mobile: native swipe. */}
      <div
        ref={scroller}
        className="flex h-[52svh] snap-x snap-mandatory overflow-x-auto overscroll-x-contain md:hidden [scrollbar-width:none]"
        aria-label="Product images"
      >
        {media.map((m, i) => (
          <figure key={m.src} className="relative h-full w-full shrink-0 snap-center">
            <MediaImage m={m} eager={i < 2} />
          </figure>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-3 left-5 label-xs text-ink/85 md:hidden">
        {pad2(active + 1)} / {pad2(media.length)} · {current?.caption}
      </div>

      {/* Desktop: stage plus thumbnail rail. */}
      <div className="hidden h-full grid-cols-[5.5rem_1fr] md:grid">
        <div
          className="flex flex-col gap-2 overflow-y-auto py-8 pl-8"
          data-lenis-prevent
          role="tablist"
          aria-label="Product images"
          aria-orientation="vertical"
        >
          {media.map((m, i) => (
            <button
              key={m.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={m.caption}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-[3/4] w-full shrink-0 cursor-pointer overflow-hidden border transition-colors",
                i === active ? "border-ink" : "border-ink/20 hover:border-ink/60",
              )}
            >
              <img
                src={m.src}
                alt=""
                width={m.width}
                height={m.height}
                loading="lazy"
                className={cn(
                  "h-full w-full",
                  m.kind === "detail" ? "object-cover" : "object-contain p-1",
                )}
              />
            </button>
          ))}
        </div>
        <div className="relative min-h-0 overflow-hidden" role="tabpanel">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.figure
              key={current?.src}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease: BEZIER.enter }}
            >
              {current ? <MediaImage m={current} eager /> : null}
            </motion.figure>
          </AnimatePresence>
          <figcaption className="absolute bottom-6 left-8 label-xs text-ink/85">
            {pad2(active + 1)} / {pad2(media.length)} · {current?.caption}
          </figcaption>
        </div>
      </div>
    </div>
  );
}

function MediaImage({ m, eager = false }: { m: Media; eager?: boolean }) {
  if (m.kind === "detail") {
    return (
      <img
        src={m.src}
        alt={m.alt}
        width={m.width}
        height={m.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <div className="flex h-full w-full items-center justify-center px-6 pt-[calc(1rem+var(--safe-top))] pb-8 md:p-12">
      <img
        src={m.src}
        alt={m.alt}
        width={m.width}
        height={m.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="max-h-full w-auto object-contain drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]"
      />
    </div>
  );
}
