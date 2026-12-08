import { expect, test } from "@playwright/test";

test.describe("Application security headers", () => {
  for (const endpoint of [
    "/",
    "/about",
    "/contact",
    "/sitemap.xml",
    "/nonexistent-security-test",
  ]) {
    test(`${endpoint} includes security headers`, async ({ request }) => {
      const response = await request.get(endpoint, {
        maxRedirects: 0,
      });

      expect(response.status()).toBe(endpoint === "/nonexistent-security-test" ? 404 : 200);

      const headers = response.headers();

      expect(headers["x-content-type-options"]).toBe("nosniff");

      expect(headers["x-frame-options"]).toBe("DENY");

      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");

      expect(headers["permissions-policy"]).toContain("camera=()");

      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
    });
  }
});
