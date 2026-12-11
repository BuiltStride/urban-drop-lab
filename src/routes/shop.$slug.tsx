import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useBag } from "@/lib/bag";
import { getProduct, products, formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const name = loaderData?.name ?? "Piece";
    const price = loaderData ? formatPrice(loaderData.price) : "";
    const description = loaderData
      ? `${name} — ${loaderData.colorway}, ${loaderData.run}. ${price}. Part of SUDIV Drop 01, limited run, no restocks.`
      : "A piece from SUDIV Drop 01.";
    return {
      meta: [
        { title: `${name} — SUDIV` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} — SUDIV` },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        ...(loaderData
          ? [
              { property: "og:image", content: loaderData.image },
              { name: "twitter:image", content: loaderData.image },
            ]
          : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [size, setSize] = useState<string | null>(null);
  const { addItem } = useBag();
  const index = products.findIndex((p) => p.id === product.id);
  const next = products[(index + 1) % products.length] ?? product;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="pt-28 md:pt-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 md:px-10">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/drop"
              className="label-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              ← The drop
            </Link>
            <span className="label-xs text-muted-foreground/60">
              {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-8 grid gap-12 pb-24 md:grid-cols-[1.15fr_1fr] md:gap-16">
            <div className="relative overflow-hidden border border-border/50 bg-linear-to-b from-secondary/35 to-background">
              <div className="spotlight pointer-events-none absolute inset-0" />
              <img
                src={product.image}
                alt={product.name}
                className="garment relative aspect-4/5 w-full object-contain p-6 md:p-12"
              />
              <span className="label-xs absolute top-4 left-4 text-muted-foreground/60">
                Drop 01
              </span>
            </div>

            <div className="flex flex-col gap-8 md:pt-4">
              <div className="flex flex-col gap-4">
                <p className="label-xs text-accent">{product.category}</p>
                <h1 className="font-serif text-4xl leading-[0.95] md:text-6xl">{product.name}</h1>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-lg text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  <span className="label-xs text-muted-foreground">
                    {product.colorway} · {product.run}
                  </span>
                </div>
              </div>

              <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="label-xs text-muted-foreground/70">Size</span>
                  <span className="label-xs text-muted-foreground/50">True to size, boxy fit</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={product.soldOut}
                      onClick={() => setSize(s)}
                      className={cn(
                        "label-xs h-11 w-14 cursor-pointer border transition-colors",
                        product.soldOut &&
                          "cursor-not-allowed border-border/40 text-muted-foreground/30 line-through",
                        !product.soldOut &&
                          (size === s
                            ? "border-foreground bg-foreground text-background"
                            : "border-border text-foreground/80 hover:border-foreground/60"),
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={product.soldOut}
                onClick={() => {
                  if (!size) {
                    toast.error("Pick a size first.");
                    return;
                  }
                  addItem(product, size);
                }}
                className={cn(
                  "label-xs w-full rounded-full border px-7 py-4 transition-all duration-300",
                  product.soldOut
                    ? "cursor-not-allowed border-border/50 text-muted-foreground/50"
                    : "cursor-pointer border-foreground/60 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
                )}
              >
                {product.soldOut ? "Sold out — no restock" : "Add to bag"}
              </button>

              <div className="border-t border-border/60 pt-8">
                <span className="label-xs text-muted-foreground/70">Details</span>
                <ul className="mt-4 flex flex-col gap-3">
                  {product.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border/60 pt-8">
                <span className="label-xs text-muted-foreground/70">Next on the rail</span>
                <Link
                  to="/shop/$slug"
                  params={{ slug: next.slug }}
                  className="group mt-4 flex items-center gap-5"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden border border-border/50 bg-linear-to-b from-secondary/35 to-background">
                    <img
                      src={next.image}
                      alt={next.name}
                      loading="lazy"
                      className="garment h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-serif text-lg transition-colors group-hover:text-accent">
                      {next.name}
                    </span>
                    <span className="label-xs text-muted-foreground">
                      {formatPrice(next.price)}
                    </span>
                  </div>
                  <span className="ml-auto text-muted-foreground transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
