import { ArticleBody } from "@/components/portfolio/article-body";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { AdjacentNav, ContentHeader, ProjectCard } from "@/components/portfolio/content";
import { formatDate } from "@/lib/format-date";
import { BackLink, SectionHeading } from "@/components/portfolio/core";
import { getProjects } from "@/content/portfolio";
export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const projects = await getProjects();
    const item = projects.find((p) => p.slug === params.slug);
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
  const { item, projects } = Route.useLoaderData(),
    index = projects.findIndex((p) => p.slug === item.slug),
    related = projects
      .filter((p) => p.slug !== item.slug && p.tags.some((t) => item.tags.includes(t)))
      .slice(0, 2);
  return (
    <article className="site-container pb-20">
      <div className="pt-10">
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
            src={item.thumbnail}
            alt={item.thumbnailAlt ?? `Cover image for ${item.title}`}
            className="h-auto w-full dark:brightness-75"
          />
          {item.imageCaption?.trim() && (
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {item.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
      <div className="py-12">
        <ArticleBody markdown={item.markdown} blocks={item.content} />
        <AdjacentNav kind="projects" prev={projects[index - 1]} next={projects[index + 1]} />
      </div>
      {related.length > 0 && (
        <section className="border-t border-border pt-12">
          <SectionHeading title="Related projects" />
          <div className="grid gap-8 sm:grid-cols-2">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
