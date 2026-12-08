import { expect, test } from "@playwright/test";

test.describe("Discovery resources", () => {
  test("robots.txt declares the production sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");

    expect(await response.text()).toContain("Sitemap: https://akshayatam.dev/sitemap.xml");
  });

  test("sitemap returns XML with canonical URLs", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/xml");

    const xml = await response.text();

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');

    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');

    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

    expect(urls).toContain("https://akshayatam.dev/");
    expect(urls).toContain("https://akshayatam.dev/projects");
    expect(urls).toContain("https://akshayatam.dev/blog");
    expect(urls.length).toBeGreaterThanOrEqual(8);

    expect(new Set(urls).size).toBe(urls.length);

    for (const url of urls) {
      expect(url).toMatch(/^https:\/\/akshayatam\.dev\//);
    }
  });

  test("llms.txt returns plain-text website information", async ({ request }) => {
    const response = await request.get("/llms.txt");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/plain");

    const content = await response.text();

    expect(content).toContain("# Akshay Atam");
    expect(content).toContain("https://akshayatam.dev/");
  });

  test("social sharing image is available", async ({ request }) => {
    const response = await request.get("/og-image.png");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  });

  test("resume PDF is available", async ({ request }) => {
    const response = await request.get("/resume.pdf");

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  for (const resource of ["/.well-known/ard.json", "/.well-known/ai-catalog.json"]) {
    test(`${resource} returns HTTP 404`, async ({ request }) => {
      const response = await request.get(resource, {
        maxRedirects: 0,
      });

      expect(response.status()).toBe(404);
    });
  }
});
