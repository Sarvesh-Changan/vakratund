import { mkdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

const screenshotDir = "docs/visual-qa/mobile-v2";
const captures = [
  { path: "/gallery", name: "gallery" },
  { path: "/services", name: "services" },
  { path: "/projects", name: "projects" },
  { path: "/track-record", name: "track-record" },
  { path: "/about", name: "about" },
  { path: "/contact", name: "contact" },
  { path: "/estimate", name: "estimate" },
] as const;

test.describe("mobile v2 design and visual review", () => {
  test.setTimeout(120_000);

  test("captures all requested mobile pages and the footer at target sizes", async ({ page }) => {
    mkdirSync(screenshotDir, { recursive: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    const collection = page.locator('.gallery-collection-grid a[aria-label^="Browse "]').first();
    const categoryHref = await collection.count() ? await collection.getAttribute("href") : "/gallery?category=building-construction";
    await page.screenshot({ path: `${screenshotDir}/gallery-390x844.png`, fullPage: true });
    await page.goto(categoryHref ?? "/gallery?category=building-construction", { waitUntil: "domcontentloaded" });
    await page.screenshot({ path: `${screenshotDir}/gallery-category-390x844.png`, fullPage: true });

    for (const capture of captures.slice(1)) {
      await page.goto(capture.path, { waitUntil: "domcontentloaded" });
      await page.screenshot({ path: `${screenshotDir}/${capture.name}-390x844.png`, fullPage: true });
    }
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.screenshot({ path: `${screenshotDir}/footer-390x844.png`, fullPage: true });

    for (const viewport of [{ width: 320, height: 640 }, { width: 430, height: 932 }]) {
      await page.setViewportSize(viewport);
      for (const route of ["/gallery", "/services", "/projects", "/track-record", "/about", "/contact", "/estimate"]) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await page.screenshot({ path: `${screenshotDir}/${route.slice(1).replaceAll("/", "-") || "home"}-${viewport.width}x${viewport.height}.png`, fullPage: true });
        const widths = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
        expect(widths.document, `${route} at ${viewport.width}`).toBeLessThanOrEqual(widths.viewport);
        expect(widths.body, `${route} body at ${viewport.width}`).toBeLessThanOrEqual(widths.viewport);
      }
    }
  });

  test("gallery cards use two, three, and four columns at the specified breakpoints", async ({ page }) => {
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    const grid = page.locator(".gallery-collection-grid");
    test.skip(!(await grid.count()), "Gallery collection data is not published in this environment.");
    for (const [width, expected] of [[390, 2], [768, 3], [1024, 4]] as const) {
      await page.setViewportSize({ width, height: 844 });
      const columns = await grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
      expect(columns, `${width}px grid column count`).toBe(expected);
    }
  });

  test("gallery filter sheet is keyboard dismissible and filter links preserve URL state", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    const categories = page.locator('.gallery-collection-grid a[aria-label^="Browse "]');
    if (await categories.count() > 1) {
      const lastCategoryHref = await categories.last().getAttribute("href");
      await page.goto(lastCategoryHref ?? "/gallery", { waitUntil: "domcontentloaded" });
      const activeChip = page.locator(".gallery-chip-rail a[aria-current='page']");
      await expect(activeChip).toBeVisible();
      const [chipBounds, railBounds] = await Promise.all([activeChip.boundingBox(), page.locator(".gallery-chip-rail nav").boundingBox()]);
      expect(chipBounds?.x).toBeGreaterThanOrEqual(railBounds?.x ?? 0);
      expect((chipBounds?.x ?? 0) + (chipBounds?.width ?? 0)).toBeLessThanOrEqual((railBounds?.x ?? 0) + (railBounds?.width ?? 0) + 1);
      await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    }
    const filtersButton = page.getByRole("button", { name: "Filters" });
    await filtersButton.click();
    const sheet = page.getByRole("dialog", { name: "Filter gallery" });
    await expect(sheet).toBeVisible();
    await page.keyboard.press("Shift+Tab");
    expect(await sheet.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    await sheet.getByRole("link", { name: "Images" }).click();
    await expect(page).toHaveURL(/mediaType=IMAGE/);
    await page.getByRole("button", { name: "Filters" }).click();
    await expect(page.getByRole("dialog", { name: "Filter gallery" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Filter gallery" })).toBeHidden();
  });

  test("mobile contact bar hides on estimate and while scrolling down, then returns on scroll up", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/gallery", { waitUntil: "domcontentloaded" });
    const bar = page.locator("[data-mobile-contact-bar]");
    await expect(bar).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect.poll(() => bar.evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThan(844);
    await page.evaluate(() => window.scrollTo(0, 450));
    await expect.poll(() => bar.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(844);
    await page.goto("/estimate", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-mobile-contact-bar]")).toHaveCount(0);
  });
});
