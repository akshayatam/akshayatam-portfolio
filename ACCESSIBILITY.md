# Website Accessibility

This document records the accessibility requirements, implementation decisions, testing methodology, and audit results for the portfolio website.

## Objectives

The website uses WCAG 2.2 Level AA as its accessibility target.

The implementation aims to support:

- Keyboard-only navigation.
- Screen reader navigation.
- Meaningful semantic HTML.
- Visible keyboard focus indicators.
- Accessible forms and validation feedback.
- Responsive layouts and browser zoom.
- Reduced-motion preferences.
- Sufficient color contrast.

Automated accessibility scores are used to identify regressions and do not establish formal WCAG conformance.

## Automated Audit Results

Lighthouse accessibility audits were conducted on December 7, 2026, using a local production preview.

| Route            | Initial score | Final score |
| ---------------- | ------------: | ----------: |
| Homepage         |           100 |         100 |
| Projects archive |            98 |         100 |
| Project detail   |           100 |         100 |
| Journal archive  |           100 |         100 |
| Journal detail   |           100 |         100 |
| Blog archive     |            98 |         100 |
| Blog article     |           100 |         100 |
| Tech Stack       |           100 |         100 |
| About            |           100 |         100 |
| Contact          |           100 |         100 |
| Privacy          |           100 |         100 |
| 404 page         |           100 |         100 |

The Projects and Blog archives initially failed the heading-order audit. Both issues were corrected, and the affected routes and homepage were retested.

## Semantic HTML

The website uses semantic elements for its primary content structure, including:

- `header` and `nav` for navigation.
- `main` for primary page content.
- `article` for individual content entries.
- `section` for related content groups.
- `footer` for supplementary navigation.
- Native links, buttons, and form controls.

### Heading Hierarchy

Page titles use `h1`, with subsequent headings determined by their position in the document structure.

Project and Blog card components accept a `headingLevel` property.

| Context                                  | Heading level |
| ---------------------------------------- | ------------- |
| Homepage cards beneath section headings  | H3            |
| Archive cards beneath the page heading   | H2            |
| Related content beneath section headings | H3            |

Visual typography is controlled independently of heading semantics.

This avoids skipped heading levels without introducing unnecessary visual changes.

## Keyboard Navigation

Interactive elements use native HTML controls or accessible component primitives.

Focus indicators are provided through global and component-specific styles.

The root layout includes a skip-to-content link that becomes visible when focused. It allows keyboard users to bypass repeated navigation and move directly to the main content.

The main content element provides a programmatically focusable target.

Internal Journal links and external social media links are separate interactive elements, avoiding invalid nested anchors.

## Interactive Components

### Navigation and Dialogs

The mobile navigation sheet and image lightboxes use accessible dialog primitives.

Keyboard interaction, focus management, dialog labeling, and focus restoration are included in manual regression testing.

### Search and Filtering

Archive search fields have accessible labels.

Filter buttons expose their selected state through `aria-pressed`.

Pagination controls provide accessible names and disabled states.

### Contact Form

Form fields have associated labels.

Validation feedback uses `aria-invalid` and `aria-describedby` where applicable.

Submission feedback is exposed through a live region.

The form prevents repeated submissions while a request is in progress.

### Clipboard and Download Actions

Email copy and resume download controls provide accessible feedback.

Code-copy controls expose accessible names that reflect their current state.

## Images and Icons

Content images support alternative text.

Decorative images use empty alternative text where appropriate.

Technology icons expose meaningful accessible names, while their internal decorative images are hidden from assistive technology.

Image lightboxes provide named triggers and dialog descriptions.

## Motion and Animation

The website supports `prefers-reduced-motion`.

Reduced-motion styles disable or minimize unnecessary animations and smooth scrolling.

The animated technology ticker becomes a static collection when reduced motion is requested. Duplicate ticker content is hidden from assistive technology.

The ticker supports pausing during hover and keyboard focus.

## Color and Typography

The design system defines shared color and typography tokens for light and dark themes.

Accessibility reviews should use the following WCAG AA contrast thresholds:

| Element                       | Minimum contrast ratio |
| ----------------------------- | ---------------------: |
| Normal text                   |                  4.5:1 |
| Large text                    |                    3:1 |
| Essential control boundaries  |                    3:1 |
| Meaningful graphical elements |                    3:1 |

Typography, spacing, and color decisions are documented in `DESIGN.md`.

## Manual Testing

Manual accessibility testing was performed during the accessibility improvement phase, and the maintainer reported satisfactory behavior.

Future regression testing should cover:

- Keyboard navigation and visible focus indicators.
- Skip-to-content navigation.
- Screen reader labels, headings, and landmarks.
- Mobile navigation and dialog focus management.
- Archive search and filtering.
- Form validation and status announcements.
- Responsive layouts and browser zoom.
- Reduced-motion behavior.
- Light and dark theme contrast.

Individual assistive-technology test results and formal contrast measurements are not recorded in this document.

## Reproducing the Automated Audits

Build the website:

```bash
NITRO_PRESET=cloudflare-module npm run build
```

Start the production preview:

```bash
npm run preview
```

In Chrome Developer Tools:

1. Open the Lighthouse panel.
2. Select Navigation mode.
3. Enable the Accessibility category.
4. Run an audit for each representative route.
5. Inspect any reported failures and their affected elements.
6. Repeat the audits after applying corrections.

Both automated and manual testing should be used when introducing new interactive components.

## Known Limitations

- Lighthouse detects only a subset of accessibility issues.
- A score of 100 does not guarantee WCAG conformance.
- Published CMS content can introduce heading-order, alternative-text, and other accessibility issues.
- Continuous animation controls should be reviewed against applicable accessibility requirements.
- Accessibility behavior may vary across browsers and assistive technologies.

## Maintenance

Accessibility should be considered during component development rather than treated solely as a final audit.

New features should preserve semantic structure, keyboard access, accessible names, focus management, and reduced-motion support.

Accessibility regressions should be corrected before merging changes that affect existing user interactions.
