# Design System

This document defines the visual and interaction conventions used throughout the portfolio. New pages and components should follow these conventions unless there is a specific reason to introduce an exception.

## 1. Design principles

- Prioritize content, readability and functionality.
- Use typography and whitespace to establish hierarchy.
- Avoid decorative gradients, unnecessary shadows, excessive cards and arbitrary visual effects.
- Preserve the original appearance of photographs, project thumbnails and technology logos.
- Use color to communicate meaning.
- Introduce animation only where it provides useful feedback or serves an intentional design purpose.
- Maintain consistency across light and dark themes.
- Prefer existing components and utilities before introducing new ones.

## 2. Color palette

The website uses a neutral graphite palette with semantic colors for interaction states.

### Primitive colors

| Token              | Light     | Dark      |
| ------------------ | --------- | --------- |
| `--canvas`         | `#FAFAFA` | `#181818` |
| `--ink`            | `#202020` | `#E8E8E8` |
| `--ink-muted`      | `#626262` | `#A6A6A6` |
| `--surface`        | `#EEEEEE` | `#242424` |
| `--surface-raised` | `#FFFFFF` | `#1F1F1F` |
| `--line`           | `#DDDDDD` | `#333333` |
| `--control-line`   | `#898989` | `#666666` |
| `--success`        | `#166534` | `#86EFAC` |
| `--destructive`    | `#B42318` | `#F87171` |

### Semantic colors

Components should use semantic color tokens rather than hardcoded hexadecimal values.

- `background`, `foreground`: Primary page colors.
- `muted`, `muted-foreground`: Secondary surfaces and information.
- `card`, `card-foreground`: Raised content surfaces.
- `primary`, `primary-foreground`: Primary actions.
- `secondary`, `secondary-foreground`: Secondary actions.
- `accent`, `accent-foreground`: Interactive hover surfaces.
- `border`: Content boundaries and separators.
- `input`: Interactive control boundaries.
- `ring`: Keyboard focus indicators.
- `success`: Successful actions and positive contribution statuses.
- `destructive`: Errors and destructive actions.

Technology logos and syntax highlighting may use their own colors. These are functional exceptions to the neutral palette.

## 3. Typography

Both typefaces are self-hosted using WOFF2 assets in
`src/assets/fonts/`. Manrope is delivered as a variable font,
while IBM Plex Mono uses its regular 400 weight.

Font license notices are retained alongside the assets.

### Typefaces

- **Manrope:** Headings, body text, navigation, forms and interface controls.
- **IBM Plex Mono:** Code, programming language identifiers and section identifiers.

Avoid introducing additional typefaces without a specific requirement.

### Typography scale

The following sizes assume a default root font size of 16px.

| Tailwind class | Font size | Line height |
| -------------- | --------: | ----------: |
| `text-xs`      |      12px |        16px |
| `text-sm`      |      14px |        20px |
| `text-base`    |      16px |        24px |
| `text-lg`      |      18px |        28px |
| `text-xl`      |      20px |        28px |
| `text-2xl`     |      24px |        32px |
| `text-3xl`     |      30px |        36px |
| `text-4xl`     |      36px |        40px |
| `text-5xl`     |      48px |        48px |
| `text-6xl`     |      60px |        60px |

Avoid arbitrary font sizes and unnecessary letter-spacing adjustments.

### Named typography utilities

| Utility              | Size                | Weight |
| -------------------- | ------------------- | ------ |
| `heading-hero`       | 36–60px, responsive | 600    |
| `heading-page`       | 36–48px, responsive | 600    |
| `heading-article`    | 30–36px, responsive | 600    |
| `heading-section`    | 24–30px, responsive | 600    |
| `heading-subsection` | 24px                | 600    |
| `title-item`         | 20px                | 600    |
| `body-lead`          | 18px                | 400    |
| `body-default`       | 16px                | 400    |
| `body-small`         | 14px                | 400    |
| `text-caption`       | 12px                | 400    |
| `text-control`       | 14px                | 500    |
| `section-identifier` | 12px                | 400    |

Use the named utilities wherever possible. Additional font weights may be applied where semantic emphasis is necessary.

### Long-form content

Article body text uses 16px typography with a 28px line height to improve reading comfort.

Code blocks use IBM Plex Mono at 14px with a 20px line height. Code toolbars use 12px typography.

Captions use either 12px or 14px depending on their context.

### Section identifiers

Section identifiers are an intentional exception to the general use of sentence case. They are inspired by technical interfaces and the visual language of Portal.

| Page       | Identifier    |
| ---------- | ------------- |
| Projects   | `ARCHIVE_01`  |
| Journal    | `NOTEBOOK_02` |
| Blog       | `ARCHIVE_03`  |
| Tech Stack | `TOOLKIT_04`  |
| About      | `PROFILE_05`  |
| Contact    | `CONTACT_06`  |

Identifiers use IBM Plex Mono, muted foreground color and 0.05em letter spacing.

## 4. Spacing

Use the following spacing scale for new components and layouts.

| Pixels | Tailwind spacing value |
| -----: | ---------------------: |
|      0 |                    `0` |
|      2 |                  `0.5` |
|      4 |                    `1` |
|      8 |                    `2` |
|     12 |                    `3` |
|     16 |                    `4` |
|     24 |                    `6` |
|     32 |                    `8` |
|     40 |                   `10` |
|     48 |                   `12` |
|     64 |                   `16` |
|     80 |                   `20` |
|     96 |                   `24` |

### Common spacing patterns

- Closely related text: 4–8px.
- Metadata and labels: 8–12px.
- Icon and text groups: 8–16px.
- Component content: 16–24px.
- Grid gaps: 24–32px.
- Section separation: 48–64px.

