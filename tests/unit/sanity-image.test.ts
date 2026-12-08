import { describe, expect, it } from "vitest";
import { sanityImage, sanityImageSrcSet } from "@/lib/sanity-image";

const IMAGE = "https://cdn.sanity.io/images/project/production/example-800x600.jpg";

describe("sanityImage", () => {
  it("adds image optimization parameters", () => {
    const result = new URL(sanityImage(IMAGE, { width: 320 }));

    expect(result.searchParams.get("w")).toBe("320");
    expect(result.searchParams.get("q")).toBe("85");
    expect(result.searchParams.get("fit")).toBe("max");
    expect(result.searchParams.get("auto")).toBe("format");
  });

  it("accepts custom quality values", () => {
    const result = new URL(sanityImage(IMAGE, { width: 640, quality: 90 }));

    expect(result.searchParams.get("q")).toBe("90");
  });

  it("replaces existing optimization parameters", () => {
    const result = new URL(
      sanityImage(`${IMAGE}?w=100&q=50`, {
        width: 640,
        quality: 85,
      }),
    );

    expect(result.searchParams.getAll("w")).toEqual(["640"]);
    expect(result.searchParams.getAll("q")).toEqual(["85"]);
  });

  it.each([
    "/images/local.jpg",
    "https://example.com/image.jpg",
    "https://cdn.sanity.io/files/project/production/file.pdf",
    "https://cdn.sanity.io.example.com/images/example.jpg",
    "http://cdn.sanity.io/images/example.jpg",
  ])("preserves unsupported image URLs: %s", (src) => {
    expect(sanityImage(src, { width: 320 })).toBe(src);
  });
});

describe("sanityImageSrcSet", () => {
  it("produces ascending responsive image candidates", () => {
    expect(sanityImageSrcSet(IMAGE, [640, 320])).toBe(
      [
        `${sanityImage(IMAGE, { width: 320 })} 320w`,
        `${sanityImage(IMAGE, { width: 640 })} 640w`,
      ].join(", "),
    );
  });

  it("caps candidates at the original image width", () => {
    expect(sanityImageSrcSet(IMAGE, [640, 960, 1280])).toBe(
      [
        `${sanityImage(IMAGE, { width: 640 })} 640w`,
        `${sanityImage(IMAGE, { width: 800 })} 800w`,
      ].join(", "),
    );
  });

  it("removes duplicate and invalid candidates", () => {
    expect(sanityImageSrcSet(IMAGE, [320, 320, -1, 0, 12.5])).toBe(
      `${sanityImage(IMAGE, { width: 320 })} 320w`,
    );
  });

  it("returns undefined when no candidates are valid", () => {
    expect(sanityImageSrcSet(IMAGE, [0, -1, 12.5])).toBeUndefined();
  });

  it("returns undefined for external images", () => {
    expect(sanityImageSrcSet("https://example.com/image.jpg", [320])).toBeUndefined();
  });

  it("returns undefined when original dimensions are unknown", () => {
    expect(
      sanityImageSrcSet("https://cdn.sanity.io/images/project/production/example.jpg", [320]),
    ).toBeUndefined();
  });
});
