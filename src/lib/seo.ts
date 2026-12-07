export const SITE_URL = "https://akshayatam.dev";
export const SITE_NAME = "Akshay Atam";

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  image?: string | null;
  imageAlt?: string | null;
};

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function canonicalUrl(path: string): string {
  const url = new URL(path, SITE_URL);

  if (url.origin !== SITE_URL) {
    throw new Error("Canonical URL must belong to the website");
  }

  url.search = "";
  url.hash = "";

  return url.href;
}

export function createSeo({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
}: SeoOptions) {
  const url = canonicalUrl(path);
  const imageUrl = image ? absoluteUrl(image) : null;

  return {
    meta: [
      { title },
      { name: "description", content: description },

      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },

      {
        name: "twitter:card",
        content: imageUrl ? "summary_large_image" : "summary",
      },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },

      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { name: "twitter:image", content: imageUrl },
            ...(imageAlt
              ? [
                  { property: "og:image:alt", content: imageAlt },
                  { name: "twitter:image:alt", content: imageAlt },
                ]
              : []),
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
