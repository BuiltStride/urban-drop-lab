import { createFileRoute, notFound } from "@tanstack/react-router";
import { z } from "zod";
import { ProductDetail } from "@/components/drop/availability-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ACTIVE_DROP, formatMoney, getColorway, getProduct } from "@/drops";
import { shareImageMeta } from "@/lib/share";

export const Route = createFileRoute("/shop/$slug")({
  validateSearch: z.object({ c: z.string().optional() }),
  loaderDeps: ({ search }) => ({ c: search.c }),
  loader: ({ params, deps }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product, colorway: getColorway(product, deps.c) };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [
          { title: ACTIVE_DROP.brand.name },
          { name: "twitter:card", content: "summary_large_image" },
          ...shareImageMeta,
        ],
      };
    const { product, colorway } = loaderData;
    const title = `${product.name}, ${colorway.name} — ${ACTIVE_DROP.brand.name}`;
    const description = `${product.description} ${formatMoney(product.price)}. ${ACTIVE_DROP.name}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...shareImageMeta,
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product, colorway } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-field text-ink">
      <SiteHeader />
      <main id="main" className="pt-16 md:pt-20">
        <ProductDetail
          key={`${product.id}-${colorway.id}`}
          product={product}
          initialColorway={colorway}
          variant="page"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
