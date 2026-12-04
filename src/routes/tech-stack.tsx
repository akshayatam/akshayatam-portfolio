import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio/core";
import { technologies } from "@/content/site";
import { TechIcon } from "@/components/portfolio/tech-icon";
export const Route = createFileRoute("/tech-stack")({
  head: () => ({
    meta: [
      { title: "Tech Stack — Akshay Atam" },
      {
        name: "description",
        content:
          "The focused set of languages, frameworks, AI tools, data systems, and infrastructure Akshay uses.",
      },
      { property: "og:title", content: "Tech Stack — Akshay Atam" },
      {
        property: "og:description",
        content: "Tools selected through actual use, not logo collecting.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tech-stack" }],
  }),
  component: Stack,
});
function Stack() {
  const cats = [...new Set(technologies.map((t) => t.category))];
  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="Toolkit / 04"
        title="Tech Stack"
        description="The languages, frameworks, and tools I use to turn ideas into working software."
      />
      <div className="divide-y divide-border">
        {cats.map((c) => (
          <section key={c} className="grid gap-6 py-10 md:grid-cols-[15rem_1fr]">
            <h2 className="font-display text-2xl font-semibold">{c}</h2>
            <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {technologies
                .filter((t) => t.category === c)
                .map((t) => (
                  <article
                    key={t.name}
                    className="flex gap-4 rounded-[var(--radius)] border border-border bg-background p-4"
                  >
                    <TechIcon name={t.name} icon={t.icon} />
                    <div className="min-w-0">
                      <h3 className="font-semibold">{t.name}</h3>
                      {t.detail && (
                        <p className="mt-2 text-xs leading-5 text-muted-foreground">{t.detail}</p>
                      )}
                    </div>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
