# Design system

Premium, section-based design inspired by journey-align. No login; apply-out to source URLs.

## Tokens (CSS variables)

### Colors
- `--color-bg` — Page background (dark)
- `--color-surface` — Card/surface background
- `--color-muted` — Muted surfaces
- `--color-border` — Borders
- `--color-text` — Primary text
- `--color-text-muted` — Secondary text
- `--color-accent` — CTAs (e.g. Apply button)
- `--color-accent-hover` — CTA hover

### Typography
- `--font-display` — Instrument Serif (headings)
- `--font-body` — Inter (body)
- Use Tailwind: `font-display`, `font-body` (via theme extend).

### Spacing
- `--spacing-section` — Vertical rhythm between sections
- `--spacing-block` — Between title and content
- `--spacing-card` — Card padding

### Radii
- `--radius-card` — Card corners
- `--radius-button` — Button corners

## Components

- **Header** — Fixed top nav; logo + links (Today's jobs, How it works).
- **Button** — Variants: primary, secondary, ghost. Focus ring for a11y.
- **ButtonLink** — Same variants for anchor CTAs.
- **Card** — Bordered surface; optional `as="article"`.
- **CardTitle** / **CardDescription** — For feature cards.
- **Section** — Optional Roman label (I, II, III), title, content.
- **JobCard** (real) — Title, company, location, source badge, Apply button.

## Patterns

- Section labels: uppercase, letter-spacing, muted (e.g. "I", "II", "III").
- Hero: one clear headline, short subline, single primary CTA.
- Job list: cards with Apply opening source URL in new tab.
- Trust: "Jobs updated daily" and source counts or last-updated time.

## Accessibility

- Focus states on interactive elements (ring).
- Semantic HTML (header, main, section, article, nav).
- No login UI; avoid modals for core flow.
