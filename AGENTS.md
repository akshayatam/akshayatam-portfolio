# Repository Instructions

## Project Overview

This repository contains the personal website of Akshay Atam.

- Production URL: https://akshayatam.dev
- Website framework: React and TanStack Start
- Build tooling: Vite and Nitro
- Deployment: Cloudflare Workers
- Content management: Sanity Studio
- Package manager: npm
- Language: TypeScript

The website and Sanity Studio maintain separate dependency trees and lockfiles.

## Repository Structure

| Directory                   | Responsibility                                   |
| --------------------------- | ------------------------------------------------ |
| `src/routes/`               | Route definitions, loaders, and page metadata    |
| `src/components/portfolio/` | Website-specific components                      |
| `src/components/ui/`        | Reusable UI primitives                           |
| `src/content/`              | Site configuration and content interfaces        |
| `src/lib/`                  | Shared utilities                                 |
| `src/server/`               | Server-only data access and processing           |
| `src/assets/`               | Build-managed assets and fonts                   |
| `public/`                   | Public static resources                          |
| `studio/`                   | Sanity Studio                                    |
| `tests/unit/`               | Vitest unit tests                                |
| `tests/e2e/`                | Playwright regression tests                      |
| `.github/`                  | Continuous integration and dependency automation |

## General Instructions

- Inspect existing implementations before making changes.
- Prefer small, focused changes over unrelated refactoring.
- Reuse existing components and utilities.
- Do not introduce dependencies without a clear requirement.
- Preserve existing functionality unless the requested change explicitly modifies it.
- Do not fabricate test results or claim validation that was not performed.
- Document significant architectural decisions and known limitations.

## TypeScript and Code Quality

- Preserve strict TypeScript configuration.
- Avoid `any`, unsafe type assertions, and unnecessary suppression comments.
- Handle errors explicitly.
- Await promises or handle rejected promises appropriately.
- Follow existing ESLint and Prettier configurations.
- Do not weaken compiler or linting rules to resolve implementation errors.
- Use explicit imports for test framework functions.

## Server and Data Access

- Keep Sanity API access inside server-only modules.
- Do not expose private credentials or server-only configuration to browser bundles.
- Retrieve only the content fields required by each route.
- Use summary projections for archive pages and full documents for detail pages.
- Preserve request timeouts and error handling.
- Distinguish unavailable content from external service failures.
- Preserve accurate HTTP status codes.
- Do not introduce additional caching layers without measuring their benefit.

## Design and Accessibility

Follow `DESIGN.md` and `ACCESSIBILITY.md`.

- Use existing semantic color tokens and typography utilities.
- Preserve the Manrope and IBM Plex Mono font system.
- Maintain consistent spacing, layout, and component dimensions.
- Support light and dark themes.
- Use semantic HTML and logical heading hierarchies.
- Preserve keyboard navigation and visible focus indicators.
- Respect reduced-motion preferences.
- Provide accessible names for interactive elements.
- Avoid unnecessary gradients, animations, decorative effects, and promotional copy.
- Preserve the original appearance of photographic content.

## Performance

Follow `PERFORMANCE.md`.

- Use responsive image sources and appropriate image dimensions.
- Optimize Sanity images through the shared image utilities.
- Avoid loading article-specific dependencies on unrelated routes.
- Prefer self-hosted assets where appropriate.
- Avoid unnecessary client-side JavaScript.
- Preserve immutable caching for fingerprinted assets.
- Measure performance before introducing new optimization layers.

## SEO and Discoverability

Follow `SEO.md`.

- Generate metadata using the shared SEO utilities.
- Use absolute production canonical URLs.
- Preserve page-specific Open Graph and Twitter metadata.
- Include new indexable routes in the sitemap.
- Exclude draft and nonexistent content from discovery resources.
- Preserve structured data serialization safeguards.
- Keep preview deployments excluded from indexing.
- Return HTTP 404 for unmatched routes and missing content.

## Security

Follow `SECURITY.md`.

- Preserve nonce-based Content Security Policy.
- Generate a fresh nonce for each document request.
- Do not introduce `unsafe-eval` or unrestricted inline JavaScript.
- Preserve CSRF middleware and server response security headers.
- Do not cache nonce-bearing HTML in shared caches.
- Do not commit credentials, private environment files, or authentication tokens.
- Do not approve dependency installation scripts without reviewing their purpose.
- Do not use forced dependency audit fixes without explicit approval.

## Testing

Follow `TESTING.md`.

- Add regression tests for significant functionality changes.
- Use Vitest for deterministic utility tests.
- Use Playwright for browser and HTTP integration tests.
- Intercept contact form requests during automated tests.
- Never submit real messages or modify production CMS content during testing.
- Do not disable failing tests to make continuous integration pass.
- Treat external service failures separately from application defects.

## Validation Commands

Run the following commands from the repository root:

```bash
npm run format:check
npm run lint -- --max-warnings 0
npm run typecheck
npm run test:unit
npm audit --audit-level=high
NITRO_PRESET=cloudflare-module npm run build
npm run test:e2e
```

For changes to Sanity Studio, run the corresponding validation commands inside `studio/`.

## Generated Files

Do not manually edit generated build artifacts or generated route definitions.

Examples include:

- `src/routeTree.gen.ts`
- `.output/`
- `.wrangler/`
- `playwright-report/`
- `test-results/`

Use the appropriate build or generation command instead.

Do not exclude legitimate generated changes from commits when the repository intentionally tracks the generated file.

## Git Workflow

- Create feature or fix branches from an up-to-date `main`.
- Use descriptive Conventional Commit messages.
- Keep unrelated changes in separate commits.
- Open pull requests against `main`.
- Preserve existing branch protection rules.
- Require successful quality checks before merging.
- Use squash merging.
- Do not push, merge, delete branches, or deploy without the maintainer's authorization.

## Documentation

Update relevant documentation when changing architecture, security policies, performance behavior, testing procedures, or deployment configuration.

Repository documentation should describe actual implementation details and verified results rather than intended behavior presented as completed work.
