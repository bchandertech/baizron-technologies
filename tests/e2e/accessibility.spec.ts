import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the current app shell renders and has no automated WCAG violations", async ({
  page,
}) => {
  const response = await page.goto("/");

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle("Baizron Technology");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toHaveAttribute("href", "#main-content");
  await expect(
    page.getByText("LOCAL PREVIEW · NOT FOR PRODUCTION"),
  ).toHaveCount(0);

  const accessibilityScan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(accessibilityScan.violations).toEqual([]);
});

test("the preview layout has no horizontal overflow at required widths", async ({
  page,
}) => {
  for (const viewportWidth of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width: viewportWidth, height: 900 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );

    expect(
      overflow,
      `horizontal overflow at ${viewportWidth}px`,
    ).toBeLessThanOrEqual(0);
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/layout-desktop.png",
    fullPage: true,
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/layout-mobile.png",
    fullPage: true,
  });
});
