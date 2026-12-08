import { expect, test } from "@playwright/test";

test.describe("Public routes", () => {
  const routes = [
    "/",
    "/projects",
    "/blog",
    "/journal",
    "/about",
    "/contact",
    "/tech-stack",
    "/privacy",
  ];

  for (const route of routes) {
    test(`${route} returns HTTP 200`, async ({ request }) => {
      const response = await request.get(route, {
        maxRedirects: 0,
      });

      expect(response.status()).toBe(200);
    });
  }

  test("unmatched routes return HTTP 404", async ({ request }) => {
    const response = await request.get("/nonexistent-regression-test-page", { maxRedirects: 0 });

    expect(response.status()).toBe(404);
  });

  test("homepage renders its main heading", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Making complex things simple",
      }),
    ).toBeVisible();
  });
});
