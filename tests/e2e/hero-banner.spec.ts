import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ video: "on" });

const heroImages = [
  "/images/hero/sceen-1.webp",
  "/images/hero/sceen-2.webp",
  "/images/hero/sceen-3.webp",
  "/images/hero/screen-4.webp",
] as const;

test("the Homepage uses a continuous 3D artwork wall with a paused fallback", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto("/");
    expect(response?.ok()).toBe(true);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
      }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "We build high-performance websites, scalable web applications and intelligent SEO strategies to help businesses boost their digital visibility and grow worldwide.",
      ),
    ).toBeVisible();
    const supportingCopyStyles = await page
      .getByText(
        "We build high-performance websites, scalable web applications and intelligent SEO strategies to help businesses boost their digital visibility and grow worldwide.",
      )
      .evaluate((paragraph) => {
        const styles = getComputedStyle(paragraph);
        return {
          color: styles.color,
          fontWeight: styles.fontWeight,
          fontSize: Number.parseFloat(styles.fontSize),
          lineHeight: Number.parseFloat(styles.lineHeight),
          maxWidth: styles.maxWidth,
          textShadow: styles.textShadow,
        };
      });
    expect(supportingCopyStyles.color).toBe("rgb(255, 255, 255)");
    expect(supportingCopyStyles.fontWeight).toBe("500");
    expect(supportingCopyStyles.fontSize).toBeGreaterThanOrEqual(18);
    expect(supportingCopyStyles.fontSize).toBeLessThanOrEqual(20);
    expect(
      supportingCopyStyles.lineHeight / supportingCopyStyles.fontSize,
    ).toBeCloseTo(1.6, 2);
    const supportingCopyMaxWidth = Number.parseFloat(
      supportingCopyStyles.maxWidth,
    );
    expect(supportingCopyMaxWidth).toBeLessThanOrEqual(640);
    if (width > 600) {
      expect(supportingCopyMaxWidth).toBeGreaterThanOrEqual(580);
    }
    expect(supportingCopyStyles.textShadow).toContain("5, 12, 31");
    const title = page.getByRole("heading", {
      level: 1,
      name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
    });
    const titleColors = await title
      .locator("span")
      .evaluateAll((spans) =>
        spans.map((span) => getComputedStyle(span).color),
      );
    expect(titleColors).toEqual([
      "rgb(255, 254, 250)",
      "rgb(232, 213, 163)",
      "rgb(232, 213, 163)",
    ]);
    const titleWeights = await title
      .locator("span")
      .evaluateAll((spans) =>
        spans.map((span) => getComputedStyle(span).fontWeight),
      );
    expect(titleWeights).toEqual(["700", "800", "800"]);
    const wall = page.locator(
      '[aria-label="Animated vertical technology artwork"]',
    );
    await expect(wall).toBeVisible();
    await expect(wall.locator('img[src^="/images/hero/"]')).toHaveCount(24);
    const wallBounds = await wall.boundingBox();
    expect(wallBounds?.x).toBe(0);
    expect(wallBounds?.width).toBe(width);
    const wallSceneBounds = await wall.locator(":scope > div").boundingBox();
    expect(wallSceneBounds?.x).toBeLessThan(0);
    expect(
      (wallSceneBounds?.x ?? 0) + (wallSceneBounds?.width ?? 0),
    ).toBeGreaterThan(width);
    const layerStyles = await wall.evaluate((element) => {
      const section = element.closest("section");
      const contentLayer = section?.children[2];
      const columns = Array.from(element.firstElementChild?.children ?? []);
      const overlayStyles = section
        ? getComputedStyle(section, "::before")
        : null;
      const copyOverlayStyles =
        section && contentLayer
          ? getComputedStyle(contentLayer.children[0], "::before")
          : null;

      return {
        overlay: overlayStyles?.backgroundImage ?? "",
        overlayInsets: overlayStyles
          ? [
              overlayStyles.top,
              overlayStyles.right,
              overlayStyles.bottom,
              overlayStyles.left,
            ]
          : [],
        copyOverlay: copyOverlayStyles?.backgroundImage ?? "",
        wallZIndex: getComputedStyle(element).zIndex,
        contentZIndex: contentLayer
          ? getComputedStyle(contentLayer).zIndex
          : "",
        columnAnimations: columns.map(
          (column) => getComputedStyle(column).animationName,
        ),
      };
    });
    expect(layerStyles.overlay).toContain("0.86");
    expect(layerStyles.overlay).toContain("0.74");
    expect(layerStyles.overlay).toContain("0.56");
    expect(layerStyles.overlayInsets).toEqual(["0px", "0px", "0px", "0px"]);
    expect(layerStyles.copyOverlay).toBe("none");
    expect(layerStyles.wallZIndex).toBe("0");
    expect(layerStyles.contentZIndex).toBe("2");
    expect(layerStyles.columnAnimations).toHaveLength(3);
    expect(
      layerStyles.columnAnimations.every((animation) =>
        animation.endsWith("wall-up"),
      ),
    ).toBe(true);
    const headerStyles = await page.locator("header").evaluate((header) => {
      const styles = getComputedStyle(header);
      return {
        backgroundImage: styles.backgroundImage,
        backgroundColor: styles.backgroundColor,
        borderBottomWidth: styles.borderBottomWidth,
        boxShadow: styles.boxShadow,
      };
    });
    expect(headerStyles.backgroundImage).toContain("linear-gradient");
    expect(headerStyles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(headerStyles.borderBottomWidth).toBe("0px");
    expect(headerStyles.boxShadow).toBe("none");
    const headerBounds = await page.locator("header").boundingBox();
    const heroBounds = await page
      .getByRole("region", {
        name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
      })
      .boundingBox();
    if (!headerBounds || !heroBounds) {
      throw new Error("Header or Hero bounds are unavailable.");
    }
    expect(headerBounds.y).toBe(0);
    expect(heroBounds.y).toBe(0);
    expect(headerBounds.height).toBeLessThan(heroBounds.height);
    await expect(
      page.getByRole("button", { name: /next artwork|previous artwork/i }),
    ).toHaveCount(0);
    const motionControl = page.getByRole("button", {
      name: "Pause Hero animation",
    });
    await expect(motionControl).toBeVisible();
    const motionControlSize = await motionControl.evaluate((button) => {
      const buttonStyles = getComputedStyle(button);
      const indicatorStyles = getComputedStyle(button, "::before");
      return {
        targetWidth: buttonStyles.width,
        targetHeight: buttonStyles.height,
        indicatorWidth: indicatorStyles.width,
        indicatorHeight: indicatorStyles.height,
      };
    });
    expect(motionControlSize).toEqual({
      targetWidth: "44px",
      targetHeight: "44px",
      indicatorWidth: "26px",
      indicatorHeight: "26px",
    });
    const motionControlBounds = await motionControl.boundingBox();
    expect(motionControlBounds?.y).toBeGreaterThan(headerBounds.height);
    const hero = page.getByRole("region", {
      name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
    });
    await expect(
      hero.getByRole("link", { name: /Request a Quote|Contact/ }),
    ).toHaveCount(0);
    await expect(
      hero.getByText(
        /Preview artwork only\. Embedded claims and third-party marks need review/,
      ),
    ).toHaveCount(0);
    await expect(hero.getByText("Draft preview")).toHaveCount(0);
    const submitColors = await hero
      .getByRole("button", { name: "Submit" })
      .evaluate((button) => {
        const styles = getComputedStyle(button);
        return { background: styles.backgroundColor, color: styles.color };
      });
    expect(submitColors).toEqual({
      background: "rgb(217, 188, 114)",
      color: "rgb(16, 26, 45)",
    });
    const footerBorderWidth = await page
      .getByRole("contentinfo")
      .evaluate((footer) => getComputedStyle(footer).borderTopWidth);
    expect(footerBorderWidth).toBe("0px");
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Request a Free Consultation",
      }),
    ).toBeVisible();
    const formBorderWidth = await page
      .getByRole("form", { name: "Request a Free Consultation" })
      .evaluate((form) => getComputedStyle(form).borderTopWidth);
    expect(formBorderWidth).toBe("5px");
    await expect(page.getByLabel(/^Name/)).toBeVisible();
    await expect(page.getByPlaceholder("Enter your full name")).toBeVisible();
    await expect(
      page.getByPlaceholder("Enter your company name (optional)"),
    ).toBeVisible();
    await expect(page.getByPlaceholder("you@example.com")).toBeVisible();
    await expect(
      page.getByPlaceholder("Enter your phone number"),
    ).toBeVisible();
    const nameField = page.getByLabel(/^Name/);
    await nameField.focus();
    const nameFocusStyles = await nameField.evaluate((input) => {
      const styles = getComputedStyle(input);
      return {
        background: styles.backgroundColor,
        borderRadius: styles.borderRadius,
        minHeight: styles.minHeight,
        boxShadow: styles.boxShadow,
      };
    });
    expect(nameFocusStyles).toEqual({
      background: "rgb(255, 254, 250)",
      borderRadius: "8px",
      minHeight: "44px",
      boxShadow: expect.stringContaining("rgba(217, 188, 114, 0.22)"),
    });
    await nameField.evaluate((input) => (input as HTMLInputElement).blur());
    await expect(page.getByLabel("Company Name")).toBeVisible();
    await expect(page.getByLabel(/email address/i)).toBeVisible();
    await expect(page.getByLabel(/phone number/i)).toBeVisible();
    await expect(page.getByRole("combobox")).toHaveCount(0);
    await expect(page.getByLabel(/project requirements/i)).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();

    if (width >= 1024) {
      const visibleHeroHeight = heroBounds.height - headerBounds.height;
      expect(visibleHeroHeight).toBeGreaterThanOrEqual(600);
      expect(visibleHeroHeight).toBeLessThanOrEqual(650);
      const verticalPadding = await page
        .getByRole("region", {
          name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
        })
        .evaluate((section) => {
          const layout = getComputedStyle(section.children[2]);
          const headerHeight = document
            .querySelector("header")
            ?.getBoundingClientRect().height;
          return Number.parseFloat(layout.paddingTop) - (headerHeight ?? 0);
        });
      expect(verticalPadding).toBe(28);
      const foregroundTransforms = await page
        .getByRole("region", {
          name: "Transform Your Business with Expert Web Development & AI-Driven SEO",
        })
        .evaluate((section) => {
          const layout = section.children[2];
          return [layout.children[0], layout.children[1]].map(
            (element) => getComputedStyle(element).transform,
          );
        });
      expect(foregroundTransforms).toEqual([
        "matrix(1, 0, 0, 1, 0, -54)",
        "matrix(1, 0, 0, 1, 0, -30)",
      ]);

      const formBounds = await page
        .getByRole("form", { name: "Request a Free Consultation" })
        .boundingBox();
      expect(formBounds?.width).toBeGreaterThanOrEqual(360);
      expect(formBounds?.width).toBeLessThanOrEqual(400);
    }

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

    if (width === 1440 || width === 390) {
      await page.screenshot({
        path: `test-results/hero-${width === 1440 ? "desktop" : "mobile"}.png`,
        fullPage: true,
      });
    }
  }

  for (const imagePath of heroImages) {
    const imageResponse = await page.request.get(imagePath);
    expect(imageResponse.status(), imagePath).toBe(200);
  }

  await page.getByRole("button", { name: "Pause Hero animation" }).click();
  await expect(
    page.getByRole("button", { name: "Play Hero animation" }),
  ).toBeVisible();
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "Play Hero animation" }).click();
  await expect(
    page.getByRole("button", { name: "Pause Hero animation" }),
  ).toBeVisible();
  await page.waitForTimeout(800);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Automatic motion disabled" }),
  ).toBeDisabled();
  const animationNames = await page.evaluate(() =>
    Array.from(document.querySelectorAll("[class]")).map(
      (element) => getComputedStyle(element).animationName,
    ),
  );
  expect(animationNames.some((name) => name.endsWith("wall-up"))).toBe(false);
});
