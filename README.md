<div align="center">

# Personal Portfolio

**My personal corner of the internet.**

A collection of my work, projects, technical writing, and things I'm learning along the way.

[![Website](https://img.shields.io/badge/Website-Live-2ea44f?style=flat-square)](https://akshayatam.com)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Deployed_on-Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white)
![GitHub last commit](https://img.shields.io/github/last-commit/akshayatam/akshayatam-portfolio?style=flat-square)

<br />

[Visit Website](https://akshayatam.dev) · [Report an Issue](https://github.com/akshayatam/akshayatam-portfolio/issues)

</div>

---

## Performance

Performance benchmarks, optimization decisions, and reproduction
instructions are documented in [PERFORMANCE.md](./PERFORMANCE.md).

## Documentation

- [Design system](./DESIGN.md)
- [Performance benchmarks](./PERFORMANCE.md)
- [Accessibility](./ACCESSIBILITY.md)
- [SEO and discoverability](./SEO.md)

## Discoverability

The website provides the following public resources for
search engines, crawlers, and AI agents:

| Resource                                          | Description                                      |
| ------------------------------------------------- | ------------------------------------------------ |
| [robots.txt](https://akshayatam.dev/robots.txt)   | Crawler instructions                             |
| [sitemap.xml](https://akshayatam.dev/sitemap.xml) | Dynamic sitemap generated from published content |
| [llms.txt](https://akshayatam.dev/llms.txt)       | Curated website index for AI agents              |

SEO configuration and validation procedures are documented
in [SEO.md](./SEO.md).

## Overview

My personal website serves as a portfolio and a space to document my work, technical experiments, and interests in software engineering and artificial intelligence.

The website includes:

- **About** — My background, interests, and approach to engineering.
- **Projects** — Personal projects, experiments, and open-source contributions.
- **Blog** — Technical articles and engineering notes.
- **Journal** — Personal reflections and observations.
- **Tech Stack** — Languages, frameworks, and tools I work with.
- **Contact** — Direct communication through an integrated contact form.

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

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/akshayatam/akshayatam-portfolio.git
cd akshayatam-portfolio
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided in the terminal.

## Available Commands

| Command             | Description                          |
| :------------------ | :----------------------------------- |
| `npm run dev`       | Start the local development server   |
| `npm run build`     | Generate a production build          |
| `npm run build:dev` | Build in development mode            |
| `npm run preview`   | Preview the production build locally |
| `npm run lint`      | Run ESLint                           |
| `npm run format`    | Format source files using Prettier   |
| `npx tsc --noEmit`  | Run TypeScript validation            |

## Project Structure

```text
.
├── public/                 # Static assets and resume
├── src/
│   ├── assets/             # Images and application assets
│   ├── components/
│   │   ├── portfolio/      # Portfolio-specific components
│   │   └── ui/             # Reusable UI components
│   ├── content/            # Content definitions and CMS integration
│   ├── lib/                # Shared utilities
│   ├── routes/             # File-based application routes
│   └── styles.css          # Global styles and design tokens
├── studio/                 # Sanity CMS Studio
├── nitro.config.ts         # Cloudflare deployment configuration
├── vite.config.ts          # Build configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Content Management

The website uses Sanity as a headless CMS. The Sanity Studio and content schemas are maintained in the `studio/` directory.

To start the Studio locally:

```bash
cd studio
npm ci
npm run dev
```

Refer to the Studio configuration for project-specific settings.

## Contact Form

The contact form uses Formspree to deliver messages directly to my email inbox.

The implementation includes:

- Client-side field validation.
- Asynchronous form submissions.
- Loading, success, and error states.
- Direct email links as a fallback.

## Deployment

The website is hosted on Cloudflare Workers and connected to a custom domain.

Deployments are triggered through the GitHub integration.

| Environment | Branch           | Deployment Command     |
| :---------- | :--------------- | :--------------------- |
| Production  | `main`           | `npx wrangler deploy`  |
| Preview     | Feature branches | `npx wrangler preview` |

Nitro generates the Cloudflare-compatible server bundle and Wrangler configuration during the build.

To generate a Cloudflare-compatible build locally:

```bash
NITRO_PRESET=cloudflare-module npm run build
```

## Development Workflow

All changes are developed on independent branches and submitted through pull requests.

```mermaid
flowchart TD
    A[Create feature branch] --> B[Implement changes]
    B --> C[Validate locally]
    C --> D[Open pull request]
    D --> E[Cloudflare preview deployment]
    E --> F{Checks passed?}
    F -->|No| B
    F -->|Yes| G[Test hosted preview]
    G --> H[Squash and merge]
    H --> I[Production deployment]
```

The `main` branch is protected by repository rules requiring pull requests and successful Cloudflare build checks before merging.

### Dependency Security

The website and Sanity Studio maintain separate dependency manifests and lockfiles. Run security audits for both packages when updating dependencies:

```bash
npm audit
npm --prefix studio audit
npm --prefix studio audit --omit=dev
```

#### Studio Dependency Overrides

The Studio uses temporary npm overrides to address vulnerabilities in transitive dependencies that upstream packages have not yet resolved.

| Dependency  | Version   | Affected parent                          |
| ----------- | --------- | ---------------------------------------- |
| `js-yaml`   | `3.15.2`  | `@vercel/frameworks`                     |
| `smol-toml` | `1.9.1`   | `@vercel/frameworks`                     |
| `ws`        | `8.23.1`  | `@module-federation/dts-plugin`          |
| `minimatch` | `11.0.10` | `@oclif/core@4.14.0`                     |
| `tar`       | `8.1.2`   | All Studio consumers, including `skills` |

The `minimatch` and `tar` overrides cross major-version boundaries. Basic CLI and archive extraction compatibility checks were performed alongside linting, TypeScript checks and production builds.

A global override was required for `tar` because a parent-scoped override failed to replace the vulnerable nested installation.

Review these overrides when upgrading Sanity or its CLI dependencies. Remove them when upstream packages adopt compatible, patched versions.

Avoid running `npm audit fix --force` without reviewing the proposed dependency changes. Even non-forced audit fixes may downgrade previously patched packages.

### Pre-merge Validation

```bash
npx tsc --noEmit
npm run build
```

Changes are also verified against the hosted Cloudflare preview before merging.

## Continuous Integration

GitHub Actions runs automated quality checks on pull requests
and pushes to `main`.

The CI workflow contains two independent jobs:

| Check                         | Website | Studio          |
| ----------------------------- | ------- | --------------- |
| Clean dependency installation | Yes     | Yes             |
| Formatting                    | Yes     | Covered by root |
| ESLint                        | Yes     | Yes             |
| TypeScript                    | Yes     | Yes             |
| Dependency tree validation    | No      | Yes             |
| Security audit                | Yes     | Yes             |
| Production build              | Yes     | Yes             |

Both jobs use the Node.js version specified in `.node-version`
and the npm version declared in `package.json`.

Security audits fail CI when high or critical vulnerabilities
are detected.

## Design system

The website's typography, color palette, spacing, component
conventions, and interaction patterns are documented in
[DESIGN.md](./DESIGN.md).

New pages and components should follow these conventions.

### Build Configuration

The website uses Vite with explicitly configured plugins for
TanStack Start, React, Tailwind CSS and Nitro.

Vite handles TypeScript path resolution and Lightning CSS
handles CSS transformation.

TanStack Start provides server-side rendering, while Nitro
generates the Cloudflare Workers deployment bundle.

The project uses npm exclusively for dependency management.

### Dependency Management

The website maintains a minimal set of dependencies based on application requirements.

- UI primitives are retained only when used by the application.
- Build tools and CSS processors are classified as development dependencies.
- Framework-managed dependencies are not declared separately unless required directly.
- Dependency changes are validated through clean installations, formatting, linting, type checking, security audits and production builds.
- Dependency upgrades and security remediation are reviewed separately from unrelated application changes.

### Deployment

GitHub Actions performs validation only. Cloudflare Workers
handles website deployments and pull request previews.

All three status checks must pass before a pull request can
be merged into `main`.

### Code Quality

The website uses ESLint 10 for static analysis, TypeScript for compiler-level type checking, and Prettier for consistent formatting. These tools run independently to avoid redundant formatting checks during linting.

```bash
npm run lint          # Run ESLint
npm run lint:fix      # Apply available ESLint fixes
npm run format        # Format files with Prettier
npm run format:check  # Verify formatting
npm run typecheck     # Run TypeScript validation
```

#### Linting conventions

- Type-aware linting uses TypeScript ESLint's project service.
- Unused imports, variables and parameters are reported as errors.
- Intentionally unused variables and parameters may be prefixed with `_`.
- Asynchronous operations must be awaited or have their promises explicitly handled.
- React Hooks recommended rules remain enabled.
- Fast Refresh export checks are disabled only for TanStack route modules to accommodate file-based routing.
- Generated files and Sanity Studio are excluded from website linting.

#### Content validation

Sanity API responses are checked for a valid response envelope before being returned to content loaders. Individual content objects rely on the corresponding GROQ projections and TypeScript definitions; full runtime schema validation is not currently implemented.

#### Editor integration

Zed workspace settings configure Prettier as the formatter with format on save enabled. ESLint diagnostics remain separate from automatic formatting.

GitHub Actions independently verifies formatting, linting, TypeScript, dependency security and the Cloudflare production build.

### Commit Conventions

This repository follows Conventional Commits.

| Prefix     | Purpose                      |
| :--------- | :--------------------------- |
| `feat`     | New functionality            |
| `fix`      | Bug fixes                    |
| `refactor` | Internal code improvements   |
| `style`    | Visual and styling changes   |
| `docs`     | Documentation                |
| `chore`    | Repository maintenance       |
| `ci`       | Build and automation changes |
| `perf`     | Performance improvements     |

## Roadmap

- [x] Portfolio website
- [x] Sanity CMS integration
- [x] Downloadable resume
- [x] Contact form integration
- [x] Cloudflare preview deployments
- [x] Protected production branch
- [ ] Dependency and security audit
- [ ] Remove redundant generated code
- [ ] Automated quality checks
- [ ] Typography and design refinements
- [ ] Performance and accessibility improvements

## Ownership

The source code is maintained by Akshay Atam. Personal photographs, written content, and other original assets remain the property of their respective owners.

---

<div align="center">

Built and maintained by <a href="https://github.com/akshayatam">Akshay Atam</a>.

</div>
