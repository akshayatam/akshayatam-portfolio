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
    <div className="site-container pb-16">
      <PageIntro
        eyebrow="TOOLKIT_04"
        title="Tech Stack"
        description="The languages, frameworks, and tools I use to turn ideas into working software."
      />

      <div className="divide-y divide-border">
        {cats.map((c) => (
          <section key={c} className="grid gap-8 py-12 md:grid-cols-[12rem_minmax(0,1fr)]">
            <h2 className="heading-subsection">{c}</h2>

            <div className="grid content-start gap-6 sm:grid-cols-2">
              {technologies
                .filter((t) => t.category === c)
                .map((t) => (
                  <article key={t.name} className="flex items-start gap-4">
                    <TechIcon name={t.name} icon={t.icon} className="tech-icon tech-icon-compact" />

                    <div className="min-w-0">
                      <h3 className="body-default font-semibold">{t.name}</h3>

                      {t.detail && (
                        <p className="body-small mt-1 text-muted-foreground">{t.detail}</p>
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
