import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("an unknown route returns the branded 404 page and status", async ({
  page,
}) => {
  const response = await page.goto("/unknown-route-for-404-test");

  expect(response?.status()).toBe(404);
  const main = page.getByRole("main", { name: "Page not found" });
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await expect(
    main.getByRole("link", { name: "Home", exact: true }),
  ).toHaveAttribute("href", "/");
  await expect(
    main.getByRole("link", { name: "Services", exact: true }),
  ).toHaveAttribute("href", "/services");
  await expect(
    main.getByRole("link", { name: "Contact", exact: true }),
  ).toHaveAttribute("href", "/contact");

  const accessibilityScan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(accessibilityScan.violations).toEqual([]);

  await page.screenshot({
    path: "test-results/not-found.png",
    fullPage: true,
  });
});
