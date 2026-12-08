import { describe, expect, it } from "vitest";
import { absoluteUrl, canonicalUrl, createSeo, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

describe("absoluteUrl", () => {
  it("resolves relative paths against the production domain", () => {
    expect(absoluteUrl("/about")).toBe(`${SITE_URL}/about`);
  });

  it("preserves absolute external image URLs", () => {
    const image = "https://cdn.sanity.io/images/example.png";

    expect(absoluteUrl(image)).toBe(image);
  });
});

describe("canonicalUrl", () => {
  it("generates the homepage canonical URL", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
  });

  it.each(["/projects", "/blog", "/journal", "/about", "/contact", "/tech-stack", "/privacy"])(
    "generates an absolute canonical for %s",
    (route) => {
      expect(canonicalUrl(route)).toBe(`${SITE_URL}${route}`);
    },
  );

  it("removes search parameters", () => {
    expect(canonicalUrl("/projects?page=2&q=Python")).toBe(`${SITE_URL}/projects`);
  });

  it("removes URL fragments", () => {
    expect(canonicalUrl("/about#experience")).toBe(`${SITE_URL}/about`);
  });

  it("rejects external canonical URLs", () => {
    expect(() => canonicalUrl("https://example.com/")).toThrow();
  });

  it("rejects protocol-relative external URLs", () => {
    expect(() => canonicalUrl("//example.com/")).toThrow();
  });
});

describe("createSeo", () => {
  const options = {
    title: "Test page",
    description: "Test page description",
    path: "/about",
  };

  it("generates exactly one canonical link", () => {
    const result = createSeo(options);

    expect(result.links).toEqual([
      {
        rel: "canonical",
        href: `${SITE_URL}/about`,
      },
    ]);
  });

  it("provides the page title and description", () => {
    const result = createSeo(options);

    expect(result.meta).toContainEqual({
      title: options.title,
    });

    expect(result.meta).toContainEqual({
      name: "description",
      content: options.description,
    });
  });

  it("uses the canonical URL for Open Graph", () => {
    const result = createSeo(options);

    expect(result.meta).toContainEqual({
      property: "og:url",
      content: `${SITE_URL}/about`,
    });
  });

  it("uses the default social sharing image", () => {
    const result = createSeo(options);

    expect(result.meta).toContainEqual({
      property: "og:image",
      content: absoluteUrl(DEFAULT_OG_IMAGE),
    });
  });

  it("uses a content-specific image when provided", () => {
    const image = "https://cdn.sanity.io/images/example.png";

    const result = createSeo({
      ...options,
      image,
    });

    expect(result.meta).toContainEqual({
      property: "og:image",
      content: image,
    });

    expect(result.meta).toContainEqual({
      name: "twitter:image",
      content: image,
    });
  });

  it("supports article metadata", () => {
    const result = createSeo({
      ...options,
      type: "article",
    });

    expect(result.meta).toContainEqual({
      property: "og:type",
      content: "article",
    });
  });

  it("uses a large-image Twitter card", () => {
    const result = createSeo(options);

    expect(result.meta).toContainEqual({
      name: "twitter:card",
      content: "summary_large_image",
    });
  });
});
