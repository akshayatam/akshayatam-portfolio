import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentHeader } from "@/components/portfolio/content";
import { RichContent } from "@/components/portfolio/rich-content";
import { formatDate } from "@/lib/format-date";
import { BackLink } from "@/components/portfolio/core";
import { getJournalEntry } from "@/content/portfolio";
import { LightboxImage } from "@/components/portfolio/media";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/journal/$slug")({
  loader: async ({ params }) => {
    const item = await getJournalEntry({
      data: params.slug,
    });

    if (!item) throw notFound();

    return { item };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? createSeo({
          title: `${loaderData.item.title ?? "Journal note"} — Akshay Atam`,
          description: "A note from Akshay Atam's personal engineering journal.",
          path: `/journal/${encodeURIComponent(params.slug)}`,
          type: "article",
          image: loaderData.item.image ?? null,
          imageAlt: loaderData.item.imageAlt ?? loaderData.item.title ?? "Journal image",
        })
      : {
          meta: [
            { title: "Journal entry not found — Akshay Atam" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Entry,
});
function Entry() {
  const { item } = Route.useLoaderData();

  return (
    <article className="site-container">
      <div className="article-layout">
        <div className="pt-8">
          <BackLink to="/journal" label="Journal" />
        </div>

        <ContentHeader
          title={item.title ?? "Journal note"}
          description="A note from the ongoing process of building and learning."
          tags={item.tags ?? [item.type]}
          meta={`${formatDate(item.date)} · ${item.type}`}
        />

        {item.image && (
          <figure>
            <LightboxImage
              src={item.image}
              alt={item.imageAlt ?? item.title ?? "Journal image"}
              {...(item.imageCaption ? { caption: item.imageCaption } : {})}
            />

            {item.imageCaption && (
              <figcaption className="article-caption">{item.imageCaption}</figcaption>
            )}
          </figure>
        )}

        <div className="mt-8 sm:mt-12">
          <RichContent blocks={item.content} />
        </div>
      </div>
    </article>
  );
}
