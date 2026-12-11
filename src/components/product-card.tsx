import { Link } from "@tanstack/react-router";
import { formatPrice, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  return (
    <Link to="/shop/$slug" params={{ slug: product.slug }} className={cn("group block", className)}>
      <div className="relative aspect-3/4 overflow-hidden border border-border/50 bg-linear-to-b from-secondary/35 to-background">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          draggable={false}
          className="garment h-full w-full scale-[1.02] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.09]"
        />
        {product.soldOut ? (
          <span className="label-xs absolute top-3 left-3 rounded-full border border-accent/60 bg-background/70 px-3 py-1.5 text-accent">
            Sold out
          </span>
        ) : null}
        <span className="label-xs absolute right-3 bottom-3 translate-y-2 text-foreground/70 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View →
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-lg leading-tight text-foreground">{product.name}</h3>
        <span className="label-xs shrink-0 text-foreground/70">{formatPrice(product.price)}</span>
      </div>
      <p className="label-xs mt-2 text-muted-foreground/60">
        {product.colorway} · {product.run}
      </p>
    </Link>
  );
}
