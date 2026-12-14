import { expect, test } from "@playwright/test";
import { heroName, isPhone, openHome, shot, watchConsole } from "./helpers";

test.describe("hero", () => {
  test("loads with the first look, no console errors, no horizontal overflow", async ({
    page,
  }, info) => {
    const c = watchConsole(page);
    await openHome(page, { firstVisit: true });
    await expect(heroName(page)).toContainText(/flame tracksuit/i);
    await expect(page.getByText(/01\s*\/\s*06/).first()).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    // The CTA and the prev/next controls sit inside the first viewport.
    const cta = await page.getByRole("button", { name: /see availability/i }).boundingBox();
    const vh = page.viewportSize()!.height;
    expect(cta && cta.y + cta.height).toBeLessThanOrEqual(vh);
    await shot(page, info, "hero");
    c.assertClean();
  });

  test("next / previous buttons switch looks and wrap around", async ({ page }) => {
    await openHome(page);
    const next = page.getByRole("button", { name: "Next look" });
    const prev = page.getByRole("button", { name: "Previous look" });
    await next.click();
    await expect(page.getByText(/look 2 of 6/i)).toBeAttached();
    await prev.click();
    await prev.click();
    await expect(page.getByText(/look 6 of 6/i)).toBeAttached();
    await expect(heroName(page)).toContainText(/flame skirt set/i, { timeout: 4_000 });
  });

  test("rapid input settles on the right look with one garment on stage", async ({ page }) => {
    await openHome(page);
    const next = page.getByRole("button", { name: "Next look" });
    for (let i = 0; i < 9; i++) await next.click({ delay: 10 });
    await expect(page.getByText(/look 4 of 6/i)).toBeAttached();
    await page.waitForTimeout(1600);
    const garments = page.locator("[data-look]");
    await expect(garments).toHaveCount(1);
    await expect(heroName(page)).toContainText(/flame short set/i);
  });

  test("arrow keys browse looks", async ({ page }, info) => {
    test.skip(isPhone(info), "keyboard browsing is a desktop affordance");
    await openHome(page);
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText(/look 2 of 6/i)).toBeAttached();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText(/look 1 of 6/i)).toBeAttached();
  });

  test("look ticks jump directly to a look", async ({ page }) => {
    await openHome(page);
    await page.getByRole("button", { name: /^Look 5:/ }).click();
    await expect(page.getByText(/look 5 of 6/i)).toBeAttached();
  });

  test("swipe on the stage switches looks", async ({ page }, info) => {
    test.skip(!isPhone(info), "touch swipe is checked on phones");
    await openHome(page);
    const stage = page.getByRole("region", { name: /drop 01 looks/i });
    const box = (await stage.boundingBox())!;
    const y = box.y + box.height * 0.45;
    // Pointer-events swipe (the stage listens to pointer events, which touch also fires).
    await page.mouse.move(box.x + box.width * 0.8, y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++)
      await page.mouse.move(box.x + box.width * (0.8 - i * 0.07), y, { steps: 2 });
    await page.mouse.up();
    await expect(page.getByText(/look 2 of 6/i)).toBeAttached();
  });

  test("background colour follows the active look", async ({ page }) => {
    await openHome(page);
    const field = () =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue("--field").trim(),
      );
    const first = await field();
    await page.getByRole("button", { name: /^Look 3:/ }).click();
    await expect.poll(field).not.toBe(first);
  });
});
