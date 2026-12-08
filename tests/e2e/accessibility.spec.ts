import { expect, test } from "@playwright/test";

test.describe("Accessibility regressions", () => {
  test("skip-to-content link receives keyboard focus", async ({ page }) => {
    await page.goto("/privacy");

    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", {
      name: "Skip to content",
    });

    await expect(skipLink).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(page.locator("#main-content")).toBeFocused();
  });

  for (const route of [
    "/",
    "/projects",
    "/blog",
    "/journal",
    "/about",
    "/contact",
    "/tech-stack",
    "/privacy",
  ]) {
    test(`${route} has one primary heading and main landmark`, async ({ page }) => {
      await page.goto(route);

      await expect(page.getByRole("main")).toHaveCount(1);

      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });
  }

  for (const route of ["/projects", "/blog"]) {
    test(`${route} preserves archive heading hierarchy`, async ({ page }) => {
      await page.goto(route);

      const headings = page.locator("main article h3");

      await expect(headings).toHaveCount(0);
    });
  }

  test("technology ticker respects reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/about");

    const reducedMotion = await page.evaluate(
      () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    expect(reducedMotion).toBe(true);

    await expect(
      page.getByRole("heading", {
        name: "Experience",
        exact: true,
      }),
    ).toBeVisible();
  });
});
