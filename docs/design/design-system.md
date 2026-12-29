# Design System

The visual language of the Rapid Tech Plus site. The source of truth for tokens
is [`app/globals.css`](../../app/globals.css); this document explains intent
and usage. The direction was set in Phase 44, after the
[ever.tech review](./ever-tech-analysis.md): flat, solid colour, joined grids
and plain statements, in the logo's own navy and sky.

---

## Principles

1. **Flat colour.** No gradients, glows, dot grids, particles or gradient text.
2. **One frame, many cells.** Related items share a bordered grid with hairlines
   between them; they are not separate floating cards.
3. **No labels above headings.** A heading and, beside it, one lead paragraph.
4. **Motion answers an action.** Nothing animates because it scrolled into view.
5. **Say only what is true.** No invented figures, clients or quotes.

## Theming

Two token sets keyed to the logo. **The site ships light-only** (owner
decision): `ThemeProvider` passes `forcedTheme="light"`. The dark set and
`components/theme-toggle.tsx` stay in the codebase; to bring dark back, drop
`forcedTheme` and restore the switch.

- `.surface-dark` re-declares the dark token set on one element (the footer).
- `.surface-navy` makes a band of the brand navy with a white primary button
  (the closing CTA, the brief outline, the highlighted column).

Components reference tokens (`var(--bg)`), never raw hex.

## Brand palette (sampled from the logo)

| Token               | Value     | In the logo                                |
| ------------------- | --------- | ------------------------------------------ |
| `--brand-navy`      | `#183860` | "R" body, "RAPID TECH" wordmark            |
| `--brand-blue`      | `#3a6fa8` | mid-tone between navy and sky              |
| `--brand-sky`       | `#5890d0` | arrow tip, "PLUS"                          |
| `--brand-sky-light` | `#8ab8ea` | tint used for dark-surface text accents    |
| `--brand-steel`     | `#888e92` | grey leg, "THE WAY TO WEB PRESENCE"        |
| `--brand-navy-deep` | `#12294a` | —                                          |
| `--brand-navy-ink`  | `#0a1322` | the navy taken to near-black (dark canvas) |

## Colour tokens

| Token             | Light     | Dark / `.surface-dark` | Use                           |
| ----------------- | --------- | ---------------------- | ----------------------------- |
| `--bg`            | `#ffffff` | `#0a1322`              | Page background               |
| `--tint`          | `#f3f6fa` | `#0d1829`              | Heroes and alternate sections |
| `--tint-strong`   | `#eaf0f7` | `#16253e`              | Hover, highlighted cells      |
| `--bg-elev`       | `#ffffff` | `#101c30`              | Grid cells, panels, menus     |
| `--border`        | navy 10%  | white 9%               | Grid lines, field outlines    |
| `--border-strong` | navy 17%  | white 15%              | Secondary button, emphasis    |
| `--text`          | `#0f1f35` | `#e8eef6`              | Headings, primary text        |
| `--text-muted`    | `#495a70` | `#a9b6c8`              | Body copy                     |
| `--text-dim`      | `#5f7089` | `#8d9bb0`              | Captions, breadcrumbs         |
| `--accent`        | `#2b66a8` | `#7fb0e6`              | Links, icons, numerals, focus |
| `--btn-bg`        | `#183860` | `#6fa3de`              | Primary action fill           |
| `--on-accent`     | `#ffffff` | `#0a1322`              | Label on `--btn-bg`           |
| `--logo-plate`    | `#ffffff` | same                   | Tile under the logo on dark   |

The raw sky measures 3.3:1 on white, so text uses the darkened `#2b66a8`.

**Section banding is automatic:** every second `section` in `main` (not
counting the hero and the CTA) gets `--tint`. Do not add a background class.

## Typography

Inter everywhere (owner decision), weight 600 headings, normal letter-spacing.

| Element | Size                                      | Line height |
| ------- | ----------------------------------------- | ----------- |
| `h1`    | `clamp(2.25rem, 1.75rem + 2.9vw, 4.4rem)` | 1.02        |
| `h2`    | `clamp(1.9rem, 3.6vw, 3.1rem)`            | 1.06        |
| `h3`    | `1.25rem`                                 | 1.24        |
| `h4`    | `1.08rem`                                 | 1.3         |
| Body    | `16px`                                    | 1.65        |

Hierarchy comes from size and space, not from a second typeface or capitals.

## Layout

- Container `--maxw: 1280px`, side padding `--gutter: clamp(20px, 4vw, 48px)`.
  Every section uses the same width, so content shares the header's left edge.
- Nav height `--nav-h: 80px`.
- Radii: `--radius-sm` 8 (small controls), `--radius` 10 (buttons, fields),
  `--radius-lg` 14 (grids, panels), `--radius-xl` 16 (menus). No pills.
- Shadows only on things that float over the page: menus and the chat button.

## Components

| Component                       | Use                                                               |
| ------------------------------- | ----------------------------------------------------------------- |
| `PageHero`                      | Inner-page hero. `aside` adds a panel on the right                |
| `HeroPanel` / `HeroIndex`       | The panel, and a linked index inside it (`ordered` if a sequence) |
| `HeroFacts` / `EngagementFacts` | Label and value pairs inside the panel                            |
| `SectionHead`                   | Heading left, lead or link right                                  |
| `IconCard`                      | Grid cell; with `href` the whole cell is the link                 |
| `RelatedGrid`                   | Linked cells; columns follow the item count (`gridClass`)         |
| `EngagementModels`              | Staff augmentation, dedicated team, managed delivery compared     |
| `WorkSplit`                     | What AI drafts, what engineers decide, what the client steers     |
| `Comparison`                    | The table on `/why-us`                                            |
| `Directory`                     | Grouped link lists (`/hire`, `/solutions`)                        |
| `ProcessScroll`                 | Numbered stages beside a sticky heading                           |
| `FaqSection`                    | Questions beside a contact card                                   |
| `CtaBanner`                     | Navy band that closes a page into the footer                      |
| `BriefBox`                      | Homepage hero: project type, description, live outline            |

**Buttons:** `primary` (navy fill) and `ghost` (outline). One primary per group.
The label is always `CTA_LABEL` from `config/site.ts`.

**Icons:** `lucide-react` through `components/icon.tsx`. Unknown names render as
text, so add new icons to that registry first.

## The brief box

`BriefBox` keeps what the visitor typed in `sessionStorage` (`lib/brief.ts`) and
`/contact` reads it back into the message field. Nothing is sent and nothing goes
into the URL. Without JavaScript the button is a plain link to `/contact`.

## Responsive behaviour

| Width      | Behaviour                                                     |
| ---------- | ------------------------------------------------------------- |
| `≤ 1100px` | Desktop menus give way to the mobile sheet                    |
| `≤ 900px`  | 3 and 4-column grids become 2; split heads and heroes stack   |
| `≤ 640px`  | Grids become 1 column; linked cells become icon-and-text rows |

## Accessibility baseline

- AA contrast in both token sets, visible focus on every control.
- One `h1`, no skipped heading levels (footer columns are `h2`).
- Links inside running text are underlined.
- Reduced motion switches off smooth scrolling and entrance animation.
