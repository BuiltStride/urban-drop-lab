import { expect, test } from "@playwright/test";
import { openHome, shot, watchConsole } from "./helpers";

test.describe("availability panel and bag", () => {
  test("panel opens from the CTA with product, colour, size and honest stock copy", async ({
    page,
  }, info) => {
    const c = watchConsole(page);
    await openHome(page);
    await page.getByRole("button", { name: /see availability/i }).click();
    const panel = page.getByRole("dialog");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("heading", { name: /flame tracksuit/i })).toBeVisible();
    await expect(panel.getByText("$125", { exact: true }).first()).toBeVisible();
    await expect(panel.getByText(/preview price/i)).toHaveCount(0);
    // No invented inventory: stock is only ever confirmed at checkout.
    await expect(panel.getByText(/sizes are shown for preview/i)).toBeVisible();
    await expect(
      panel.getByText(/only \d+ left|selling fast|\d+ (people|others) viewing/i),
    ).toHaveCount(0);
    // Buy now is not offered while checkout isn't connected.
    await expect(panel.getByRole("button", { name: /buy now/i })).toHaveCount(0);
    await shot(page, info, "panel");
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    c.assertClean();
  });

  test("adding without a size asks for one; colour switch updates the selection", async ({
    page,
  }) => {
    await openHome(page);
    await page.getByRole("button", { name: /see availability/i }).click();
    const panel = page.getByRole("dialog");
    await panel
      .getByRole("button", { name: /add to bag/i })
      .first()
      .click();
    await expect(panel.getByRole("alert")).toContainText(/size/i);
    await panel.locator("label").filter({ hasText: "Forest / Ember" }).click();
    await expect(panel.locator("legend").filter({ hasText: /colour/i })).toContainText(/forest/i);
    await panel.getByRole("radio", { name: /^L$/ }).click();
    await expect(panel.getByRole("radio", { name: /^L$/ })).toHaveAttribute("aria-checked", "true");
  });

  test("bag: add, change quantity, persist across reload, remove", async ({ page }, info) => {
    await openHome(page);
    await page.getByRole("button", { name: /see availability/i }).click();
    const panel = page.getByRole("dialog");
    await panel.getByRole("radio", { name: /^M$/ }).click();
    await panel.getByRole("button", { name: "Increase quantity" }).click();
    await panel
      .getByRole("button", { name: /add to bag/i })
      .first()
      .click();
    await expect(panel.getByRole("status").filter({ hasText: /added/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: /^bag/i })).toContainText("2");

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByRole("button", { name: /^bag/i })).toContainText("2", {
      timeout: 8_000,
    });

    await page.getByRole("button", { name: /^bag/i }).click();
    const bag = page.getByRole("dialog");
    await expect(bag.getByText(/charcoal \/ ember · size m/i)).toBeVisible();
    await expect(bag.getByText("$250").first()).toBeVisible();
    await bag.getByRole("button", { name: /decrease quantity of/i }).click();
    await expect(bag.getByText("$125").first()).toBeVisible();
    await shot(page, info, "bag");

    // Checkout is honest: no fake success, the bag stays.
    await bag.getByRole("button", { name: /checkout/i }).click();
    await expect(bag.getByRole("status")).toContainText(/isn't connected/i);
    await expect(bag.getByText(/order (placed|confirmed)|thank you for your order/i)).toHaveCount(
      0,
    );

    await bag.getByRole("button", { name: /remove/i }).click();
    await expect(bag.getByText(/nothing in here yet/i)).toBeVisible();
  });

  test("product page renders for a deep link with a colourway", async ({ page }) => {
    const c = watchConsole(page);
    await page.goto("/shop/flame-short-set?c=red-bone", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: /flame short set/i })).toBeVisible();
    await expect(page.locator("legend").filter({ hasText: /colour/i })).toContainText(/red/i);
    c.assertClean();
  });
});
