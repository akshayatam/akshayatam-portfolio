<div align="center">

# Personal Portfolio

**My personal corner of the internet.**

<p align="center">
  <img
    src="./public/images/github-banner.webp"
    alt="Preview of my personal portfolio website"
    width="100%"
  />
</p>

A collection of my work, projects, technical writing, and things I'm learning along the way.

[![Website](https://img.shields.io/badge/Website-Live-2ea44f?style=flat-square)](https://akshayatam.dev)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Deployed_on-Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![GitHub last commit](https://img.shields.io/github/last-commit/akshayatam/akshayatam-portfolio?style=flat-square)

<br />

[Visit Website](https://akshayatam.dev) · [Report an Issue](https://github.com/akshayatam/akshayatam-portfolio/issues)

</div>

---

## Overview

My personal website serves as a portfolio and a space to document my work, technical experiments, and interests in software engineering and artificial intelligence.

The website includes:

- **About:** My background, interests, and approach to engineering.
- **Projects:** Personal projects, experiments, and open-source contributions.
- **Blog:** Technical articles and engineering notes.
- **Journal:** Personal reflections and observations.
- **Tech Stack:** Languages, frameworks, and tools I work with.
- **Contact:** Direct communication through an integrated contact form.

## Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=ts,react,vite,tailwind,nodejs,npm,cloudflare,git,github" alt="Technology stack" />

</div>

| Technology         | Purpose                                     |
| :----------------- | :------------------------------------------ |
| TypeScript         | Application development and type safety     |
| React              | User interface                              |
| TanStack Start     | Full-stack application framework            |
| TanStack Router    | File-based routing                          |
| TanStack Query     | Asynchronous state management               |
| Tailwind CSS       | Styling and responsive layouts              |
| Radix UI           | Accessible UI primitives                    |
| Vite               | Development and build tooling               |
| Nitro              | Server runtime and deployment configuration |
| Sanity             | Headless content management                 |
| Formspree          | Contact form submissions                    |
| Cloudflare Workers | Hosting and preview deployments             |
| Vitest             | Unit testing                                |
| Playwright         | Browser and HTTP integration testing        |
| ESLint             | Static analysis and code quality            |
| Prettier           | Source code formatting                      |
| GitHub Actions     | Continuous integration                      |
| Dependabot         | Automated dependency updates                |

### Build Architecture

Vite is configured with plugins for TanStack Start, React, Tailwind CSS, and Nitro.

Vite handles TypeScript path resolution, while Lightning CSS handles CSS transformation. TanStack Start provides server-side rendering, and Nitro generates the Cloudflare Workers deployment bundle.

The project uses npm exclusively for dependency management.

## Project Structure

```text
.
├── .github/
│   ├── workflows/          # Continuous integration
│   └── dependabot.yml      # Dependency update configuration
├── public/                 # Static resources, icons, and resume
├── src/
│   ├── assets/             # Application assets and fonts
│   ├── components/
│   │   ├── portfolio/      # Portfolio-specific components
│   │   └── ui/             # Reusable UI components
│   ├── content/            # Content definitions and configuration
│   ├── lib/                # Shared utilities
│   ├── routes/             # File-based application routes
│   ├── server/             # Server-only data access
│   ├── router.tsx          # Router configuration
│   ├── server.ts           # Server entry point
│   ├── start.ts            # Application middleware
│   └── styles.css          # Global styles and design tokens
├── studio/                 # Sanity Studio and content schemas
├── tests/
│   ├── unit/               # Vitest unit tests
│   └── e2e/                # Playwright integration tests
├── .node-version           # Node.js version
├── nitro.config.ts         # Deployment configuration
├── vite.config.ts          # Build configuration
├── vitest.config.ts        # Unit test configuration
├── playwright.config.ts    # Browser test configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
├── package-lock.json       # Website dependency lockfile
├── AGENTS.md               # Coding agent instructions
├── DESIGN.md               # Design system
├── PERFORMANCE.md          # Performance benchmarks
├── ACCESSIBILITY.md        # Accessibility requirements
├── SEO.md                  # SEO and discoverability
├── TESTING.md              # Testing and quality assurance
├── SECURITY.md             # Security policy
├── MAINTENANCE.md          # Maintenance procedures
└── README.md
```

## Getting Started

### Prerequisites

- Node.js, using the version specified in `.node-version`.
- npm, using the version declared in `package.json`.
- Git.

The website and Sanity Studio maintain separate dependency manifests and lockfiles.

### Installation

Clone the repository:

```bash
git clone https://github.com/akshayatam/akshayatam-portfolio.git
cd akshayatam-portfolio
```

Install dependencies using the committed lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

The website is available at `http://localhost:8080` under the default development configuration.

### Production Build

Generate a Cloudflare-compatible production build:

```bash
NITRO_PRESET=cloudflare-module npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The preview server is available at `http://localhost:3000`.

## Available Commands

### Development and Build

| Command             | Description                          |
| :------------------ | :----------------------------------- |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Generate a production build          |
| `npm run build:dev` | Build in development mode            |
| `npm run preview`   | Preview the production build locally |

### Code Quality

| Command                | Description                  |
| :--------------------- | :--------------------------- |
| `npm run lint`         | Run ESLint                   |
| `npm run lint:fix`     | Apply available ESLint fixes |
| `npm run format`       | Format files using Prettier  |
| `npm run format:check` | Verify formatting            |
| `npm run typecheck`    | Run TypeScript validation    |

### Testing

| Command                   | Description                            |
| :------------------------ | :------------------------------------- |
| `npm test`                | Run unit tests                         |
| `npm run test:unit`       | Run unit tests explicitly              |
| `npm run test:watch`      | Run unit tests in watch mode           |
| `npm run test:e2e`        | Run browser and HTTP integration tests |
| `npm run test:e2e:ui`     | Open the interactive Playwright runner |
| `npm run test:e2e:report` | Open the Playwright HTML report        |

### Dependency Management

| Command                  | Description                                     |
| :----------------------- | :---------------------------------------------- |
| `npm ci`                 | Install dependencies from the lockfile          |
| `npm outdated`           | Inspect available dependency updates            |
| `npm audit`              | Audit all dependencies                          |
| `npm audit --omit=dev`   | Audit production dependencies                   |
| `npm install-scripts ls` | Inspect dependency installation-script policies |

## Content Management

The website uses Sanity as a headless CMS. The Sanity Studio and content schemas are maintained in the `studio/` directory.

### Running Sanity Studio

```bash
cd studio
npm ci
npm run dev
```

Refer to the Studio configuration for project-specific settings.

### Content Architecture

Sanity data access is implemented through server-only modules. Archive pages retrieve summary projections, while detail pages retrieve the full published document.

The website uses:

- Published content queries.
- Route-specific content projections.
- Request timeouts and explicit error handling.
- Responsive image URL generation.
- Dynamic sitemap generation from published content.

Sanity API responses are checked for a valid response envelope before being returned to content loaders.

Individual content objects rely on their corresponding GROQ projections and TypeScript definitions. Full runtime schema validation is not currently implemented.

Published content can be updated independently of website deployments.

## Contact Form

The contact form uses Formspree to deliver messages to my email inbox.

The implementation includes:

- Client-side validation of required fields and email formatting.
- Asynchronous form submissions.
- Loading, success, and error states.
- Input preservation after failed submissions.
- Client-side duplicate submission protection.
- Form reset after successful submission.
- Direct email links as a fallback.

Automated tests intercept Formspree requests rather than sending real messages.

## Code Quality

The website uses ESLint 10 for static analysis, TypeScript for compiler-level type checking, and Prettier for consistent formatting.

These tools run independently to avoid redundant formatting checks during linting.

### Linting Conventions

- Type-aware linting uses TypeScript ESLint's project service.
- Unused imports, variables, and parameters are reported as errors.
- Intentionally unused variables and parameters may be prefixed with `_`.
- Asynchronous operations must be awaited or have their promises explicitly handled.
- React Hooks recommended rules remain enabled.
- Fast Refresh export checks are disabled only for TanStack route modules to accommodate file-based routing.
- Generated files and Sanity Studio are excluded from website linting.

### Editor Integration

Zed workspace settings configure Prettier as the formatter with format on save enabled.

ESLint diagnostics remain separate from automatic formatting.

GitHub Actions independently verifies formatting, linting, and TypeScript validation.

## Testing

The website uses Vitest for unit testing and Playwright for browser and HTTP integration testing.

### Unit Tests

Unit tests cover shared utilities, including:

- SEO metadata and canonical URLs.
- Structured data generation and serialization.
- Sanity image optimization and responsive image sources.
- Security response headers and caching policies.

Run unit tests:

```bash
npm run test:unit
```

### Browser and Integration Tests

Playwright tests cover:

- Public routes and unmatched-route handling.
- Sitemap and crawler resources.
- Page metadata and structured data.
- Navigation and archive URL parameters.
- Accessibility regressions.
- Contact form behavior.
- HTTP security headers.
- Content Security Policy and nonce propagation.

Install the required browser:

```bash
npx playwright install chromium
```

Build the application and run the tests:

```bash
NITRO_PRESET=cloudflare-module npm run build
npm run test:e2e
```

Playwright manages its own preview server during test execution. Stop any manually running preview server before starting the tests.

The browser suite runs against two configurations:

| Project            | Environment                     |
| :----------------- | :------------------------------ |
| `chromium-desktop` | Desktop Chromium                |
| `chromium-mobile`  | Chromium with Pixel 7 emulation |

Testing architecture, individual test responsibilities, debugging procedures, and known limitations are documented in [TESTING.md](./TESTING.md).

## Continuous Integration

GitHub Actions runs automated quality checks on pull requests, pushes to `main`, and manually triggered workflow runs.

The CI workflow contains two independent jobs for the website and Sanity Studio.

| Check                         | Website |     Studio      |
| :---------------------------- | :-----: | :-------------: |
| Clean dependency installation |   Yes   |       Yes       |
| Formatting                    |   Yes   | Covered by root |
| ESLint                        |   Yes   |       Yes       |
| TypeScript                    |   Yes   |       Yes       |
| Dependency tree validation    |   No    |       Yes       |
| Unit tests                    |   Yes   |       No        |
| Security audit                |   Yes   |       Yes       |
| Production build              |   Yes   |       Yes       |
| Browser integration tests     |   Yes   |       No        |

Both jobs use the Node.js version specified in `.node-version` and the npm version declared in `package.json`.

Security audits fail CI when high or critical vulnerabilities are detected.

Failed Playwright runs retain screenshots, traces, and HTML reports as workflow artifacts for debugging.

GitHub Actions performs validation only. Cloudflare handles website deployment.

## Deployment

The website is hosted on Cloudflare Workers and connected to the custom domain [akshayatam.dev](https://akshayatam.dev).

Deployments are triggered through the GitHub integration.

| Environment | Branch           | Purpose              |
| :---------- | :--------------- | :------------------- |
| Production  | `main`           | Public website       |
| Preview     | Feature branches | Pre-merge validation |

Nitro generates the Cloudflare-compatible server bundle and Wrangler configuration during the build.

### Build Configuration

```bash
npm ci && npm run build
```

The configured production deployment command is:

```bash
npx wrangler deploy
```

Cloudflare manages branch preview deployments.

### Deployment Validation

Before merging changes:

- Confirm the website and Studio CI jobs pass.
- Confirm the Cloudflare build and preview deployment succeed.
- Verify affected functionality on the hosted preview.
- Check that preview deployments remain excluded from search indexing.
- Review relevant application headers and browser behavior.

Production deployment occurs after changes are merged into `main`.

Deployment maintenance, rollback procedures, and post-deployment validation are documented in [MAINTENANCE.md](./MAINTENANCE.md).

## Development Workflow

All changes are developed on independent branches and submitted through pull requests.

```mermaid
flowchart TD
    A[Create feature branch] --> B[Implement changes]
    B --> C[Validate locally]
    C --> D[Open pull request]
    D --> E[GitHub Actions]
    D --> F[Cloudflare preview deployment]
    E --> G{Checks passed?}
    F --> G
    G -->|No| B
    G -->|Yes| H[Test hosted preview]
    H --> I[Squash and merge]
    I --> J[Production deployment]
    J --> K[Verify production]
    K --> L[Clean up branches]
```

### Branch Protection

The `main` branch is protected by repository rules requiring:

- Changes to be submitted through pull requests.
- Successful website and Studio quality checks.
- Successful Cloudflare build checks.
- Linear commit history.

Pull requests are merged using squash merging.

### Branch Conventions

| Prefix      | Purpose                  |
| :---------- | :----------------------- |
| `feat/`     | New functionality        |
| `fix/`      | Bug fixes                |
| `refactor/` | Internal restructuring   |
| `docs/`     | Documentation            |
| `chore/`    | Repository maintenance   |
| `perf/`     | Performance optimization |

### Commit Conventions

This repository follows [Conventional Commits](https://www.conventionalcommits.org/).

| Prefix     | Purpose                                       |
| :--------- | :-------------------------------------------- |
| `feat`     | New functionality                             |
| `fix`      | Bug fixes                                     |
| `refactor` | Internal code improvements                    |
| `style`    | Formatting changes without behavioral changes |
| `docs`     | Documentation                                 |
| `test`     | Automated tests                               |
| `chore`    | Repository maintenance                        |
| `ci`       | Build and automation changes                  |
| `perf`     | Performance improvements                      |
| `build`    | Build configuration and dependencies          |

Examples:

```text
feat(blog): add article navigation
fix(contact): preserve input after failed submission
test(security): validate CSP nonce propagation
perf(images): optimize responsive image sources
docs: update deployment instructions
chore(deps): update development dependencies
```

### Pre-Merge Validation

Run the complete website validation before submitting significant changes:

```bash
npm run format:check &&
npm run lint -- --max-warnings 0 &&
npm run typecheck &&
npm run test:unit &&
npm audit --audit-level=high &&
NITRO_PRESET=cloudflare-module npm run build &&
npm run test:e2e
```

For changes to Sanity Studio:

```bash
cd studio

npm ci &&
npm ls --all > /dev/null &&
npm exec --no -- eslint . --max-warnings 0 &&
npm exec --no -- tsc --noEmit &&
npm audit --audit-level=high &&
npm run build -- --yes

cd ..
```

Changes are also verified against the hosted Cloudflare preview before merging.

## Dependency Management

The website maintains its dependencies according to application requirements.

- UI primitives are retained only when used by the application.
- Build tools and CSS processors are classified as development dependencies.
- Framework-managed dependencies are not declared separately unless required directly.
- Dependency changes are validated through clean installations, formatting, linting, type checking, security audits, production builds, and applicable regression tests.
- Dependency upgrades and security remediation are reviewed separately from unrelated application changes.

The website and Studio maintain separate dependency manifests and lockfiles.

### Dependency Audits

Run security audits for both packages when updating dependencies:

```bash
npm audit
npm audit --omit=dev

npm --prefix studio audit
npm --prefix studio audit --omit=dev
```

Avoid running `npm audit fix --force` without reviewing the proposed dependency changes. Even non-forced audit fixes may downgrade previously patched packages.

### Studio Dependency Overrides

Temporary npm overrides were introduced in the Studio to address vulnerabilities in transitive dependencies that upstream packages had not yet resolved.

The following overrides were recorded during the dependency security review:

| Dependency  | Version   | Affected parent                          |
| :---------- | :-------- | :--------------------------------------- |
| `js-yaml`   | `3.15.2`  | `@vercel/frameworks`                     |
| `smol-toml` | `1.9.1`   | `@vercel/frameworks`                     |
| `ws`        | `8.23.1`  | `@module-federation/dts-plugin`          |
| `minimatch` | `11.0.10` | `@oclif/core@4.14.0`                     |
| `tar`       | `8.1.2`   | All Studio consumers, including `skills` |

The `minimatch` and `tar` overrides crossed major-version boundaries. Basic CLI and archive extraction compatibility checks were performed alongside linting, TypeScript checks, and production builds.

A global override was required for `tar` because a parent-scoped override failed to replace the vulnerable nested installation.

These records describe the original remediation decisions. Refer to `studio/package.json` and `studio/package-lock.json` for the current configuration and resolved versions.

Review these overrides when upgrading Sanity or its CLI dependencies. Remove them when upstream packages adopt compatible, patched versions.

### Installation Scripts

Dependency installation-script permissions should be reviewed individually.

Inspect the current policy:

```bash
npm install-scripts ls
```

Do not grant additional script execution permissions solely to suppress installation warnings.

Review the package's purpose, installation script, and dependency relationship before changing its execution policy.

### Automated Dependency Updates

Dependabot configuration is maintained in `.github/dependabot.yml`.

| Ecosystem                | Directory | Schedule |
| :----------------------- | :-------- | :------- |
| Website npm dependencies | `/`       | Weekly   |
| Studio npm dependencies  | `/studio` | Weekly   |
| GitHub Actions           | `/`       | Monthly  |

Minor and patch updates are grouped where appropriate. Major updates are reviewed separately.

Automated dependency pull requests are subject to the same quality checks and review requirements as manually authored changes.

## Security

The website implements security controls at both the application and Cloudflare deployment layers.

### Application Security

- Nonce-based Content Security Policy.
- Cryptographically random request nonces.
- CSRF protection for server function requests.
- HTTP response security headers.
- Server-only Sanity data access.
- Structured data serialization safeguards.
- Restricted raw HTML rendering.
- Contact form validation and submission locking.

### Infrastructure Security

- HTTPS enforcement.
- HTTP Strict Transport Security.
- Cloudflare network-level protection.
- Managed crawler policies.
- Protected production branch.
- Automated dependency auditing.

Nonce-bearing HTML responses are excluded from shared caching. Fingerprinted static assets and sitemap responses maintain separate cache policies.

Security architecture, implementation decisions, vulnerability reporting, and known limitations are documented in [SECURITY.md](./SECURITY.md).

## Design System

The website uses a shared design system covering:

- Typography and font selection.
- Light and dark color palettes.
- Semantic color tokens.
- Spacing and layout.
- Component dimensions.
- Interaction and focus states.
- Responsive behavior.
- Reduced-motion preferences.

Manrope is used for the primary interface and IBM Plex Mono for code and technical identifiers. Both font families are self-hosted.

New pages and components should follow the conventions documented in [DESIGN.md](./DESIGN.md).

## Performance

Performance optimization focuses on reducing unnecessary network transfers, JavaScript execution, and rendering overhead.

The implementation includes:

- Responsive WebP profile images.
- Responsive Sanity image sources.
- Self-hosted fonts.
- Static SVG technology icons.
- Route-specific content projections.
- Reduced client-side dependency loading.
- Immutable caching for fingerprinted assets.
- Client-side router caching.

Performance benchmarks, optimization decisions, measurement methodology, and reproduction instructions are documented in [PERFORMANCE.md](./PERFORMANCE.md).

## Accessibility

The website incorporates accessibility considerations into its component and layout conventions.

These include:

- Semantic HTML and page landmarks.
- Logical heading hierarchies.
- Keyboard navigation.
- Skip-to-content navigation.
- Visible focus indicators.
- Accessible form labels and feedback.
- Alternative text for images.
- Reduced-motion preferences.
- Light and dark theme contrast.

Accessibility regressions are covered through selected automated browser tests and manual validation.

Accessibility requirements, audit results, and known limitations are documented in [ACCESSIBILITY.md](./ACCESSIBILITY.md).

## SEO and Discoverability

The website provides page-specific metadata and public discovery resources for search engines, crawlers, and AI agents.

### Search and Social Metadata

- Unique page titles and descriptions.
- Absolute production canonical URLs.
- Open Graph metadata.
- Twitter card metadata.
- JSON-LD structured data.
- Accurate HTTP status codes.
- Preview deployment indexing restrictions.

### Public Resources

| Resource                                          | Description                                      |
| :------------------------------------------------ | :----------------------------------------------- |
| [robots.txt](https://akshayatam.dev/robots.txt)   | Crawler instructions                             |
| [sitemap.xml](https://akshayatam.dev/sitemap.xml) | Dynamic sitemap generated from published content |
| [llms.txt](https://akshayatam.dev/llms.txt)       | Curated website index for AI agents              |

The sitemap includes static public pages and published projects, blog posts, and journal entries.

Cloudflare-managed crawler policies distinguish search indexing from AI training preferences.

SEO architecture, metadata configuration, discovery resources, and validation procedures are documented in [SEO.md](./SEO.md).

## Documentation

Detailed implementation decisions and maintenance procedures are maintained in separate documents.

| Document                               | Description                                                   |
| :------------------------------------- | :------------------------------------------------------------ |
| [AGENTS.md](./AGENTS.md)               | Repository instructions for coding agents                     |
| [DESIGN.md](./DESIGN.md)               | Visual design system and component conventions                |
| [PERFORMANCE.md](./PERFORMANCE.md)     | Performance optimizations, benchmarks, and methodology        |
| [ACCESSIBILITY.md](./ACCESSIBILITY.md) | Accessibility requirements, audits, and validation            |
| [SEO.md](./SEO.md)                     | Metadata, search visibility, and discoverability              |
| [TESTING.md](./TESTING.md)             | Automated testing and quality assurance                       |
| [SECURITY.md](./SECURITY.md)           | Security architecture and vulnerability reporting             |
| [MAINTENANCE.md](./MAINTENANCE.md)     | Dependency management, deployment, and maintenance procedures |

Documentation should be updated alongside significant changes to the corresponding implementation.

## Project Status

### Implementation

- [x] Portfolio website
- [x] Sanity CMS integration
- [x] Downloadable resume
- [x] Contact form integration
- [x] Cloudflare production and preview deployments
- [x] Protected production branch
- [x] Dependency and security review
- [x] Automated quality checks
- [x] Build tooling modernization
- [x] Removal of unused dependencies and redundant code
- [x] Typography and design system
- [x] Performance optimization
- [x] Accessibility improvements
- [x] SEO metadata and discovery resources
- [x] Unit and browser regression testing
- [x] Application security hardening
- [x] Repository maintenance documentation
- [x] Automated dependency update configuration

### Ongoing Maintenance

- Publish and update projects, articles, and journal entries.
- Review dependency updates and security advisories.
- Monitor deployment health and search indexing.
- Investigate performance and accessibility regressions.
- Extend regression tests when significant functionality changes.
- Keep repository documentation aligned with the implementation.

See [MAINTENANCE.md](./MAINTENANCE.md) for the maintenance schedule and operational procedures.

## Ownership

The source code is maintained by Akshay Atam.

Personal photographs, written content, and other original assets remain the property of their respective owners.

---

<div align="center">

Built and maintained by <a href="https://github.com/akshayatam">Akshay Atam</a>.

</div>
