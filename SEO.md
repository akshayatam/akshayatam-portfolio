# Search Engine Optimization and Discoverability

This document describes the website's metadata, search engine optimization, crawler policies, agent discoverability, analytics, and validation procedures.

## Objectives

- Provide consistent metadata across public routes.
- Establish a single canonical production domain.
- Support social sharing with page-specific titles, descriptions, and images.
- Automatically expose published content through an XML sitemap.
- Provide crawler instructions and machine-readable website information.
- Return accurate HTTP status codes for unavailable resources.
- Preserve website performance and accessibility.
- Use privacy-conscious analytics.

## Canonical URLs

The production domain is:

```text
https://akshayatam.dev
```

Canonical URLs are generated through shared utilities in `src/lib/seo.ts`.

All canonical URLs are absolute and reference the production domain, including when pages are served through local development or Cloudflare preview deployments.

Canonical URLs exclude query parameters and fragments.

Archive search and filtering parameters remain available for navigation but are not included in canonical URLs.

Preview deployments must remain excluded from search engine indexing.

## Metadata

The `createSeo()` utility provides consistent metadata across static and dynamic routes.

| Metadata                           | Purpose                  |
| ---------------------------------- | ------------------------ |
| Title                              | Page identification      |
| Description                        | Page summary             |
| Canonical URL                      | Preferred page address   |
| Open Graph title                   | Social sharing title     |
| Open Graph description             | Social sharing summary   |
| Open Graph URL                     | Preferred shared address |
| Open Graph type                    | Content classification   |
| Open Graph image                   | Social sharing preview   |
| Open Graph image alternative text  | Image description        |
| Twitter card                       | Social preview format    |
| Twitter title and description      | Social sharing metadata  |
| Twitter image and alternative text | Social preview image     |

Static pages define their metadata within their route configurations.

Project and Blog detail pages use SEO information from Sanity, with content-derived fallback values.

The root route provides shared document settings, including character encoding, viewport configuration, author information, theme colors, fonts, and favicon references.

## Social Sharing Images

The default social sharing image is located at:

```text
public/og-image.png
```

The image follows the website's visual design system documented in `DESIGN.md`.

Content-specific images take precedence when available.

| Page           | Image source                                          |
| -------------- | ----------------------------------------------------- |
| Static pages   | Default social sharing image                          |
| Project detail | Custom SEO image, project thumbnail, or default image |
| Blog article   | Custom SEO image, article cover, or default image     |
| Journal detail | Journal image or default image                        |

All social sharing image URLs are absolute.

## Structured Data

JSON-LD structured data is defined in `src/lib/structured-data.ts`.

The implementation reuses the existing site configuration for author information and social profile references.

| Schema type   | Usage                         |
| ------------- | ----------------------------- |
| `WebSite`     | Homepage and website identity |
| `Person`      | Author and website owner      |
| `ProfilePage` | About page                    |

Structured data uses stable identifiers for the website and its author.

JSON serialization escapes less-than characters to prevent embedded content from prematurely terminating script elements.

Structured data provides additional machine-readable context but does not guarantee enhanced search results.

## XML Sitemap

The sitemap is available at:

```text
https://akshayatam.dev/sitemap.xml
```

It is generated dynamically from static routes and published Sanity content.

### Implementation

| File                          | Responsibility                                                |
| ----------------------------- | ------------------------------------------------------------- |
| `src/server/sitemap.ts`       | Retrieve published content, construct URLs, and serialize XML |
| `src/routes/sitemap[.]xml.ts` | Serve the sitemap and define HTTP response headers            |
| `src/server/sanity.ts`        | Shared server-only Sanity data access                         |
| `src/lib/seo.ts`              | Generate canonical URLs                                       |

The sitemap retrieves only the document type, slug, and modification timestamp required for URL discovery.

It includes:

- Static public pages.
- Published projects.
- Published blog articles.
- Published journal entries with dedicated URLs.

Draft content, nonexistent routes, search parameters, and duplicate URLs are excluded.

Static pages do not receive artificial modification timestamps. Dynamic content uses Sanity's `_updatedAt` field as a proxy for document modification time.

### HTTP Responses

| Condition                          | Response                         |
| ---------------------------------- | -------------------------------- |
| Successful generation              | HTTP 200                         |
| Temporary generation failure       | HTTP 503                         |
| Successful response content type   | `application/xml; charset=utf-8` |
| Successful response cache lifetime | 300 seconds                      |
| Failed response cache policy       | `no-store`                       |
| Retry interval after failure       | 60 seconds                       |

Newly published content becomes discoverable without rebuilding the website, subject to Sanity and HTTP caching.

### Initial Sitemap Validation

The sitemap was validated locally on December 7, 2026.

| Content type    | URLs |
| --------------- | ---: |
| Static pages    |    8 |
| Blog articles   |    4 |
| Projects        |    2 |
| Journal entries |    1 |
| Total           |   15 |

XML syntax validation passed using `xmllint`.

