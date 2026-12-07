# Website Performance

This document records the performance optimizations, benchmark methodology, and measured results for the portfolio website.

## Objectives

- Reduce image transfer sizes.
- Remove unnecessary third-party resource requests.
- Reduce JavaScript delivered to content-listing pages.
- Fetch only the content required by each route.
- Reuse cached resources and route data.
- Preserve server-side rendering and existing functionality.
- Reduce unnecessary production dependencies.

## Benchmark Environment

Benchmarks were conducted on December 7, 2026.

| Property                 | Value                               |
| ------------------------ | ----------------------------------- |
| Baseline commit          | `2365a5f`                           |
| Optimized implementation | `f701ae6`                           |
| Branch                   | `perf/optimize-website-performance` |
| Operating system         | macOS                               |
| Node.js                  | 26.14.0                             |
| npm                      | 11.21.3                             |
| Vite                     | 8.3.8                               |
| Deployment target        | Cloudflare Workers                  |
| Nitro preset             | `cloudflare-module`                 |

Browser measurements were collected using Chrome and a local production preview. JavaScript measurements represent independent page loads with browser caching disabled.

Asset sizes reported by Vite use decimal kilobytes (kB). Browser resource measurements use kibibytes (KiB). Directory sizes reported by `du` represent approximate filesystem usage.

## Original Lighthouse Baseline

The original production website was benchmarked using PageSpeed Insights on December 7, 2026.

| Metric                   | Mobile | Desktop |
| ------------------------ | -----: | ------: |
| Performance              |     74 |      87 |
| Accessibility            |     95 |      95 |
| Best Practices           |     96 |      96 |
| SEO                      |     92 |      92 |
| First Contentful Paint   |  1.7 s |   0.5 s |
| Largest Contentful Paint | 11.9 s |   2.5 s |
| Total Blocking Time      |   0 ms |    0 ms |
| Cumulative Layout Shift  |  0.001 |   0.006 |
| Speed Index              |  2.7 s |   1.1 s |

Image delivery and render-blocking resources were among the principal optimization opportunities. No field performance data was available in the original reports.

## Image Optimization

### Profile Portrait

The original PNG portrait was replaced with three responsive WebP assets.

| Asset        |        Size | Reduction |
| ------------ | ----------: | --------: |
| Original PNG | 1,900.16 kB |         — |
| 960px WebP   |   171.03 kB |    91.00% |
| 640px WebP   |    89.87 kB |    95.27% |
| 320px WebP   |    27.16 kB |    98.57% |

The three WebP variants occupy 288.06 kB combined.

The browser selects an appropriate image using `srcSet` and `sizes`. The homepage portrait uses eager loading and high fetch priority. Other instances use lazy loading.

### Sanity Images

Responsive image delivery is implemented in `src/lib/sanity-image.ts`.

The implementation:

- Generates width-based image candidates.
- Prevents candidates from exceeding the original image width.
- Uses Sanity's automatic image format selection.
- Defines separate image presets for project cards, thumbnails, article covers, related content, and lightboxes.
- Preserves non-Sanity image URLs.
- Requests higher-resolution images when lightboxes are opened.

Image transformations are applied at delivery time without modifying the original CMS assets.

## Font Optimization

Google Fonts requests were replaced with locally hosted WOFF2 assets.

| Typeface         | Weight  | Asset size |
| ---------------- | ------- | ---------: |
| Manrope Variable | 200–800 |  23.96 KiB |
| IBM Plex Mono    | 400     |  14.30 KiB |
| Total            |         |  38.26 KiB |

Both fonts use `font-display: swap`.

Manrope is preloaded because it is the primary interface typeface. IBM Plex Mono is loaded through CSS when required.

Vite generates hashed filenames for the font assets. License notices are retained in `src/assets/fonts/licenses/`.

The website no longer requires requests to Google Fonts for typography. The privacy notice was updated accordingly.

The current assets use Latin character subsets. Other characters may use fallback fonts.

## JavaScript Optimization

### Content Module Separation

Structured content rendering was moved from `content.tsx` into `rich-content.tsx`.

This separates archive cards and listing components from Highlight.js and article-rendering dependencies.

Markdown rendering remains in `article-body.tsx`. Supported code languages retain syntax highlighting. Unspecified and unsupported languages use a plain-text fallback instead of automatic language detection.

