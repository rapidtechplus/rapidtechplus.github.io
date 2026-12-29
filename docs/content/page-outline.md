# Page Outline

Section-by-section structure of each page. Copy lives in
`content/`; this is the map. See [`sitemap.md`](./sitemap.md) for routes.

---

## Home (`/`)

Copy in `content/home.ts`.

1. **Brief box**: project type, description, live outline of how it would start.
2. **Three ways to work with us**: the engagement models compared.
3. **What we build**: the eight services.
4. **Who does what**: AI drafts, engineers decide, the client steers.
5. **Process**: five stages.
6. **FAQ** beside a contact card, with `FAQPage` JSON-LD.
7. **CTA**.

## Hubs

- **`/services`**: hero index, one row per service, process.
- **`/hire`**: roles as a directory by discipline, then the engagement models.
- **`/solutions`**: directory grouped by outcome.
- **`/ai`**: hero index in adoption order, capabilities, how we build, FAQ.
- **`/industries`, `/technologies`, `/products`, `/case-studies`**: joined grids.

## Detail pages

`/services`, `/hire`, `/solutions`, `/industries`, `/technologies`, `/ai` and
`/products` `[slug]` pages share the landing templates in
`components/sections/`: hero with an engagement-facts panel, what is included,
problems, stack, process, outcomes, related links, FAQ, CTA.
`/case-studies/[slug]` runs problem, approach, result, stack, related work, and
carries the representative-engagement disclosure in its hero.

## Company

- **`/about`**: at a glance, story, values.
- **`/why-us`**: comparison table, when we fit and when we do not.
- **`/our-process`**: the stages in full, linkable as `#stage-n`.
- **`/contact`**: form (a `mailto:` flow, prefilled from the brief) and details.
- **`/careers`**, **`/engineering`**, **`/open-source`**, **`/blog`**.

## Legal and 404

Single-column `.prose`. `not-found.tsx` leads back to the main sections.

---

## Composition rules

- Sections are built from `components/sections` primitives (`SectionHead`,
  `IconCard`, `CtaBanner`) fed by `content/site.ts`.
- Every content page closes with a contact CTA.
- `SectionHead` opens each section: heading, then one lead beside it.
