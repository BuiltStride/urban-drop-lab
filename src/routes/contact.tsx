import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageShell } from "@/components/site-footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SUDIV" },
      {
        name: "description",
        content:
          "Questions about sizing, shipping or a sold-out piece? Write to the SUDIV studio in Lisbon — we answer every message ourselves.",
      },
      { property: "og:title", content: "Contact — SUDIV" },
      {
        property: "og:description",
        content: "Questions about sizing, shipping or a sold-out piece? Write to the studio.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const TOPICS = ["Sizing", "Shipping", "Sold out piece", "Wholesale"];

function ContactPage() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sent, setSent] = useState(false);

  return (
    <PageShell
      eyebrow="Contact"
      title="Say something. We read all of it."
      lede="Sizing, shipping, a piece that sold out before you got there — write to the studio and one of us will answer."
    >
      <div className="mx-auto mt-20 grid w-full max-w-[1800px] gap-16 px-5 pb-24 md:grid-cols-[1.1fr_1fr] md:px-10">
        <form
          className="flex flex-col gap-8"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message queued — this is a demo store, nothing was sent.");
          }}
        >
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={
                  "label-xs cursor-pointer rounded-full border px-4 py-2.5 transition-colors " +
                  (topic === t
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground")
                }
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <label className="flex flex-col gap-3">
              <span className="label-xs text-muted-foreground/70">Name</span>
              <input
                required
                name="name"
                placeholder="Your name"
                className="w-full border-b border-border bg-transparent pb-3 text-base text-foreground placeholder:text-muted-foreground/40 focus:border-foreground focus:outline-hidden"
              />
            </label>
            <label className="flex flex-col gap-3">
              <span className="label-xs text-muted-foreground/70">Email</span>
              <input
                required
                type="email"
                name="email"
                placeholder="you@email.com"
                className="w-full border-b border-border bg-transparent pb-3 text-base text-foreground placeholder:text-muted-foreground/40 focus:border-foreground focus:outline-hidden"
              />
            </label>
          </div>

          <label className="flex flex-col gap-3">
            <span className="label-xs text-muted-foreground/70">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder={`About: ${topic}`}
              className="w-full resize-none border-b border-border bg-transparent pb-3 text-base text-foreground placeholder:text-muted-foreground/40 focus:border-foreground focus:outline-hidden"
            />
          </label>

          <button
            type="submit"
            className="label-xs w-fit cursor-pointer rounded-full border border-foreground/55 px-7 py-3.5 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
          >
            {sent ? "Send another" : "Send message"}
          </button>
        </form>

        <aside className="flex flex-col gap-10 border-t border-border/60 pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-14">
          <div className="flex flex-col gap-3">
            <span className="label-xs text-muted-foreground/60">Email</span>
            <a
              href="mailto:studio@sudiv.example"
              className="font-serif text-2xl text-foreground transition-colors hover:text-accent"
            >
              studio@sudiv.example
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="label-xs text-muted-foreground/60">Studio</span>
            <p className="text-base leading-relaxed text-muted-foreground">
              Rua da Prata 84
              <br />
              1100-052 Lisbon
              <br />
              Portugal
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="label-xs text-muted-foreground/60">Hours</span>
            <p className="text-base leading-relaxed text-muted-foreground">
              Mon – Fri, 10:00 – 18:00 WET
              <br />
              Replies within two working days.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="label-xs text-muted-foreground/60">Shipping</span>
            <p className="text-base leading-relaxed text-muted-foreground">
              EU-wide, 2 – 5 days. Free over €150.
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
