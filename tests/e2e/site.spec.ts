import { expect, test } from "@playwright/test";
import { isPhone, openHome, shot, watchConsole } from "./helpers";

test.describe("scroll sections and pages", () => {
  test("every section is reachable and renders content", async ({ page }, info) => {
    const c = watchConsole(page);
    await openHome(page);
    for (const id of ["drop", "collection", "campaign", "lookbook", "craft", "next-drop"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await expect(page.locator(`#${id}`)).toBeVisible();
      await shot(page, info, `section-${id}`);
    }
    await expect(page.locator("footer")).toContainText(/shipping/i);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    c.assertClean();
  });

  test("collection tile turns to the back without hover", async ({ page }, info) => {
    await openHome(page);
    const turn = page.getByRole("button", { name: /show back of flame tracksuit, charcoal/i });
    await turn.scrollIntoViewIfNeeded();
    if (isPhone(info)) await turn.tap();
    else {
      await turn.focus();
      await page.keyboard.press("Enter");
    }
    await expect(
      page.getByRole("button", { name: /show front of flame tracksuit, charcoal/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("lookbook opens a look's availability", async ({ page }) => {
    await openHome(page);
    const shop = page
      .locator("#lookbook")
      .getByRole("button", { name: /shop this look/i })
      .first();
    await shop.scrollIntoViewIfNeeded();
    await shop.click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("signup without an integration says so honestly", async ({ page }) => {
    await openHome(page);
    const section = page.locator("#next-drop");
    await section.scrollIntoViewIfNeeded();
    await section.getByLabel(/email/i).fill("qa@example.com");
    await section.getByRole("button", { name: /get early access/i }).click();
    // With HIGHLEVEL_LEAD_WEBHOOK_URL unset (the default in dev), nothing is sent and the form says so.
    await expect(section.getByRole("alert").or(section.getByRole("status"))).toBeVisible({
      timeout: 10_000,
    });
  });

  test("a phone number requires SMS consent", async ({ page }) => {
    await openHome(page);
    const section = page.locator("#next-drop");
    await section.scrollIntoViewIfNeeded();
    await section.getByLabel(/phone/i).fill("+1 555 010 0000");
    await expect(section.getByRole("checkbox")).toBeVisible();
    await expect(section.getByRole("checkbox")).toHaveAttribute("required", "");
  });

  test("menu opens, traps focus and closes with Escape", async ({ page }) => {
    await openHome(page);
    await page.getByRole("button", { name: /menu/i }).click();
    const menu = page.getByRole("dialog");
    await expect(menu.getByRole("link", { name: /lookbook/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });

  test("policy, contact and drop pages render", async ({ page }) => {
    const c = watchConsole(page);
    for (const [path, text] of [
      ["/info/shipping", /shipping/i],
      ["/info/returns", /returns/i],
      ["/info/privacy", /privacy/i],
      ["/info/terms", /terms/i],
      ["/contact", /contact/i],
      ["/drop", /drop 01/i],
    ] as const) {
      await page.goto(path, { waitUntil: "networkidle" });
      await expect(page.getByRole("heading", { level: 1 })).toContainText(text);
    }
    c.assertClean();
  });

  test("mobile has a sticky purchase bar on the product page", async ({ page }, info) => {
    test.skip(!isPhone(info), "phones only");
    await page.goto("/shop/flame-tracksuit", { waitUntil: "networkidle" });
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(400);
    await expect(page.getByRole("button", { name: /add to bag/i }).last()).toBeInViewport();
  });
});

test.describe("drop states (dev override)", () => {
  // `?drop-state=` only works on dev builds; against a production build the
  // live state wins, so these tests skip rather than fail.
  const skipUnlessOverridden = async (page: import("@playwright/test").Page) => {
    const live = await page.getByRole("button", { name: /see availability/i }).count();
    test.skip(live > 0, "drop-state override is dev-only; this build ignores it");
  };

  test("upcoming shows the launch notice and blocks purchase", async ({ page }) => {
    await openHome(page, { query: "?drop-state=upcoming" });
    await skipUnlessOverridden(page);
    await expect(page.getByText(/launch date to be announced|opens/i).first()).toBeVisible();
    await page.getByRole("button", { name: /preview the look/i }).click();
    await expect(page.getByRole("dialog").getByRole("button", { name: /add to bag/i })).toHaveCount(
      0,
    );
  });

  test("sold out disables purchase", async ({ page }) => {
    await openHome(page, { query: "?drop-state=sold_out" });
    await skipUnlessOverridden(page);
    await page
      .getByRole("button", { name: /sold out/i })
      .first()
      .click();
    const panel = page.getByRole("dialog");
    await expect(panel.getByRole("button", { name: /add to bag/i })).toHaveCount(0);
    // The way forward is the next-drop signup, never a fake waitlist count.
    await panel
      .getByRole("button", { name: /get drop alerts/i })
      .first()
      .click();
    await expect(page.locator("#next-drop")).toBeInViewport({ timeout: 6_000 });
  });
});
