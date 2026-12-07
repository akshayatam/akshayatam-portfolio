import "@tanstack/react-start/server-only";

import { canonicalUrl } from "@/lib/seo";
import { fetchPublished } from "./sanity";

const staticPaths = [
  "/",
  "/projects",
  "/blog",
  "/journal",
  "/tech-stack",
  "/about",
  "/contact",
  "/privacy",
] as const;

type ContentEntry = {
  type: "project" | "blogPost" | "journalEntry";
  slug: string;
  updatedAt: string;
};

type SitemapEntry = {
  url: string;
  lastModified?: string;
};

const contentPaths = {
  project: "/projects",
  blogPost: "/blog",
  journalEntry: "/journal",
} as const;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const documents = await fetchPublished<ContentEntry>(`
    *[
      _type in ["project", "blogPost", "journalEntry"] &&
      defined(slug.current)
    ]
    | order(_type asc, slug.current asc) {
      "type": _type,
      "slug": slug.current,
      "updatedAt": _updatedAt
    }
  `);

  const entries: SitemapEntry[] = staticPaths.map((path) => ({
    url: canonicalUrl(path),
  }));

  for (const document of documents) {
    const prefix = contentPaths[document.type];

    if (!prefix || !document.slug) continue;

    entries.push({
      url: canonicalUrl(`${prefix}/${encodeURIComponent(document.slug)}`),
      lastModified: document.updatedAt,
    });
  }

  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}

export async function generateSitemap(): Promise<string> {
  const entries = await getSitemapEntries();

  const urls = entries
    .map(({ url, lastModified }) => {
      const lastmod = lastModified ? `\n    <lastmod>${escapeXml(lastModified)}</lastmod>` : "";

      return `  <url>
    <loc>${escapeXml(url)}</loc>${lastmod}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