### Technology Icons

The Iconify runtime and icon packages were replaced with 39 locally hosted SVG assets.

The `TechIcon` component renders native image elements while retaining the existing component interface, icon dimensions, tooltips, theme adjustments, and fallback behavior.

Five direct production dependencies were removed.

The generated technology icon JavaScript chunk decreased from 301.02 kB to 0.78 kB. SVG files are transferred separately and therefore must be included when evaluating total network usage.

## JavaScript Transfer Measurements

The comparison uses the JavaScript baseline collected after image optimization and before font and JavaScript refactoring.

| Route        | Before (KiB) | After (KiB) |  Change |
| ------------ | -----------: | ----------: | ------: |
| Homepage     |       181.52 |      159.81 | -11.96% |
| Contact      |       156.01 |      156.31 |  +0.19% |
| About        |       312.10 |      174.57 | -44.07% |
| Tech Stack   |       270.94 |      154.86 | -42.84% |
| Blog archive |       181.36 |      159.66 | -11.97% |
| Blog article |       229.67 |      231.09 |  +0.62% |
| Combined     |     1,331.60 |    1,036.30 | -22.18% |

The six independent page loads transferred 295.30 KiB less JavaScript in total.

The Contact and Blog article routes experienced small increases. Article detail pages still require Markdown rendering and syntax highlighting.

These measurements do not represent a single browsing session, where shared JavaScript assets may be reused from cache.

### Technology Icon Transfer Trade-off

| Metric                      |      About | Tech Stack |
| --------------------------- | ---------: | ---------: |
| Original JavaScript         | 312.10 KiB | 270.94 KiB |
| Optimized JavaScript        | 174.57 KiB | 154.86 KiB |
| Separate SVG transfers      |  37.76 KiB | 125.68 KiB |
| Combined optimized transfer | 212.33 KiB | 280.54 KiB |
| Combined transfer change    |    -31.97% |     +3.54% |

The Tech Stack page transfers slightly more combined JavaScript and SVG data when all 39 icons are loaded. However, substantially less JavaScript needs to be processed by the browser.

The static SVG implementation was retained for independent asset caching, reduced JavaScript payloads, and dependency reduction.

## Content Fetching

Previously, archive and detail routes retrieved complete content collections, including Markdown and structured content blocks.

The optimized implementation separates summary queries from detail queries.

| Route            | Data retrieved                                                    |
| ---------------- | ----------------------------------------------------------------- |
| Homepage         | Featured projects and up to three recent Blog and Journal entries |
| Projects archive | Project summaries                                                 |
| Project detail   | One full project and project summaries for navigation             |
| Blog archive     | Blog summaries                                                    |
| Blog detail      | One full article and blog summaries for navigation                |
| Journal archive  | Entry previews and searchable text                                |
| Journal detail   | One complete entry                                                |
| About            | Open-source contributions                                         |

Summary types are defined in `src/content/types.ts`.

Existing search, filtering, pagination, related content, and previous/next navigation are retained in the implementation.

At the time of optimization, the dataset contained four blog posts, two projects, one journal entry, and two open-source contributions.

## Server-Side Data Access

Sanity HTTP requests are isolated in `src/server/sanity.ts`.

The module uses TanStack Start's server-only import protection.

Additional changes include:

- Parameterized GROQ queries for document slugs.
- Runtime slug input validation.
- Published-content queries.
- A five-second request timeout.
- HTTP response and response-envelope validation.
- Error propagation rather than silently treating failed requests as empty collections.

The Sanity dataset remains intentionally public. Project identifiers and dataset names are configuration values rather than authentication credentials.

Server-side isolation protects the application's execution boundary. It does not prevent direct anonymous reads from a public Sanity dataset.

## Caching

Published-content requests use the Sanity API CDN.

TanStack Router is configured with the following freshness windows:

| Setting                   |     Value |
| ------------------------- | --------: |
| `defaultStaleTime`        | 60,000 ms |
| `defaultPreloadStaleTime` | 60,000 ms |

These settings allow recently loaded route data to be reused during navigation.

The freshness windows do not guarantee a fixed publication-to-visibility delay because Sanity CDN caching operates independently.

No Redis, Cloudflare KV, or custom distributed caching infrastructure was introduced.

## Server-Side Rendering

