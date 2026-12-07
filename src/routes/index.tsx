import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BlogCard, JournalItem, ProjectCard } from "@/components/portfolio/content";
import { SectionHeading, SocialLinks } from "@/components/portfolio/core";
import { getBlogPosts } from "@/content/blog";
import { getJournalEntries, getProjects } from "@/content/portfolio";
import { ProfileImage } from "@/components/portfolio/media";
export const Route = createFileRoute("/")({
  loader: async () => {
    const [blogPosts, projects, journalEntries] = await Promise.all([
      getBlogPosts(),
      getProjects(),
      getJournalEntries(),
    ]);
    return { blogPosts, projects, journalEntries };
  },
  head: () => ({
    meta: [
      { title: "Akshay Atam — Software & AI Engineer" },
      {
        name: "description",
        content:
          "Software and AI engineer building thoughtful, reliable products and documenting the process.",
      },
      { property: "og:title", content: "Akshay Atam — Software & AI Engineer" },
      {
        property: "og:description",
        content: "Thoughtful software, AI systems, writing, and notes from the work in progress.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});
function Home() {
  const { blogPosts, projects, journalEntries } = Route.useLoaderData();
  return (
    <div className="site-container">
      <section className="home-hero">
        <div>
          <p className="body-small mb-4 text-muted-foreground">
            Software &amp; AI Engineer, New York
          </p>
          <h1 className="heading-hero">Making complex things simple</h1>
          <p className="body-lead mt-6 max-w-2xl text-muted-foreground">
            I build software and AI systems that simplify complex problems, automate everyday
            challenges, and turn interesting ideas into practical, reliable solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/projects" search={{ page: 1, q: "", tag: "" }}>
                View projects
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link to="/about">About me</Link>
            </Button>
          </div>
          <div className="mt-8">
            <SocialLinks showLabels />
          </div>
        </div>
        <aside className="home-profile">
          <ProfileImage priority />

          <div className="body-small">
            <h2 className="mb-3 font-semibold">Current focus</h2>

            <ul className="space-y-2 text-muted-foreground">
              <li>AI engineering &amp; evaluation</li>
              <li>Retrieval systems &amp; knowledge tools</li>
              <li>Open source &amp; developer tooling</li>
            </ul>
          </div>
        </aside>
      </section>
      <section className="py-16">
        <SectionHeading title="Selected work" link="/projects" label="View all projects" />
        <div className="grid gap-8 sm:grid-cols-2">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <ProjectCard key={p.slug} project={p} priority={i === 0} />
            ))}
        </div>
      </section>
      <section className="grid border-y border-border py-14 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="section-identifier mb-4">CURRENTLY / RECENTLY</p>
          <h2 className="heading-section">Work in progress</h2>
        </div>
        <ul className="mt-8 divide-y divide-border md:mt-0">
          <li className="py-4 first:pt-0">
            <span className="text-caption font-medium text-muted-foreground">Building</span>
            <p className="mt-1">
              AI-powered tools that make information easier to find, understand, and trust.
            </p>
          </li>
          <li className="py-4">
            <span className="text-caption font-medium text-muted-foreground">Learning</span>
            <p className="mt-1">
              Model inference, systems engineering, and the details that make software faster and
              more reliable.
            </p>
          </li>
          <li className="py-4">
            <span className="text-caption font-medium text-muted-foreground">Exploring</span>
            <p className="mt-1">
              Open-source projects, local AI, and ideas that start with a simple question: "What
              if?"
            </p>
          </li>
        </ul>
      </section>
      <section className="py-16">
        <SectionHeading title="Latest journal entries" link="/journal" label="View journal" />
        {journalEntries.slice(0, 3).map((e, i) => (
          <JournalItem key={e.slug ?? i} entry={e} />
        ))}
      </section>
      <section className="border-t border-border py-16">
        <SectionHeading title="Latest writing" link="/blog" label="View all posts" />
        {blogPosts.slice(0, 3).map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </section>
    </div>
  );
}
