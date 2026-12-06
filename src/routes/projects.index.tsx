import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArchiveTools, EmptyState, PageIntro, Pagination } from "@/components/portfolio/core";
import { ProjectCard } from "@/components/portfolio/content";
import { getProjects } from "@/content/portfolio";
type Search = { page: number; q: string; tag: string };
const parse = (s: Record<string, unknown>): Search => ({
  page: Math.max(1, Number(s["page"]) || 1),
  q: typeof s["q"] === "string" ? s["q"] : "",
  tag: typeof s["tag"] === "string" ? s["tag"] : "",
});
export const Route = createFileRoute("/projects/")({
  loader: () => getProjects(),
  validateSearch: parse,
  head: () => ({
    meta: [
      { title: "Projects — Akshay Atam" },
      {
        name: "description",
        content:
          "Selected software, AI, open-source, and systems engineering projects by Akshay Atam.",
      },
      { property: "og:title", content: "Projects — Akshay Atam" },
      {
        property: "og:description",
        content: "A growing archive of software and AI engineering work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});
function Projects() {
  const projects = Route.useLoaderData();
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/projects/" });
  const tags = [...new Set(projects.flatMap((p) => p.tags))];
  const filtered = projects.filter(
    (p) =>
      (!s["tag"] || p.tags.includes(s["tag"])) &&
      `${p.title} ${p.description} ${p.tags.join(" ")}`
        .toLowerCase()
        .includes(s["q"].toLowerCase()),
  );
  const size = 6,
    total = Math.max(1, Math.ceil(filtered.length / size)),
    page = Math.min(s["page"], total),
    items = filtered.slice((page - 1) * size, page * size);
  const update = (x: Partial<Search>): void => {
    navigate({ search: (p) => ({ ...p, ...x }) }).catch((error: unknown) => {
      console.error("Archive navigation failed:", error);
    });
  };
  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="Archive / 01"
        title="Projects"
        description="Things I've built, problems I've solved, and ideas I've brought to life along the way."
      />
      <ArchiveTools
        search={s["q"]}
        onSearch={(q) => update({ q, page: 1 })}
        tags={tags}
        activeTag={s["tag"]}
        onTag={(tag) => update({ tag, page: 1 })}
      />
      <div className="grid gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {!items.length && <EmptyState />}
      <Pagination page={page} total={total} onPage={(p) => update({ page: p })} />
    </div>
  );
}