The initial generated response was 1,722 bytes.

## Crawler Instructions

The repository maintains crawler instructions in:

```text
public/robots.txt
```

The file permits crawling of public pages and declares the production sitemap location.

Cloudflare also manages crawler directives at the production domain.

At the time of the initial audit, the Cloudflare-managed policy included:

```text
Content-Signal: search=yes,ai-train=no,use=reference
```

The policy permits traditional search indexing while restricting designated AI training crawlers.

Cloudflare-managed crawler lists are not duplicated in the repository. The deployed `robots.txt` should be inspected after changes to either the repository configuration or Cloudflare settings.

Crawler instructions communicate access preferences to compliant automated clients. They are not a substitute for authentication or application-level access controls.

## Agent Discoverability

The website provides a curated Markdown index at:

```text
https://akshayatam.dev/llms.txt
```

The source file is located at `public/llms.txt`.

It describes the website, its owner, engineering interests, projects, technical writing, professional information, and relevant public resources.

The file follows the proposed `llms.txt` format and uses absolute production URLs.

Unlike the XML sitemap, it is maintained manually because it provides descriptions and context rather than a complete inventory of published URLs.

The website does not currently advertise MCP servers, agent execution capabilities, or an Agentic Resource Discovery (ARD) manifest.

Requests for unavailable discovery resources return HTTP 404 rather than an unrelated HTML document with HTTP 200.

An ARD manifest should only be introduced when the website exposes resources that justify one.

The `llms.txt` file does not guarantee inclusion or improved ranking in search engines or AI-generated answers.

## HTTP Status Handling

The website uses an explicit catch-all route to handle unmatched URLs:

```text
src/routes/$.tsx
```

The route invokes TanStack Router's not-found mechanism.

Missing CMS entries continue to use their existing loader-level not-found handling.

This prevents nonexistent URLs from returning successful HTTP responses, commonly referred to as soft 404 responses.

| Resource                             | Expected HTTP status |
| ------------------------------------ | -------------------- |
| Existing page                        | 200                  |
| Existing static asset                | 200                  |
| Available sitemap                    | 200                  |
| Unmatched route                      | 404                  |
| Missing CMS entry                    | 404                  |
| Unavailable discovery resource       | 404                  |
| Temporary sitemap generation failure | 503                  |

## Archive URL Normalization

The Projects, Blog, and Journal archives use TanStack Router's `stripSearchParams()` middleware.

Default pagination and empty search or filter values are removed from the URL while remaining available internally through search parameter validation.

For example:

```text
/projects?page=1&q=&tag=
```

Normalizes to:

```text
/projects
```

Meaningful search parameters are preserved:

```text
/projects?q=LangChain
/projects?page=2
/blog?q=AI
/journal?type=Photo
```

This avoids unnecessary redirects from clean archive URLs and keeps canonical URLs consistent with sitemap entries.

## Analytics

Cloudflare Web Analytics is the selected analytics service for the production website.

The intended configuration uses Cloudflare's managed integration without introducing an additional npm dependency.

Analytics configuration should be restricted to the production hostname where possible.

The privacy notice must reflect the actual analytics configuration and associated data collection practices.

Google Search Console is used separately for monitoring search impressions, clicks, indexing status, and sitemap processing.

Analytics activation, domain ownership verification, and sitemap submission are deployment configuration tasks.

## Validation Results

### Production Baseline

PageSpeed Insights audits were conducted on December 7, 2026, using Lighthouse 13.7.0 against the production homepage.

| Category         | Desktop | Mobile |
| ---------------- | ------: | -----: |
| Performance      |     100 |     97 |
| Accessibility    |     100 |    100 |
| Best Practices   |     100 |    100 |
| SEO              |      92 |     92 |
| Agentic Browsing |     2/4 |    2/4 |

The SEO audit identified a relative canonical URL as its remaining failure.

The Agentic Browsing category reported issues with `llms.txt` and the ARD manifest.

Subsequent implementation addressed these findings through absolute canonical URLs, discovery files, and correct HTTP status handling.

Final production Lighthouse scores are pending deployment validation.

### Local Endpoint Regression Tests

All 20 endpoint tests passed following the SEO and routing changes.

| Endpoint                         | HTTP status | Response time (ms) |
| -------------------------------- | ----------: | -----------------: |
| `/`                              |         200 |             158.95 |
| `/projects`                      |         200 |              33.05 |
| `/blog`                          |         200 |              24.24 |
| `/journal`                       |         200 |              24.16 |
| `/about`                         |         200 |              36.56 |
| `/contact`                       |         200 |               9.22 |
| `/tech-stack`                    |         200 |               8.75 |
| `/privacy`                       |         200 |               6.59 |
| `/robots.txt`                    |         200 |               4.29 |
| `/sitemap.xml`                   |         200 |             122.64 |
| `/llms.txt`                      |         200 |               3.71 |
| `/og-image.png`                  |         200 |               4.28 |
| `/resume.pdf`                    |         200 |               5.45 |
| `/.well-known/ard.json`          |         404 |               8.14 |
| `/.well-known/ai-catalog.json`   |         404 |               6.23 |
| `/nonexistent-test-page`         |         404 |               7.09 |
| `/blog/nonexistent-article`      |         404 |             145.91 |
| `/projects/nonexistent-project`  |         404 |             129.55 |
| `/journal/nonexistent-entry`     |         404 |             153.42 |
| `/nonexistent-directory/example` |         404 |               5.75 |

