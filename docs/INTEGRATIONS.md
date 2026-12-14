# Integrations: commerce, HighLevel, environment

Nothing on this site pretends to sell, take payment or capture leads when it isn't connected. Every integration point fails honestly and says so in the UI.

## What is connected today

| Area | Status | Where |
|---|---|---|
| Supabase ("Cloud") | Client scaffold unchanged; no tables used | `src/integrations/supabase/*`, `.env` (unchanged) |
| Commerce (stock, checkout) | **Not connected.** `previewAdapter` reports no capabilities | `src/commerce/` |
| Lead capture (next-drop signup, contact) | **Ready, not configured.** Posts to a HighLevel inbound webhook once the URL is set | `src/lib/leads.ts` |
| Bag | Works fully on the device (localStorage, per drop) | `src/lib/bag.tsx` |

No existing integration, env value, backend service or auth setup was changed or removed.

## HighLevel lead capture

`submitLead` is a TanStack Start **server function**, so the webhook URL never reaches the browser.

1. In HighLevel, open **Automation → Workflows → New workflow** and use the **Inbound Webhook** trigger. Copy the URL.
2. Set the server environment variable `HIGHLEVEL_LEAD_WEBHOOK_URL` to that URL wherever the site is hosted (AI Studio project settings or the hosting provider's secrets). **Do not commit it**, and do not prefix it with `VITE_`.
3. Map the fields in the workflow's **Create/Update Contact** action. Payload shapes:
   ```jsonc
   // next-drop signup
   { "kind": "signup", "email": "…", "phone": "+1…" /* optional */, "smsConsent": true,
     "dropId": "drop-01", "source": "drop-site", "tags": ["drop-signup", "drop-01", "sms-optin"],
     "submittedAt": "ISO-8601" }
   // contact form
   { "kind": "contact", "name": "…", "email": "…", "topic": "Sizing", "message": "…",
     "source": "drop-site", "tags": ["contact-form"], "submittedAt": "ISO-8601" }
   ```
4. **SMS:** a phone number is only accepted with the consent box ticked. The consent text is `drop.signup.smsConsent` in the drop config; have it reviewed for your region (TCPA / A2P 10DLC in the US) before turning SMS sends on in HighLevel.

Without the variable, the form replies "Signups aren't connected yet, so nothing was sent." It never shows a fake success.

## Commerce adapter

`src/commerce/adapter.ts` is the contract. To go live, implement `CommerceAdapter` against the real backend and export it as `commerce` from `src/commerce/index.ts`:

```ts
export const commerce: CommerceAdapter = highLevelAdapter; // or shopifyAdapter, stripeAdapter…
```

| Method / flag | UI effect |
|---|---|
| `capabilities.checkout` | Bag checkout calls `createCheckout` and redirects to `redirectUrl` |
| `capabilities.buyNow` | "Buy now" appears next to "Add to bag" (single-line checkout) |
| `capabilities.inventory` + `getStock()` | Sold-out sizes are struck through and disabled; low stock is shown only if the backend returns a real quantity |
| `capabilities.restockNotify` | Reserved for per-size restock alerts. Today, sold-out and upcoming states point to the next-drop signup instead |

**Rules for any adapter**

- Re-price and re-validate every line on the server when the checkout is created. Browser prices are hints.
- Return `unknown` stock rather than guessing.
- Only return `{ ok: true }` with a real hosted payment session URL.
- Keep keys server-side (use `createServerFn` as `leads.ts` does). Never put a secret key in a `VITE_` variable.

**Connecting HighLevel Payments.** Create the products and prices in HighLevel (Payments → Products), then either:
- point checkout at a HighLevel order form or funnel checkout per product (simplest; `redirectUrl` is the form URL with the variant preselected); or
- use the HighLevel API from a server function with a Private Integration token to create an order or invoice and redirect to its payment link.

The product and colourway IDs in `src/drops/drop-01.ts` are where you map to HighLevel price IDs. Add a `providerIds` field to `Colorway` when you do.

## Environment variables

| Name | Where | Purpose |
|---|---|---|
| `VITE_SUPABASE_*` | `.env` (existing, unchanged) | Supabase client |
| `HIGHLEVEL_LEAD_WEBHOOK_URL` | Server only, not committed | Lead capture webhook |
