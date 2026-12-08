import { expect, test } from "@playwright/test";

const SITE_URL = "https://akshayatam.dev";

test.describe("Page metadata", () => {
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
    test(`${route} has valid canonical and social metadata`, async ({ page }) => {
      await page.goto(route);

      const canonical = page.locator('link[rel="canonical"]');

      await expect(canonical).toHaveCount(1);

      await expect(canonical).toHaveAttribute("href", `${SITE_URL}${route}`);

      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S+/);

      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /\S+/);

      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        `${SITE_URL}${route}`,
      );

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        /^https:\/\//,
      );

      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
    });
  }

  test("homepage includes website structured data", async ({ page }) => {
    await page.goto("/");

    const script = page.locator('script[type="application/ld+json"]');

    await expect(script).toHaveCount(1);

    const content = await script.textContent();
    const data: unknown = JSON.parse(content ?? "");

    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Akshay Atam",
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
      },
    });
  });

  test("About page includes profile structured data", async ({ page }) => {
    await page.goto("/about");

    const script = page.locator('script[type="application/ld+json"]');

    await expect(script).toHaveCount(1);

    const content = await script.textContent();
    const data: unknown = JSON.parse(content ?? "");

    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: `${SITE_URL}/about`,
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Akshay Atam",
      },
    });
  });
});