A URL-dependent key was removed from the root layout's main content element to avoid unnecessary subtree remounts during navigation and search parameter changes.

A hydration error caused by nested anchor elements in Journal entries was also identified. The internal Journal link and external social media link were separated into independent interactive elements.

Server-side rendering remains enabled.

## Final Resource Measurements

All transfer sizes are in KiB.

| Route        | HTML | JavaScript |  CSS | Fonts |   SVGs | Images |  Total |
| ------------ | ---: | ---------: | ---: | ----: | -----: | -----: | -----: |
| Homepage     | 7.00 |     159.81 | 9.74 | 38.85 |      0 |  91.21 | 306.61 |
| Contact      | 4.57 |     156.31 | 9.74 | 38.85 |      0 |   3.15 | 212.62 |
| About        | 8.11 |     174.57 | 9.74 | 38.85 |  37.76 |  91.21 | 360.23 |
| Tech Stack   | 5.48 |     154.86 | 9.74 | 38.85 | 125.68 |   3.15 | 337.77 |
| Blog archive | 4.94 |     159.66 | 9.74 | 38.85 |      0 |   3.15 | 216.34 |
| Blog article | 8.89 |     231.09 | 9.74 | 24.25 |      0 |   3.15 | 277.12 |

Cross-origin image requests may report zero transfer sizes through the Resource Timing API. These totals therefore represent observable resource transfers and may exclude some Sanity image data.

The measured Blog article was `/blog/inside-the-engine-room-how-openai-streams-intelligence-at-scale`.

## Local Navigation Timing

| Route        |     TTFB | DOMContentLoaded | Load event |
| ------------ | -------: | ---------------: | ---------: |
| Homepage     |  95.7 ms |         174.1 ms |   380.9 ms |
| Contact      |  23.2 ms |          98.4 ms |   309.5 ms |
| About        |  65.5 ms |         154.3 ms |   377.6 ms |
| Tech Stack   |  23.7 ms |         100.3 ms |   341.5 ms |
| Blog archive |  51.3 ms |         121.6 ms |   330.2 ms |
| Blog article | 110.1 ms |         193.7 ms |   388.7 ms |

These are local production-preview measurements. They are not production latency measurements or Core Web Vitals.

## Build Statistics

| Metric                           | Before |  After | Reduction |
| -------------------------------- | -----: | -----: | --------: |
| Total build directory            | 5.9 MB | 4.2 MB |     28.8% |
| Public build directory           | 3.2 MB | 1.8 MB |     43.8% |
| Server build directory           | 2.8 MB | 2.5 MB |     10.7% |
| Installed dependencies directory | 605 MB | 540 MB |     10.7% |
| Production dependencies          |     21 |     16 |     23.8% |
| Development dependencies         |     20 |     20 |        0% |
| Total direct dependencies        |     41 |     36 |     12.2% |

### Selected Client Assets

| Asset                      |        Before (kB) | After (kB) |
| -------------------------- | -----------------: | ---------: |
| Main bundle                |             265.38 |     265.87 |
| Technology icon JavaScript |             301.02 |       0.78 |
| Shared content             |              80.52 |      14.37 |
| Rich content               | Previously bundled |      68.11 |
| Article renderer           |             164.91 |     164.91 |
| Stylesheet                 |              49.17 |      49.53 |

Generated asset sizes are uncompressed Vite build measurements.

## Reproducing the Benchmarks

Build and validate the website:

```bash
npm run format:check &&
npm run lint -- --max-warnings 0 &&
npm run typecheck &&
npm audit --audit-level=high &&
NITRO_PRESET=cloudflare-module npm run build
```

Start the production preview:

```bash
npm run preview
```

Open Chrome Developer Tools, disable browser caching, and perform a full page reload.

Measure transferred JavaScript using the browser console:

```javascript
const scripts = performance
  .getEntriesByType("resource")
  .filter((entry) => new URL(entry.name).pathname.endsWith(".js"));

const transferredBytes = scripts.reduce((sum, entry) => sum + entry.transferSize, 0);

console.log("JavaScript transfer:", (transferredBytes / 1024).toFixed(2), "KiB");
```

Record the route, viewport, cache state, build revision, and measurement environment when comparing future results.

## Validation

The final implementation passed:

- Prettier formatting checks.
- ESLint with zero allowed warnings.
- TypeScript type checking.
- Dependency auditing with zero reported vulnerabilities.
- Vite client and SSR builds.
- Nitro Cloudflare production build.

