import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SUDIV" },
      {
        name: "description",
        content:
          "SUDIV is a small streetwear studio in Lisbon cutting heavyweight basics in fixed runs. No restocks, no seasons, no filler.",
      },
      { property: "og:title", content: "About — SUDIV" },
      {
        property: "og:description",
        content: "A small streetwear studio in Lisbon cutting heavyweight basics in fixed runs.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  { label: "Founded", value: "2024" },
  { label: "Studio", value: "Lisbon, PT" },
  { label: "Printing", value: "Hand, water-based" },
  { label: "Runs", value: "40 – 200 pieces" },
];

const NOTES = [
  {
    n: "01",
    title: "One drop at a time",
    body: "We release when the samples are right, not when the calendar says so. Drop 01 took eleven months and four rounds of sampling before a single piece went on the rail.",
  },
  {
    n: "02",
    title: "Weight over graphics",
    body: "A print only looks good on fabric that can carry it. Everything starts at 280gsm and goes up from there — blanks you can feel through the bag.",
  },
  {
    n: "03",
    title: "Small, on purpose",
    body: "Runs stay between forty and two hundred pieces. Small enough that we can check every print by hand, big enough that the studio keeps its lights on.",
  },
];

function AboutPage() {
  return (
    <PageShell
      eyebrow="The studio"
      title="A rail, a heat press, and a rule we do not break."
      lede="SUDIV is a two-person studio in Lisbon. We cut heavyweight basics in fixed runs, print them by hand, and never make them again."
    >
      <div className="mx-auto mt-20 w-full max-w-[1800px] px-5 md:px-10">
        <div className="grid grid-cols-2 gap-y-8 border-y border-border/60 py-10 md:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-2">
              <span className="label-xs text-muted-foreground/60">{fact.label}</span>
              <span className="font-serif text-2xl text-foreground">{fact.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-16">
          {NOTES.map((note) => (
            <div
              key={note.n}
              className="grid gap-6 border-b border-border/40 pb-14 md:grid-cols-[120px_1fr_1.2fr] md:gap-10"
            >
              <span className="label-xs text-accent">{note.n}</span>
              <h2 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
                {note.title}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                {note.body}
              </p>
            </div>
          ))}
        </div>

        <blockquote className="mt-20 max-w-3xl border-l-2 border-accent pl-6 md:pl-10">
          <p className="font-serif text-3xl leading-tight text-foreground md:text-5xl">
            “If you can buy it again next month, it was never a drop.”
          </p>
          <footer className="label-xs mt-6 text-muted-foreground">— Studio notes, Drop 01</footer>
        </blockquote>
      </div>
    </PageShell>
  );
}
