import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArchiveTools, EmptyState, PageIntro, Pagination } from "@/components/portfolio/core";
import { JournalItem } from "@/components/portfolio/content";
import { getJournalEntries } from "@/content/portfolio";
import { journalTypes } from "@/content/site";
type Search = { page: number; q: string; type: string };
const parse = (s: Record<string, unknown>): Search => ({
  page: Math.max(1, Number(s["page"]) || 1),
  q: typeof s["q"] === "string" ? s["q"] : "",
  type: typeof s["type"] === "string" ? s["type"] : "",
});
export const Route = createFileRoute("/journal/")({
  loader: () => getJournalEntries(),
  validateSearch: parse,
  head: () => ({
    meta: [
      { title: "Journal — Akshay Atam" },
      {
        name: "description",
        content:
          "A personal engineering notebook of thoughts, experiments, learning, and life beyond code.",
      },
      { property: "og:title", content: "Journal — Akshay Atam" },
      {
        property: "og:description",
        content: "Small notes from work, learning, experiments, and everyday life.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/journal" }],
  }),
  component: Journal,
});
function Journal() {
  const journalEntries = Route.useLoaderData();
  const s = Route.useSearch(),
    navigate = useNavigate({ from: "/journal/" });
  const filtered = journalEntries.filter(
      (e) =>
        (!s["type"] || e.type === s["type"]) &&
        `${e.title ?? ""} ${e.content.map((b) => ("text" in b ? b.text : "")).join(" ")}`
          .toLowerCase()
          .includes(s["q"].toLowerCase()),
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
        eyebrow="Notebook / 02"
        title="Journal"
        description="Thoughts, experiences, little discoveries, and moments I want to remember."
      />
      <ArchiveTools
        search={s["q"]}
        onSearch={(q) => update({ q, page: 1 })}
        tags={journalTypes}
        activeTag={s["type"]}
        onTag={(type) => update({ type, page: 1 })}
      />
      <div className="pt-3">
        {items.map((e, i) => (
          <JournalItem key={e.slug ?? i} entry={e} />
        ))}
      </div>
      {!items.length && <EmptyState />}
      <Pagination page={page} total={total} onPage={(p) => update({ page: p })} />
    </div>
  );
}
