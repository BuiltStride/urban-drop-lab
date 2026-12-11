import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { Ticker } from "@/components/ticker";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-background">
      <Ticker speed="fast" />
      <div className="mx-auto grid w-full max-w-[1800px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div className="flex flex-col gap-4">
          <span className="font-display text-4xl leading-none text-foreground">Sudiv</span>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Small runs, cut heavy, printed by hand. When a piece is gone it stays gone — that is the
            whole point.
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <span className="label-xs text-muted-foreground/70">Navigate</span>
          <Link
            to="/drop"
            className="label-xs text-foreground/80 transition-colors hover:text-foreground"
          >
            The Drop
          </Link>
          <Link
            to="/about"
            className="label-xs text-foreground/80 transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="label-xs text-foreground/80 transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        <div className="flex flex-col gap-3">
          <span className="label-xs text-muted-foreground/70">Studio</span>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Lisbon, PT
            <br />
            Shipping across the EU
          </p>
          <a
            href="mailto:studio@sudiv.example"
            className="label-xs text-foreground/80 transition-colors hover:text-foreground"
          >
            studio@sudiv.example
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-2 border-t border-border/60 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-10">
        <span className="label-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Sudiv — all rights reserved
        </span>
        <span className="label-xs text-muted-foreground/60">Drop 01 · limited run</span>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  eyebrow,
  title,
  lede,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-32 md:pt-40">
        <div className="mx-auto w-full max-w-[1800px] px-5 md:px-10">
          <p className="label-xs rise-in text-accent">{eyebrow}</p>
          <h1 className="rise-in mt-5 max-w-4xl font-serif text-5xl leading-[0.95] text-foreground md:text-7xl">
            {title}
          </h1>
          {lede ? (
            <p className="rise-in mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {lede}
            </p>
          ) : null}
        </div>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
