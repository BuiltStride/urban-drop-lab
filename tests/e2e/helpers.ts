import { expect, type Page, type TestInfo } from "@playwright/test";

/** Collects console errors and page errors; call `assertClean()` at the end of a test. */
export function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  return {
    errors,
    assertClean: () => expect(errors, errors.join("\n")).toEqual([]),
  };
}

/** Load the home page as a returning visitor (short intro) and wait for it to settle. */
export async function openHome(page: Page, opts: { firstVisit?: boolean; query?: string } = {}) {
  if (!opts.firstVisit) {
    await page.addInitScript(() => window.localStorage.setItem("gi.visited.v1", "1"));
  }
  await page.goto(`/${opts.query ?? ""}`, { waitUntil: "networkidle" });
  // Chrome becomes visible once the intro timeline has run.
  await expect(
    page.getByRole("button", { name: /see availability|preview the look|sold out|view piece/i }),
  ).toBeVisible({
    timeout: 8_000,
  });
  await page.waitForTimeout(400);
}

export const isPhone = (info: TestInfo) => (info.project.use.viewport?.width ?? 1440) < 768;

export async function shot(page: Page, info: TestInfo, name: string) {
  await page.screenshot({ path: `tests/e2e/__screens__/${info.project.name}/${name}.png` });
}

/** The visible product name in the hero console. */
export const heroName = (page: Page) => page.locator("h1").first();
