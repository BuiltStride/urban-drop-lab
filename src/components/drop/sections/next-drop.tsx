import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useDrop } from "@/drops/drop-context";
import { RevealLines } from "@/motion/primitives";
import { submitLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

type Status =
  { kind: "idle" } | { kind: "busy" } | { kind: "done" } | { kind: "error"; message: string };

/**
 * SECTION 6 — THE NEXT DROP. The page's one full-colour field: the trim colour
 * takes the whole section. Email is required, phone is optional and needs
 * explicit consent. Posts to HighLevel through the server (see lib/leads.ts).
 */
export function NextDrop() {
  const { drop } = useDrop();
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus({ kind: "busy" });
    try {
      const res = await submitLead({
        data: {
          kind: "signup",
          email: String(form.get("email") ?? ""),
          phone: phone.trim() ? phone.trim() : undefined,
          smsConsent: form.get("sms") === "on",
          dropId: drop.id,
        },
      });
      setStatus(res.ok ? { kind: "done" } : { kind: "error", message: res.message });
    } catch {
      setStatus({
        kind: "error",
        message: "Check the email address and phone number, then try again.",
      });
    }
  };

  const field =
    "w-full border-0 border-b-2 border-on-trim/40 bg-transparent py-3 text-xl font-semibold text-on-trim placeholder:text-on-trim/60 focus:border-on-trim focus:outline-none";

  return (
    <section
      id="next-drop"
      aria-labelledby="next-title"
      className="relative overflow-hidden bg-trim px-5 py-24 text-on-trim md:px-10 md:py-36 [&_:focus-visible]:outline-on-trim"
    >
      <RevealLines as="h2" className="font-wall text-[clamp(4.5rem,17vw,17rem)]">
        <span id="next-title">{drop.signup.title}</span>
      </RevealLines>

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
        <p className="max-w-[36ch] text-xl leading-relaxed font-medium md:col-span-5">
          {drop.signup.body}
        </p>

        {status.kind === "done" ? (
          <div role="status" className="md:col-span-6 md:col-start-7">
            <p className="font-head text-5xl">You're on the list.</p>
            <p className="mt-4 text-lg">We'll send the date before anyone else hears it.</p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="flex flex-col gap-6 md:col-span-6 md:col-start-7"
            noValidate={false}
          >
            <label className="flex flex-col gap-1">
              <span className="label-xs">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={field}
              />
            </label>
            {drop.signup.sms ? (
              <label className="flex flex-col gap-1">
                <span className="label-xs">Phone, for text alerts (optional)</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+1 555 000 0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={field}
                />
              </label>
            ) : null}
            {drop.signup.sms && phone.trim() ? (
              <label className="flex items-start gap-3 text-sm leading-relaxed">
                <input
                  name="sms"
                  type="checkbox"
                  required
                  className="mt-1 size-5 shrink-0 accent-[var(--on-trim)]"
                />
                <span>{drop.signup.smsConsent}</span>
              </label>
            ) : null}
            <button
              type="submit"
              disabled={status.kind === "busy"}
              className={cn(
                "mt-2 inline-flex min-h-14 cursor-pointer items-center justify-between gap-4 bg-on-trim px-6 text-sm font-bold tracking-[0.14em] text-trim uppercase transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70",
              )}
            >
              {status.kind === "busy" ? "Sending…" : "Get early access"}
              <ArrowRight aria-hidden className="size-5" />
            </button>
            {status.kind === "error" ? (
              <p role="alert" className="text-base font-semibold">
                {status.message}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </section>
  );
}
