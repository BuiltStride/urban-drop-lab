import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end QA for the drop site.
 *   bun run test:e2e            → starts the dev server on :5199 and runs every project
 *   BASE_URL=https://… bun run test:e2e   → runs against an already-running site
 * Screenshots land in tests/e2e/__screens__/ (git-ignored) for review.
 */
const PORT = 5199;
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

const desktop = (width: number, height: number) => ({
  ...devices["Desktop Chrome"],
  viewport: { width, height },
});
const phone = (width: number, height: number) => ({
  ...devices["Pixel 7"],
  viewport: { width, height },
  isMobile: true,
  hasTouch: true,
});

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "tests/e2e/.results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: [["list"], ["html", { open: "never", outputFolder: "tests/e2e/.report" }]],
  timeout: 45_000,
  use: {
    baseURL,
    trace: "retain-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "desktop-1440", use: desktop(1440, 900) },
    { name: "desktop-1280", use: desktop(1280, 800) },
    { name: "tablet-768", use: { ...desktop(768, 1024), hasTouch: true } },
    { name: "mobile-390", use: phone(390, 844) },
    { name: "mobile-375", use: phone(375, 812) },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx vite dev --port ${PORT} --strictPort`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
