import { createServerFn } from "@tanstack/react-start";
import { contentProjection, fetchPublished } from "@/server/sanity";
import type { BlogPost, BlogPostSummary } from "@/content/types";

const summaryProjection = `
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  readingTime,
  "featured": coalesce(featured, false),
  "tags": coalesce(tags, []),
  "coverImage": coverImage.asset->url,
  coverImageAlt
`;

const detailProjection = `
  ${summaryProjection},
  updatedAt,
  imageCaption,
  researchPapers,
  seo{title, description, "image": image.asset->url},
  markdown,
  ${contentProjection}
`;

const publishedPosts = `
  *[_type == "blogPost" && defined(slug.current)]
`;

export const getBlogPosts = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<BlogPostSummary>(`
    ${publishedPosts}
    | order(publishedAt desc, _id asc)
    {${summaryProjection}}
  `),
);

export const getLatestBlogPosts = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<BlogPostSummary>(`
    ${publishedPosts}
    | order(publishedAt desc, _id asc)
    [0...3]
    {${summaryProjection}}
  `),
);

export const getBlogPost = createServerFn({
  method: "GET",
})
  .validator((slug: string) => {
    if (typeof slug !== "string" || slug.length === 0 || slug.length > 200) {
      throw new Error("Invalid blog slug");
    }

    return slug;
  })
  .handler(async ({ data: slug }) => {
    const posts = await fetchPublished<BlogPost>(
      `*[_type == "blogPost" && slug.current == $slug]
      [0...1]
      {${detailProjection}}`,
      { slug },
    );

    return posts[0] ?? null;
  });
