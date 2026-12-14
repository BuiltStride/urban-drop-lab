import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { ACTIVE_DROP, type PolicySlug } from "@/drops";

const SHOP = [
  { label: "The drop", hash: "collection" },
  { label: "Lookbook", hash: "lookbook" },
  { label: "Craft", hash: "craft" },
  { label: "Next drop", hash: "next-drop" },
] as const;

const HELP: PolicySlug[] = ["shipping", "returns"];
const LEGAL: PolicySlug[] = ["privacy", "terms"];

export function SiteFooter() {
  const { brand, site, name } = ACTIVE_DROP;
  const linkCls = "text-base text-ink/85 transition-colors hover:text-trim focus-visible:text-trim";
  return (
    <footer className="relative overflow-hidden border-t border-ink/15 bg-ground pt-16 text-ink md:pt-24">
      <div className="grid gap-12 px-5 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-10">
        <div className="max-w-sm">
          <p className="text-base leading-relaxed text-ink/80">{brand.name}. One drop at a time.</p>
          {site.contactEmail ? (
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-5 inline-block text-lg font-semibold hover:text-trim"
            >
              {site.contactEmail}
            </a>
          ) : (
            <Link
              to="/contact"
              className="mt-5 inline-block text-lg font-semibold underline-offset-4 hover:text-trim hover:underline"
            >
              Contact
            </Link>
          )}
        </div>

        <nav aria-label="Shop" className="flex flex-col gap-3">
          <h2 className="label-xs mb-2 text-ink/65">Shop</h2>
          {SHOP.map((l) => (
            <Link key={l.hash} to="/" hash={l.hash} className={linkCls}>
              {l.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Help" className="flex flex-col gap-3">
          <h2 className="label-xs mb-2 text-ink/65">Help</h2>
          <Link to="/contact" className={linkCls}>
            Contact
          </Link>
          {HELP.map((slug) => (
            <Link key={slug} to="/info/$slug" params={{ slug }} className={linkCls}>
              {site.policies[slug].title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="label-xs mb-2 text-ink/65">Legal</h2>
          {LEGAL.map((slug) => (
            <Link key={slug} to="/info/$slug" params={{ slug }} className={linkCls}>
              {site.policies[slug].title}
            </Link>
          ))}
          {site.socials.length ? (
            <>
              <h2 className="label-xs mt-6 mb-2 text-ink/65">Follow</h2>
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className={linkCls}>
                  {s.label}
                </a>
              ))}
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-3 px-5 md:px-10">
        <span className="label-xs text-ink/60">
          © {new Date().getFullYear()} {brand.name}
        </span>
        <span className="label-xs text-ink/60">{name}</span>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-6 -mb-[0.2em] text-center font-wall text-[clamp(6rem,27vw,30rem)] leading-[0.78] text-ink/[0.07] select-none"
      >
        {brand.wordmarkTop}
      </p>
    </footer>
  );
}

export function PageShell({
  children,
  title,
  lede,
}: {
  children: ReactNode;
  title: string;
  lede?: string;
}) {
  return (
    <div className="min-h-screen bg-ground text-ink">
      <SiteHeader />
      <main id="main" className="pt-32 md:pt-44">
        <div className="px-5 md:px-10">
          <h1 className="max-w-5xl font-wall text-[clamp(3.5rem,10vw,9rem)]">{title}</h1>
          {lede ? (
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink/80">{lede}</p>
          ) : null}
        </div>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
