import { createFileRoute } from "@tanstack/react-router";
import { Hero, Preloader } from "@/components/drop/hero";
import { Campaign } from "@/components/drop/sections/campaign";
import { Collection } from "@/components/drop/sections/collection";
import { Craft } from "@/components/drop/sections/craft";
import { DropIntro } from "@/components/drop/sections/drop-intro";
import { Lookbook } from "@/components/drop/sections/lookbook";
import { NextDrop } from "@/components/drop/sections/next-drop";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ACTIVE_DROP, getLooks } from "@/drops";

const LOOKS = getLooks(ACTIVE_DROP);
const FIRST = LOOKS[0]?.colorway.media;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${ACTIVE_DROP.brand.name} — ${ACTIVE_DROP.name}` },
      { name: "description", content: `${ACTIVE_DROP.headline} ${ACTIVE_DROP.lede}` },
      { property: "og:title", content: `${ACTIVE_DROP.brand.name} — ${ACTIVE_DROP.name}` },
      { property: "og:description", content: ACTIVE_DROP.lede },
      { property: "og:type", content: "website" },
      ...(FIRST ? [{ property: "og:image", content: FIRST.plate.src }] : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: FIRST
      ? [{ rel: "preload", as: "image", href: FIRST.front.src, fetchPriority: "high" }]
      : [],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Preloader />
      <SiteHeader overlay />
      <main id="main">
        <Hero />
        <DropIntro />
        <Collection />
        <Campaign />
        <Lookbook />
        <Craft />
        <NextDrop />
      </main>
      <SiteFooter />
    </>
  );
}