Arbitrary values are acceptable for viewport constraints, image proportions, safe-area insets and positioning calculations.

## 5. Layout

### Containers

| Layout                           | Maximum width |
| -------------------------------- | ------------: |
| Site container                   |        1152px |
| Article and reading content      |         672px |
| Desktop profile portrait         |         320px |
| Homepage mobile profile portrait |         256px |

Use `site-container` for general pages and `article-layout` for individual articles.

Layouts should adapt to their content rather than relying on fixed viewport heights.

### Responsive behavior

Use Tailwind's standard breakpoints.

| Breakpoint | Minimum width |
| ---------- | ------------: |
| `sm`       |         640px |
| `md`       |         768px |
| `lg`       |        1024px |
| `xl`       |        1280px |
| `2xl`      |        1536px |

Mobile layouts should use a single column where appropriate. Add columns only when sufficient space is available.

### Articles

Project, Blog and Journal detail pages should share consistent content alignment.

- Keep headings, body text and cover images within the reading column.
- Preserve image proportions.
- Use captions when attribution or additional context is necessary.
- Use compact rows for related content.
- Keep previous and next navigation visually secondary to the article.
- Allow code blocks and wide tables to scroll horizontally when necessary.

## 6. Component conventions

### Buttons

| Size    | Height |
| ------- | -----: |
| Small   |   32px |
| Default |   40px |
| Large   |   48px |
| Icon    |   40px |

Buttons use 14px medium-weight typography and 16px icons.

Use the existing shared Button component and its variants. Avoid introducing independent button implementations.

Primary buttons represent the main available action. Outline, secondary and ghost variants represent supporting actions.

### Border radius

| Token       | Radius |
| ----------- | -----: |
| `radius-sm` |    4px |
| `radius-md` |    8px |
| `radius-lg` |   12px |

Prefer the small radius for ordinary components. Larger radii may be used for overlays and dialogs.

### Tags and filters

Static metadata should generally appear as unboxed text.

Interactive filters should have a recognizable selected state and expose that state through `aria-pressed`.

Do not display an unnecessary All filter when no category filters are available.

### Technology icons

Technology icons use their bundled SVG assets.

- Tech Stack entries: 32px.
- About page technology ticker: 40px.

Preserve original brand colors. Apply targeted dark-mode adjustments only when required for visibility.

### Contribution statuses

| Status    | Semantic color   |
| --------- | ---------------- |
| Merged    | Success          |
| Approved  | Success          |
| Open      | Success          |
| In review | Foreground       |
| Closed    | Muted foreground |

Use both text and icons so status information does not depend on color alone.

## 7. Interaction feedback

Actions should provide clear feedback when initiated, completed or unsuccessful.

### Resume downloads

Display Download started after activating the native download link.

The feedback confirms initiation rather than guaranteeing that the file was saved successfully.

### Clipboard actions

Display Copied only after the clipboard operation succeeds.

Provide an appropriate fallback when copying fails.

### Contact form

The contact form supports four states:

- Idle: Fields are editable and submission is available.
- Loading: Fields and submission controls are disabled.
- Success: Confirmation is displayed and the form remains locked.
- Error: Entered values are preserved and submission becomes available again.

Use a synchronous submission lock to prevent repeated requests from the same mounted form.

A successful submission can be followed by another message only through an explicit reset action.

Client-side submission locking does not guarantee server-side exactly-once delivery.

### Feedback duration

Temporary download and clipboard feedback resets after approximately 2.4 seconds.

Contact success feedback remains visible until the visitor chooses to send another message.

## 8. Motion

Use short transitions for interactive elements and action confirmation.

### Retained motion

- Theme color transitions.
- Button hover transitions.
- Active navigation underline.
- Dialog, sheet and tooltip transitions.
- Loading indicators.
- Action confirmation animation.
- About page technology ticker.

The technology ticker is an intentional decorative exception. It pauses on hover and keyboard focus.

### Reduced motion

Respect `prefers-reduced-motion`.

Disable continuous ticker animation and display a static, wrapped collection of technology icons. Hide duplicated ticker elements in this mode.

Reduce nonessential transitions and animations throughout the website.

Avoid introducing page entrance animations, unnecessary image movement, parallax or continuous decorative effects without a specific design decision.

## 9. Accessibility

- Use semantic HTML and meaningful heading hierarchy.
- Maintain visible keyboard focus indicators.
- Provide accessible names for icon-only controls.
- Associate form labels and validation errors with their corresponding fields.
- Announce meaningful action feedback using appropriate live regions.
- Provide useful alternative text for informative images.
- Avoid communicating information through color alone.
- Preserve keyboard navigation and reduced-motion support.

These conventions establish design requirements. Formal accessibility verification is maintained separately.

## 10. Content and writing

- Prefer clear, concrete descriptions of actual work.
- Use sentence case for headings and interface labels.
- Avoid promotional language and unsupported claims.
- Keep project descriptions focused on the problem, implementation and results.
- Include attribution for third-party images and assets when appropriate.
- Avoid decorative text emphasis that does not improve meaning.

## 11. Implementation

The primary design implementation is maintained in:

- `src/styles.css`
- `src/components/portfolio/`
- `src/components/ui/`
- `src/routes/`

Sanity remains the source of truth for published content.

Before introducing a new component, check whether an existing component or utility provides the required behavior.

Before merging design changes, run formatting, linting, type checking and the production build. Verify affected pages in both themes and at representative mobile and desktop widths.

Update this document whenever an intentional design-system decision changes.
