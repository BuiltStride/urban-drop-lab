import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Lead capture (next-drop signup, contact messages) → HighLevel.
 *
 * Set HIGHLEVEL_LEAD_WEBHOOK_URL to a HighLevel "Inbound Webhook" workflow
 * trigger URL (Automation → Workflows → Inbound Webhook). The URL stays on the
 * server; the browser never sees it. Without it the form reports that signups
 * aren't connected instead of pretending it worked. See docs/INTEGRATIONS.md.
 */

const lead = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("signup"),
    email: z.string().trim().email().max(254),
    phone: z
      .string()
      .trim()
      .max(32)
      .regex(/^\+?[0-9 ()-]{7,}$/)
      .optional(),
    smsConsent: z.boolean().optional(),
    dropId: z.string().max(64),
  }),
  z.object({
    kind: z.literal("contact"),
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(254),
    topic: z.string().trim().max(60),
    message: z.string().trim().min(1).max(4000),
  }),
]);

export type LeadInput = z.infer<typeof lead>;
export type LeadResult =
  { ok: true } | { ok: false; code: "not_connected" | "rejected"; message: string };

export const submitLead = createServerFn({ method: "POST" })
  .validator(lead)
  .handler(async ({ data }): Promise<LeadResult> => {
    if (data.kind === "signup" && data.phone && !data.smsConsent) {
      return {
        ok: false,
        code: "rejected",
        message: "Tick the box to agree to text alerts, or leave the phone number empty.",
      };
    }
    const url = process.env["HIGHLEVEL_LEAD_WEBHOOK_URL"];
    if (!url) {
      return {
        ok: false,
        code: "not_connected",
        message: "Signups aren't connected yet, so nothing was sent. Please check back soon.",
      };
    }
    const payload = {
      ...data,
      source: "drop-site",
      tags:
        data.kind === "signup"
          ? ["drop-signup", data.dropId, ...(data.phone ? ["sms-optin"] : [])]
          : ["contact-form"],
      submittedAt: new Date().toISOString(),
    };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return { ok: true };
    } catch (error) {
      console.error("[leads] HighLevel webhook failed", error);
      return {
        ok: false,
        code: "rejected",
        message: "That didn't go through. Please try again in a minute.",
      };
    }
  });
