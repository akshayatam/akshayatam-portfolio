# Security Policy

## Supported Versions

Security maintenance applies to the current version of the website deployed from the `main` branch.

Historical commits, archived branches, and temporary preview deployments are not independently maintained releases.

## Reporting a Vulnerability

Report suspected security vulnerabilities privately to akshay@akshayatam.dev.

Please include:

- A description of the vulnerability.
- The affected URL or component.
- Steps required to reproduce the issue.
- Potential security impact.
- Relevant screenshots or logs, with sensitive information removed.

Avoid accessing private data, disrupting availability, or testing against unrelated third-party services.

Do not publish an unresolved vulnerability in a public issue.

## Architecture

The website uses Cloudflare Workers for deployment, TanStack Start for application routing and server rendering, Nitro for production build integration, Sanity for content management, and Formspree for contact form delivery.

The public website primarily serves read-only content.

Administrative content operations are handled separately through Sanity Studio.

## Transport Security

HTTPS enforcement and HTTP Strict Transport Security are managed through Cloudflare.

The initial HSTS configuration uses a one-month maximum age without subdomain enforcement or preload.

Changes to HSTS require verification of HTTPS availability across affected hostnames.

## HTTP Security Headers

Application security headers are defined in `src/lib/security-headers.ts`.

The server entry point applies the headers to application responses, including fallback error responses.

Nitro route rules configure corresponding headers for generated deployment resources.

| Header                       | Policy                              |
| ---------------------------- | ----------------------------------- |
| `X-Content-Type-Options`     | `nosniff`                           |
| `X-Frame-Options`            | `DENY`                              |
| `Referrer-Policy`            | `strict-origin-when-cross-origin`   |
| `Permissions-Policy`         | Restrict unused device capabilities |
| `Cross-Origin-Opener-Policy` | `same-origin`                       |

Clipboard access is not explicitly disabled because the website provides a Copy Email feature.

Cloudflare and application-level policies should be checked together when modifying response headers.

## Content Security Policy

The CSP implementation is defined in `src/lib/content-security-policy.ts`.

A cryptographically random nonce is generated for each request and propagated through TanStack Start's request context and router configuration.

The policy authorizes the application's inline scripts and framework-generated hydration scripts using request-specific nonces.

The theme initialization script receives the same nonce as the document.

The policy restricts scripts, styles, images, fonts, network connections, frames, and form destinations.

JavaScript policies do not permit unrestricted inline execution or `unsafe-eval`.

Inline styles remain permitted for component compatibility.

The policy includes the required origins for Sanity images, Formspree, and the intended Cloudflare Web Analytics integration.

CSP changes must be evaluated in report-only mode before enforcement.

Nonce-bearing HTML responses use `Cache-Control: private, no-store` to prevent reuse through shared caches.

Fingerprint-based static asset caching and sitemap caching are maintained separately.

## Cross-Site Request Forgery

TanStack Start's CSRF middleware is explicitly configured in `src/start.ts` for server function requests.

This middleware must be preserved when changing the application's request middleware configuration.

## Content Security

Sanity data access is restricted to server-only modules.

Published content is retrieved using predefined queries and validated input parameters.

Public read access to the published dataset is intentional. Content modification requires appropriate Sanity authentication and authorization.

Markdown rendering does not enable arbitrary raw HTML.

Structured data serialization escapes less-than characters to prevent premature termination of embedded script elements.

## Contact Form

The contact form validates required fields and email formatting before submission.

A client-side submission lock prevents repeated requests while a submission is pending.

Form submissions are processed by Formspree.

Client-side validation and submission locking do not replace server-side validation, abuse prevention, or rate limiting.

Automated regression tests intercept contact form requests and do not send real messages.

## Dependency Security

The website and Sanity Studio maintain independent dependency lockfiles.

Dependency vulnerabilities are monitored through npm audit and GitHub's dependency security features.

Security updates should be evaluated promptly.

Avoid forced audit fixes and unreviewed major dependency upgrades.

Installation scripts require individual review before additional execution permissions are granted.

## Cloudflare Security

Cloudflare provides network-level protection and manages selected crawler policies.

Bot Fight Mode was identified as the source of managed challenges against command-line requests during the December 2026 security audit.

It was disabled to restore ordinary automated access to public website resources.

This decision reduces automated bot mitigation and should be reviewed if abusive traffic becomes significant.

Other appropriate Cloudflare protections should remain enabled.

Crawler policies continue to distinguish search indexing from AI training preferences.

## Credentials and Secrets

Do not commit authentication tokens, private API keys, environment credentials, or deployment secrets.

Public service identifiers and public content endpoints are not considered authentication secrets.

Review the repository, deployment settings, and generated artifacts when introducing new integrations.

Rotate exposed credentials promptly.

## Security Validation

Security regression tests cover response headers, CSP directives, request nonce uniqueness, nonce propagation, and relevant cache behavior.

Production checks should additionally verify:

- HTTPS redirection.
- HSTS headers.
- Cloudflare static asset responses.
- Browser behavior under CSP enforcement.
- Contact form functionality.
- Public crawler accessibility.
- Dependency audit results.

## Known Limitations

- CSP is a defense-in-depth mechanism rather than a guarantee against all XSS vulnerabilities.
- Inline styles remain permitted for compatibility.
- Trusted Types enforcement is not currently required.
- Strict cross-origin embedding and resource isolation policies are not enforced globally.
- Local tests cannot reproduce every Cloudflare security rule or network condition.
- Dependency audits detect reported vulnerabilities and cannot establish complete supply-chain security.

Security settings and their effectiveness should be reviewed periodically and after significant architectural changes.
