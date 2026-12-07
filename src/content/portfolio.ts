import { createServerFn } from "@tanstack/react-start";
import { contentProjection, fetchPublished } from "@/server/sanity";
import type {
  JournalEntry,
  JournalEntrySummary,
  OpenSourceContribution,
  Project,
  ProjectSummary,
} from "@/content/types";

const projectSummaryProjection = `
  title,
  "slug": slug.current,
  description,
  date,
  status,
  "featured": coalesce(featured, false),
  "tags": coalesce(tags, []),
  "thumbnail": thumbnail.asset->url,
  thumbnailAlt
`;

const projectDetailProjection = `
  ${projectSummaryProjection},
  githubUrl,
  liveUrl,
  imageCaption,
  seo{title, description, "image": image.asset->url},
  markdown,
  ${contentProjection}
`;

const journalBaseProjection = `
  title,
  "slug": slug.current,
  date,
  type,
  tags,
  "image": image.asset->url,
  imageAlt,
  imageCaption,
  externalUrl,
  externalPlatform
`;

const journalSummaryProjection = `
  ${journalBaseProjection},
  "preview": content[_type == "paragraph"][0].text,
  "searchText": array::join(
    coalesce(content[defined(text)].text, []),
    " "
  )
`;

function validateSlug(slug: string): string {
  if (typeof slug !== "string" || slug.length === 0 || slug.length > 200) {
    throw new Error("Invalid content slug");
  }

  return slug;
}

export const getProjects = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<ProjectSummary>(`
    *[_type == "project" && defined(slug.current)]
    | order(date desc, _id asc)
    {${projectSummaryProjection}}
  `),
);

export const getFeaturedProjects = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<ProjectSummary>(`
    *[
      _type == "project" &&
      defined(slug.current) &&
      featured == true
    ]
    | order(date desc, _id asc)
    {${projectSummaryProjection}}
  `),
);

export const getProject = createServerFn({
  method: "GET",
})
  .validator(validateSlug)
  .handler(async ({ data: slug }) => {
    const projects = await fetchPublished<Project>(
      `*[_type == "project" && slug.current == $slug]
      [0...1]
      {${projectDetailProjection}}`,
      { slug },
    );

    return projects[0] ?? null;
  });

export const getJournalEntries = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<JournalEntrySummary>(`
    *[_type == "journalEntry"]
    | order(date desc, _id asc)
    {${journalSummaryProjection}}
  `),
);

export const getLatestJournalEntries = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<JournalEntrySummary>(`
    *[_type == "journalEntry"]
    | order(date desc, _id asc)
    [0...3]
    {${journalSummaryProjection}}
  `),
);

export const getJournalEntry = createServerFn({
  method: "GET",
})
  .validator(validateSlug)
  .handler(async ({ data: slug }) => {
    const entries = await fetchPublished<JournalEntry>(
      `*[
        _type == "journalEntry" &&
        slug.current == $slug
      ]
      [0...1]
      {
        ${journalBaseProjection},
        ${contentProjection}
      }`,
      { slug },
    );

    return entries[0] ?? null;
  });

export const getContributions = createServerFn({
  method: "GET",
}).handler(async () =>
  fetchPublished<OpenSourceContribution>(`
    *[_type == "openSourceContribution"]
    | order(date desc, _id asc){
      repository,
      organization,
      title,
      description,
      type,
      githubUrl,
      status,
      date,
      pullRequestNumber,
      issueNumber
    }
  `),
);
