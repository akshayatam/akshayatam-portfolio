import { describe, expect, it } from "vitest";
import { SITE_URL } from "@/lib/seo";
import {
  jsonLd,
  personSchema,
  profileSchema,
  websiteSchema,
  PERSON_ID,
  WEBSITE_ID,
} from "@/lib/structured-data";

describe("Structured data", () => {
  it("provides a stable person identifier", () => {
    expect(personSchema["@id"]).toBe(`${SITE_URL}/#person`);
    expect(personSchema["@type"]).toBe("Person");
  });

  it("provides a stable website identifier", () => {
    expect(websiteSchema["@id"]).toBe(WEBSITE_ID);
    expect(websiteSchema["@type"]).toBe("WebSite");
  });

  it("associates the website with its author", () => {
    expect(websiteSchema.author["@id"]).toBe(PERSON_ID);
  });

  it("associates the profile page with its owner", () => {
    expect(profileSchema["@type"]).toBe("ProfilePage");
    expect(profileSchema.mainEntity["@id"]).toBe(PERSON_ID);
  });

  it("uses the canonical About page URL", () => {
    expect(profileSchema.url).toBe(`${SITE_URL}/about`);
  });

  it("serializes valid JSON-LD", () => {
    const result = jsonLd(websiteSchema);

    expect(result.type).toBe("application/ld+json");
    expect(result.children).toBe(JSON.stringify(websiteSchema));
  });

  it("escapes potentially unsafe script content", () => {
    const result = jsonLd({
      description: "</script><script>alert(1)</script>",
    });

    expect(result.children).not.toContain("<");
    expect(result.children).toContain("\\u003c");
  });
});
