# Testing and Quality Assurance

## Overview

The repository uses Vitest for unit testing and Playwright for browser and HTTP integration testing.

The testing infrastructure protects functionality introduced during the website's development, including metadata, responsive images, routing, accessibility, contact form behavior, and security policies.

## Testing Tools

| Tool           | Responsibility                      |
| -------------- | ----------------------------------- |
| Vitest         | Deterministic unit tests            |
| Playwright     | Browser and HTTP integration tests  |
| TypeScript     | Static type validation              |
| ESLint         | Code quality and type-aware linting |
| Prettier       | Consistent formatting               |
| npm audit      | Dependency vulnerability detection  |
| GitHub Actions | Automated quality checks            |

## Test Structure

```text
tests/
├── unit/
│   ├── seo.test.ts
│   ├── structured-data.test.ts
│   ├── sanity-image.test.ts
│   └── security-headers.test.ts
└── e2e/
    ├── accessibility.spec.ts
    ├── contact.spec.ts
    ├── csp.spec.ts
    ├── discovery.spec.ts
    ├── metadata.spec.ts
    ├── navigation.spec.ts
    ├── routes.spec.ts
    └── security.spec.ts
```

## Installation

Install dependencies using the committed lockfile:

```bash
npm ci
```

Install the Chromium browser used by Playwright:

```bash
npx playwright install chromium
```

On Linux CI runners, install Chromium and its operating-system dependencies:

```bash
npx playwright install --with-deps chromium
```

## Available Commands

| Command                   | Purpose                                    |
| ------------------------- | ------------------------------------------ |
| `npm test`                | Execute unit tests                         |
| `npm run test:unit`       | Execute unit tests explicitly              |
| `npm run test:watch`      | Run unit tests in watch mode               |
| `npm run test:e2e`        | Execute browser and HTTP integration tests |
| `npm run test:e2e:ui`     | Open the interactive Playwright runner     |
| `npm run test:e2e:report` | Inspect the HTML test report               |

## Unit Testing

Vitest uses a dedicated configuration in `vitest.config.ts`.

The configuration uses the Node.js environment and resolves the `@/` import alias without loading the application-specific Vite plugins.

Unit tests do not require a running application, browser, or live Sanity API.

### Coverage

| Test file                  | Scope                                                                      |
| -------------------------- | -------------------------------------------------------------------------- |
| `seo.test.ts`              | Absolute URLs, canonical URLs, metadata, and social image fallbacks        |
| `structured-data.test.ts`  | Schema identifiers, relationships, JSON serialization, and script escaping |
| `sanity-image.test.ts`     | Image URL optimization, responsive candidates, and origin validation       |
| `security-headers.test.ts` | Security headers, response preservation, redirects, and cache policies     |

## Browser and Integration Testing

Playwright is configured through `playwright.config.ts`.

Tests execute against a production build instead of the Vite development server.

Build the application before running browser tests:

```bash
NITRO_PRESET=cloudflare-module npm run build
npm run test:e2e
```

Playwright starts and stops its own preview server on port 3000.

Stop any manually running preview server before executing the tests.

### Browser Projects

| Project            | Environment                            |
| ------------------ | -------------------------------------- |
| `chromium-desktop` | Desktop Chromium                       |
| `chromium-mobile`  | Chromium with Pixel 7 device emulation |

Both projects use the same regression test cases.

Mobile emulation does not replace testing on physical devices or Safari and Firefox.

### Coverage

| Test file               | Scope                                                              |
| ----------------------- | ------------------------------------------------------------------ |
| `routes.spec.ts`        | Public routes and unmatched-route handling                         |
| `discovery.spec.ts`     | Sitemap, crawler files, and public resources                       |
| `metadata.spec.ts`      | Canonical URLs, social metadata, and structured data               |
| `navigation.spec.ts`    | Archive URL normalization and parameter preservation               |
| `accessibility.spec.ts` | Keyboard focus, landmarks, and heading structure                   |
| `contact.spec.ts`       | Validation, submission, retry, and duplicate submission prevention |
| `security.spec.ts`      | Application response security headers                              |
| `csp.spec.ts`           | CSP directives, nonce generation, nonce propagation, and caching   |

## External Services and Test Isolation

Several integration tests depend on published Sanity content.

Tests should avoid hardcoding the total number of published documents or depending unnecessarily on individual content entries.

An external Sanity outage may cause integration tests to fail independently of application correctness.

Contact form requests are intercepted using Playwright request routing. Automated tests must never submit real messages through Formspree.

Use fictional names and email addresses in test fixtures.

## Debugging

Run a specific test file:

```bash
npm run test:e2e -- tests/e2e/contact.spec.ts
```

Run a single browser project:

```bash
npm run test:e2e -- --project=chromium-desktop
```

Rerun failed tests:

```bash
npm run test:e2e -- --last-failed
```

Open the interactive runner:

```bash
npm run test:e2e:ui
```

Inspect the generated report:

```bash
npm run test:e2e:report
```

Playwright retains screenshots and traces for failed tests.

Generated reports and test artifacts are excluded from version control.

## Continuous Integration

The existing GitHub Actions workflow maintains separate website and Studio quality checks.

The website job performs:

1. Dependency installation.
2. Formatting validation.
3. ESLint validation.
4. TypeScript validation.
5. Unit tests.
6. Dependency vulnerability auditing.
7. Cloudflare production build.
8. Chromium installation.
9. Browser regression tests.

Failed Playwright runs upload debugging artifacts with a seven-day retention period.

The Studio job independently validates its dependency tree, linting, TypeScript configuration, security audit, and production build.

## Complete Local Validation

```bash
npm run format:check &&
npm run lint -- --max-warnings 0 &&
npm run typecheck &&
npm run test:unit &&
npm audit --audit-level=high &&
NITRO_PRESET=cloudflare-module npm run build &&
npm run test:e2e
```

## Known Limitations

- Chromium is the only browser engine currently included in automated testing.
- Some integration tests require access to the live Sanity API.
- Local preview tests do not reproduce every Cloudflare edge behavior.
- Automated accessibility tests cover selected regressions and do not establish WCAG conformance.
- The reduced-motion smoke test does not establish that every animation is disabled.
- Contact form tests validate client behavior using intercepted requests rather than actual email delivery.
- Client-side duplicate submission protection is not equivalent to server-side idempotency.
- Passing CSP tests do not establish the absence of all possible browser security violations.
- Test execution counts are not equivalent to measured source-code coverage.

Manual browser checks and production deployment audits remain necessary.

## Maintenance

Add regression tests when fixing reproducible defects or introducing significant behavior changes.

Prefer assertions against observable behavior and accessible elements rather than internal component implementation.

Keep tests deterministic where possible, investigate intermittent failures, and avoid unnecessary retries or increased timeouts.
