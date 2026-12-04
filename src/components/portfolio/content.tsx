import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Check,
  Circle,
  CircleDot,
  ExternalLink,
  FileText,
  Github,
  Instagram,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  BlogPost,
  ContentBlock,
  ContributionStatus as ContributionStatusType,
  ExternalReference,
  JournalEntry,
  OpenSourceContribution as Contribution,
  Project,
} from "@/content/types";
import { Tag } from "./core";
import { CodeBlock } from "./code-block";
import { ContentThumbnail, LightboxImage } from "./media";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="project-card group">
      {project.thumbnail && (
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden bg-muted"
        >
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? ""}
            width={960}
            height={600}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            {...(priority ? { fetchPriority: "high" as const } : {})}
            className="aspect-[8/5] w-full object-cover transition duration-500 group-hover:scale-[1.015] dark:brightness-75 dark:contrast-110"
          />
        </Link>
      )}
      <div className="py-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{new Date(project.date).getFullYear()}</span>
          <span>{project.status}</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="hover:text-accent-mark"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="border-t border-border py-6 first:border-t-0">
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="group grid min-w-0 gap-5 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start"
      >
        <ContentThumbnail
          src={post.coverImage}
          alt={post.coverImageAlt}
          className="aspect-[14/9] overflow-hidden sm:row-span-2"
        />
        <div className="min-w-0">
          <div className="mb-2 text-xs text-muted-foreground">{formatDate(post.publishedAt)}</div>
          <h3 className="font-display text-xl font-semibold group-hover:text-accent-mark">
            {post.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
        <span className="text-xs text-muted-foreground sm:text-right">
          {post.readingTime} min read
        </span>
      </Link>
    </article>
  );
}
export function JournalItem({ entry }: { entry: JournalEntry }) {
  const body = entry.content.find((b) => b.type === "paragraph");
  const text = (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Tag>{entry.type}</Tag>
        {entry.externalPlatform === "Instagram" && (
          <Instagram className="size-4 text-muted-foreground" />
        )}
      </div>
      {entry.title && <h2 className="font-display text-xl font-semibold">{entry.title}</h2>}
      {body?.type === "paragraph" && (
        <p className="mt-2 leading-7 text-muted-foreground">{body.text}</p>
      )}
      {entry.tags && (
        <div className="mt-4 flex flex-wrap gap-2">
          {entry.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
      {entry.externalUrl && (
        <a
          href={entry.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link mt-4"
        >
          View on Instagram
          <ExternalLink />
        </a>
      )}
    </div>
  );
  return (
    <article className={`journal-entry ${entry.image ? "journal-entry-media" : ""}`}>
      <div className="journal-date">{formatDate(entry.date)}</div>
      {entry.slug ? (
        <Link to="/journal/$slug" params={{ slug: entry.slug }} className="journal-entry-link">
          {text}
        </Link>
      ) : (
        text
      )}
      {entry.image && (
        <figure className="journal-thumb">
          <LightboxImage
            src={entry.image}
            alt={entry.imageAlt ?? entry.title ?? "Journal image"}
            {...(entry.imageCaption ? { caption: entry.imageCaption } : {})}
          />
          {entry.imageCaption && <figcaption>{entry.imageCaption}</figcaption>}
        </figure>
      )}
    </article>
  );
}
export function RichContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-custom">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return b.level === 3 ? <h3 key={i}>{b.text}</h3> : <h2 key={i}>{b.text}</h2>;
          case "paragraph":
            return <p key={i}>{b.text}</p>;
          case "list":
            return (
              <ul key={i}>
                {b.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            );
          case "quote":
            return <blockquote key={i}>{b.text}</blockquote>;
          case "code":
            return (
              <CodeBlock key={i} code={b.code} {...(b.language ? { language: b.language } : {})} />
            );
          case "image":
            return <LightboxImage key={i} src={b.src} alt={b.alt} />;
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {b.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
export function ContentHeader({
  title,
  description,
  tags,
  meta,
  githubUrl,
  liveUrl,
}: {
  title: string;
  description: string;
  tags: string[];
  meta: string;
  githubUrl?: string | undefined;
  liveUrl?: string | undefined;
}) {
  return (
    <header className="content-header">
      <p className="eyebrow">{meta}</p>
      <h1>{title}</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
      {(githubUrl || liveUrl) && (
        <div className="mt-7 flex gap-3">
          {githubUrl && (
            <Button variant="outline" asChild>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <Github />
                Repository
              </a>
            </Button>
          )}
          {liveUrl && (
            <Button asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                Live demo
                <ExternalLink />
              </a>
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
export function AdjacentNav({
  prev,
  next,
  kind,
}: {
  prev?: { title: string; slug: string } | undefined;
  next?: { title: string; slug: string } | undefined;
  kind: "projects" | "blog";
}) {
  const item = (x: { title: string; slug: string }, side: "Previous" | "Next") =>
    kind === "projects" ? (
      <Link
        to="/projects/$slug"
        params={{ slug: x.slug }}
        className={`bg-background p-5 hover:bg-muted ${side === "Next" ? "text-right" : ""}`}
      >
        <span className="text-xs text-muted-foreground">{side}</span>
        <p className="mt-1 font-display font-semibold">{x.title}</p>
      </Link>
    ) : (
      <Link
        to="/blog/$slug"
        params={{ slug: x.slug }}
        className={`bg-background p-5 hover:bg-muted ${side === "Next" ? "text-right" : ""}`}
      >
        <span className="text-xs text-muted-foreground">{side}</span>
        <p className="mt-1 font-display font-semibold">{x.title}</p>
      </Link>
    );
  return (
    <nav
      className="mt-16 grid gap-px bg-border border border-border sm:grid-cols-2"
      aria-label="More content"
    >
      {prev ? item(prev, "Previous") : <div className="bg-background" />}
      {next ? item(next, "Next") : <div className="bg-background" />}
    </nav>
  );
}
const statusMeta: Record<ContributionStatusType, { label: string; icon: typeof Check }> = {
  merged: { label: "Merged", icon: Check },
  open: { label: "Open", icon: CircleDot },
  closed: { label: "Closed", icon: X },
  approved: { label: "Approved", icon: Check },
  "in-review": { label: "In Review", icon: Circle },
};
export function ContributionStatus({ status }: { status: ContributionStatusType }) {
  const meta = statusMeta[status],
    Icon = meta.icon;
  return (
    <span className={`contribution-status status-${status}`}>
      <Icon />
      {meta.label}
    </span>
  );
}
export function OpenSourceContribution({ contribution }: { contribution: Contribution }) {
  const number = contribution.pullRequestNumber
    ? `#${contribution.pullRequestNumber}`
    : contribution.issueNumber
      ? `#${contribution.issueNumber}`
      : undefined;
  return (
    <article className="contribution-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs text-muted-foreground">
          {contribution.organization && `${contribution.organization} / `}
          {contribution.repository}
          {number && ` · ${number}`}
        </p>
        <span className="text-xs text-muted-foreground">{formatDate(contribution.date)}</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{contribution.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{contribution.description}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Tag>{contribution.type.replace("-", " ")}</Tag>
        <ContributionStatus status={contribution.status} />
      </div>
      <Button variant="ghost" size="sm" asChild className="mt-5 -ml-3">
        <a href={contribution.githubUrl} target="_blank" rel="noopener noreferrer">
          <Github />
          View on GitHub
          <ExternalLink />
        </a>
      </Button>
    </article>
  );
}
const referenceIcons = {
  arxiv: FileText,
  pdf: FileText,
  github: Github,
  documentation: BookOpen,
  website: ExternalLink,
};
export function ExternalReferences({ items }: { items: ExternalReference[] }) {
  if (!items.length) return null;
  return (
    <section className="references-section" aria-labelledby="references-heading">
      <h2 id="references-heading" className="font-display text-3xl font-semibold">
        Research &amp; References
      </h2>
      <div className="mt-6 grid gap-3">
        {items.map((item) => {
          const Icon = referenceIcons[item.type];
          return (
            <a
              key={`${item.url}-${item.title}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reference-card"
            >
              <Icon aria-hidden="true" />
              <span className="min-w-0">
                <strong>{item.title}</strong>
                <small>{[item.authors, item.source].filter(Boolean).join(" · ")}</small>
              </span>
              <ExternalLink aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(
    new Date(`${date}T12:00:00`),
  );
