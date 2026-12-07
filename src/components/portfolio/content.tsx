import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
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
import { formatDate } from "@/lib/format-date";
import { Tag } from "./core";
import { CodeBlock } from "./code-block";
import { ContentThumbnail, LightboxImage } from "./media";
import { IMAGE_PRESETS, sanityImage, sanityImageSrcSet } from "@/lib/sanity-image";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const preset = IMAGE_PRESETS.project;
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
            src={sanityImage(project.thumbnail, {
              width: preset.fallback,
              quality: preset.quality,
            })}
            srcSet={sanityImageSrcSet(project.thumbnail, preset.widths, preset.quality)}
            sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1183px) calc((100vw - 64px) / 2), 560px"
            alt={project.thumbnailAlt ?? ""}
            width={960}
            height={600}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            className="aspect-[8/5] w-full object-cover"
          />
        </Link>
      )}
      <div className="py-4">
        <div className="text-caption flex flex-wrap items-center justify-between gap-2 text-muted-foreground">
          <span>{new Date(project.date).getFullYear()}</span>
          <span>{project.status}</span>
        </div>

        <h3 className="title-item mt-3">
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="hover:underline">
            {project.title}
          </Link>
        </h3>

        <p className="body-small mt-2 text-muted-foreground">{project.description}</p>

        {project.tags.length > 0 && (
          <p className="body-small mt-3 text-muted-foreground">{project.tags.join(", ")}</p>
        )}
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
        className="group grid min-w-0 gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start"
      >
        <ContentThumbnail
          src={post.coverImage}
          alt={post.coverImageAlt}
          className="aspect-[14/9] overflow-hidden"
        />

        <div className="min-w-0">
          <div className="text-caption mb-2 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
            <span>{formatDate(post.publishedAt)}</span>
            <span>{post.readingTime} min read</span>
          </div>

          <h3 className="title-item group-hover:underline">{post.title}</h3>

          <p className="body-small mt-2 text-muted-foreground">{post.excerpt}</p>

          {post.tags.length > 0 && (
            <p className="body-small mt-3 text-muted-foreground">{post.tags.join(", ")}</p>
          )}
        </div>
      </Link>
    </article>
  );
}
export function JournalItem({ entry }: { entry: JournalEntry }) {
  const body = entry.content.find((b) => b.type === "paragraph");
  const text = (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <Tag>{entry.type}</Tag>
        {entry.externalPlatform === "Instagram" && (
          <Instagram className="size-4 text-muted-foreground" />
        )}
      </div>
      {entry.title && <h2 className="title-item">{entry.title}</h2>}
      {body?.type === "paragraph" && (
        <p className="body-default mt-2 text-muted-foreground">{body.text}</p>
      )}
      {entry.tags && entry.tags.length > 0 && (
        <p className="body-small mt-3 text-muted-foreground">{entry.tags.join(", ")}</p>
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
            sizes="(max-width: 415px) calc(100vw - 32px), (max-width: 767px) 384px, 224px"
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
    <header className="py-8 sm:py-12">
      <p className="text-caption text-muted-foreground">{meta}</p>

      <h1 className="heading-article mt-4">{title}</h1>

      {tags.length > 0 && (
        <p className="body-small mt-4 text-muted-foreground">{tags.join(", ")}</p>
      )}

      <p className="body-lead mt-6 text-muted-foreground">{description}</p>

      {(githubUrl || liveUrl) && (
        <div className="mt-6 flex flex-wrap gap-3">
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
  if (!prev && !next) return null;

  const item = (entry: { title: string; slug: string }, side: "Previous" | "Next") => {
    const isNext = side === "Next";
    const Icon = isNext ? ArrowRight : ArrowLeft;

    const content = (
      <>
        <span
          className={`text-caption flex items-center gap-2 text-muted-foreground ${
            isNext ? "justify-end" : ""
          }`}
        >
          {!isNext && <Icon className="size-3" />}
          {side}
          {kind === "projects" ? " project" : " article"}
          {isNext && <Icon className="size-3" />}
        </span>

        <span className="text-control mt-2 block group-hover:underline">{entry.title}</span>
      </>
    );

    const className = `group block min-w-0 ${isNext ? "text-right" : ""}`;

    return kind === "projects" ? (
      <Link to="/projects/$slug" params={{ slug: entry.slug }} className={className}>
        {content}
      </Link>
    ) : (
      <Link to="/blog/$slug" params={{ slug: entry.slug }} className={className}>
        {content}
      </Link>
    );
  };

  return (
    <nav
      aria-label="More content"
      className={`mt-12 grid gap-8 border-t border-border py-6 ${
        prev && next ? "sm:grid-cols-2" : ""
      }`}
    >
      {prev && item(prev, "Previous")}
      {next && item(next, "Next")}
    </nav>
  );
}
type RelatedContentRowProps =
  | {
      kind: "projects";
      item: Project;
    }
  | {
      kind: "blog";
      item: BlogPost;
    };

export function RelatedContentRow(props: RelatedContentRowProps) {
  const { kind, item } = props;

  const image = props.kind === "projects" ? props.item.thumbnail : props.item.coverImage;

  const date =
    props.kind === "projects" ? formatDate(props.item.date) : formatDate(props.item.publishedAt);

  const description = props.kind === "projects" ? props.item.description : props.item.excerpt;

  const content = (
    <>
      {image && (
        <img
          src={sanityImage(image, {
            width: IMAGE_PRESETS.related.fallback,
            quality: IMAGE_PRESETS.related.quality,
          })}
          srcSet={sanityImageSrcSet(
            image,
            IMAGE_PRESETS.related.widths,
            IMAGE_PRESETS.related.quality,
          )}
          sizes="(max-width: 639px) 96px, 128px"
          alt=""
          width={256}
          height={165}
          loading="lazy"
          decoding="async"
          className="related-thumbnail"
        />
      )}

      <div className="min-w-0 flex-1">
        <p className="text-caption text-muted-foreground">{date}</p>

        <h3 className="body-default mt-1 font-semibold group-hover:underline">{item.title}</h3>

        <p className="body-small mt-2 text-muted-foreground">{description}</p>

        {item.tags.length > 0 && (
          <p className="body-small mt-2 text-muted-foreground">{item.tags.join(", ")}</p>
        )}
      </div>
    </>
  );

  const className = "group flex items-start gap-4 py-4";

  return (
    <article>
      {kind === "projects" ? (
        <Link to="/projects/$slug" params={{ slug: item.slug }} className={className}>
          {content}
        </Link>
      ) : (
        <Link to="/blog/$slug" params={{ slug: item.slug }} className={className}>
          {content}
        </Link>
      )}
    </article>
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
        <p className="text-caption text-muted-foreground">
          {contribution.organization && `${contribution.organization} / `}
          {contribution.repository}
          {number && ` · ${number}`}
        </p>
        <span className="text-xs text-muted-foreground">{formatDate(contribution.date)}</span>
      </div>
      <h3 className="title-item mt-3">{contribution.title}</h3>
      <p className="body-small mt-2 text-muted-foreground">{contribution.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-4">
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
      <h2 id="references-heading" className="heading-section">
        Research &amp; references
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
