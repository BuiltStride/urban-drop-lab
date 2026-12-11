import { createFileRoute, Link } from "@tanstack/react-router";
import { RackHero } from "@/components/rack-hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

const OG_IMAGE = products[0]?.image;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SUDIV — Drop 01 · Limited Run Streetwear" },
      {
        name: "description",
        content:
          "SUDIV Drop 01: ten heavyweight pieces, cut oversized and printed by hand. Limited run, no restocks. Browse the rail and see what is left.",
      },
      { property: "og:title", content: "SUDIV — Drop 01 · Limited Run Streetwear" },
      {
        property: "og:description",
        content: "Ten heavyweight pieces on one rail. Limited run, no restocks. Browse the drop.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(OG_IMAGE
        ? [
            { property: "og:image", content: OG_IMAGE },
            { name: "twitter:image", content: OG_IMAGE },
          ]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader overlay />
      <RackHero />

      <section className="relative border-t border-border/60 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1800px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label-xs text-accent">Drop 01</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[0.95] md:text-6xl">
                Ten pieces. One run. Then nothing.
              </h2>
            </div>
            <Link
              to="/drop"
              className="label-xs rounded-full border border-foreground/40 px-5 py-3 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              View the full drop
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {products.slice(0, 5).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-border/60 py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[1800px] gap-12 px-5 md:grid-cols-[1fr_1.1fr] md:px-10">
          <div>
            <p className="label-xs text-accent">The rule</p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.95] md:text-5xl">
              We do not restock. Ever.
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-muted-foreground">
              Every piece is cut in a fixed run, numbered, and never made again. When the rail is
              empty, the drop is closed — no waiting lists, no reprints, no second colourway six
              months later.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              We print in small batches by hand, so no two pieces sit exactly the same. That is not
              a defect. That is the whole idea.
            </p>
            <Link
              to="/about"
              className="label-xs w-fit border-b border-foreground/40 pb-1 text-foreground transition-colors hover:border-foreground"
            >
              Read the studio notes
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
