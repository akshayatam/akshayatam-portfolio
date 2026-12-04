import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio/core";
import { OpenSourceContribution } from "@/components/portfolio/content";
import { AboutActions } from "@/components/portfolio/actions";
import { ProfileImage } from "@/components/portfolio/media";
import { TechIcon } from "@/components/portfolio/tech-icon";
import { education, experience, technologies } from "@/content/site";
import { getContributions } from "@/content/portfolio";
export const Route = createFileRoute("/about")({
  loader: () => getContributions(),
  head: () => ({
    meta: [
      { title: "About — Akshay Atam" },
      {
        name: "description",
        content:
          "About Akshay Atam, a software and AI engineer interested in reliable systems, useful tools, and thoughtful products.",
      },
      { property: "og:title", content: "About — Akshay Atam" },
      {
        property: "og:description",
        content: "Software engineer, AI builder, and constant learner.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});
function Timeline({ items }: { items: typeof experience }) {
  return (
    <div>
      {items.map((x) => (
        <article
          key={`${x.company}-${x.position}`}
          className="grid gap-3 border-t border-border py-7 sm:grid-cols-[12rem_1fr]"
        >
          <div className="font-mono text-xs text-muted-foreground">
            {x.dates}
            <br />
            {x.location}
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">{x.position}</h3>
            <p className="text-sm text-accent-mark">{x.company}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              {x.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
function About() {
  const openSourceContributions = Route.useLoaderData();
  const doubled = [...technologies, ...technologies];
  return (
    <div className="site-container pb-20">
      <PageIntro
        eyebrow="Profile / 05"
        title="About"
        description="I'm Akshay, a software and AI engineer who has always been curious about how things work."
      />
      <section className="about-intro">
        <ProfileImage />
        <div className="max-w-2xl leading-8 text-muted-foreground">
          <h2 className="mb-5 font-display text-3xl text-foreground">How I work</h2>
          <div className="space-y-5">
            <p>
              I believe good engineering starts with asking the right questions. I like breaking
              complicated problems into smaller pieces, understanding the tradeoffs, and building
              solutions that are practical, reliable, and easy to maintain.
            </p>
            <p>
              My work spans AI engineering, data systems, automation, and developer tools. I've
              built systems for real-world operations, experimented with on-device AI, and
              contributed to projects I use and believe in.
            </p>
            <p>
              Outside of engineering, I enjoy photography, writing, exploring New York City, and
              learning about subjects that have absolutely nothing to do with my day job. I'm
              particularly drawn to ideas that challenge how we understand the world.
            </p>
            <p>
              I'm still learning, still experimenting, and always looking for something interesting
              to build.
            </p>
          </div>
          <AboutActions />
        </div>
      </section>
      <section
        className="overflow-hidden border-y border-border py-8"
        aria-label="Technologies I use"
      >
        <TooltipProvider delayDuration={150}>
          <div className="tech-ticker">
            {doubled.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="mx-3 flex shrink-0 items-center"
                aria-hidden={i >= technologies.length}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span
                      tabIndex={i < technologies.length ? 0 : undefined}
                      className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <TechIcon name={t.name} icon={t.icon} showNativeTooltip={false} />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{t.name}</TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>
        </TooltipProvider>
      </section>
      <section className="py-16">
        <h2 className="mb-7 font-display text-3xl">Experience</h2>
        <Timeline items={experience} />
      </section>
      <section className="border-t border-border py-16">
        <h2 className="mb-7 font-display text-3xl">Education</h2>
        <Timeline items={education} />
      </section>
      <section className="border-t border-border pt-16">
        <h2 className="mb-2 font-display text-3xl">Open Source Contributions</h2>
        <p className="mb-8 max-w-2xl text-sm leading-6 text-muted-foreground">
          Selected work contributed to tools and communities beyond my own projects.
        </p>
        <div className="grid content-start gap-4 md:grid-cols-2">
          {openSourceContributions.map((item) => (
            <OpenSourceContribution key={`${item.repository}-${item.title}`} contribution={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
