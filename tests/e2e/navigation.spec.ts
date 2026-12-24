import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const navigationLinks = [
  ["Portfolio", "/portfolio"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

test("the header is navigable and responsive across required widths", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");

  const primaryNavigation = page.getByRole("navigation", {
    name: "Primary navigation",
  });

  await expect(primaryNavigation).toBeVisible();
  for (const [label, href] of navigationLinks) {
    await expect(
      primaryNavigation.getByRole("link", { name: label }),
    ).toHaveAttribute("href", href);
  }

  await expect(
    page.getByRole("link", { name: "Request a Quote" }).first(),
  ).toHaveAttribute("href", "/request-a-quote");
  const homeLink = page
    .getByRole("banner")
    .getByRole("link", { name: "Baizron Technology home" });
  await expect
    .poll(() =>
      homeLink.evaluate(
        (link) => new URL((link as HTMLAnchorElement).href).pathname,
      ),
    )
    .toBe("/");

  const desktopA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(desktopA11y.violations).toEqual([]);

  await page.screenshot({
    path: "test-results/header-desktop.png",
    fullPage: true,
  });

  await expect
    .poll(() =>
      page.locator("header").evaluate((header) => {
        return getComputedStyle(header).backgroundImage;
      }),
    )
    .toContain("linear-gradient");
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect
    .poll(() =>
      page
        .locator("header")
        .evaluate((header) => header.getBoundingClientRect().top),
    )
    .toBe(0);
  await expect
    .poll(() =>
      page.locator("header").evaluate((header) => {
        return getComputedStyle(header).backgroundImage;
      }),
    )
    .toContain("linear-gradient");
  await page.evaluate(() => window.scrollTo(0, 0));

  const servicesTrigger = primaryNavigation.getByRole("button", {
    name: "Services",
  });
  await servicesTrigger.hover();
  await expect(
    primaryNavigation.getByRole("link", { name: "All services" }),
  ).toBeVisible();
  await expect(page.locator("#desktop-services-menu")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.screenshot({
    path: "test-results/header-desktop-services.png",
  });
  await page.mouse.move(0, 0);
  await expect(
    primaryNavigation.getByRole("link", { name: "All services" }),
  ).toBeHidden();
  await servicesTrigger.focus();
  await page.keyboard.press("Escape");
  await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(servicesTrigger).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await primaryNavigation
    .getByRole("link", { name: "Website Redesign & Maintenance" })
    .focus();
  await page.keyboard.press("Tab");
  await expect(
    primaryNavigation.getByRole("link", { name: "Portfolio" }),
  ).toBeFocused();
  await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect
      .poll(() =>
        page
          .locator("header")
          .evaluate((header) => header.getBoundingClientRect().top),
      )
      .toBe(0);
    await expect
      .poll(() =>
        page.locator("header").evaluate((header) => {
          return getComputedStyle(header).backgroundImage;
        }),
      )
      .toContain("linear-gradient");
    await page.evaluate(() => window.scrollTo(0, 0));
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );

    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      0,
    );

    if (width < 768) {
      await expect(
        page.getByRole("navigation", { name: "Primary navigation" }),
      ).toBeHidden();
      await expect(
        page.getByRole("button", { name: "Open navigation menu" }),
      ).toBeVisible();
    }
  }
});

test("the mobile menu supports keyboard focus and Escape dismissal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menuButton = page.getByRole("button", {
    name: /navigation menu/,
  });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNavigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });
  await expect(mobileNavigation).toBeVisible();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  const servicesTrigger = mobileNavigation.getByRole("button", {
    name: "Services",
  });
  await expect(servicesTrigger).toBeFocused();
  await servicesTrigger.click();
  await expect(servicesTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    mobileNavigation.getByRole("link", { name: "All services" }),
  ).toBeVisible();
  await expect(page.locator("#mobile-services-menu")).toHaveCSS("opacity", "1");
  await page.screenshot({
    path: "test-results/header-mobile-services.png",
  });
  const expandedMobileA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(expandedMobileA11y.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(servicesTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(servicesTrigger).toBeFocused();
  await expect(
    mobileNavigation.getByRole("link", { name: "All services" }),
  ).toBeHidden();

  await expect(
    mobileNavigation.getByRole("link", { name: "Portfolio" }),
  ).toBeVisible();

  const mobileA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(mobileA11y.violations).toEqual([]);

  await page.screenshot({
    path: "test-results/header-mobile.png",
    fullPage: true,
  });

  await page.keyboard.press("Escape");
  await expect(mobileNavigation).toBeHidden();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByRole("button", { name: "Open navigation menu" }),
  ).toBeFocused();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(mobileNavigation).toBeVisible();
  const reducedMotionTransform = await mobileNavigation.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  expect(reducedMotionTransform).toBe("none");
  const reducedMotionTransition = await mobileNavigation.evaluate(
    (element) => getComputedStyle(element).transitionDuration,
  );
  expect(reducedMotionTransition).toBe("0s");
  await mobileNavigation.getByRole("button", { name: "Services" }).click();
  const reducedMotionSubmenuTransition = await page
    .locator("#mobile-services-menu")
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(reducedMotionSubmenuTransition).toBe("0s");

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const narrowServices = page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("button", { name: "Services" });
  await narrowServices.click();
  const expandedOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(
    expandedOverflow,
    "horizontal overflow with the submenu at 320px",
  ).toBeLessThanOrEqual(0);
  await page.screenshot({
    path: "test-results/header-mobile-services-320.png",
  });
});