The existing Nitro warning regarding `inlineDynamicImports` and `codeSplitting` remains. It does not prevent successful builds.

## Benchmark Limitations

- Local browser measurements do not represent production network conditions.
- Cross-origin resource timing may exclude some image transfer sizes.
- Build directory sizes are approximate filesystem measurements.
- Build durations were not benchmarked over repeated runs.
- Comparable pre-optimization HTML and Sanity query payload measurements were not collected.
- Independent page-load measurements do not account for shared asset reuse during navigation.
- JavaScript transfer reductions do not necessarily imply equivalent total network reductions.

## Optimized Deployment Lighthouse Results

The optimized Cloudflare branch preview was benchmarked using PageSpeed Insights on December 7, 2026, at 5:21 PM EST.

### Benchmark Environment

| Property                     | Value                                |
| ---------------------------- | ------------------------------------ |
| Baseline Lighthouse version  | 13.6.0                               |
| Optimized Lighthouse version | 13.7.0                               |
| Browser                      | HeadlessChromium 157.0.8103.78       |
| Mobile device                | Emulated Moto G Power                |
| Mobile throttling            | Slow 4G                              |
| Desktop throttling           | Custom                               |
| Test target                  | Cloudflare branch preview deployment |

### Lighthouse Scores

| Category         | Mobile before | Mobile after | Desktop before | Desktop after |
| ---------------- | ------------: | -----------: | -------------: | ------------: |
| Performance      |            74 |          100 |             87 |           100 |
| Accessibility    |            95 |          100 |             95 |           100 |
| Best Practices   |            96 |          100 |             96 |           100 |
| SEO              |            92 |           61 |             92 |            61 |
| Agentic Browsing |           2/4 |          2/4 |            2/4 |           2/4 |

### Performance Metrics

| Metric                   | Mobile before | Mobile after | Desktop before | Desktop after |
| ------------------------ | ------------: | -----------: | -------------: | ------------: |
| First Contentful Paint   |         1.7 s |        0.9 s |          0.5 s |         0.2 s |
| Largest Contentful Paint |        11.9 s |        1.4 s |          2.5 s |         0.4 s |
| Total Blocking Time      |          0 ms |         0 ms |           0 ms |          0 ms |
| Cumulative Layout Shift  |         0.001 |            0 |          0.006 |         0.002 |
| Speed Index              |         2.7 s |        2.3 s |          1.1 s |         0.5 s |

Mobile Largest Contentful Paint decreased by 88.24%, while desktop Largest Contentful Paint decreased by 84.00%.

Both device categories achieved a Lighthouse performance score of 100, exceeding the original performance targets.

### Remaining Performance Opportunities

| Audit                             | Mobile before | Mobile after | Desktop before | Desktop after |
| --------------------------------- | ------------: | -----------: | -------------: | ------------: |
| Estimated image delivery savings  |     2,192 KiB |      138 KiB |      2,364 KiB |        38 KiB |
| Estimated render-blocking savings |        750 ms |       170 ms |         160 ms |         70 ms |
| Estimated unused JavaScript       |        35 KiB |       37 KiB |         35 KiB |        37 KiB |

Further performance optimization was deferred because both device categories met the established targets.

### Benchmark Qualifications

- The optimized website was tested using a Cloudflare branch preview rather than the primary production domain.
- The preview reported an indexing restriction, contributing to the lower SEO score.
- Relative canonical URLs remain an outstanding SEO issue.
- Automated accessibility scores do not establish full WCAG compliance.
- The baseline and optimized reports used different Lighthouse minor versions.
- The results represent individual synthetic Lighthouse runs rather than repeated-run medians.
- Real-user performance data was unavailable in both reports.

The primary production domain should be benchmarked after the performance branch is merged and deployed.

## Performance Maintenance

Future changes should be evaluated against the recorded build and browser measurements.

Particular attention should be given to:

- Large image assets and unnecessary image resolutions.
- New dependencies imported by shared components.
- Article-rendering dependencies leaking into archive routes.
- Content overfetching as the published dataset grows.
- Third-party resource requests.
- Hydration errors and invalid HTML.
- Changes in production Lighthouse metrics.

Additional optimization should be guided by measured regressions rather than bundle size alone.
