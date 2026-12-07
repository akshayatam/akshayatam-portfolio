import { ArticleBody } from "@/components/portfolio/article-body";
import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  AdjacentNav,
  ContentHeader,
  ExternalReferences,
  RelatedContentRow,
} from "@/components/portfolio/content";
import { formatDate } from "@/lib/format-date";
import { BackLink, SectionHeading } from "@/components/portfolio/core";
import { getBlogPost, getBlogPosts } from "@/content/blog";
import { IMAGE_PRESETS, sanityImage, sanityImageSrcSet } from "@/lib/sanity-image";
export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const [item, blogPosts] = await Promise.all([
      getBlogPost({ data: params.slug }),
      getBlogPosts(),
    ]);

    if (!item) throw notFound();

    return { item, blogPosts };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? {
          meta: [
            { title: loaderData.item.seo.title },
            { name: "description", content: loaderData.item.seo.description },
            { property: "og:title", content: loaderData.item.seo.title },
            { property: "og:description", content: loaderData.item.seo.description },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ],
          links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
        }
      : {
          meta: [
            { title: "Article not found — Akshay Atam" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Post,
});
function Post() {
  const { item, blogPosts } = Route.useLoaderData();

  const index = blogPosts.findIndex((p) => p.slug === item.slug);

  const prev = blogPosts[index - 1];
  const next = blogPosts[index + 1];

  const related = blogPosts
    .filter(
      (p) =>
        p.slug !== item.slug &&
        p.slug !== prev?.slug &&
        p.slug !== next?.slug &&
        p.tags.some((t) => item.tags.includes(t)),
    )
    .slice(0, 2);

  return (
    <article className="site-container">
      <div className="article-layout">
        <div className="pt-8">
          <BackLink to="/blog" label="All writing" />
        </div>

        <ContentHeader
          title={item.title}
          description={item.excerpt}
          tags={item.tags}
          meta={`${formatDate(item.publishedAt)} · ${item.readingTime} min read`}
        />

        {item.coverImage && (
          <figure>
            <img
              src={sanityImage(item.coverImage, {
                width: IMAGE_PRESETS.article.fallback,
                quality: IMAGE_PRESETS.article.quality,
              })}
              srcSet={sanityImageSrcSet(
                item.coverImage,
                IMAGE_PRESETS.article.widths,
                IMAGE_PRESETS.article.quality,
              )}
              sizes="(max-width: 703px) calc(100vw - 32px), 672px"
              alt={item.coverImageAlt}
              loading="eager"
              decoding="async"
              className="article-cover-image"
            />

            {item.imageCaption?.trim() && (
              <figcaption className="article-caption">{item.imageCaption}</figcaption>
            )}
          </figure>
        )}

        <div className="mt-8 sm:mt-12">
          <ArticleBody markdown={item.markdown} blocks={item.content} />

          {item.researchPapers && <ExternalReferences items={item.researchPapers} />}
        </div>

        <AdjacentNav kind="blog" prev={prev} next={next} />

        {related.length > 0 && (
          <section className="mt-8 border-t border-border pt-8">
            <SectionHeading title="Related writing" />

            <div className="divide-y divide-border">
              {related.map((p) => (
                <RelatedContentRow key={p.slug} kind="blog" item={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
