import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArchiveTools, EmptyState, PageIntro, Pagination } from "@/components/portfolio/core";
import { BlogCard } from "@/components/portfolio/content";
import { getBlogPosts } from "@/content/blog";
type Search = { page: number; q: string; tag: string };
const parse = (s: Record<string, unknown>): Search => ({
  page: Math.max(1, Number(s["page"]) || 1),
  q: typeof s["q"] === "string" ? s["q"] : "",
  tag: typeof s["tag"] === "string" ? s["tag"] : "",
});
export const Route = createFileRoute("/blog/")({
  loader: () => getBlogPosts(),
  validateSearch: parse,
  head: () => ({
    meta: [
      { title: "Blog — Akshay Atam" },
      {
        name: "description",
        content:
          "Long-form writing about software engineering, AI systems, architecture, and product craft.",
      },
      { property: "og:title", content: "Blog — Akshay Atam" },
      {
        property: "og:description",
        content: "Essays on building reliable software and useful AI systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});
function Blog() {
  const blogPosts = Route.useLoaderData(),
    s = Route.useSearch(),
    navigate = useNavigate({ from: "/blog/" }),
    tags = [...new Set(blogPosts.flatMap((p) => p.tags))];
  const filtered = blogPosts.filter(
      (p) =>
        (!s["tag"] || p.tags.includes(s["tag"])) &&
        `${p.title} ${p.excerpt}`.toLowerCase().includes(s["q"].toLowerCase()),
    ),
    size = 5,
    total = Math.max(1, Math.ceil(filtered.length / size)),
    page = Math.min(s["page"], total),
    items = filtered.slice((page - 1) * size, page * size),
    update = (x: Partial<Search>): void => {
      navigate({ search: (p) => ({ ...p, ...x }) }).catch((error: unknown) => {
        console.error("Archive navigation failed:", error);
      });
    };
  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="ARCHIVE_03"
        title="Blog"
        description="A deeper look into what I'm building, learning, and figuring out along the way."
      />
      <ArchiveTools
        search={s["q"]}
        onSearch={(q) => update({ q, page: 1 })}
        tags={tags}
        activeTag={s["tag"]}
        onTag={(tag) => update({ tag, page: 1 })}
      />
      <div className="pt-5">
        {items.map((p) => (
          <BlogCard key={p.slug} post={p} headingLevel={2} />
        ))}
      </div>
      {!items.length && <EmptyState />}
      <Pagination page={page} total={total} onPage={(p) => update({ page: p })} />
    </div>
  );
}
