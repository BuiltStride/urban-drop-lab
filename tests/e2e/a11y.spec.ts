import { expect, test } from "@playwright/test";
import { openHome, shot, watchConsole } from "./helpers";

test.describe("accessibility and reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("reduced motion: content is visible immediately and switching still works", async ({
    page,
  }, info) => {
    const c = watchConsole(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1").first()).toBeVisible({ timeout: 2_000 });
    await expect(page.getByRole("button", { name: /see availability/i })).toBeVisible();
    // Content is visible before hydration; interaction needs the app to have hydrated.
    await page.waitForLoadState("networkidle");
    await page.getByRole("button", { name: "Next look" }).click();
    await expect(page.getByText(/look 2 of 6/i)).toBeAttached();
    // Pinned scroll sections are not pinned under reduced motion.
    await page.locator("#lookbook").scrollIntoViewIfNeeded();
    await expect(
      page
        .locator("#lookbook")
        .getByRole("button", { name: /shop this look/i })
        .first(),
    ).toBeVisible();
    await shot(page, info, "reduced-motion");
    c.assertClean();
  });

  test("keyboard: skip to the CTA, open the panel, close it, focus returns", async ({
    page,
  }, info) => {
    test.skip((info.project.use.viewport?.width ?? 0) < 768, "desktop keyboard path");
    await openHome(page);
    const cta = page.getByRole("button", { name: /see availability/i });
    await cta.focus();
    await expect(cta).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(cta).toBeFocused();
  });

  test("every image has alt text or is marked decorative", async ({ page }) => {
    await openHome(page);
    const missing = await page.$$eval("img", (imgs) =>
      imgs.filter((i) => !i.hasAttribute("alt")).map((i) => i.getAttribute("src")),
    );
    expect(missing).toEqual([]);
  });

  test("interactive controls meet a 40px touch target on phones", async ({ page }, info) => {
    test.skip((info.project.use.viewport?.width ?? 1440) >= 768, "phones only");
    await openHome(page);
    for (const name of ["Next look", "Previous look"]) {
      const b = (await page.getByRole("button", { name }).boundingBox())!;
      expect(Math.min(b.width, b.height)).toBeGreaterThanOrEqual(40);
    }
  });
});
