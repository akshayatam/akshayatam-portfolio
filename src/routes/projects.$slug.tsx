import { ArticleBody } from "@/components/portfolio/article-body";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { AdjacentNav, ContentHeader, RelatedContentRow } from "@/components/portfolio/content";
import { formatDate } from "@/lib/format-date";
import { BackLink, SectionHeading } from "@/components/portfolio/core";
import { getProject, getProjects } from "@/content/portfolio";
import { IMAGE_PRESETS, sanityImage, sanityImageSrcSet } from "@/lib/sanity-image";
export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const [item, projects] = await Promise.all([getProject({ data: params.slug }), getProjects()]);

    if (!item) throw notFound();

    return { item, projects };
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
          links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
        }
      : {
          meta: [
            { title: "Project not found — Akshay Atam" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: ProjectDetail,
});
function ProjectDetail() {
  const { item, projects } = Route.useLoaderData();

  const index = projects.findIndex((p) => p.slug === item.slug);

  const prev = projects[index - 1];
  const next = projects[index + 1];

  const related = projects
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
          <BackLink to="/projects" label="All projects" />
        </div>

        <ContentHeader
          title={item.title}
          description={item.description}
          tags={item.tags}
          meta={`${formatDate(item.date)} · ${item.status}`}
          githubUrl={item.githubUrl}
          liveUrl={item.liveUrl}
        />

        {item.thumbnail && (
          <figure>
            <img
              src={sanityImage(item.thumbnail, {
                width: IMAGE_PRESETS.article.fallback,
                quality: IMAGE_PRESETS.article.quality,
              })}
              srcSet={sanityImageSrcSet(
                item.thumbnail,
                IMAGE_PRESETS.article.widths,
                IMAGE_PRESETS.article.quality,
              )}
              sizes="(max-width: 703px) calc(100vw - 32px), 672px"
              alt={item.thumbnailAlt ?? ""}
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
        </div>

        <AdjacentNav kind="projects" prev={prev} next={next} />

        {related.length > 0 && (
          <section className="mt-8 border-t border-border pt-8">
            <SectionHeading title="Related projects" />

            <div className="divide-y divide-border">
              {related.map((p) => (
                <RelatedContentRow key={p.slug} kind="projects" item={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
