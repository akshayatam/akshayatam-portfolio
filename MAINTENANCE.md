# Repository Maintenance

## Overview

This document defines the maintenance procedures for the website, Sanity Studio, and associated deployment infrastructure.

The objective is to maintain a reliable personal website without unnecessary operational complexity.

## Maintenance Schedule

| Frequency                 | Tasks                                                             |
| ------------------------- | ----------------------------------------------------------------- |
| Weekly                    | Review dependency alerts and automated update pull requests       |
| Monthly                   | Review dependencies, deployment health, analytics, and indexing   |
| Quarterly                 | Run performance, accessibility, and security audits               |
| After significant changes | Run the complete regression suite and validate preview deployment |
| After publishing content  | Verify rendering, metadata, images, and discoverability           |

## Runtime Management

The website and Studio use Node.js and npm.

Runtime versions are controlled through `.node-version`, package engine requirements, and the package manager declaration.

Update these configurations together when introducing a new supported runtime.

Keep local development, CI, and Cloudflare build environments aligned.

## Dependency Management

The root directory and `studio/` contain separate package manifests and lockfiles.

Install dependencies using:

```bash
npm ci
```

Review available updates:

```bash
npm outdated
npm audit
npm audit --omit=dev
```

Repeat the checks independently inside `studio/`.

### Update Policy

- Prioritize security fixes.
- Review package release notes before updating.
- Group compatible updates where practical.
- Evaluate major and potentially breaking updates separately.
- Preserve exact version constraints where intentional.
- Review existing dependency overrides and remove them only when no longer necessary.
- Commit manifest and lockfile changes together.
- Run applicable tests before merging dependency updates.

Do not automatically upgrade every outdated package.

Do not use `npm audit fix --force` without reviewing the resulting dependency changes.

### Installation Scripts

Inspect outstanding installation-script policies using:

```bash
npm install-scripts ls
```

Review the package's purpose, installation script, and dependency relationship before approving or denying execution.

Validate clean installations on supported environments after modifying installation-script policies.

## Dependency Automation

Dependabot monitors npm dependencies in the website and Studio, along with GitHub Actions dependencies.

The configuration is maintained in `.github/dependabot.yml`.

Automated dependency pull requests require the same review and quality checks as manually authored changes.

Automatic merging is not enabled.

## Development Workflow

Create a branch from an up-to-date `main`:

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/example-change
```

Use an appropriate branch prefix:

| Prefix      | Purpose                  |
| ----------- | ------------------------ |
| `feat/`     | New functionality        |
| `fix/`      | Defect correction        |
| `refactor/` | Internal restructuring   |
| `docs/`     | Documentation            |
| `chore/`    | Maintenance and tooling  |
| `perf/`     | Performance optimization |

Keep commits focused and use descriptive Conventional Commit messages.

Examples:

```text
feat(blog): add article navigation
fix(contact): preserve input after failed submission
test(security): validate CSP nonce propagation
docs: update deployment instructions
chore(deps): update development dependencies
```

## Pre-Merge Validation

Run the complete website validation:

```bash
npm run format:check &&
npm run lint -- --max-warnings 0 &&
npm run typecheck &&
npm run test:unit &&
npm audit --audit-level=high &&
NITRO_PRESET=cloudflare-module npm run build &&
npm run test:e2e
```

For Studio changes:

```bash
cd studio

npm ci
npm ls --all > /dev/null
npm exec --no -- eslint . --max-warnings 0
npm exec --no -- tsc --noEmit
npm audit --audit-level=high
npm run build -- --yes

cd ..
```

Review the staged changes before committing.

## Pull Requests and Deployment

Pull requests target the protected `main` branch.

Before merging:

- Confirm required GitHub Actions checks pass.
- Confirm the Cloudflare preview deployment succeeds.
- Verify affected functionality on the preview deployment.
- Review changes to public content, dependencies, and security policies.
- Ensure documentation reflects the implementation.

Use squash merging.

Cloudflare deploys the production website from `main`.

## Post-Deployment Validation

Verify the production website at https://akshayatam.dev.

Check the homepage, content archives, representative detail pages, contact form, public resources, and unmatched routes.

Verify production security headers and ensure preview indexing restrictions are not applied to production.

Inspect the sitemap and crawler policies.

For significant releases, run desktop and mobile Lighthouse audits and record relevant results.

## Branch Cleanup

After confirming the pull request was merged successfully:

```bash
git switch main
git pull --ff-only origin main
git status
```

Delete the merged local branch.

Because squash merging does not preserve the original feature commit identities, forced local branch deletion may be necessary after verifying the merge.

Delete the remote branch if GitHub has not already removed it.

Prune stale remote references:

```bash
git fetch --prune
git branch -a
```

## Incident Handling and Rollback

If a production regression occurs:

1. Identify the affected deployment and commit.
2. Review application and Cloudflare logs.
3. Determine whether the issue originates from the application, external services, or deployment settings.
4. Roll back to a known working deployment if necessary.
5. Correct the repository through a new pull request.
6. Add a regression test where practical.

Do not rewrite protected branch history or manually edit generated deployment artifacts to resolve an incident.

A deployment rollback must be followed by repository reconciliation so subsequent deployments do not restore the defect.

## Content Maintenance

Publish and edit projects, articles, and journal entries through Sanity Studio.

Review content for:

- Correct titles, descriptions, and slugs.
- Relevant image alternative text.
- Valid external links.
- Appropriate metadata and social sharing images.
- Correct publication dates.
- Successful rendering on desktop and mobile.

Published content is included dynamically in the sitemap without requiring a website rebuild.

Update `public/llms.txt` when the website structure or its main areas of focus change.

## External Services

| Service                  | Maintenance responsibility                                         |
| ------------------------ | ------------------------------------------------------------------ |
| Cloudflare               | Deployment, DNS, HTTPS, security settings, and availability        |
| Sanity                   | Content schemas, published content, access permissions, and Studio |
| Formspree                | Contact form delivery and abuse prevention                         |
| Google Search Console    | Indexing and sitemap monitoring                                    |
| Cloudflare Web Analytics | Traffic measurement when enabled                                   |

Review privacy disclosures whenever external services or data collection practices change.

## Documentation

Maintain the following repository documents:

| Document           | Responsibility                                       |
| ------------------ | ---------------------------------------------------- |
| `AGENTS.md`        | Coding agent instructions                            |
| `DESIGN.md`        | Visual design and component conventions              |
| `PERFORMANCE.md`   | Performance implementation and benchmarks            |
| `ACCESSIBILITY.md` | Accessibility requirements and validation            |
| `SEO.md`           | Metadata, search visibility, and discovery resources |
| `TESTING.md`       | Automated testing and quality checks                 |
| `SECURITY.md`      | Security policies and vulnerability reporting        |
| `MAINTENANCE.md`   | Maintenance and deployment procedures                |

Documentation should be updated alongside significant implementation changes.

## References

- [GitHub Dependabot](https://docs.github.com/en/code-security/dependabot)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Playwright](https://playwright.dev/)
- [Vitest](https://vitest.dev/)