Summary:

- Expected HTTP 200 responses: 13/13.
- Expected HTTP 404 responses: 7/7.
- Unexpected redirects: 0.
- HTTP 500 responses: 0.

These measurements represent individual local production-preview requests and are not production latency benchmarks.

### Archive Search Parameter Tests

| Request                    | Final HTTP status | Redirects |
| -------------------------- | ----------------: | --------: |
| `/projects?page=1&q=&tag=` |               200 |         1 |
| `/projects?q=LangChain`    |               200 |         0 |
| `/projects?page=2`         |               200 |         0 |
| `/blog?q=AI`               |               200 |         0 |
| `/journal?type=Photo`      |               200 |         0 |

The first redirect is intentional and removes redundant default search parameters.

### Preview Deployment

The Cloudflare branch preview was tested following the local implementation.

The maintainer confirmed successful discovery endpoint responses and preview deployment validation.

Production-domain validation remains necessary after merging.

## Reproducing Validation

Build and start a local production preview:

```bash
NITRO_PRESET=cloudflare-module npm run build
npm run preview
```

Set the target hostname without a trailing slash:

```bash
BASE_URL="http://localhost:3000"
```

Inspect endpoint responses:

```bash
for endpoint in \
  / \
  /projects \
  /blog \
  /journal \
  /about \
  /contact \
  /tech-stack \
  /privacy \
  /robots.txt \
  /sitemap.xml \
  /llms.txt \
  /og-image.png \
  /resume.pdf \
  /.well-known/ard.json \
  /.well-known/ai-catalog.json \
  /nonexistent-test-page \
  /blog/nonexistent-article \
  /projects/nonexistent-project \
  /journal/nonexistent-entry \
  /nonexistent-directory/example
do
  printf '%-38s ' "$endpoint"

  curl -sS --max-time 20 -o /dev/null \
    -w 'HTTP %{http_code} | Time: %{time_total}s\n' \
    "${BASE_URL}${endpoint}"
done
```

Validate XML syntax:

```bash
curl -fsS "$BASE_URL/sitemap.xml" |
  xmllint --noout -
```

Count sitemap entries:

```bash
curl -fsS "$BASE_URL/sitemap.xml" |
  grep -c '<loc>'
```

Inspect crawler instructions:

```bash
curl -fsS "$BASE_URL/robots.txt"
```

Inspect the server-rendered canonical URL:

```bash
curl -fsS "$BASE_URL/" |
  grep -oE '<link[^>]*rel="canonical"[^>]*>'
```

Inspect indexing-related headers:

```bash
curl -sS -D - -o /dev/null "$BASE_URL/" |
  grep -Ei 'HTTP/|x-robots-tag|location:'
```

The same commands can be used against Cloudflare preview deployments and the production domain by changing `BASE_URL`.

## Known Limitations

- Lighthouse SEO scores measure basic technical requirements rather than search ranking.
- Agentic Browsing audits are under active development and may change.
- Search engines and AI systems are not required to consume discovery files.
- Structured data does not guarantee rich search results.
- Sanity modification timestamps may reflect editorial changes that do not substantially change published content.
- Cloudflare security rules may affect crawler access independently of application-level routing.
- Archive parameter variants are consolidated under their base canonical URLs. This strategy should be reviewed if the content collection grows substantially.
- An intermittent homepage HTTP 500 occurred during local testing but was not reproduced in the final regression run.
- A browser CSP warning was observed during testing. Its source was not established, and no security restrictions were weakened in response.

## Maintenance

When introducing new pages or content types:

- Define metadata using the shared SEO utility.
- Generate an absolute canonical URL.
- Include indexable routes in the sitemap.
- Provide relevant social sharing images and alternative text.
- Use structured data where appropriate.
- Preserve correct HTTP status handling.
- Keep `llms.txt` accurate.
- Review crawler policies when changing Cloudflare settings.
- Verify that preview deployments remain excluded from indexing.
- Repeat SEO, accessibility, and performance audits.

Search Console should be reviewed periodically for indexing issues and sitemap processing errors.

## References

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Sitemap Documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Robots.txt Documentation](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Sitemap Protocol](https://www.sitemaps.org/protocol.html)
- [Open Graph Protocol](https://ogp.me/)
- [Schema.org](https://schema.org/)
- [llms.txt Specification](https://llmstxt.org/)
- [TanStack Router Documentation](https://tanstack.com/router/latest/docs/framework/react/overview)
- [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/)
- [Google Search Console](https://search.google.com/search-console/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
