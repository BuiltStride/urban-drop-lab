import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BagButton } from "@/components/bag-button";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M25 7.4c-2.5-2-5.9-3.1-9.2-3.1C10.4 4.3 7 6.9 7 10.7c0 3.4 2.2 5.4 6.6 6.6l3 .9c2.6.8 3.6 1.6 3.6 3 0 1.8-1.8 2.9-4.6 2.9-2.9 0-5.7-1-7.9-2.9"
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader({
  overlay = false,
  className,
}: {
  overlay?: boolean;
  className?: string;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
          : overlay
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border/50 bg-background/40 backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto grid w-full max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-5 py-4 md:px-10 md:py-5">
        <nav className="flex items-center gap-6">
          <Link
            to="/about"
            className="label-xs text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
          <Link
            to="/drop"
            className="label-xs hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
            activeProps={{ className: "text-foreground" }}
          >
            The Drop
          </Link>
        </nav>

        <Link
          to="/"
          aria-label="SUDIV home"
          className="group flex items-center gap-2.5 justify-self-center"
        >
          <BrandMark className="h-5 w-5 text-foreground transition-transform duration-500 group-hover:-rotate-6 md:h-6 md:w-6" />
          <span className="font-display text-2xl leading-none tracking-wide text-foreground md:text-[2rem]">
            Sudiv
          </span>
        </Link>

        <nav className="flex items-center justify-end gap-6">
          <Link
            to="/contact"
            className="label-xs text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            Contact
          </Link>
          <BagButton />
        </nav>
      </div>
    </header>
  );
}
