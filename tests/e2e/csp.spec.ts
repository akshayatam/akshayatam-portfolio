import { expect, test } from "@playwright/test";

test.describe("Content Security Policy", () => {
  test("provides a nonce-based CSP policy", async ({ request }) => {
    const response = await request.get("/");
    const policy = response.headers()["content-security-policy"];

    expect(response.status()).toBe(200);
    expect(policy).toBeDefined();
    expect(policy).toMatch(/'nonce-[A-Za-z0-9+/=]+'/);

    const scriptDirective = policy
      ?.split(";")
      .map((directive) => directive.trim())
      .find((directive) => directive.startsWith("script-src "));

    expect(scriptDirective).toBeDefined();
    expect(scriptDirective).not.toContain("'unsafe-inline'");
    expect(scriptDirective).not.toContain("'unsafe-eval'");
  });

  test("generates a different nonce for each request", async ({ request }) => {
    const first = await request.get("/");
    const second = await request.get("/");

    const firstNonce = first.headers()["content-security-policy"]?.match(/'nonce-([^']+)'/)?.[1];

    const secondNonce = second.headers()["content-security-policy"]?.match(/'nonce-([^']+)'/)?.[1];

    expect(firstNonce).toBeDefined();
    expect(secondNonce).toBeDefined();
    expect(firstNonce).not.toBe(secondNonce);
  });

  test("prevents caching of nonce-bearing HTML", async ({ request }) => {
    const response = await request.get("/");

    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["cache-control"]).toContain("private");
  });

  test("preserves sitemap caching", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toBe("public, max-age=300");
  });

  test("propagates the response nonce to document scripts", async ({ page }) => {
    const response = await page.goto("/");

    expect(response).not.toBeNull();

    const policy = response?.headers()["content-security-policy"];
    const nonce = policy?.match(/'nonce-([^']+)'/)?.[1];

    expect(nonce).toBeDefined();

    const documentNonces = await page.evaluate(() => ({
      meta: document.querySelector('meta[property="csp-nonce"]')?.getAttribute("content"),
      scripts: Array.from(document.scripts)
        .filter((script) => !script.src)
        .map((script) => script.nonce),
    }));

    expect(documentNonces.meta).toBe(nonce);
    expect(documentNonces.scripts.length).toBeGreaterThan(0);

    for (const scriptNonce of documentNonces.scripts) {
      expect(scriptNonce).toBe(nonce);
    }
  });
});
