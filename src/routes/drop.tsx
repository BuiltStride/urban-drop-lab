import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site-footer";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export const Route = createFileRoute("/drop")({
  head: () => ({
    meta: [
      { title: "The Drop — SUDIV Drop 01" },
      {
        name: "description",
        content:
          "All ten pieces from SUDIV Drop 01 — heavyweight tees, longsleeves, hoodies and the varsity jacket. Fixed runs, no restocks.",
      },
      { property: "og:title", content: "The Drop — SUDIV Drop 01" },
      {
        property: "og:description",
        content: "All ten pieces from SUDIV Drop 01. Fixed runs, no restocks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DropPage,
});

function DropPage() {
  return (
    <PageShell
      eyebrow="Drop 01 · 10 pieces"
      title="Everything on the rail."
      lede="Cut in fixed runs, printed by hand in Lisbon. Once a size is gone it is gone — the list below is live."
    >
      <div className="mx-auto mt-16 w-full max-w-[1800px] px-5 pb-24 md:px-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
