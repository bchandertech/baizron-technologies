import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the footer is complete, accessible, and responsive", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto("/");
    expect(response?.ok()).toBe(true);

    const footer = page.getByRole("contentinfo", { name: "Site footer" });
    await expect(footer).toBeVisible();
    await expect(
      footer.getByRole("navigation", { name: "Service area links" }),
    ).toBeVisible();
    await expect(
      footer.getByRole("navigation", { name: "Legal links" }),
    ).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      0,
    );

    if (width === 320 || width === 1440) {
      const accessibilityScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(accessibilityScan.violations).toEqual([]);
    }

    if (width === 1440) {
      await page.screenshot({
        path: "test-results/footer-desktop.png",
        fullPage: true,
      });
    }

    if (width === 390) {
      await page.screenshot({
        path: "test-results/footer-mobile.png",
        fullPage: true,
      });
    }
  }
});
