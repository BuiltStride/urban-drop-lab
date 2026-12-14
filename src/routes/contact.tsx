import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageShell } from "@/components/site-footer";
import { ACTIVE_DROP } from "@/drops";
import { submitLead } from "@/lib/leads";
import { shareImageMeta } from "@/lib/share";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${ACTIVE_DROP.brand.name}` },
      { name: "description", content: `Questions about ${ACTIVE_DROP.name}, sizing or an order.` },
      { property: "og:title", content: `Contact — ${ACTIVE_DROP.brand.name}` },
      {
        property: "og:description",
        content: `Questions about ${ACTIVE_DROP.name}, sizing or an order.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImageMeta,
    ],
  }),
  component: ContactPage,
});

const TOPICS = ["Sizing", "An order", "The drop", "Something else"];

type Status =
  { kind: "idle" } | { kind: "busy" } | { kind: "done" } | { kind: "error"; message: string };

function ContactPage() {
  const [topic, setTopic] = useState(TOPICS[0] ?? "");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const email = ACTIVE_DROP.site.contactEmail;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus({ kind: "busy" });
    try {
      const res = await submitLead({
        data: {
          kind: "contact",
          name: String(f.get("name") ?? ""),
          email: String(f.get("email") ?? ""),
          topic,
          message: String(f.get("message") ?? ""),
        },
      });
      setStatus(res.ok ? { kind: "done" } : { kind: "error", message: res.message });
    } catch {
      setStatus({ kind: "error", message: "Check your details and try again." });
    }
  };

  const field = "glass-field";

  return (
    <PageShell title="Contact" lede="Sizing, an order, or anything about the drop.">
      <div className="grid gap-16 px-5 pt-16 pb-28 md:grid-cols-12 md:px-10">
        {status.kind === "done" ? (
          <p role="status" className="font-head text-5xl md:col-span-7">
            Message sent. We'll reply by email.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-8 md:col-span-7">
            <fieldset>
              <legend className="label-xs text-ink/70">Topic</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={topic === t}
                    onClick={() => setTopic(t)}
                    className={cn(
                      "label-xs glass-press h-11 rounded-full px-5",
                      topic === t ? "bg-ink text-ground hover:bg-ink" : "glass-inset text-ink",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="label-xs text-ink/70">Name</span>
                <input required name="name" autoComplete="name" className={field} />
              </label>
              <label className="flex flex-col gap-2">
                <span className="label-xs text-ink/70">Email</span>
                <input required type="email" name="email" autoComplete="email" className={field} />
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="label-xs text-ink/70">Message</span>
              <textarea required name="message" rows={5} className={cn(field, "resize-y")} />
            </label>
            <button
              type="submit"
              disabled={status.kind === "busy"}
              className="btn-trim w-fit cursor-pointer"
            >
              {status.kind === "busy" ? "Sending…" : "Send message"}
            </button>
            {status.kind === "error" ? (
              <p role="alert" className="text-base text-ink">
                {status.message}
              </p>
            ) : null}
          </form>
        )}
        <aside className="md:col-span-4 md:col-start-9">
          <h2 className="label-xs text-ink/70">Direct</h2>
          {email ? (
            <a
              href={`mailto:${email}`}
              className="mt-3 block text-xl font-semibold hover:text-trim"
            >
              {email}
            </a>
          ) : (
            <p className="mt-3 text-base leading-relaxed text-ink/80">
              A direct email address will be published before launch.
            </p>
          )}
        </aside>
      </div>
    </PageShell>
  );
}
