import { expect, test } from "@playwright/test";

test.describe("Archive URL normalization", () => {
  test("removes redundant project search parameters", async ({ page }) => {
    await page.goto("/projects?page=1&q=&tag=");

    await expect(page).toHaveURL(/\/projects$/);
  });

  test("removes redundant blog search parameters", async ({ page }) => {
    await page.goto("/blog?page=1&q=&tag=");

    await expect(page).toHaveURL(/\/blog$/);
  });

  test("removes redundant journal search parameters", async ({ page }) => {
    await page.goto("/journal?page=1&q=&type=");

    await expect(page).toHaveURL(/\/journal$/);
  });

  test("preserves meaningful search parameters", async ({ page }) => {
    await page.goto("/projects?q=LangChain");

    expect(new URL(page.url()).searchParams.get("q")).toBe("LangChain");
  });

  test("preserves pagination parameters", async ({ page }) => {
    await page.goto("/projects?page=2");

    expect(new URL(page.url()).searchParams.get("page")).toBe("2");
  });

  test("preserves journal type filters", async ({ page }) => {
    await page.goto("/journal?type=Photo");

    expect(new URL(page.url()).searchParams.get("type")).toBe("Photo");
  });
});
