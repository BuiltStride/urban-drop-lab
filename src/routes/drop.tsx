import { createFileRoute } from "@tanstack/react-router";
import { Collection } from "@/components/drop/sections/collection";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ACTIVE_DROP } from "@/drops";
import { shareImageMeta } from "@/lib/share";

export const Route = createFileRoute("/drop")({
  head: () => ({
    meta: [
      { title: `${ACTIVE_DROP.name}: every look — ${ACTIVE_DROP.brand.name}` },
      { name: "description", content: ACTIVE_DROP.lede },
      { property: "og:title", content: `${ACTIVE_DROP.name} — ${ACTIVE_DROP.brand.name}` },
      { property: "og:description", content: ACTIVE_DROP.lede },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
  }),
  component: DropPage,
});

function DropPage() {
  return (
    <div className="min-h-screen bg-ground text-ink">
      <SiteHeader />
      <main id="main" className="pt-16 md:pt-20">
        <Collection heading={ACTIVE_DROP.name} level={1} />
      </main>
      <SiteFooter />
    </div>
  );
}
