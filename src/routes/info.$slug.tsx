import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site-footer";
import { ACTIVE_DROP, type PolicySlug } from "@/drops";
import { shareImageMeta } from "@/lib/share";

const SLUGS: PolicySlug[] = ["shipping", "returns", "privacy", "terms"];

export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) => {
    const slug = params.slug as PolicySlug;
    if (!SLUGS.includes(slug)) throw notFound();
    return { slug, policy: ACTIVE_DROP.site.policies[slug] };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.policy.title ?? "Info"} — ${ACTIVE_DROP.brand.name}` },
      { name: "description", content: loaderData?.policy.summary ?? "" },
      {
        property: "og:title",
        content: `${loaderData?.policy.title ?? "Info"} — ${ACTIVE_DROP.brand.name}`,
      },
      { property: "og:description", content: loaderData?.policy.summary ?? "" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
  }),
  component: InfoPage,
});

function InfoPage() {
  const { policy } = Route.useLoaderData();
  return (
    <PageShell title={policy.title} lede={policy.summary}>
      <div className="px-5 pt-14 pb-28 md:px-10">
        {policy.body.length ? (
          <div className="flex max-w-[68ch] flex-col gap-5 text-base leading-relaxed text-ink/85">
            {policy.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          <p className="glass-inset max-w-[60ch] rounded-2xl p-5 text-base leading-relaxed text-ink/80">
            The full text has not been published yet. It will be here before launch.
          </p>
        )}
      </div>
    </PageShell>
  );
}
