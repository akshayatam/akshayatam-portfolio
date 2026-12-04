import { ArticleBody } from "@/components/portfolio/article-body";
import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  AdjacentNav,
  BlogCard,
  ContentHeader,
  ExternalReferences,
} from "@/components/portfolio/content";
import { formatDate } from "@/lib/format-date";
import { BackLink, SectionHeading } from "@/components/portfolio/core";
import { getBlogPosts } from "@/content/blog";
import { ContentThumbnail } from "@/components/portfolio/media";
export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const blogPosts = await getBlogPosts();
    const item = blogPosts.find((p) => p.slug === params.slug);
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
  const { item, blogPosts } = Route.useLoaderData(),
    index = blogPosts.findIndex((p) => p.slug === item.slug),
    related = blogPosts
      .filter((p) => p.slug !== item.slug && p.tags.some((t) => item.tags.includes(t)))
      .slice(0, 2);
  return (
    <article className="site-container pb-20">
      <div className="pt-10">
        <BackLink to="/blog" label="All writing" />
      </div>
      <ContentHeader
        title={item.title}
        description={item.excerpt}
        tags={item.tags}
        meta={`${formatDate(item.publishedAt)} · ${item.readingTime} min read`}
      />
      <figure className="mb-12">
        <ContentThumbnail
          src={item.coverImage}
          alt={item.coverImageAlt}
          className="max-h-[34rem]"
        />
        {item.imageCaption?.trim() && (
          <figcaption className="mt-3 text-sm text-muted-foreground">
            {item.imageCaption}
          </figcaption>
        )}
      </figure>
      <div className="border-t border-border py-12">
        <ArticleBody markdown={item.markdown} blocks={item.content} />
        {item.researchPapers && <ExternalReferences items={item.researchPapers} />}
        <AdjacentNav kind="blog" prev={blogPosts[index - 1]} next={blogPosts[index + 1]} />
      </div>
      {related.length > 0 && (
        <section className="border-t border-border pt-12">
          <SectionHeading title="Related writing" />
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </section>
      )}
    </article>
  );
}
